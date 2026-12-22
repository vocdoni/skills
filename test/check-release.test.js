'use strict';

const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const SCRIPT = path.join('.github', 'scripts', 'check-release.mjs');
const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'vocdoni-check-release-test-'));

after(() => {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
});

// Runs the script in a one-skill marketplace whose description is the given raw YAML value.
function check(description) {
  const root = fs.mkdtempSync(path.join(tmpRoot, 'repo-'));
  const write = (file, text) => {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), text);
  };
  const plugin = { name: 'demo', version: '1.0.0', license: 'MIT' };
  write(SCRIPT, fs.readFileSync(path.resolve(__dirname, '..', SCRIPT)));
  write('package.json', JSON.stringify({ name: 'fixture', version: '1.0.0' }));
  write('.claude-plugin/marketplace.json', JSON.stringify({ plugins: [{ ...plugin, source: './plugins/demo' }] }));
  write('plugins/demo/.claude-plugin/plugin.json', JSON.stringify(plugin));
  write('plugins/demo/skills/demo/SKILL.md', `---\nname: demo\ndescription: ${description}\n---\n`);
  return spawnSync(process.execPath, [path.join(root, SCRIPT)], { encoding: 'utf8' });
}

test('rejects plain descriptions that YAML needs quoted', () => {
  for (const value of ['Use a: b', 'Use a:', 'Use a #b', '`go` things', '[x] thing', '*Use* this', '@scope/pkg work', '- Use this']) {
    const r = check(value);
    assert.equal(r.status, 1, value);
    assert.match(r.stderr, /quote description/, value);
  }
});

test('accepts quoted descriptions and harmless plain ones', () => {
  for (const value of ["'Use a: b, the SDK''s way'", '"Use a: b"', 'Use a:b, c#d and `go`', '-x flag']) {
    const r = check(value);
    assert.equal(r.status, 0, `${value}: ${r.stderr}`);
  }
});

test('counts a doubled apostrophe as one character', () => {
  assert.equal(check(`'${"''".repeat(1024)}'`).status, 0);
  assert.equal(check(`'${"''".repeat(1025)}'`).status, 1);
});
