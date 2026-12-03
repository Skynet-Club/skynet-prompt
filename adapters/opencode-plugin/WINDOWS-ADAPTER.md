# OpenCode 适配（Windows + 桌面会话）

本目录的源码已按 Windows 与 OpenCode 2.4.3 调整，并与本机安装的插件保持同步：

安装位置：`~/.config/opencode/skynet-prompt/`（`opencode.json` 里以 `./skynet-prompt` 引入）。

## 与上游的差异

1. **不再通过 `psup` 可执行文件启动**
   Windows 上 `execFileSync("psup.cmd")` 会 `EINVAL`（Node ≥ 18.20 禁止直接 spawn `.cmd`），
   改为直接调用 Python：`python.exe <lib>\psup ...`，环境变量 `PYTHONUTF8=1`、`PYTHONIOENCODING=utf-8`。
   库目录按 `options.home` → `%USERPROFILE%\Documents\skynet\prompt` → `%USERPROFILE%\skynet-prompt` → cwd 解析。

2. **剪贴板**
   TUI 版补入仍走“写剪贴板 + `prompt.paste`”。Windows 用 PowerShell `Set-Clipboard`，
   以 base64 传 UTF-8 正文，避开引号和代码页问题；其它平台保留 `wl-copy` / `xclip` / `pbcopy`。

3. **会话窗体**
   TUI 选择器挂在 `session.composer.top`，宽度取输入框实测宽度（`onSizeChange`），
   不再用“终端宽度 − 46”估算；首页仍用 `app` 浮层。

4. **三栏交互**
   `←→` 可在场景/条目/正文三栏间移动，正文按单元格宽度换行并支持 `↑↓` 滚动，`Tab` 切换整窗中/英。

5. **桌面版**
   OpenCode Desktop 只读 `opencode.json(c)`，且需要预构建的 `./gui-experimental` CJS。
   桌面选择器在 `~/.config/opencode/skynet-prompt/`：`/p` 打开一个**非模态浮层**，
   位置直接量测 `[data-component="composer"]` 的 `getBoundingClientRect()`，
   贴在输入框上方 8px、与输入框同宽；高度默认 320px，可用 `options.height` 或 `Ctrl+↑/↓` 调整。
   `Enter` 通过 `screen.composer.insert()` 插入光标处；数据由 server 部分的 RPC 调 `psup` 提供。
