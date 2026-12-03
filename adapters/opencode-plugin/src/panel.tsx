/** @jsxImportSource @opentui/solid */
import { For, Show, createEffect, createMemo, createSignal, onMount } from "solid-js"
import { usePlugin } from "@opencode/plugin/tui"
import { useKeyboard, useTerminalDimensions } from "@opentui/solid"
import type { BoxRenderable } from "@opentui/core"

export const PANEL_NAME = "skynet-prompt.picker"

// 军旅绿：深橄榄底、苔绿选中、浅橄榄字
const MIL = {
  bg: "#0c1109",
  panel: "#131a0f",
  border: "#3b4a2e",
  borderFocus: "#8fb35e",
  title: "#b2c98a",
  titleFocus: "#d7e8ae",
  titleMuted: "#77865f",
  text: "#c9d5b7",
  muted: "#839170",
  accent: "#a8c878",
  selectBg: "#4e6630",
  selectFg: "#f4f8e9",
  selectDimBg: "#2a351d",
  selectDimFg: "#b9c7a5",
  link: "#8fb39c",
} as const

const BOLD = 1 // TextAttributes.BOLD; 不在运行时导入 @opentui/core

export interface Category {
  key: string
  name: string
  en?: string
  count: number
}

export interface Item {
  id: string
  cat: string
  zh: string
  en?: string
  excerpt?: boolean
  author: string
  date: string
  url: string
}

export interface PickerState {
  categories: Category[]
  items: Item[]
}

const CATEGORY_EN: Record<string, string> = {
  goal: "Goal",
  depth: "Depth",
  breadth: "Breadth",
  constraint: "Constraints",
  evidence: "Evidence",
  check: "Check",
  reader: "Reader",
  execution: "Execution",
  time: "Time",
}

function categoryLabel(row: Category, lang: "zh" | "en"): string {
  return lang === "en" ? row.en ?? CATEGORY_EN[row.key] ?? row.key.replace(/_/g, " ") : row.name
}

export function cells(text: string): number {
  let width = 0
  for (const char of text) width += (char.codePointAt(0) ?? 0) > 0xff ? 2 : 1
  return width
}

export function clip(text: string, width: number): string {
  const value = text.replace(/\s+/g, " ").trim()
  if (cells(value) <= width) return value
  let out = ""
  for (const char of value) {
    if (cells(out + char) > width - 1) break
    out += char
  }
  return out + "…"
}

export function pad(text: string, width: number): string {
  return text + " ".repeat(Math.max(0, width - cells(text)))
}

/** Cell-aware wrap so CJK text and links stay inside the detail column. */
export function wrap(text: string, width: number): string[] {
  const limit = Math.max(4, width)
  const lines: string[] = []
  for (const raw of String(text ?? "").split("\n")) {
    const line = raw.trim()
    if (!line) {
      lines.push("")
      continue
    }
    let current = ""
    for (const char of line) {
      if (cells(current + char) > limit) {
        lines.push(current)
        current = char === " " ? "" : char
      } else {
        current += char
      }
    }
    if (current) lines.push(current)
  }
  return lines
}

export interface PickerPanelProps {
  state: PickerState
  width: number
  height: number
  flush?: boolean
  onClose: () => void
  onPick: (item: Item, text: string) => void
}

