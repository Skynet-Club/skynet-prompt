import { execFileSync } from "node:child_process"
import { existsSync } from "node:fs"
import { homedir } from "node:os"
import { dirname, join } from "node:path"

const isWin = process.platform === "win32"

export interface PsupRuntime {
  command: string
  baseArgs: string[]
  home: string
  label: string
}

export interface PsupOptions {
  /** Library root that contains the `psup` script. */
  home?: string
  /** Explicit executable that already speaks the psup CLI. */
  bin?: string
}

function firstExisting(paths: Array<string | undefined>): string | undefined {
  for (const path of paths) {
    if (path && existsSync(path)) return path
  }
  return undefined
}

function libraryRoots(): string[] {
  const roots: string[] = []
  if (process.env.SKYNET_PROMPT_HOME) roots.push(process.env.SKYNET_PROMPT_HOME)
  roots.push(join(homedir(), "Documents", "skynet", "prompt"))
  roots.push(join(homedir(), "skynet-prompt"))
  roots.push(process.cwd())
  return roots
}

function pythonCommand(): string {
  const local = process.env.LOCALAPPDATA ?? ""
  const installed = firstExisting([
    join(local, "Programs", "Python", "Python312", "python.exe"),
    join(local, "Programs", "Python", "Python313", "python.exe"),
    join(local, "Programs", "Python", "Python311", "python.exe"),
  ])
  return installed ?? "python.exe"
}

function powershellCommand(): string {
  const root = process.env.SystemRoot ?? "C:\\Windows"
  const full = join(root, "System32", "WindowsPowerShell", "v1.0", "powershell.exe")
  return existsSync(full) ? full : "powershell.exe"
}

export function resolvePsup(options: PsupOptions = {}): PsupRuntime {
  const bin = options.bin ?? process.env.SKYNET_PROMPT_BIN
  if (bin) {
    return { command: bin, baseArgs: [], home: dirname(bin), label: bin }
  }

  const script = firstExisting(libraryRoots().map((root) => join(root, "psup")))
  const home = options.home ?? (script ? dirname(script) : libraryRoots()[0])
  const target = script ?? join(home, "psup")

  if (isWin) {
    // Windows cannot spawn psup.cmd with execFileSync (EINVAL on Node >= 18.20),
    // so drive the Python entrypoint directly, exactly like psup.cmd does.
    const python = pythonCommand()
    return { command: python, baseArgs: [target], home, label: `${python} ${target}` }
  }

  if (script) return { command: script, baseArgs: [], home, label: script }
  return { command: "psup", baseArgs: [], home, label: "psup" }
}

export function runPsup<T>(runtime: PsupRuntime, args: string[]): T {
  const argv = [...runtime.baseArgs, ...args]
  if (!argv.includes("--json")) argv.push("--json")
  const output = execFileSync(runtime.command, argv, {
    encoding: "utf8",
    timeout: 20_000,
    maxBuffer: 8 * 1024 * 1024,
    windowsHide: true,
    env: {
      ...process.env,
      PYTHONUTF8: "1",
      PYTHONIOENCODING: "utf-8",
    },
  })
  return JSON.parse(output) as T
}

export interface PsupCacheEntry<T> {
  at: number
  value: T
}

const cache = new Map<string, PsupCacheEntry<unknown>>()
const CACHE_TTL = 30_000

/** psup data is read-only; keep a short cache so opening the picker feels instant. */
export function runPsupCached<T>(runtime: PsupRuntime, args: string[]): T {
  const key = `${runtime.label}\u0000${args.join("\u0000")}`
  const hit = cache.get(key)
  if (hit && Date.now() - hit.at < CACHE_TTL) return hit.value as T
  const value = runPsup<T>(runtime, args)
  cache.set(key, { at: Date.now(), value })
  return value
}

export function invalidatePsupCache(): void {
  cache.clear()
}

function copyWith(command: string, args: string[], text: string): boolean {
  try {
    execFileSync(command, args, {
      input: text,
      stdio: ["pipe", "ignore", "ignore"],
      timeout: 15_000,
      windowsHide: true,
      env: { ...process.env, PYTHONUTF8: "1" },
    })
    return true
  } catch {
    return false
  }
}

/**
 * Writes the text to the OS clipboard so the host's own "prompt.paste"
 * command can insert it at the cursor. Windows goes through PowerShell with
 * a base64 payload, which is immune to quoting and code page issues.
 */
export function copyToClipboard(text: string): boolean {
  if (isWin) {
    const payload = Buffer.from(text, "utf8").toString("base64")
    const script =
      "$ErrorActionPreference='Stop';" +
      `Set-Clipboard -Value ([Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('${payload}')))`
    if (copyWith(powershellCommand(), ["-NoProfile", "-NonInteractive", "-STA", "-Command", script], "")) {
      return true
    }
  }
  const attempts: Array<[string, string[]]> = [
    ["wl-copy", ["--paste-once"]],
    ["xclip", ["-selection", "clipboard", "-loops", "1"]],
    ["pbcopy", []],
  ]
  for (const [command, args] of attempts) {
    if (copyWith(command, args, text)) return true
  }
  return false
}

export function psupDoctorHint(runtime: PsupRuntime): string {
  if (isWin) {
    return [
      `找不到可用的 psup（尝试：${runtime.label}）。`,
      "",
      "请确认已安装 Python 并装好依赖：",
      "  python -m pip install --user prompt_toolkit rich",
      "然后在库目录运行：",
      "  .\\psup.cmd selftest",
    ].join("\n")
  }
  return `找不到可用的 psup（尝试：${runtime.label}）。请先安装 psup 并运行 psup selftest。`
}
