# Skynet Prompt — Hermes Desktop plugin

Pick one of 106 sourced prompt-engineering prompts inside the Hermes Desktop
composer and insert it at the caret. The library draws on Andrej Karpathy,
Felix Rieseberg, Anthropic, OpenAI, Daniel Miessler / Fabric, 云中江树 / LangGPT,
DAIR.AI / Elvis Saravia, Lauren Tan and CC0 contributors from prompts.chat —
every entry keeps its author and source link.

![Skynet Prompt picker](assets/screenshot.png)

## What it does

A 1:1:2 panel opens above the composer: **场景类目 / 提示词列表 / 提示词详情**
(Categories / Prompts / Detail). 106 entries in 10 scenes: 加对齐 Align, 加目标
Goal, 加深度 Depth, 加广度 Breadth, 加约束 Constraints, 加证据 Evidence, 加检验
Check, 加读者 Reader, 加执行 Execution, 加时间 Time.

- Type `；；` or `;;` at the end of the draft, press `Ctrl+Alt+P`, or run
  **Skynet Prompt: insert a prompt from the library (从提示词库插入一条)** from
  the command palette.
- `↑↓` picks a scene; `→` moves into the prompt list; `↑↓` picks a prompt; `←` back to
  scenes; `Tab` toggles the whole panel between 中文 and English (category list,
  column heads, prompt list, detail text, footer and meta labels); `Enter`
  inserts; `Esc` closes and returns focus to the composer. The panel starts in
  Chinese on a Chinese-locale host and in English everywhere else.
- Inserted text is always the `zh` field verbatim, inline at the caret, no blank line.
  The insertion toast names the scene and the inserted prompt (in the panel's
  current language). Undo works as usual.
- The **管理提示词 / Manage prompts** button (next to the language pill) starts
  the local prompt-library admin (http://127.0.0.1:8788/) if it is not running —
  through the Python half's `/skynet-admin` slash command — and opens it in the
  default browser. If the backend cannot be started it reveals `start-admin.cmd`
  in Explorer so you can launch it manually.

## Install

From the Hermes Marketplace / plugin catalog:

```bash
hermes plugins install skynet-prompt
```

Then enable it in Hermes Desktop → Settings → Plugins (a package's desktop half is
opt-in until you flip its switch).

Local development: copy this directory to `~/.hermes/plugins/skynet-prompt/`
(`plugin.yaml` + `desktop/plugin.js`). The desktop app hot-reloads saves.

## Data and evidence

Library version `2026-12-17`: 106 prompts, 10 scenes, 75 `verbatim` (quotable as
the author's own words), 24 `paraphrase` (someone else's organised notes), 7
`unverified` (unconfirmed attribution). The panel only shows body + author +
source; the evidence class and source URL live on each entry (`nature`, `url`)
and in the upstream `data/prompts.json` in this repository. The all-verbatim
official package ships the 75 `verbatim` entries; this plugin keeps all 106.

## Disclosure

Desktop half (`desktop/plugin.js`) plus a small Python half (`__init__.py`).
The desktop half does not read or write files, store credentials, send
telemetry, or self-update; it uses only the Hermes Desktop plugin SDK:
`ctx.register` (composer panel, keybind, palette entry),
`host.composer.getDraft/setDraft/insertText/focus`, `host.notify`, the OS door
(`ctx.os.openExternal` to open the admin, `ctx.os.revealPath` to reveal its
launcher), and a 350 ms `ctx.setInterval` poll of the composer draft to catch
the `；；` / `;;` sentinel. The "manage prompts" button performs a best-effort
`no-cors` reachability probe of the local admin and, when it is down, asks the
Python half to start it via `host.request('slash.exec', '/skynet-admin')`.

The Python half registers the `/skynet-admin` slash command and, when the admin
is not healthy, spawns `psup admin --no-open` (Windows: `start-admin.cmd`) as a
detached, hidden child with stdin/stdout/stderr discarded — shell access
disclosed here. It does not read or write prompt data itself and makes no
network requests beyond a loopback health check of http://127.0.0.1:8788/api/health.
It expects the skynet-prompt checkout at `D:\Programs\skynet-prompt` (the same
path the desktop half and `start-admin.cmd` use). The prompt data is inlined in
`desktop/plugin.js`; no background process survives the plugin being unloaded
(the admin is the user's own detached process, not owned by the plugin), and the
draft-poll timer only runs while the plugin is enabled. No agent tools, hooks,
middleware, config schema or environment variables are declared.

## License

MIT (see the repository `LICENSE`). Prompt texts remain attributed to their authors
and sources as recorded in `data/prompts.json`.