export function PickerPanel(props: PickerPanelProps) {
  const [catIndex, setCatIndex] = createSignal(0)
  const [itemIndex, setItemIndex] = createSignal(0)
  const [focus, setFocus] = createSignal<"cats" | "items" | "body">("cats")
  const [lang, setLang] = createSignal<"zh" | "en">("zh")
  const [scroll, setScroll] = createSignal(0)
  const [bodyWidth, setBodyWidth] = createSignal(0)
  const plugin = usePlugin() as any

  const promptText = (item: Item) => (lang() === "en" ? item.en || item.zh : item.zh)
  const t = (zh: string, en: string) => (lang() === "en" ? en : zh)

  const selectedCategory = createMemo(() => props.state.categories[catIndex()])
  const rows = createMemo(() => {
    const key = selectedCategory()?.key
    return props.state.items.filter((item) => key === undefined || item.cat === key)
  })
  const current = createMemo(() => rows()[Math.min(itemIndex(), Math.max(rows().length - 1, 0))])
  const listHeight = createMemo(() => Math.max(3, props.height - 4))
  const viewStart = createMemo(() => {
    const max = listHeight()
    return Math.max(0, Math.min(itemIndex() - Math.floor(max / 2), Math.max(rows().length - max, 0)))
  })
  const viewRows = createMemo(() => rows().slice(viewStart(), viewStart() + listHeight()))
  const rowWidth = createMemo(() => Math.max(8, Math.floor((Math.max(30, props.width) - 4) / 4) - 2))
  const bodyLines = createMemo(() => {
    const item = current()
    if (!item) return []
    const width = Math.max(8, (bodyWidth() || Math.floor(Math.max(60, props.width) / 2)) - 2)
    const lines = wrap(promptText(item), width)
    lines.push("")
    lines.push(`${t("作者", "Author")}  ${item.author} · ${item.date}`)
    lines.push(...wrap(`${t("链接", "Link")}  ${item.url}`, width))
    return lines
  })
  const bodyRows = createMemo(() => Math.max(3, props.height - 4))
  const maxScroll = createMemo(() => Math.max(0, bodyLines().length - bodyRows()))
  const bodyView = createMemo(() => bodyLines().slice(scroll(), scroll() + bodyRows()))
  const headerText = createMemo(() =>
    lang() === "en"
      ? `Prompt picker · ${props.state.items.length} items / ${props.state.categories.length} scenes`
      : `提示词补充 · ${props.state.items.length} 条 / ${props.state.categories.length} 场景`,
  )
  const hintText = createMemo(() =>
    lang() === "en"
      ? "↑↓ Select · ←→ Columns · Tab: 中/En · Enter insert · Esc close"
      : "↑↓ 选择 · ←→ 切栏 · Tab： 中/En · Enter 补入 · Esc 关闭",
  )
  const leftTitle = createMemo(() => {
    const base = t("场景", "Scenes")
    return focus() === "cats" ? `▸ ${base}` : base
  })
  const midTitle = createMemo(() => {
    const base = t("条目", "Items")
    return focus() === "items" ? `▸ ${base}` : base
  })
  const rightTitle = createMemo(() => {
    if (lang() === "zh") return current()?.excerpt ? "完整提示词 · 节选" : "完整提示词"
    return current()?.excerpt ? "Full prompt · excerpt" : "Full prompt"
  })

  const resetScroll = () => setScroll(0)
  const moveVertical = (delta: number) => {
    if (focus() === "cats") {
      setCatIndex((value) => Math.min(Math.max(value + delta, 0), props.state.categories.length - 1))
      setItemIndex(0)
      resetScroll()
    } else if (focus() === "items") {
      setItemIndex((value) => Math.min(Math.max(value + delta, 0), Math.max(rows().length - 1, 0)))
      resetScroll()
    } else {
      setScroll((value) => Math.min(Math.max(value + delta, 0), maxScroll()))
    }
  }
  const moveLeft = () => {
    if (focus() === "body") setFocus("items")
    else if (focus() === "items") setFocus("cats")
  }
  const moveRight = () => {
    if (focus() === "cats") setFocus("items")
    else if (focus() === "items") setFocus("body")
  }

  // The composer keeps the arrow keys in its own scope; claim them at a higher
  // keymap priority while the picker is mounted.
  plugin.keymap.layer(() => ({
    mode: "global",
    priority: 1000,
    commands: [
      { id: "skynet.prompt.up", bind: "up", run: () => moveVertical(-1) },
      { id: "skynet.prompt.down", bind: "down", run: () => moveVertical(1) },
      { id: "skynet.prompt.left", bind: "left", run: moveLeft },
      { id: "skynet.prompt.right", bind: "right", run: moveRight },
    ],
  }))

  useKeyboard((key: any) => {
    const handled = () => {
      key.preventDefault?.()
      key.stopPropagation?.()
    }
    const name = key?.name
    if (name === "tab") {
      handled()
      setLang((value) => (value === "zh" ? "en" : "zh"))
      return
    }
    if (name === "escape") {
      handled()
      props.onClose()
      return
    }
    if (name === "return") {
      handled()
      if (focus() === "cats") setFocus("items")
      else if (current()) props.onPick(current()!, promptText(current()!))
      return
    }
    if (name === "up" || name === "down") {
      handled()
      moveVertical(name === "up" ? -1 : 1)
      return
    }
    if (name === "left") {
      handled()
      moveLeft()
      return
    }
    if (name === "right") {
      handled()
      moveRight()
      return
    }
    if (name === "pageup" || name === "pagedown") {
      handled()
      moveVertical(name === "pageup" ? -Math.max(3, bodyRows() - 2) : Math.max(3, bodyRows() - 2))
    }
  })

  // Opening a new item always starts the detail column at the top.
  createEffect(() => {
    current()
    resetScroll()
  })

  let bodyBox: BoxRenderable | undefined
  const measureBody = () => setBodyWidth(bodyBox?.width ?? 0)

  return (
    <box
      flexDirection="column"
      flexGrow={1}
      paddingTop={0}
      paddingBottom={0}
      paddingLeft={props.flush ? 0 : 1}
      paddingRight={props.flush ? 0 : 1}
      backgroundColor={MIL.bg}
    >
      <text fg={MIL.accent}>{headerText()}</text>
      <text fg={MIL.muted}>{hintText()}</text>
      <box flexDirection="row" flexGrow={1} gap={1}>
        <box
          flexGrow={1}
          flexBasis={0}
          flexDirection="column"
          border
          borderStyle="single"
          title={leftTitle()}
          backgroundColor={MIL.panel}
          borderColor={focus() === "cats" ? MIL.borderFocus : MIL.border}
          titleColor={focus() === "cats" ? MIL.titleFocus : MIL.titleMuted}
        >
          <For each={props.state.categories}>
            {(row, index) => {
              const selected = () => index() === catIndex()
              const active = () => selected() && focus() === "cats"
              const label = () => {
                const raw = `${selected() ? "▸" : " "} ${categoryLabel(row, lang())}  ${row.count}`
                return selected() ? pad(raw, rowWidth()) : raw
              }
              return (
                <text
                  bg={active() ? MIL.selectBg : selected() ? MIL.selectDimBg : MIL.panel}
                  fg={active() ? MIL.selectFg : selected() ? MIL.selectDimFg : MIL.text}
                  attributes={active() ? BOLD : 0}
                >
                  {label()}
                </text>
              )
            }}
          </For>
        </box>
        <box
          flexGrow={1}
          flexBasis={0}
          flexDirection="column"
          border
          borderStyle="single"
          title={midTitle()}
          backgroundColor={MIL.panel}
          borderColor={focus() === "items" ? MIL.borderFocus : MIL.border}
          titleColor={focus() === "items" ? MIL.titleFocus : MIL.titleMuted}
        >
          <For each={viewRows()}>
            {(item, index) => {
              const selected = () => viewStart() + index() === itemIndex()
              const active = () => selected() && focus() === "items"
              const label = () => {
                const raw = `${selected() ? "▸" : " "} ${clip(promptText(item), rowWidth() - 2)}`
                return selected() ? pad(raw, rowWidth()) : raw
              }
              return (
                <text
                  bg={active() ? MIL.selectBg : selected() ? MIL.selectDimBg : MIL.panel}
                  fg={active() ? MIL.selectFg : selected() ? MIL.selectDimFg : MIL.text}
                  attributes={active() ? BOLD : 0}
                >
                  {label()}
                </text>
              )
            }}
          </For>
        </box>
        <box
          ref={(el: BoxRenderable) => {
            bodyBox = el
          }}
          flexGrow={2}
          flexBasis={0}
          flexDirection="column"
          border
          borderStyle="single"
          title={rightTitle()}
          backgroundColor={MIL.panel}
          borderColor={focus() === "body" ? MIL.borderFocus : MIL.border}
          titleColor={focus() === "body" ? MIL.titleFocus : MIL.title}
          onSizeChange={measureBody}
        >
          <Show when={current()}>
            <For each={bodyView()}>{(line) => <text fg={MIL.text}>{line || " "}</text>}</For>
            <Show when={maxScroll() > 0}>
              <text fg={MIL.titleMuted}>
                {`${Math.min(scroll() + bodyRows(), bodyLines().length)}/${bodyLines().length}${focus() === "body" ? " · ↑↓ 滚动" : ""}`}
              </text>
            </Show>
          </Show>
        </box>
      </box>
    </box>
  )
}

