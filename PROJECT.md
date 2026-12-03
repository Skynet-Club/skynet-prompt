# Skynet Prompt / skynet-prompt

- 仓库目录：`skynet-prompt`
- 当前版本：见 skynet_prompt/__init__.py
- 当前提交：以 `git log -1` 为准（分支 `main`）
- 工作树状态：干净
- 迁移包生成日期：2026-12-03

## 这是什么

给 AI Agent 会话框补一条提示词：本地、只读、带出处。99 条提示词、9 个场景、zh/en、选择器和适配器。

## 技术栈

Python 3；`psup` CLI、选择器/抽屉、catalog JSON；Node/编辑器适配器；pytest 测试。

## 代码入口

- `psup`: CLI 入口
- `skynet_prompt/`: catalog、menu、drawer、admin
- `data/prompts.json` + `data/meta.json`: 提示词数据
- `adapters/`: 编辑器/Agent 适配器
- `tests/`: CLI、catalog、drawer、admin、skill package
- `scripts/build_skill.py`

## 构建与测试

```bat
py -3 -m pytest
py -3 psup selftest
py -3 psup list
```

## 文档索引

- `README.md`：产品说明、安装、数据来源
- `AGENTS.md`：开发约束
- `data/prompts.json`：99 条提示词与出处
- `tests/`：测试
- `adapters/`：集成示例

## 当前上下文

- `git-history.bundle` 保留完整 git 历史；工作树源码是当前实际状态。
- 迁移包没有带 `target/`、`dist/`、`.venv/`、运行时数据库/密钥；第一次构建前按 README/MANUAL 生成本地配置。
- 详细 Windows 风险见同目录 `WINDOWS-MIGRATION.md`；未提交源码见 `WORKTREE*.patch`（如有）。

- `ENVIRONMENT.md`：自动扫描的环境变量清单
- `.github/workflows/windows-ci.yml`：Windows CI 基线
