'use strict';

/**
 * AI 生成代码残留扫描规则。
 * 每条规则用正则描述一种「开发者提交前通常不希望留下」的痕迹。
 */
const RULES = [
  { rule: 'placeholder', re: /\b(?:TODO|FIXME|XXX)\b/, message: 'Placeholder comment left behind' },
  { rule: 'empty-catch', re: /catch\s*\([^)]*\)\s*\{\s*\}/, message: 'Empty catch swallows errors' },
  { rule: 'console-log', re: /console\.(?:log|debug)\s*\(/, message: 'Debug console statement' },
  { rule: 'any-type', re: /:\s*any\b/, message: 'Loose TypeScript any type' },
];

/**
 * 扫描单份源码，返回所有命中项。
 * @param {string} file 文件名
 * @param {string} source 源码文本
 * @returns {{file: string, line: number, rule: string, message: string}[]}
 */
function scanSource(file, source) {
  const findings = [];
  const lines = source.split(/\r?\n/);
  lines.forEach((line, index) => {
    for (const { rule, re, message } of RULES) {
      if (re.test(line)) {
        findings.push({ file, line: index + 1, rule, message });
      }
    }
  });
  return findings;
}

module.exports = { scanSource, RULES };
