'use strict';

/** 把扫描结果格式化成 text / json / markdown 三种输出。 */
function formatReport(findings, format = 'text') {
  if (format === 'json') {
    return JSON.stringify(findings, null, 2);
  }
  if (format === 'markdown') {
    const rows = findings.map(f =>
      `| ${f.file} | ${f.line} | ${f.rule} | ${f.message} |`
    );
    return ['| File | Line | Rule | Message |', '|---|---|---|---|', ...rows].join('\n');
  }
  // 默认文本格式
  if (findings.length === 0) return 'No issues found. Code looks clean.';
  return findings
    .map(f => `${f.file}:${f.line}  [${f.rule}] ${f.message}`)
    .join('\n');
}

module.exports = { formatReport };
