# Skynet Prompt — Hermes Desktop plugin

Pick one of 105 sourced prompt-engineering prompts inside the Hermes Desktop
composer and insert it at the caret. The library draws on Andrej Karpathy,
Felix Rieseberg, Anthropic, OpenAI, Daniel Miessler / Fabric, 云中江树 / LangGPT,
DAIR.AI / Elvis Saravia, Lauren Tan and CC0 contributors from prompts.chat —
every entry keeps its author and source link.

![Skynet Prompt picker](assets/screenshot.png)

## What it does

A 1:1:2 panel opens above the composer: **场景类目 / 提示词列表 / 提示词详情**
(Categories / Prompts / Detail). 105 entries in 10 scenes: 加对齐 Align, 加目标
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
- **管理提示词 / Manage prompts** (next to the language pill) opens
  http://127.0.0.1:8788/ in the default browser. If that admin is not running it
  is started first, but only after you set **Skynet Prompt folder** in
  Settings → Plugins (empty by default; nothing is started until it is set).
  Save in the admin once, then reopen either picker's panel (or return focus to
  its open panel) to read the same updated library. The bundled snapshot remains
  available offline.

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

Library version `2026-12-23`: 105 prompts, 10 scenes, 75 `verbatim` (quotable as
the author's own words), 24 `paraphrase` (someone else's organised notes), 6
`unverified` (unconfirmed attribution). The panel only shows body + author +
source; the evidence class and source URL live on each entry (`nature`, `url`)
and in the upstream `data/prompts.json` in this repository. The all-verbatim
official package ships the 75 `verbatim` entries; this plugin keeps all 105.

Version `1.1.1` (2026-12-23) drops one entry, `kp-verify-16`, because it
embedded a machine login and password; nothing else changed.

## Disclosure

The Hermes Desktop side calls the plugin's authenticated, namespaced API
(`ctx.rest`). The gateway adapter in `dashboard/plugin_api.py` reads the
existing admin's `GET /api/export` at a fixed loopback address. Both pickers
use the same source; this adapter does not store or write prompt data.
`POST /admin/ensure` runs only on a user click: it reuses the running admin
or starts the project's existing `psup admin --no-open` directly using the
current Python interpreter (no shell or user-supplied command), with a
minimal environment (Windows/Python variables only — provider keys and other
Hermes environment variables are not passed) and only when the plugin's
**Skynet Prompt folder** setting points at that checkout. The setting is empty
by default and nothing is started until it is set. The shared admin may stay
running after the picker closes; it is separate code that the Hermes plugin
catalog review does not cover, and its own repository is responsible for it.
The button opens the fixed loopback URL through `ctx.os.openExternal`.
The existing draft trigger only reads the draft while the picker is closed;
keyboard navigation is attached only while the picker is open. There is
no telemetry, credential access or external network access.

## License

MIT (see the repository `LICENSE`). Prompt texts remain attributed to their authors
and sources as recorded in `data/prompts.json`.
