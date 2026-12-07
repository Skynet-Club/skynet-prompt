# WorkBuddy 桌面悬浮选择器

WorkBuddy 的会话输入框不开放插件 UI 注入接口，无法像 opencode/DSH 那样在输入框内弹出窗体。本工具是方案 2：**一个独立的桌面悬浮窗**，用全局热键唤起，选中提示词后把**正文直接插入到输入框光标处**。

## 工作流

在 **WorkBuddy 会话框里直接敲 `；；`**（连续两次分号键），或在任意界面按 `Ctrl+Alt+P`：

```
敲 ；； / Ctrl+Alt+P
   → 悬浮三栏窗口置顶弹出，光标默认落在左侧分类栏
   → ↑↓ 在当前栏移动高亮；→ 进入中间提示词栏，← 返回左侧分类栏
   → Tab 切换中文 / 英文
   → 双击条目或按 Enter
   → 该条目的正文插入到输入框光标处（不覆盖已有内容）
   → 直接按回车发送即可
```

注意：

- **进程必须常驻**：`；；` 靠一个常驻进程挂全局键盘钩子监听，进程不在就没有监听者、敲 `；；` 不会弹窗。见下方「进程守护」保证它一直活着。
- **分号被吞掉**：敲 `；；` 时两个分号键被低级键盘钩子拦截、不会上屏，所以正文能干净地插到光标处。若 1.2 秒内只敲了一个分号（不是触发词），该分号会自动补发，正常输入不受影响。
- **补入的是正文**，按当前语言（Tab 切换）取中文或英文，不是 id 或触发词。
- **插入到光标处**：不再全选覆盖，光标前后的文字都保留。
- 自动弹窗**只在 Agent 会话窗口处于前台时生效**（`context.py` 的焦点上下文判断），避免记事本 / 浏览器地址栏 / Word / Excel 里误触。`Ctrl+Alt+P` 则全局可用。

## 触发上下文判断（`context.py`）

`;;` 自动弹窗会先判断当前前台是否 Agent 会话。判断分三层信号，规则集中在 `context.py` 顶部常量区，要加新 Agent 改关键词即可：

| 层级 | 信号 | 能精确判断的场景 |
|---|---|---|
| 1 | 前台进程名 | 桌面 Agent：WorkBuddy / CodeBuddy / OpenCode / DeepSeek Harness / Trae / 豆包 / 扣子 / 千问办公 / Cursor …… |
| 2 | 窗口标题 | 浏览器里的网页版 Agent（豆包/通义千问网页）、终端里跑的 Agent CLI（opencode/claude code） |
| 3 | UIA 焦点控件 | 浏览器里排除「地址栏」（焦点落在地址栏控件时不触发；comtypes 可用时启用，缺失则降级为 1+2） |

**明确排除**（即使标题含 Agent 关键词也不触发）：记事本(txt)、Word、Excel、资源管理器、普通 PowerShell、VS Code 本体。

**诚实说明能力边界**：

- ✅ 桌面 Agent 客户端、txt/Word/Excel 等文档应用 —— 进程名**精确**判断，可靠。
- ⚠️ 浏览器网页版 Agent —— 靠**窗口标题关键词**启发式判断。若某个 Agent 网页标题不含预设关键词，需在 `AGENT_WEB_TITLE_KEYWORDS` 里加；文档页（含 docs/博客/github 等）已设排除规则。
- ⚠️ 浏览器地址栏 —— 用 UIA 焦点控件名称识别（`ADDRESSBAR_NAME_KEYWORDS`）。Chromium 系地址栏名称通常是 "Address and search bar"，若你的浏览器/语言下名称不同，需往该列表补关键词。
- ❌ 无法做到「读输入框内容判断语义」——这是 OS 层没有的能力，只能靠窗口/控件元数据。

调试：在桌面目录运行 `python context.py`，会打印当前前台进程、标题、焦点控件、判定结果与理由。

## 依赖与安装

Python 3.10+（需带 `pythonw.exe`），两个包：

```bash
python -m pip install --user PySide6-Essentials keyboard pywinauto
```

`pywinauto`（自带 comtypes）用于 UIA 焦点控件判断、排除浏览器地址栏。缺失时自动降级为「进程名 + 窗口标题」判断，核心功能仍可用。

一键安装（生成静默启动器 + 注册开机自启）：

```bash
python adapters/workbuddy/desktop/install.py
```

只生成启动器、不要开机自启：

```bash
python adapters/workbuddy/desktop/install.py --no-autostart
```

卸载开机自启：

```bash
python adapters/workbuddy/desktop/install.py --uninstall
```

前置条件：已运行 `python adapters/workbuddy/build.py` 装好 Skill（悬浮窗直接读 Skill 的数据，与会话内同源）。

## 使用

- **唤起**：在 WorkBuddy 会话框敲 `；；`；或任意界面按 `Ctrl+Alt+P`；或点系统托盘图标。托盘右键 → 退出。
- **筛选**：左栏点场景（无搜索框，按 9 个场景浏览）。
- **选择**：↑↓ 在**当前栏**上下移动并高亮；`→` 从左侧分类栏进入中间提示词栏，`←` 返回左侧分类栏（切栏时高亮样式会变亮/变暗，一眼看出光标在哪栏）。中栏双击或 `Enter` 插入正文；`Esc` 关闭。
- **语言**：`Tab` 在中/英文正文间切换，详情栏和插入内容同步变化。
- **移动窗口**：拖动标题栏。

