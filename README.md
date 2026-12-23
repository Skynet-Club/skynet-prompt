# skynet-prompt

<img src="assets/icon.png" width="72" alt="Skynet Prompt">

给 AI Agent 会话框补一条提示词：本地、只读、带出处。当前版本 **0.5.1**。

- 106 条提示词，10 个场景：加对齐 / 加目标 / 加深度 / 加广度 / 加约束 / 加证据 / 加检验 / 加读者 / 加执行 / 加时间；每条都有 `zh` + `en`，选择器里 `Tab` 切换整个窗体；75 条逐字可核，24 条他人整理，7 条未核实。
- 内容来自 Karpathy、Felix Rieseberg、Daniel Miessler / Fabric contributors、云中江树 / LangGPT、DAIR.AI / Elvis Saravia 和 prompts.chat 的 CC0 贡献者。
- 官方包只发 75 条 `verbatim`；库里 106 条全部保留。选择器只显示正文和作者/来源，证据留在 `psup audit` / `psup show`。
- 一份 `data/prompts.json`，一个 sha256；没有 Registry、团队、审批、签名、同步、评测。

## 界面

![Skynet Prompt 桌面选择器](assets/screenshot.png)

桌面选择器跟随会话输入框定位，支持多屏 / RDP；`；；` 或 `Ctrl+Alt+P` 唤起，`Tab` 切换中英文，`Enter` 把正文补到光标处。

## Windows 免安装版（EXE）

