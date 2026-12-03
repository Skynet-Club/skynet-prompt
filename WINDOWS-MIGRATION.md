# Skynet Prompt — Windows 迁移

## 结论

**最容易迁移的项目。**

已有基础：`psup` 已经处理 Windows UTF-8 输出（提交 `9b3a2ed`）。

**主要工作**：
1. 用 Windows Python 3.11+ 跑 pytest 和 `psup selftest`，确认中文/emoji/宽字符在 Windows Terminal、PowerShell、cmd 都不乱码。
2. `psup` 是 Python 脚本；Linux 用符号链接安装，Windows 提供 `psup.cmd` 或 `py -m skynet_prompt` 包装。
3. 检查选择器的 ANSI/键盘输入在 Windows Terminal 的行为；必要时用 `colorama`/Windows Console API。
4. 适配器里的 POSIX shell 假设改成 PowerShell/cmd 或提供两套。
5. 路径大小写、空格、中文用户名、长路径。
6. 打包 zip/ wheel；不要把 `dist/` 或 `.venv/` 带进发布。

**验收**：Windows 干净机器上 `py -3 psup selftest` 通过；选择器可用；中文正文和出处完整；适配器至少一个真实 Agent 能用。

## 通用前提

先读顶层 `WINDOWS-MIGRATION.md` 和 `RESTORE.md`。所有项目共同要处理：
路径/编码、PTY/进程、Unix socket/服务化、托盘、安装包与代码签名、Windows CI。

## 本项目的验收

- 干净 Windows 机器按 `PROJECT.md` 能构建；
- 原有测试通过，或明确列出 `#[cfg(windows)]` 跳过项；
- 至少一个真实任务端到端可用；
- 安装/卸载/升级不破坏用户数据；
- 不把 token、数据库、用户配置带进安装包。