## 多屏定位（跟随会话输入框）

弹窗不再固定在主屏中央，而是跟随触发它的**会话输入框**，与输入框左右对齐：

- **取真实几何**：优先用 UIA 焦点输入框的 `CurrentBoundingRectangle`（`Edit`/`Document` 控件），拿不到才回退到 Win32 `GetWindowRect`（整个窗体）。显示器/工作区仍用 `MonitorFromWindow` + `GetMonitorInfoW`（RDP 下 Qt 可能只枚举到主屏，故不用 `primaryScreen()`）。
- **对齐输入框，而非整个窗体**：agent 窗体常含左侧会话列表，宽度远大于输入框；弹窗宽度 = **输入框宽度**（夹在 `[700px, 工作区宽]` 之间），左右边缘与输入框精确对齐。实测 WorkBuddy：窗体 1440px / x=259，输入框 740px / x=744，弹窗即 740px / x=744。
- **不遮挡**：优先放在输入框正上方（留 8px 间距）；上方不够则退到下方；上下都不够时贴输入框顶部，宁可盖住历史消息区也不遮挡底部输入框。
- **始终在输入框所在屏幕**：即使会话框在屏幕 2、主屏是屏幕 1，弹窗也跟着到屏幕 2，不会跑到主屏。

## 进程守护（watchdog）

`；；` 依赖常驻进程。Windows 开机自启（启动文件夹的 `Skynet-Prompt.vbs`）只在登录时触发一次；RDP 会话里进程被结束后**本次登录不会自动恢复**，敲 `；；` 就没反应。加一个系统级 watchdog 可彻底解决：

```bat
:: 注册计划任务（登录时 + 每 1 分钟检查一次，进程不在自动拉起）
python adapters\workbuddy\desktop\watchdog.py --install

:: 查看状态 / 卸载
python adapters\workbuddy\desktop\watchdog.py --status
python adapters\workbuddy\desktop\watchdog.py --uninstall
```

原理：picker 启动时写 PID 到 `~/.skynet-prompt/picker.pid`；watchdog 用 `tasklist` 按 PID 查存活（RDP 下 `OpenProcess` 会误判，故不用），进程不在就静默拉起。计划任务由 Windows 调度器触发，**不依赖任何 agent、也不受 WorkBuddy 会话生命周期影响**。

> 说明：`--install` 调用 `schtasks` 注册系统计划任务，需要当前环境允许执行 `schtasks.exe`。若被安全策略拦截，手动在「任务计划程序」建一个每 1 分钟运行 `pythonw.exe <路径>\watchdog.py` 的任务即可。

## 数据

`picker.py` 通过 importlib 动态加载 `~/.workbuddy/skills/skynet-prompt/scripts/prompt.py`，复用 `load_index()` / `load_entry()`。不复制数据、不联网。

## 视觉设计（奥卡姆剃刀）

只保留必要的元素：**去掉重复信息、去掉装饰堆砌、缩小尺寸**。

- **尺寸**：窗口 844×524（原 1152×712），单条行高 34px，一屏可浏览更多条目。
- **配色**：低饱和墨绿深色系，靠明度分层（主表面 / 抬升 / hover 三级），青绿 `MINT` 强调、琥珀 `AMBER` 点缀场景计数。
- **三栏**：20:34:46。中栏**只显示标题**——作者、场景、id、verdict 全部集中在右栏详情，不在中栏重复；长标题省略号截断，完整标题在右栏第一行可换行显示。
- **排版**：自定义 `RowDelegate` 绘制单行列表项——圆角选中背景 + 左侧强调竖条，聚焦栏亮色、非聚焦栏暗色。
- **详情**：独立 QLabel 堆叠（完整标题 / id·场景·作者·verdict 一行 / 分隔线 / 正文 14px），无富文本渲染怪异。
- **外壳**：圆角 + 柔和外阴影；顶栏仅作标识与拖动区，底栏一行极简键位提示，不用胶囊堆砌。
- **图标与命名**：托盘 / 窗口 / 任务栏统一用项目原始 SVG（`prompt.svg`，黑底柠檬绿双引号，与 DSH 插件同源），通过 `QSvgRenderer` 渲染 16–256px 多尺寸；应用名统一为 `Skynet-Prompt`（窗口标题、托盘 tooltip、托盘消息、错误框、开机自启项 `Skynet-Prompt.vbs`）。

## 设计取舍

| 项 | 说明 |
|---|---|
| 为什么是独立窗口 | WorkBuddy 输入框无 UI 注入 API，无法内嵌 |
| 为什么补正文而非触发词 | 桌面工具能读本地库全文，直接插正文最直接；会话内 Skill 仍走触发词返回（带出处） |
| 为什么吞掉分号而非退格 | 低级钩子返回 `False` 可阻止按键上屏，比退格干净（曾因输入法退格错位粘成 `kp-think_first-06；`） |
| 为什么去掉搜索框 | 按用户要求改为纯场景浏览，9 个场景足够定位 |
| 为什么用 Qt 托盘 | 用 QSystemTrayIcon，无需额外托盘依赖 |
| 热键冲突 | 改 `picker.py` 顶部 `HOTKEY` 常量后重启即可 |