[下载最新 Windows EXE](https://github.com/Skynet-Club/skynet-prompt/releases/latest)（`Skynet-Prompt-v*.exe`，约 22 MB）。

双击运行，托盘常驻；按 `Ctrl+Alt+P` 或输入 `；；` 唤起选择器。EXE 已内嵌 99 条提示词，不依赖 Python / WorkBuddy / Skill 安装。

> 未做代码签名，首次运行 Windows SmartScreen 可能提示；点「更多信息 → 仍要运行」。

## 安装

Linux/macOS：

```sh
ln -sf "$PWD/psup" ~/.local/bin/psup
psup selftest
opencode plugin add "$PWD/adapters/opencode-plugin"   # opencode
```

Windows（PowerShell / cmd）：

```bat
python -m pip install --user prompt_toolkit rich
.\psup.cmd selftest
.\psup.cmd list
```

`psup.cmd` 会优先使用 `%LOCALAPPDATA%\Programs\Python\Python312\python.exe`，找不到时回退到 `python`。

当前仓库包含 CLI、106 条数据、1:1:2 TUI 抽屉核心、opencode 适配器、DSH Web 适配器、WorkBuddy Skill 适配器。Claude / pi / Copilot / Hermes 的宿主适配器在后续提交中补齐。

## 用

```sh
psup list              # 一行一条：id / 场景 / 中文 / 作者
psup list 测试         # 搜索
psup show <id>         # 全文、原文、作者、日期、链接
psup print <id>        # 只要中文正文
psup categories        # 场景和条数
psup selftest          # 条数 + sha256
psup audit             # 证据和版权
psup doctor            # 本地数据是否可用
psup admin             # 打开本地提示词库管理台
```

Agent 取用只走 `psup`；不要复制 `data/prompts.json`，它会过期。

## 管理台

```sh
psup admin              # 默认 http://127.0.0.1:8788/，自动开浏览器
psup admin --no-open    # 只启动服务
```

管理台只绑定 `127.0.0.1`，可以搜索、按场景筛选、编辑中英正文、场景、作者、来源、证据和权利字段，也可以新建/删除条目。每次保存会先写入 `data/.backups/`，再原子替换 `data/prompts.json`，并同步重算 `meta.json` 的条数和 sha256。

## 便携 Skill

```sh
python3 scripts/build_skill.py
# dist/skynet-prompt.skill
```

这个 zip 的根目录就是 `SKILL.md`，另带 `index.tsv`、`README.md` 和 `prompts/<id>.md`。它只依赖文件读取，不依赖 Python、Node、psup、Docker 或宿主浮窗；宿主解压后把整个目录放进自己的 skill 目录即可。

## TUI 抽屉

在支持输入钩子的 TUI 宿主里输入 `；；`，弹出左中右 1:1:2 的抽屉：

- 左：场景
- 中：条目
- 右：完整中文正文 + 作者/日期/链接 + 原文
- 不设搜索框，按场景目录浏览；`↑↓` 选择，`→` 进条目/正文，正文栏内 `↑↓` 滚动，`Enter` 原样补入，`Esc` 关闭，`⌥Z` 撤销

### opencode

```sh
opencode plugin add "$PWD/adapters/opencode-plugin"
```

在会话里输入 `/p`（仅输入框行首）或按 `Alt+P`（任意光标）：打开 1:1:2 三栏选择器——左场景、中条目、右完整正文；会话中它挂在输入框上方并随输入框高度移动，宽度与输入框对齐；首页则居中显示在输入框上方。选择器不设搜索框，直接按 10 个场景目录浏览；打开期间 `↑↓←→` 由选择器接管，不会落进会话框。`Tab` 切换整个窗体的中/英文（顶部、提示行、栏标题、场景、条目、右栏和补入语言）、`Enter` 补入当前光标处、`Esc` 关闭。没有 `app` slot 的宿主才回退为两段选择。

### DeepSeek Harness

```sh
dsh plugin --profile web add "file:$PWD/adapters/dsh-plugin"
# 重启 dsh web
```

兼容性：DSH Web 已在 Linux 与 Windows 11 验证（0.1.4 + DSH 0.2.2-rc.5）；opencode TUI 当前在 Linux 验证，Windows 原生尚未适配。

输入框工具栏的 prompt 图标，或在光标处输入 `；；`（兼容 `;;`），打开上半屏 1:1:2 浮窗；浮窗宽度与会话框一致、左右对齐，停在会话框上方 8px；收起侧栏、缩放窗口时持续跟随。选择器不设搜索框，按 10 个场景目录浏览；`Tab` 切换整个窗体的中/英文，`Enter` 或双击条目补入当前光标处；`/p` 菜单项也可。顶部计数左侧的弱化入口「管理提示词」会打开浏览器进入本地管理后台，后台未运行时自动启动；选择器每次打开或窗口重新聚焦时从同一个后台读取最新词库，与 Hermes 等 agent 共享数据。图标来自 `prompt.svg`（深灰圆角方块 + 荧光绿双引号）。

### WorkBuddy

```sh
python adapters/workbuddy/build.py        # 安装到 ~/.workbuddy/skills/skynet-prompt/
python adapters/workbuddy/build.py --dry-run
```

WorkBuddy 的会话输入框不暴露第三方插件 slot/keymap/client-inject，走原生 Skill 扩展点。装成用户级 Skill 后，在会话里用 `；；` / `;;` / `/p` 触发，模型按 `SKILL.md` 查询本地文件并原样返回正文；只输入触发器时可用 `show_widget` 渲染三栏选择器。详见 `adapters/workbuddy/README.md`。

想要"按热键弹窗"的手感，可另装桌面悬浮选择器（独立窗口，非 WorkBuddy 内嵌）：

```sh
python -m pip install --user PySide6-Essentials keyboard
python adapters/workbuddy/desktop/install.py    # 静默启动器 + 开机自启
```

在 Agent 会话框敲 `；；`（或任意界面 `Ctrl+Alt+P`）弹出紧凑的三栏选择器（844×524，奥卡姆剃刀式：中栏只留标题、元信息集中在右栏详情），光标默认在左侧分类栏：`↑↓` 在当前栏移动高亮、`→` 进中间提示词栏 / `←` 回分类栏、`Tab` 切中英文、`Enter` 把正文插到输入框光标处（不覆盖已有内容）。`；；` 的两个分号会被低级钩子吞掉、不上屏。`；；` 自动弹窗带焦点上下文判断（`context.py`）：桌面 Agent（WorkBuddy / OpenCode / DeepSeek Harness / Trae / 豆包 / 扣子 / 千问办公等）用进程名精确识别，浏览器网页版 Agent 用标题、地址栏用 UIA 焦点控件排除；txt / Word / Excel / 普通网页不触发。详见 `adapters/workbuddy/desktop/README.md`。

## 数据

`data/prompts.json` 是唯一数据源；`data/meta.json` 记录版本、条数、sha256 和场景统计。

- 75 条 `verbatim`：进入官方包。
- 17 条 `paraphrase`：他人整理，保留在库里。
- 7 条 `unverified`：保留在库里，不进入官方包。

`psup audit` 的 `official_ready=true` 只判断 75 条官方子集；实验内容不阻塞发布。未来新增内容必须带 `source`、`evidence`、`rights`，并按同样三档标注。

## 开发

```sh
python3 scripts/test.py
```

需要一个带 `prompt_toolkit` 的 Python（本仓库 `.venv/`）。

## 许可

代码 MIT；第三方提示词版权归各作者，引用时保留作者、日期和原始链接。
