const test = require('node:test');
const assert = require('node:assert/strict');
const { formatReport } = require('../src/reporter');

const findings = [
  { file: 'src/a.js', line: 3, rule: 'placeholder', message: 'TODO placeholder' },
  { file: 'src/a.js', line: 9, rule: 'console-log', message: 'console.log debug' },
];

test('text report lists every finding with file and line', () => {
  const out = formatReport(findings, 'text');
  assert.match(out, /src\/a\.js:3/);
  assert.match(out, /src\/a\.js:9/);
  assert.match(out, /placeholder/);
});

test('text report on empty findings prints clean message', () => {
  assert.match(formatReport([], 'text'), /clean/i);
});

test('json report is valid JSON containing all findings', () => {
  const out = formatReport(findings, 'json');
  const parsed = JSON.parse(out);
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].rule, 'placeholder');
});

test('markdown report has a table header', () => {
  const out = formatReport(findings, 'markdown');
  assert.match(out, /\| File \| Line \| Rule \|/);
});
