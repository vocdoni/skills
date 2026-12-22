#!/usr/bin/env node
// Installs the marketplace online, the way a user does, and checks what landed.
// Zero dependencies, Node >= 18.
//
//   node .github/scripts/check-install.mjs npx|claude [--private <plugin>]...
//
// npx: packs this repo, installs the tarball and runs its `vocdoni-skills install`
//   into a temp dest. Fails (exit 1) when an expected plugin installs no skill, an
//   installed skill differs from its skills/ directory, a SKILL.md is missing or
//   empty, a skill name is taken twice (a `skip` line), or the installer exits != 0.
// claude: runs `plugin validate` on the repo, `marketplace add`, then `plugin install`
//   for every entry. Fails when any of those exits != 0, or when an entry is missing
//   from `plugin list --json` or its installPath does not validate.
//
// --private <plugin> names a remote entry in a private repo, read with the deploy key
// in PRIVATE_PLUGINS_SSH_KEY. Without a key it is reported as NOT TESTED on pull requests
// (forks and Dependabot get no secret) and local runs, and fails on any other CI event.
//
// In claude mode GIT_SSH_COMMAND goes only to a private plugin's calls: with it set,
// Claude Code clones public repos over SSH too.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');

// Pinned host key, so ssh never trusts a first-seen key on a CI runner.
const KNOWN_HOSTS =
  'github.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl';
const SECRET_ENV = [
  'PRIVATE_PLUGINS_SSH_KEY',
  'ANTHROPIC_API_KEY',
  'ANTHROPIC_AUTH_TOKEN',
  'CLAUDE_CODE_OAUTH_TOKEN',
  'GH_TOKEN',
  'GITHUB_TOKEN',
  'NPM_TOKEN',
];
// Elsewhere in CI the secret must exist, so a deleted or renamed one has to fail.
const KEY_OPTIONAL = [undefined, 'pull_request'].includes(process.env.GITHUB_EVENT_NAME);
// A stalled prompt or clone would otherwise hang the job until its own timeout.
const CLAUDE_TIMEOUT_MS = 180_000;

const isLocal = (entry) => typeof entry.source === 'string';
const succeeded = (r) => !r.error && r.status === 0;
const echo = (r) => {
  if (r.stdout) process.stdout.write(r.stdout);
  if (r.stderr) process.stderr.write(r.stderr);
};
const reason = (r) => {
  if (r.error) return r.error.message;
  if (r.signal) return `killed by ${r.signal}`;
  return `exit ${r.status}`;
};
// Children run detached, in their own process group, so a signal can stop their
// helpers (git, ssh) too.
const live = new Set();
// The group may already be gone when a child has just exited.
const killGroup = (pid, signal) => {
  try {
    process.kill(-pid, signal);
  } catch {}
};
const run = (cmd, args, { env, cwd = root, timeout } = {}) =>
  new Promise((resolve) => {
    const child = spawn(cmd, args, { cwd, env, detached: true, stdio: ['ignore', 'pipe', 'pipe'] });
    live.add(child);
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    const timer = timeout
      ? setTimeout(() => {
          timedOut = true;
          killGroup(child.pid, 'SIGKILL');
        }, timeout)
      : null;
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (d) => (stdout += d));
    child.stderr.on('data', (d) => (stderr += d));
    let settled = false;
    const settle = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      live.delete(child);
      resolve({ stdout, stderr, ...result });
    };
    child.on('error', (error) => settle({ error, status: null, signal: null }));
    child.on('close', (status, signal) =>
      settle({
        error: timedOut ? new Error(`timed out after ${timeout} ms`) : undefined,
        status,
        signal,
      }),
    );
  });
const skillDirs = (dir) =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(dir, e.name, 'SKILL.md')))
    .map((e) => e.name);