function sessionHeight(terminalHeight: number): number {
  const height = Math.max(20, terminalHeight)
  return Math.max(14, Math.min(30, Math.floor(height * 0.55)))
}

function sessionWidth(terminalWidth: number): number {
  return Math.max(40, terminalWidth - 50)
}

/**
 * Docked picker: rendered inside the session composer's own top slot, so it
 * spans exactly the width of the input box and sits directly above it.
 */
export function PickerComposer(props: {
  open: boolean
  state: PickerState | null
  onClose: () => void
  onPick: (item: Item, text: string) => void
}) {
  const dimensions = useTerminalDimensions()
  const [width, setWidth] = createSignal(0)
  const height = () => sessionHeight(dimensions().height)
  let box: BoxRenderable | undefined
  const measure = () => setWidth(box?.width ?? 0)
  onMount(() => {
    measure()
    box?.focus?.()
  })
  return (
    <Show when={props.open && props.state !== null}>
      <box
        ref={(el: BoxRenderable) => {
          box = el
        }}
        focusable
        width="100%"
        height={height()}
        backgroundColor={MIL.bg}
        onSizeChange={measure}
      >
        <PickerPanel
          state={props.state!}
          width={width() || sessionWidth(dimensions().width)}
          height={height()}
          flush
          onClose={props.onClose}
          onPick={props.onPick}
        />
      </box>
    </Show>
  )
}

