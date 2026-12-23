# dsh-skynet-prompt

DeepSeek Harness 的提示词选择器：在会话输入框里按场景浏览 106 条带出处的提示词，把中文或英文正文补到光标处；与 Hermes 等 agent 共享同一个本地提示词后台和实时词库，也可以从「管理提示词」进入本地管理后台。

![icon](assets/prompt.svg)

从 npm / 插件市场安装后**不需要另装源码目录**：点击「管理提示词」时插件会启动包内自带的 Python 后台（纯标准库），首次启动会把 106 条初始数据复制到用户自己的数据目录，之后的编辑都保存在那里，升级插件不会覆盖。

## 安装

### 从 DSH 插件市场索引（推荐）

1. Plugins → 实验性插件 → 打开 **Custom plugin indexes**；
2. Discover → **Add index source**，填入：

   ```text
   https://raw.githubusercontent.com/Skynet-Club/skynet-prompt/main/adapters/dsh-plugin/market/index.json  插件市场索引（format 1）
   ```

3. 在卡片上点 **Install**，确认框显示的是 `dsh-skynet-prompt` 的 Git 来源。

### 从 Git 仓库（固定提交）

```sh
dsh plugin --profile desktop add "git+https://github.com/Skynet-Club/skynet-prompt.git#<commit>&path:/adapters/dsh-plugin"
```

### 从本地目录

```sh
dsh plugin --profile desktop add "file:C:/path/to/skynet-prompt/adapters/dsh-plugin"
```

装完刷新页面（客户端插件在页面启动时加载）。

## 使用

| 操作 | 行为 |
|---|---|
| 输入 `；；` 或 `;;` | 打开选择器 |
| `/p` 命令 | 打开选择器 |
| 工具栏 prompt 图标 | 打开选择器 |
| 顶部计数左侧「管理提示词」 | 打开浏览器进入本地管理后台；后台未运行时会自动启动 |

`↑↓` 选择 · `←→` 切栏 · `Tab` 切换中/英文 · `Enter` 或双击条目插入 · `Esc` 关闭。

每次打开选择器会从共用后台读取最新词库，窗口重新获得焦点时也会刷新；后台不可用时回退到内嵌的 106 条快照。DeepSeek Harness 的「管理提示词」与 Hermes 的「管理提示词 / Manage prompts」共用同一个后台，因此任一入口在 http://127.0.0.1:8788/ 保存后，两个选择器重新打开（或回到其窗口）即可看到同一份最新数据。

用户数据目录：

- Windows：`%LOCALAPPDATA%\skynet-prompt\data`
- macOS：`~/Library/Application Support/skynet-prompt/data`
- Linux：`${XDG_DATA_HOME:-~/.local/share}/skynet-prompt/data`

可用环境变量覆盖：`SKYNET_PROMPT_DATA` 指定数据目录；`SKYNET_PROMPT_ROOT` 指定已有的 skynet-prompt 源码目录（此时优先使用该源码目录里的 `psup` 和 `data`，与开发仓库共用数据）。

## 包内容

```text
package.json        包清单、bundle patch、客户端注入声明
cordis.patch.yml    把宿主半边挂进 profile 的 patch
lib/index.js        宿主半边（实时词库代理 + 「管理提示词」入口）
lib/client.js       打包好的 Web 客户端（含 106 条提示词数据）
backend/            随包后台：psup、skynet_prompt(Python) 与初始 data 快照
locale/zh.json      展示元数据（中文）
locale/en.json      展示元数据（英文）
docs/DETAIL.md      插件详情页
assets/prompt.svg   图标
NOTICE              逐条署名与许可
LICENSE             MIT（代码）
```

## 数据与许可

- 内嵌的 106 条构建快照编译进 `lib/client.js`，作为后台不可用时的只读回退；在线数据来自共享后台；`NOTICE` 记录条数、数据 sha256 与逐条许可。
- 25 条明确许可（MIT 15 / CC0-1.0 10）可全文再分发；81 条按短引用 + 署名收录。
- 代码 MIT；被引用的提示词版权归各作者。作者要求即删：删掉对应条目重新发版即可。

## 开发

`src/` 是源码，`lib/` 是构建产物（随仓库提交，安装不需要构建）：

```sh
pnpm add -D tsdown react react-dom
pnpm exec tsdown            # 由 tsdown.config.mjs 产出 lib/index.js + lib/client.js
```

`src/client/index.tsx` 在构建时 `import payload from "../../../../data/prompts.json"`，所以构建需要在完整仓库里跑。改完数据或界面要重新产出 `lib/client.js`。

生成打包后的后台快照、`NOTICE` 与市场索引条目：

```sh
python scripts/build_dsh_backend.py
python scripts/build_market.py
```
