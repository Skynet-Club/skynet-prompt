import { Plugin } from "@opencode/plugin/tui"
import { mkdirSync, appendFileSync } from "node:fs"
import { homedir } from "node:os"
import { dirname, join } from "node:path"
import { createSignal } from "solid-js"
import { createPicker } from "./picker.js"
import { renderComposer, renderOverlay, type Category, type Item, type PickerState } from "./panel.tsx"
import { copyToClipboard, psupDoctorHint, resolvePsup, runPsupCached, type PsupRuntime } from "./platform.ts"

const LOG = join(homedir(), ".local", "state", "skynet-prompt", "opencode-plugin.log")

function log(message: string) {
  try {
    mkdirSync(dirname(LOG), { recursive: true })
    appendFileSync(LOG, `${new Date().toISOString()} ${message}\n`)
  } catch {}
}

async function appendToPrompt(context: any, text: string): Promise<boolean> {
  if (!copyToClipboard(text)) return false
  // prompt.paste is asynchronous: it reads the clipboard after dispatch.
  await new Promise((resolve) => setTimeout(resolve, 25))
  try {
    context.keymap?.dispatch?.("prompt.paste")
    return true
  } catch (error) {
    log(`prompt.paste failed: ${String(error)}`)
    return false
  }
}

function loadPickerData(runtime: PsupRuntime): PickerState {
  const categories = runPsupCached<Category[]>(runtime, ["categories"]).filter((row) => row.count > 0)
  const items = runPsupCached<Item[]>(runtime, ["list"])
  return { categories, items }
}

export default Plugin.define({
  id: "skynet.prompt",
  setup(context: any) {
    const runtime = resolvePsup({
      home: typeof context.options?.home === "string" ? context.options.home : undefined,
      bin: typeof context.options?.bin === "string" ? context.options.bin : undefined,
    })
    log(`setup psup=${runtime.label}`)

    const [state, setState] = createSignal<PickerState | null>(null)
    const [open, setOpen] = createSignal(false)
    const [route, setRoute] = createSignal<"home" | "session">("session")

    let disposeComposer: (() => void) | undefined
    let disposeOverlay: (() => void) | undefined
    let composerSlot = false
    let overlaySlot = false
    let previousFocus: any

    const rememberFocus = () => {
      previousFocus = context.renderer?.currentFocusedRenderable
    }
    const restoreFocus = () => {
      try {
        previousFocus?.focus?.()
      } catch {}
      previousFocus = undefined
    }

    const close = () => {
      setOpen(false)
      setState(null)
      restoreFocus()
    }

    const finish = (item: Item, text: string) => {
      const category = state()?.categories.find((row) => row.key === item.cat)
      close()
      setTimeout(() => {
        void appendToPrompt(context, text).then((ok) => {
          if (ok) {
            context.ui.toast.show({
              title: `已补 ${item.id}`,
              message: `${category?.name ?? item.cat} · ${item.zh.slice(0, 40)}`,
              variant: "success",
              duration: 4000,
            })
          } else {
            void context.ui.dialog.alert({
              title: "无法写入输入框",
              message: `自动粘贴失败，请手动复制下面的正文：\n\n${text}`,
            })
          }
        })
      }, 30)
    }

    if (context.ui?.slot) {
      try {
        disposeComposer = context.ui.slot({
          append: "session.composer.top",
          render: () =>
            renderComposer({
              open: open() && route() === "session",
              state: state(),
              onClose: close,
              onPick: finish,
            }),
        })
        composerSlot = true
      } catch (error) {
        log(`composer slot failed ${String(error)}`)
      }
      try {
        disposeOverlay = context.ui.slot({
          append: "app",
          render: () =>
            renderOverlay({
              open: open() && (route() === "home" || !composerSlot),
              state: state(),
              mode: route(),
              onClose: close,
              onPick: finish,
            }),
        })
        overlaySlot = true
      } catch (error) {
        log(`app slot failed ${String(error)}`)
      }
    } else {
      log("slot missing")
    }

    context.keymap.layer(() => ({
      mode: "global" as const,
      priority: 20,
      commands: [
        {
          id: "skynet.prompt.open",
          title: "skynet-prompt：选择提示词（Alt+P）",
          description: "在当前会话输入框上方打开提示词选择器",
          group: "skynet-prompt",
          palette: true,
          bind: "alt+p",
          slash: { name: "p" },
          run: async () => {
            try {
              setRoute(context.ui?.router?.current?.()?.type === "session" ? "session" : "home")
              rememberFocus()
              if (!composerSlot && !overlaySlot) {
                await runDialogPicker(context, runtime)
                return
              }
              setState(loadPickerData(runtime))
              setOpen(true)
            } catch (cause) {
              log(`picker failed: ${String(cause)}`)
              context.ui.toast.show({
                title: "skynet-prompt",
                message: psupDoctorHint(runtime),
                variant: "error",
                duration: 8000,
              })
            }
          },
        },
      ],
    }))

    context.ui.toast.show({
      message: "skynet-prompt 已加载：/p 或 Alt+P（会话输入框上方）",
      variant: "success",
      duration: 3000,
    })

    return () => {
      try {
        disposeComposer?.()
      } catch {}
      try {
        disposeOverlay?.()
      } catch {}
    }
  },
})

async function runDialogPicker(context: any, runtime: PsupRuntime): Promise<void> {
  const openPicker = createPicker({
    psup: (command: string) => runPsupCached<any>(runtime, [command]),
    select: (options: any) => context.ui.dialog.select(options),
    append: (text: string) => appendToPrompt(context, text),
    alert: (options: any) => context.ui.dialog.alert(options),
    toast: (options: any) => context.ui.toast.show(options),
  })
  await openPicker()
}
