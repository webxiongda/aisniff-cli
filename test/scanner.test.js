const test = require('node:test');
const assert = require('node:assert/strict');
const { scanSource } = require('../src/scanner');

test('detect TODO / FIXME placeholders', () => {
  const findings = scanSource('a.js', '// TODO: implement later\nconst x = 1;');
  assert.ok(findings.some(f => f.rule === 'placeholder'));
});

test('detect empty catch block', () => {
  const findings = scanSource('a.js', 'try { risky(); } catch (e) {}');
  assert.ok(findings.some(f => f.rule === 'empty-catch'));
});

test('detect leftover console.log', () => {
  const findings = scanSource('a.js', 'console.log("debug")');
  assert.ok(findings.some(f => f.rule === 'console-log'));
});

test('detect TypeScript any type', () => {
  const findings = scanSource('a.ts', 'function f(x: any): any { return x; }');
  assert.ok(findings.some(f => f.rule === 'any-type'));
});

test('clean code produces no findings', () => {
  const findings = scanSource('a.js', 'function add(a, b) { return a + b; }');
  assert.equal(findings.length, 0);
});

test('findings carry file, line, rule and message', () => {
  const findings = scanSource('a.js', '// TODO: x');
  assert.equal(findings[0].file, 'a.js');
  assert.equal(findings[0].line, 1);
  assert.equal(typeof findings[0].message, 'string');
});