/**
 * Home fallback: the home screen has no session composer, so float the picker
 * above the centered home prompt.
 */
export function PickerOverlay(props: {
  open: boolean
  state: PickerState | null
  mode: "home" | "session"
  onClose: () => void
  onPick: (item: Item, text: string) => void
}) {
  const dimensions = useTerminalDimensions()
  const terminalWidth = () => Math.max(40, dimensions().width)
  const width = () => Math.max(40, Math.min(78, terminalWidth() - 8))
  const frameWidth = () => width() + 2
  const height = () => sessionHeight(dimensions().height)
  const left = () => Math.max(0, Math.floor((terminalWidth() - frameWidth()) / 2))
  const top = () => Math.max(2, Math.floor((dimensions().height - height()) / 2) - 4)
  let box: BoxRenderable | undefined
  onMount(() => box?.focus?.())
  return (
    <Show when={props.open && props.state !== null}>
      <box
        ref={(el: BoxRenderable) => {
          box = el
        }}
        focusable
        position="absolute"
        top={top()}
        left={left()}
        width={frameWidth()}
        height={height()}
        zIndex={1000}
        backgroundColor={MIL.bg}
      >
        <PickerPanel
          state={props.state!}
          width={width()}
          height={height()}
          onClose={props.onClose}
          onPick={props.onPick}
        />
      </box>
    </Show>
  )
}

export function renderComposer(props: Parameters<typeof PickerComposer>[0]) {
  return <PickerComposer {...props} />
}

export function renderOverlay(props: Parameters<typeof PickerOverlay>[0]) {
  return <PickerOverlay {...props} />
}
