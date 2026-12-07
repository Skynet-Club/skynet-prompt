---
name: skynet-prompt
version: 0.0.1
display_name: Skynet 提示词
display_name_en: Skynet Prompt
description: 当用户以 ；； 或 ;; 开头、输入 /p，或明确请求"补一条提示词/加一层提示词/从本地提示词库找一条"时使用本 Skill，从 99 条带出处的本地提示词库按场景、作者、id 或关键词查找，并原样返回中英正文。此 Skill 应在用户为 AI Agent 会话补充提示词时使用。
description_zh: 为 AI Agent 会话补一条带出处的提示词。从本地 99 条双语提示词库按场景、作者、ID 或关键词查找，原样返回中英正文，不改写、不截断。输入 ；； 或 /p 即可调用。
description_en: Add a sourced prompt to any AI Agent chat. Search a local library of 99 bilingual prompts by scene, author, ID or keyword and return the verbatim Chinese/English text. Trigger with ;; or /p.
agent_created: true
---

# skynet-prompt

给 AI Agent 会话补一条提示词：本地、只读、带出处。数据版本 `{{version}}`，共 `{{count}}` 条，数据 sha256 `{{sha}}`。

这是一个**纯文件 Skill**：运行在 WorkBuddy 的会话窗体中，不依赖 psup、Python 包、MCP、Docker 或宿主插件接口。所有查询走 `scripts/prompt.py`（仅用 Python 标准库）。

## 触发

当用户消息满足以下任一条件时使用本 Skill：

- 以 `；；` 开头；
- 以 `;;` 开头；
- 输入 `/p`；
- 明确说"补一条提示词""加一层提示词""从提示词库找一条"。

单独输入 `；；；` 是字面量，不触发。

## 查询流程

1. 去掉触发器，把后面的文字当作场景、作者、id 或关键词。可先运行 `python scripts/prompt.py doctor` 确认数据完整并把 sha256 报给用户。
2. 如果去掉触发器后为空：运行 `python scripts/prompt.py categories --json` 列出 9 个场景和条数，或运行 `python scripts/prompt.py widget` 生成三栏选择器（见"会话窗体"），等待用户选择；不要读取正文。
3. 运行 `python scripts/prompt.py list <关键词> --json` 在 id、场景、标题、作者中匹配。命中多条时最多列出 8 条（id + 中文标题 + 作者），让用户选择，不要一次返回全部正文。
4. 命中一条时，用 `python scripts/prompt.py print <id>` 取中文正文；用户说 `English`/`英文` 或查询带 `en` 时用 `python scripts/prompt.py print <id> --field en` 取英文正文。

## 会话窗体

在 WorkBuddy 会话里，当用户只输入触发器（如 `；；`）且希望可视化浏览时：

1. 运行 `python scripts/prompt.py widget` 得到一个自包含 HTML 片段（左场景、中条目、点击 `↗` 让宿主补入会话）。
2. 用 `show_widget` 工具把该 HTML 片段渲染在对话中——标题用"提示词选择器"，loading_messages 用中文。
3. 用户点击条目会补入 `；； <id>`，再按上面的查询流程返回正文。

WorkBuddy 的会话输入框没有暴露宿主插件的浮窗/光标插入 API，所以选择器通过会话内的 widget 呈现，正文以纯文本返回由用户复制或由宿主补入；不要声称调用了浮窗、剪贴板或光标插入接口。

## 返回规则

- 正文在 `<!-- BEGIN ZH -->` / `<!-- END ZH -->` 或 `<!-- BEGIN EN -->` / `<!-- END EN -->` 之间，由 `prompt.py print` 原样输出。
- **原样输出正文**：不重写、不改写、不截断、不补全、不合并其他条目。
- 正文使用纯文本，不要放进 Markdown 引用块、代码围栏或额外的解释段。
- 正文之后只附一行来源信息：作者、日期、来源链接、许可。
- 不要在正文前后增加 id、类目、可信状态等抬头；用户没问就不要解释。
- 不要输出数据版本、sha256、条数尾注或额外总结；这些不属于正文（sha256 只在 doctor 时报告）。
- 不要自动发送消息、执行提示词或读取凭据。

## 场景

场景是查找维度，不是内容主题：

`加目标 / 加深度 / 加广度 / 加约束 / 加证据 / 加检验 / 加读者 / 加执行 / 加时间`

## 示例

用户：`；；`
运行 `python scripts/prompt.py categories --json`，只列出 9 个场景和条数，不读正文。

用户：`；； 加证据`
运行 `python scripts/prompt.py list 加证据 --json`，返回该场景条目，最多 8 条候选。

用户：`；； fx-outcome-01`
运行 `python scripts/prompt.py print fx-outcome-01`，原样返回中文正文。

用户：`；； English 加证据`
按场景筛选，用 `--field en` 返回英文正文。
