# WorkBuddy 适配器

把 skynet-prompt 安装为 WorkBuddy 的**用户级 Skill**，在会话窗体里用 `；；` / `;;` / `/p` 触发。

## 为什么是 Skill

WorkBuddy 的会话输入框没有暴露第三方插件的 slot / keymap / client-inject 接口（不同于 opencode 和 DSH）。它的原生扩展点是 Skill：模型在会话中识别触发词后加载 `SKILL.md`，按其中的流程查询本地文件。这套适配器因此做成**纯文件 Skill**，零运行时依赖。

## 安装

```bat
python adapters\workbuddy\build.py
```

默认安装到 `%USERPROFILE%\.workbuddy\skills\skynet-prompt\`。可指定位置：

```bat
python adapters\workbuddy\build.py --target "D:\skills\skynet-prompt"
python adapters\workbuddy\build.py --dry-run
```

安装是事务性的：先在临时目录构建并校验，再原子替换目标；旧版本保留为 `.bak` 后清理。重新运行即为升级。

安装后重启 WorkBuddy 会话，让 Skill 索引刷新。

## 产物结构

```
~/.workbuddy/skills/skynet-prompt/
├── SKILL.md              # 触发规则 + 查询流程 + 返回契约
├── index.tsv             # 99 条索引（id/场景/标题/作者/证据）
├── prompts/<id>.md       # 99 条中英正文 + 出处 frontmatter
├── scripts/prompt.py     # 确定性查询脚本（仅标准库）
└── manifest.json         # 版本 / 条数 / sha256 / 构建时间
```

## 会话内用法

| 输入 | 行为 |
|---|---|
| `；；` | 列出 9 个场景和条数，等待选择 |
| `；； 加证据` | 按场景/关键词查询，最多列 8 条 |
| `；； fx-outcome-01` | 按 id 精确取正文，原样返回 |
| `；； English 加证据` | 返回英文正文 |
| `；；`（可视化） | 用 `show_widget` 渲染三栏选择器 |

`prompt.py` 子命令：`categories` / `list` / `show` / `print` / `doctor` / `widget`。`--json` 输出结构化结果。

## 契约

- 插入的文本 = `zh` 原样，不改写、不截断。
- 一次只补一条；返回正文后附一行来源（作者、日期、链接、许可）。
- sha256 只在 `doctor` 时报告，不写进正文回复。
- 不复制 `data/prompts.json` 到别处；Skill 内的 prompt 文件由本脚本从唯一数据源生成。

## 发布到 WorkBuddy 技能市场

```bat
python adapters\workbuddy\market.py            :: 生成 dist\workbuddy\skynet-prompt-0.0.1.zip
python adapters\workbuddy\market.py --check    :: 只校验不写
```

市场包与本地安装版的区别：`version` 是插件包版本（`0.0.1`，三段式，平台校验要求），
与 SKILL.md 正文里的数据版本（`{{version}}`，如 `2026-12-03`）是两个概念。
ZIP 根目录第一层直接是 `SKILL.md`，无多余外层目录。

market.py 自动补齐市场要求的 5 个 frontmatter 字段：`version`、`display_name`、
`display_name_en`、`description_zh`、`description_en`，并校验数据一致性（99 条 /
index / prompts / manifest）、敏感信息扫描、ZIP 结构。

上传前还需在 WorkBuddy 开放平台完成开发者入驻与身份认证；首个技能只能免费发布。

## 测试

```bat
python scripts\test.py
```

测试模块 `tests/test_workbuddy.py`、`tests/test_market.py` 覆盖构建、安装、frontmatter、
市场包结构 / 字段 / 数据一致性 / 无敏感信息、查询脚本和选择器。
