/**
 * Host half: the picker lives in the Web client. This entry adds the
 * "manage prompts" entry point that makes sure the local prompt-library admin
 * is running before the browser opens it.
 */
import { spawn, type ChildProcess } from "node:child_process"
import { existsSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { ADMIN_ENSURE_PATH, ADMIN_HEALTH_URL, ADMIN_ORIGIN, LIBRARY_PATH } from "./shared"

export const name = "dsh-skynet-prompt"
export const inject = ["webServer"]

const PACKAGE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const START_TIMEOUT_MS = 12_000
const HEALTH_TIMEOUT_MS = 800

type EnsureResult =
  | { ok: true; url: string }
  | { ok: false; error: string }

const delay = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms))

async function adminHealthy(): Promise<boolean> {
  try {
    const response = await fetch(ADMIN_HEALTH_URL, { signal: AbortSignal.timeout(HEALTH_TIMEOUT_MS) })
    if (!response.ok) return false
    const body = await response.json() as { ok?: unknown }
    return body?.ok === true
  } catch {
    return false
  }
}

/** The admin is installed beside this plugin in a source checkout. */
function backendRoot(): string | undefined {
  const candidates = [
    process.env.SKYNET_PROMPT_ROOT ? path.resolve(process.env.SKYNET_PROMPT_ROOT) : undefined,
    // The full checkout this desktop uses for the admin UI and library data.
    process.platform === "win32" ? "D:\\Programs\\skynet-prompt" : undefined,
    // A linked or source-installed plugin lives at <repo>/adapters/dsh-plugin.
    path.resolve(PACKAGE_DIR, "../.."),
  ]
  for (const candidate of new Set(candidates.filter((value): value is string => Boolean(value)))) {
    if (existsSync(path.join(candidate, "psup")) && existsSync(path.join(candidate, "skynet_prompt", "admin.py"))) {
      return candidate
    }
  }
  return undefined
}

function launchSpec(root: string): { command: string; args: string[] } | undefined {
  if (process.platform === "win32") {
    const launcher = path.join(root, "start-admin.cmd")
    if (existsSync(launcher)) {
      return { command: process.env.ComSpec || "cmd.exe", args: ["/d", "/s", "/c", "start-admin.cmd"] }
    }
  }
  const env = process.env
  const candidates = [
    env.SKYNET_PROMPT_PYTHON,
    path.join(root, ".venv", process.platform === "win32" ? "Scripts" : "bin", process.platform === "win32" ? "python.exe" : "python"),
    process.platform === "win32" && env.LOCALAPPDATA ? path.join(env.LOCALAPPDATA, "Programs", "Python", "Python312", "python.exe") : undefined,
    process.platform === "win32" && env.USERPROFILE
      ? path.join(env.USERPROFILE, ".dsh", "dsh-runtimes", "dsh-primary-runtime", "dependencies", "python", "python.exe")
      : undefined,
    process.platform === "win32" ? "python" : "python3",
  ]
  for (const python of candidates) {
    if (!python) continue
    if (path.isAbsolute(python) && !existsSync(python)) continue
    return { command: python, args: [path.join(root, "psup"), "admin", "--no-open"] }
  }
  return undefined
}

async function startAdmin(): Promise<EnsureResult> {
  const root = backendRoot()
  if (!root) {
    return { ok: false, error: "找不到 skynet-prompt 源码目录（需要 psup 与 skynet_prompt/admin.py）。" }
  }
  const launch = launchSpec(root)
  if (!launch) return { ok: false, error: "找不到可用的 Python 运行环境。" }

  let child: ChildProcess
  try {
    child = spawn(launch.command, launch.args, {
      cwd: root,
      detached: true,
      stdio: "ignore",
      windowsHide: true,
    })
  } catch (error) {
    return { ok: false, error: `启动管理后台失败：${error instanceof Error ? error.message : String(error)}` }
  }
  let exitCode: number | null | undefined
  let spawnError: Error | undefined
  child.once("error", error => { spawnError = error })
  child.once("exit", code => { exitCode = code ?? -1 })
  child.unref()

  const deadline = Date.now() + START_TIMEOUT_MS
  while (Date.now() < deadline) {
    if (await adminHealthy()) return { ok: true, url: ADMIN_ORIGIN }
    if (spawnError) return { ok: false, error: `启动管理后台失败：${spawnError.message}` }
    if (exitCode !== undefined) return { ok: false, error: `管理后台启动失败（退出码 ${exitCode}）。` }
    await delay(250)
  }
  return { ok: false, error: "管理后台启动超时，请稍后重试。" }
}

export function apply(ctx: any): void {
  let starting: Promise<EnsureResult> | undefined
  const ensureAdmin = async (): Promise<EnsureResult> => {
    if (await adminHealthy()) return { ok: true, url: ADMIN_ORIGIN }
    if (!starting) {
      starting = startAdmin().finally(() => { starting = undefined })
    }
    return starting
  }
  const sendJson = (res: any, status: number, payload: unknown): void => {
    res.statusCode = status
    res.setHeader("content-type", "application/json; charset=utf-8")
    res.setHeader("cache-control", "no-store")
    res.end(JSON.stringify(payload))
  }
  ctx.effect(() => ctx.webServer.register({
    kind: "exact",
    path: LIBRARY_PATH,
    auth: "required",
    handler: async (req: any, res: any, peer: any) => {
      if (peer?.principal?.kind !== "owner") {
        sendJson(res, 403, { ok: false, error: "owner access required" })
        return
      }
      if (req.method !== "GET") {
        res.setHeader("allow", "GET")
        sendJson(res, 405, { ok: false, error: "GET required" })
        return
      }
      try {
        const upstream = await fetch(`${ADMIN_ORIGIN}api/export`, {
          redirect: "error", signal: AbortSignal.timeout(2000),
        })
        if (!upstream.ok) throw new Error("admin unavailable")
        const library = await upstream.json() as { items?: unknown[] }
        if (!Array.isArray(library?.items)) throw new Error("invalid library")
        sendJson(res, 200, library)
      } catch {
        sendJson(res, 503, { ok: false, error: "local prompt library unavailable" })
      }
    },
  }), "dsh-skynet-prompt: live library")
  ctx.effect(() => ctx.webServer.register({
    kind: "exact",
    path: ADMIN_ENSURE_PATH,
    auth: "required",
    handler: async (req: any, res: any, peer: any) => {
      if (peer?.principal?.kind !== "owner") {
        sendJson(res, 403, { ok: false, error: "owner access required" })
        return
      }
      if (req.method !== "POST") {
        res.statusCode = 405
        res.setHeader("allow", "POST")
        res.end()
        return
      }
      try {
        const result = await ensureAdmin()
        sendJson(res, result.ok ? 200 : 503, result)
      } catch (error) {
        sendJson(res, 500, { ok: false, error: error instanceof Error ? error.message : String(error) })
      }
    },
  }), "dsh-skynet-prompt: admin entry")
}