async function checkNpx(ctx) {
  const expected = ctx.entries.filter(
    (e) => !isLocal(e) || path.dirname(path.normalize(e.source)) === 'plugins',
  );
  const claudeOnly = ctx.entries.filter((e) => !expected.includes(e)).map((e) => e.name);
  if (claudeOnly.length) {
    console.log(`Claude Code only, not expected from the npx CLI: ${claudeOnly.join(', ')}`);
  }

  const pack = await run('npm', ['pack', '--pack-destination', ctx.tmp], { env: ctx.childEnv() });
  if (!succeeded(pack)) return ctx.failed('npm pack', pack);
  const tgz = path.join(ctx.tmp, fs.readdirSync(ctx.tmp).find((f) => f.endsWith('.tgz')));
  const app = path.join(ctx.tmp, 'app');
  const install = await run(
    'npm',
    ['install', '--ignore-scripts', '--no-audit', '--no-fund', '--prefix', app, tgz],
    { env: ctx.childEnv() },
  );
  if (!succeeded(install)) return ctx.failed('npm install', install);

  const dest = path.join(ctx.tmp, 'dest');
  const bin = path.join(app, 'node_modules', '.bin', 'vocdoni-skills');
  const out = await run(bin, ['install', '--dest', dest], { env: ctx.childEnv(ctx.sshEnv) });
  echo(out);
  if (!succeeded(out)) return ctx.failed('vocdoni-skills install', out);

  const installed = new Map();
  for (const line of out.stdout.split('\n')) {
    const m = /^installed (\S+) \(from (\S+)\) -> /.exec(line);
    if (m) {
      if (!installed.has(m[2])) installed.set(m[2], new Set());
      installed.get(m[2]).add(m[1]);
    } else if (line.startsWith('skip ')) {
      ctx.errors.push(`installer skipped a skill, two plugins ship the same name: ${line}`);
    }
  }

  for (const entry of expected) {
    const skills = installed.get(entry.name) ?? new Set();
    if (skills.size === 0) {
      ctx.absent(entry, 'no skill installed');
      continue;
    }
    const skillsDir = isLocal(entry) ? path.join(root, entry.source, 'skills') : null;
    if (skillsDir && fs.existsSync(skillsDir)) {
      const want = skillDirs(skillsDir);
      const missing = want.filter((s) => !skills.has(s));
      const extra = [...skills].filter((s) => !want.includes(s));
      if (missing.length || extra.length) {
        ctx.results.push({
          name: entry.name,
          status: 'MISSING',
          detail: `installed skills differ from skills/ (missing: ${missing.join(', ') || 'none'}; extra: ${extra.join(', ') || 'none'})`,
        });
        continue;
      }
    }
    const broken = [...skills].filter((s) => {
      const file = path.join(dest, s, 'SKILL.md');
      return !fs.existsSync(file) || fs.statSync(file).size === 0;
    });
    if (broken.length) {
      ctx.results.push({ name: entry.name, status: 'MISSING', detail: `no SKILL.md for ${broken.join(', ')}` });
      continue;
    }
    ctx.results.push({ name: entry.name, status: 'ok', detail: `${skills.size} skill(s)` });
  }
}

async function checkClaude(ctx) {
  const version = await ctx.claude(['--version']);
  if (version.error?.code === 'ENOENT') return ctx.errors.push('claude not found on PATH');
  process.stdout.write(version.stdout);

  const validate = await ctx.claude(['plugin', 'validate', root]);
  if (!succeeded(validate)) return ctx.failed('claude plugin validate', validate);
  const add = await ctx.claude(['plugin', 'marketplace', 'add', root]);
  if (!succeeded(add)) return ctx.failed('claude plugin marketplace add', add);

  const installErrors = new Map();
  for (const entry of ctx.entries) {
    const isPrivate = ctx.privateNames.includes(entry.name);
    const extra = isPrivate && ctx.sshEnv ? ctx.sshEnv : {};
    const r = await ctx.claude(['plugin', 'install', `${entry.name}@${ctx.marketplaceName}`], extra);
    echo(r);
    if (!succeeded(r)) installErrors.set(entry.name, reason(r));
  }

  const list = await ctx.claude(['plugin', 'list', '--json']);
  if (!succeeded(list)) return ctx.failed('claude plugin list', list);
  let plugins;
  try {
    plugins = JSON.parse(list.stdout);
  } catch {
    return ctx.errors.push('claude plugin list --json did not print JSON');
  }

  for (const entry of ctx.entries) {
    const id = `${entry.name}@${ctx.marketplaceName}`;
    if (installErrors.has(entry.name)) {
      ctx.absent(entry, `install failed: ${installErrors.get(entry.name)}`);
      continue;
    }
    const item = plugins.find((p) => p.id === id);
    if (!item?.installPath) {
      ctx.absent(entry, `${id} not in plugin list`);
      continue;
    }
    const check = await ctx.claude(['plugin', 'validate', item.installPath]);
    if (!succeeded(check)) {
      echo(check);
      ctx.results.push({ name: entry.name, status: 'MISSING', detail: `plugin validate failed: ${reason(check)}` });
      continue;
    }
    ctx.results.push({ name: entry.name, status: 'ok', detail: 'installed and validated' });
  }
}

