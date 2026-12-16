# Skynet Prompt

A prompt picker for the Hermes Desktop composer. Pick one of 99 sourced prompts
across 9 scenes and insert it at the caret — no searching, no rewriting, no
buttons.

![Skynet Prompt picker](assets/screenshot.png)

## What it does

- **99 prompts, 9 scenes**: Goal, Depth, Breadth, Constraints, Evidence, Check,
  Reader, Execution, Time. Every prompt carries a Chinese (`zh`) and an English
  (`en`) text.
- **Provenance kept**: 75 prompts are verbatim quotes or project text
  (`本人原文` / `项目原文`), 17 are paraphrases (`他人整理`), 7 are unverified
  (`未核实`). Only the 75 verbatim entries are author quotes. Sources include
  Karpathy, Felix Rieseberg, Daniel Miessler / Fabric contributors, 云中江树 /
  LangGPT, DAIR.AI / Elvis Saravia, and prompts.chat CC0 contributors.
- **Insert verbatim**: Enter inserts the `zh` text exactly as stored, at the
  caret, inline. One prompt per action; undo works as usual.

## Using it

- **Open**: type `;;` or `；；` at the end of the composer text (the trigger is
  stripped), press `Ctrl+Alt+P`, or run **Skynet Prompt: insert a prompt from
  the library** from the command palette.
- **Navigate**: `↑`/`↓` picks a scene, `→` enters the prompt list, `↑`/`↓` picks
  a row, `←` returns to the scenes, `Enter` inserts, `Esc` closes and returns
  focus to the composer.
- **Language**: `Tab` toggles the picker between Chinese and English (list,
  detail, column heads, footer and meta labels all follow). The inserted text is
  always the `zh` field.

## Disclosure

- No network calls, no telemetry, no self-updater.
- No file reads or writes, no credential access, no shell.
- Uses only the public Desktop plugin SDK: `host.composer.getDraft`,
  `host.composer.setDraft`, `host.composer.insertText`, `host.composer.focus`,
  `host.notify`, and the `composer.top`, `keybinds` and `palette` registration
  areas.
- A 350 ms `setInterval` reads the composer draft to detect the `;;` / `；；`
  trigger suffix; it calls `setDraft` only when the draft ends with a trigger.
- A `keydown` listener is attached to `window` only while the picker is open.
- No agent tools, hooks, middleware, config schema or environment variables.

## Data

Prompt data is versioned with the plugin (`data/prompts.json` in the parent
repository, inlined into `desktop/plugin.js`). The catalog pin is the trust
boundary: updates arrive only through a new catalog pin.
