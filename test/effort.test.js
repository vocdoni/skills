'use strict';

const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const SKILL = path.resolve(__dirname, '..', 'plugins/agentic-dev/skills/subagent-driven-development');
const SKIP = process.platform === 'win32' ? 'the script is bash' : false;
const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'vocdoni-effort-test-'));

after(() => {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
});

// The Effort column of the model roles table in models.md, as an Effort line.
function defaultEffortLine() {
  const md = fs.readFileSync(path.join(SKILL, 'references/models.md'), 'utf8');
  const rows = md.split(/\r?\n/).filter((l) => /^\| \*\*(auditor|strong|standard|fast) model\*\* \|/.test(l));
  assert.equal(rows.length, 4, 'models.md lists the four model roles');
  const pairs = rows.map((row) => {
    const cells = row.split('|').map((c) => c.trim());
    const role = cells[1].match(/\*\*(\w+) model\*\*/)[1];
    return `${role}=${cells[cells.length - 2]}`;
  });
  return `Effort: ${pairs.join('  ')}`;
}

// A git hook running this suite exports GIT_DIR and friends, and the user's git config may add
// hooks of its own: run git with neither, in a temp HOME and with no global or system config.
const env = {
  ...Object.fromEntries(
    Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'XDG_CONFIG_HOME'),
  ),
  HOME: fs.mkdtempSync(path.join(tmpRoot, 'home-')),
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_CONFIG_GLOBAL: os.devNull,
};

function git(...args) {
  const r = spawnSync('git', args, { env, encoding: 'utf8' });
  assert.equal(r.status, 0, `git ${args.join(' ')}: ${r.stderr}`);
}

function effortLines(text) {
  return text.split(/\r?\n/).filter((l) => l.startsWith('Effort: '));
}

test('the defaults set an effort level for every model role', () => {
  assert.match(defaultEffortLine(), /^Effort: auditor=(low|medium|high|xhigh|max)( {2}\w+=(low|medium|high|xhigh|max)){3}$/);
});

test('the ledger example and the Effort line example use the models.md defaults', () => {
  const expected = defaultEffortLine();
  for (const file of ['references/ledger.md', 'references/models.md']) {
    const lines = effortLines(fs.readFileSync(path.join(SKILL, file), 'utf8'));
    assert.ok(lines.length > 0, `${file} shows an Effort line`);
    for (const line of lines) assert.equal(line, expected, file);
  }
});

test('init-workspace.sh writes an unresolved Effort line under Models', { skip: SKIP }, () => {
  const repo = fs.mkdtempSync(path.join(tmpRoot, 'repo-'));
  git('init', '-q', repo);
  // The script records HEAD, so the repo needs a commit.
  git('-C', repo, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false',
    'commit', '-q', '--allow-empty', '-m', 'init');
  const spec = path.join(repo, 'docs/specs/2026-12-03-x-design.md');
  fs.mkdirSync(path.dirname(spec), { recursive: true });
  fs.writeFileSync(spec, '# X\n');
  const r = spawnSync('bash', [path.join(SKILL, 'scripts/init-workspace.sh'), spec], { encoding: 'utf8', env });
  assert.equal(r.status, 0, r.stderr);

  const ledger = fs.readFileSync(path.join(repo, '.delivery/2026-12-03-x/progress.md'), 'utf8').split('\n');
  const at = ledger.findIndex((l) => l.startsWith('Effort: '));
  assert.ok(at > 0, 'the ledger has an Effort line');
  assert.match(ledger[at - 1], /^Models: /);
  // Placeholders, like Models:, so recovery cannot mistake the scaffold for a resolved line.
  assert.ok(ledger[at].startsWith('Effort: auditor=<level>  strong=<level>  standard=<level>  fast=<level>   ('), ledger[at]);
});
