# aisniff

> 面向 AI Coding 时代的提交前体检 CLI：扫出 AI 生成代码里最常残留的四类问题。这是主线三「高星开源」的实战载体——一个真能发布到 npm 的工具。

## 检测规则

| Rule | 命中场景 | 为什么重要 |
|---|---|---|
| `placeholder` | TODO / FIXME / XXX | 未完成逻辑混进提交 |
| `empty-catch` | `catch {}` | 静默吞异常，线上排障噩梦 |
| `console-log` | `console.log/debug` | 调试语句泄露 |
| `any-type` | TS 的 `: any` | 类型安全退化 |

## 用法

```bash
node src/cli.js <file|dir>            # 文本输出
node src/cli.js src --json            # JSON，便于 CI 解析
node src/cli.js src --markdown        # Markdown 表格
```

退出码：有问题 `1`，干净 `0`，参数错误 `2`——可直接作为 CI 门禁。

## 怎么练

1. 读 `test/scanner.test.js`，理解每条规则期望。
2. 自己写 `src/scanner.js` 的正则，让测试变绿。
3. 进阶：加一条你自己的规则（如 `debugger` 语句）+ 对应测试，练「加功能不改坏旧功能」。

## 验收

```bash
npm test
# 12 tests, 0 fail
```

## 涨星打磨清单

- [ ] 英文 README + GIF 演示
- [ ] GitHub Actions 跑 `npm test`
- [ ] 加 `--config` 支持自定义规则
- [ ] 发布到 npm：`npm publish`
