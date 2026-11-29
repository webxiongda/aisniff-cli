const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');

const cli = path.join(__dirname, '..', 'src', 'cli.js');

test('CLI scans a directory and exits 0 on clean code', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aisniff-'));
  fs.writeFileSync(path.join(dir, 'a.js'), 'function add(a, b) { return a + b; }');
  const out = execFileSync('node', [cli, dir], { encoding: 'utf8' });
  assert.match(out, /clean/i);
});

test('CLI emits JSON with findings and exits 1 on issues', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aisniff-'));
  fs.writeFileSync(path.join(dir, 'a.ts'), '// TODO: fix\nconst x: any = 1;');
  assert.throws(
    () => execFileSync('node', [cli, dir, '--json'], { encoding: 'utf8' }),
    err => {
      assert.equal(err.status, 1);
      const parsed = JSON.parse(err.stdout);
      assert.ok(parsed.some(f => f.rule === 'placeholder'));
      assert.ok(parsed.some(f => f.rule === 'any-type'));
      return true;
    }
  );
});
