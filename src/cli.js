#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { scanSource } = require('./scanner');
const { formatReport } = require('./reporter');

const SCANNABLE = /\.(js|jsx|ts|tsx|java|py|go|rb)$/;
const SKIP_DIRS = new Set(['node_modules', 'target', 'dist', 'build', '.git']);

/** 递归收集可扫描文件。 */
function collectFiles(root) {
  const out = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name)) walk(path.join(dir, entry.name));
      } else if (SCANNABLE.test(entry.name)) {
        out.push(path.join(dir, entry.name));
      }
    }
  }
  const stat = fs.statSync(root);
  if (stat.isDirectory()) walk(root);
  else out.push(root);
  return out;
}

function main() {
  const args = process.argv.slice(2);
  const format = args.includes('--json') ? 'json'
    : args.includes('--markdown') ? 'markdown' : 'text';
  const targets = args.filter(a => !a.startsWith('--'));
  if (targets.length === 0) {
    console.error('Usage: aisniff <file|dir> [--json|--markdown]');
    process.exit(2);
  }
  const findings = [];
  for (const target of targets) {
    for (const file of collectFiles(target)) {
      findings.push(...scanSource(file, fs.readFileSync(file, 'utf8')));
    }
  }
  console.log(formatReport(findings, format));
  process.exit(findings.length > 0 ? 1 : 0);
}

if (require.main === module) main();

module.exports = { collectFiles, main };