async function main() {
  const [mode, ...rest] = process.argv.slice(2);
  if (mode !== 'npx' && mode !== 'claude') {
    console.error('usage: check-install.mjs npx|claude [--private <plugin>]...');
    process.exitCode = 1;
    return;
  }
  const privateNames = [];
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] !== '--private' || !rest[i + 1]) {
      console.error(`unexpected argument: ${rest[i]}`);
      process.exitCode = 1;
      return;
    }
    privateNames.push(rest[++i]);
  }

  const marketplace = JSON.parse(fs.readFileSync(path.join(root, '.claude-plugin', 'marketplace.json'), 'utf8'));
  for (const name of privateNames) {
    const entry = marketplace.plugins.find((e) => e.name === name);
    if (!entry || isLocal(entry)) {
      console.error(`::error::--private ${name}: not a remote entry in marketplace.json`);
      process.exitCode = 1;
      return;
    }
  }

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'check-install-'));
  // Registered before the key is written: a signal must still remove it. Node cannot
  // run a `finally` on a signal, so the handler cleans up and exits itself.
  const onSignal = (signal) => {
    for (const child of live) killGroup(child.pid, 'SIGKILL');
    fs.rmSync(tmp, { recursive: true, force: true });
    console.error(`::error::interrupted by ${signal}`);
    process.exit(128 + os.constants.signals[signal]);
  };
  process.on('SIGINT', onSignal);
  process.on('SIGTERM', onSignal);
  try {
    const home = path.join(tmp, 'home');
    fs.mkdirSync(home);
    const childEnv = (extra = {}) => {
      const env = { ...process.env, HOME: home, USERPROFILE: home, ...extra };
      for (const name of SECRET_ENV) delete env[name];
      return env;
    };

    const key = (process.env.PRIVATE_PLUGINS_SSH_KEY ?? '').trim();
    let sshEnv = null;
    if (key) {
      const keyFile = path.join(tmp, 'deploy_key');
      const knownHosts = path.join(tmp, 'known_hosts');
      fs.writeFileSync(keyFile, `${key.replace(/\r\n/g, '\n')}\n`, { mode: 0o600 });
      fs.writeFileSync(knownHosts, `${KNOWN_HOSTS}\n`);
      sshEnv = {
        GIT_SSH_COMMAND: `ssh -F /dev/null -i '${keyFile}' -o IdentitiesOnly=yes -o IdentityAgent=none -o UserKnownHostsFile='${knownHosts}' -o StrictHostKeyChecking=yes`,
      };
    }

    const claudeEnv = {
      CLAUDE_CONFIG_DIR: path.join(tmp, 'claude'),
      DISABLE_AUTOUPDATER: '1',
      CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: '1',
    };
    const ctx = {
      tmp,
      entries: marketplace.plugins,
      marketplaceName: marketplace.name,
      privateNames,
      sshEnv,
      results: [],
      errors: [],
      childEnv,
      claude: (args, extra = {}) =>
        run('claude', args, { env: childEnv({ ...claudeEnv, ...extra }), timeout: CLAUDE_TIMEOUT_MS }),
      // A failed command: its full output goes to the log, the reason to the errors.
      failed(label, r) {
        echo(r);
        this.errors.push(`${label} failed: ${reason(r)}`);
      },
      absent(entry, detail) {
        const noKey = privateNames.includes(entry.name) && !sshEnv;
        this.results.push({
          name: entry.name,
          status: noKey && KEY_OPTIONAL ? 'NOT TESTED' : 'MISSING',
          detail: noKey ? `${detail} (no deploy key in PRIVATE_PLUGINS_SSH_KEY)` : detail,
        });
      },
    };

    if (mode === 'npx') await checkNpx(ctx);
    else await checkClaude(ctx);

    report(mode, ctx);
  } finally {
    process.off('SIGINT', onSignal);
    process.off('SIGTERM', onSignal);
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

function report(mode, { results, errors }) {
  for (const r of results) {
    console.log(`${r.status} ${r.name}: ${r.detail}`);
    if (r.status === 'MISSING') console.log(`::error::${r.name}: ${r.detail}`);
    if (r.status === 'NOT TESTED') {
      console.log(
        `::warning title=Private plugin not tested::${r.name} was not installed (${mode}): this run has no credential for its repository (fork or Dependabot PR, or the VOCDONI_SEQUENCER_DEPLOY_KEY secret is not set).`,
      );
    }
  }
  for (const e of errors) console.log(`::error::${e}`);

  if (process.env.GITHUB_STEP_SUMMARY) {
    const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
    const lines = [
      `### Install check (${mode})`,
      '',
      '| Plugin | Result | Detail |',
      '| --- | --- | --- |',
      ...results.map((r) => `| ${cell(r.name)} | ${cell(r.status)} | ${cell(r.detail)} |`),
      ...errors.map((e) => `\n**Error:** ${cell(e)}`),
      '',
    ];
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n'));
  }

  const failed = errors.length > 0 || results.some((r) => r.status === 'MISSING');
  process.exitCode = failed ? 1 : 0;
}

main().catch((error) => {
  console.error(`::error::${error.stack ?? error}`);
  process.exitCode = 1;
});
