# aisniff · AI 代码提交前体检 CLI

> 主线三「高星开源」的实战载体：一个真能发布到 npm 的工具，扫出 AI 生成代码里最常残留的四类问题。
>
> 不是玩具 demo——它有真实 CLI 入口、三种报告格式、CI 友好的退出码，可以直接接进提交流程当门禁。

## 它解决什么问题

```mermaid
flowchart LR
    A[AI 生成的代码] --> B[aisniff 扫描]
    B --> C{发现问题?}
    C -->|是| D[退出码 1<br/>阻断提交]
    C -->|否| E[退出码 0<br/>放行]
    D --> F[text / json / markdown<br/>三种报告]
```

AI Coding 提效的同时，会规律性地留下一些「人不会提交、AI 却常忘删」的痕迹：占位注释、空 catch、调试语句、 loose 类型。`aisniff` 用确定性正则把这些抓出来，作为提交前的最后一道防线。

## 检测规则

| Rule | 命中正则 | 命中场景 | 为什么重要 |
|---|---|---|---|
| `placeholder` | `\b(?:TODO\|FIXME\|XXX)\b` | 未完成逻辑的占位注释 | AI 常把「这里待实现」的注释一起提交 |
| `empty-catch` | `catch (...) { }` | 空的异常捕获块 | 静默吞异常，线上排障噩梦 |
| `console-log` | `console.log/debug(` | 调试输出语句 | 调试语句泄露到生产，污染日志 |
| `any-type` | `: any` | TypeScript 的 `any` 类型 | 类型安全退化，等于放弃 TS |

扫描结果包含四项：`file`（文件）、`line`（行号）、`rule`（规则名）、`message`（说明）。

## 用法

```bash
# 文本输出（默认）
node src/cli.js src/

# JSON，便于 CI 脚本解析
node src/cli.js src --json

# Markdown 表格，便于贴进 PR / 报告
node src/cli.js src --markdown

# 支持多目标
node src/cli.js src test --json
```

**退出码设计**（可直接作为 CI 门禁）：

| 退出码 | 含义 |
|---|---|
| `0` | 干净，无问题 |
| `1` | 发现问题 |
| `2` | 参数错误（未指定扫描目标） |

CLI 递归扫描目录，自动跳过 `node_modules`、`target`、`dist`、`build`、`.git`，只处理 `.js/.jsx/.ts/.tsx/.java/.py/.go/.rb` 后缀文件。

## 三种报告输出

```text
# text
src/foo.js:12  [console-log] Debug console statement

# json
[{"file":"src/foo.js","line":12,"rule":"console-log","message":"Debug console statement"}]

# markdown
| File | Line | Rule | Message |
|---|---|---|---|
| src/foo.js | 12 | console-log | Debug console statement |
```

干净时的文本输出：`No issues found. Code looks clean.`

## 怎么练（Feynman + TDD 闭环）

```text
① 读测试：看 test/scanner.test.js，理解每条规则期望
      ↓
② 自己写：独立实现 src/scanner.js 的四条正则
      ↓
③ 跑测试：npm test，看红变绿
      ↓
④ 对参考：看 src/scanner.js 实现，对比正则写法
      ↓
⑤ 复述：讲清「为什么空 catch 比 console.log 更危险」
```

**进阶练习**：加一条你自己的规则（如检测 `debugger` 语句）+ 对应测试。这是练「加新功能不破坏旧功能」的经典场景。

## 验收

```bash
npm test
# 12 tests, 0 fail
```

12 个用例覆盖：每条规则命中、干净代码无误报、报告三种格式、findings 字段完整、CLI 子进程真实调用与退出码。

## 仓库结构

```text
aisniff-cli/
├── package.json
├── src/
│   ├── cli.js        # CLI 入口：参数解析、递归扫描、退出码
│   ├── scanner.js    # 四条扫描规则 + scanSource
│   └── reporter.js   # text / json / markdown 三种格式化
└── test/             # 12 个验收用例
```

## 涨星打磨清单

开源项目要拿到 star，光能跑不够。以下是从「能用的工具」到「有人愿意 star 的项目」的差距：

- [ ] 英文 README + GIF 演示（直观看到扫描效果）
- [x] GitHub Actions 跑 `npm test`（已有）
- [ ] 支持 `--config` 自定义规则配置
- [ ] 发布到 npm：`npm publish`
- [ ] 补 benchmark 报告（大仓库扫描耗时）
- [ ] 支持 pre-commit hook 集成文档

## License

MIT
