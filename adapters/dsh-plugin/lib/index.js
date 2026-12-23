import { spawn } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
// src/shared.ts
/** Shared between the Host entry and the Web client. */
const ADMIN_ORIGIN = "http://127.0.0.1:8788/";
const ADMIN_HEALTH_URL = `${ADMIN_ORIGIN}api/health`;
const ADMIN_ENSURE_PATH = "/skynet-prompt/admin/ensure";
const LIBRARY_PATH = "/skynet-prompt/library";
// src/index.ts
/**
* Host half: the picker lives in the Web client. This entry adds the
* "manage prompts" entry point that makes sure the local prompt-library admin
* is running before the browser opens it.
*/
const name = "dsh-skynet-prompt";
const inject = ["webServer"];
const PACKAGE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BUNDLED_BACKEND_DIR = path.join(PACKAGE_DIR, "backend");
const START_TIMEOUT_MS = 12e3;
const HEALTH_TIMEOUT_MS = 800;
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function adminHealthy() {
	try {
		const response = await fetch(ADMIN_HEALTH_URL, { signal: AbortSignal.timeout(HEALTH_TIMEOUT_MS) });
		if (!response.ok) return false;
		return (await response.json())?.ok === true;
	} catch {
		return false;
	}
}
const samePath = (a, b) => process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b;
/** Prefer a configured/source checkout, then fall back to the backend shipped in the npm package. */
function backendRoot() {
	const candidates = [
		process.env.SKYNET_PROMPT_ROOT ? path.resolve(process.env.SKYNET_PROMPT_ROOT) : void 0,
		process.platform === "win32" ? "D:\\Programs\\skynet-prompt" : void 0,
		path.resolve(PACKAGE_DIR, "../.."),
		BUNDLED_BACKEND_DIR
	];
	for (const candidate of new Set(candidates.filter((value) => Boolean(value)))) if (existsSync(path.join(candidate, "psup")) && existsSync(path.join(candidate, "skynet_prompt", "admin.py"))) return candidate;
}
/** Where the packaged admin keeps user edits between plugin updates. */
function bundledDataDir() {
	if (process.env.SKYNET_PROMPT_DATA) return path.resolve(process.env.SKYNET_PROMPT_DATA);
	if (process.platform === "win32") {
		const base = process.env.LOCALAPPDATA || path.join(homedir(), "AppData", "Local");
		return path.join(base, "skynet-prompt", "data");
	}
	if (process.platform === "darwin") return path.join(homedir(), "Library", "Application Support", "skynet-prompt", "data");
	return path.join(process.env.XDG_DATA_HOME || path.join(homedir(), ".local", "share"), "skynet-prompt", "data");
}
/**
* Seed the user-owned data directory on first use. Existing data is never
* overwritten, so prompts added/edited from any agent survive plugin updates.
*/
function prepareDataDir(root) {
	if (!samePath(root, BUNDLED_BACKEND_DIR)) return void 0;
	const dataDir = bundledDataDir();
	const prompts = path.join(dataDir, "prompts.json");
	const meta = path.join(dataDir, "meta.json");
	if (!existsSync(prompts) && !existsSync(meta)) {
		mkdirSync(dataDir, { recursive: true });
		copyFileSync(path.join(root, "data", "prompts.json"), prompts);
		copyFileSync(path.join(root, "data", "meta.json"), meta);
	}
	return dataDir;
}
function launchSpec(root) {
	if (process.platform === "win32") {
		const launcher = path.join(root, "start-admin.cmd");
		if (existsSync(launcher)) return {
			command: process.env.ComSpec || "cmd.exe",
			args: [
				"/d",
				"/s",
				"/c",
				"start-admin.cmd"
			]
		};
	}
	const env = process.env;
	const candidates = [
		env.SKYNET_PROMPT_PYTHON,
		path.join(root, ".venv", process.platform === "win32" ? "Scripts" : "bin", process.platform === "win32" ? "python.exe" : "python"),
		process.platform === "win32" && env.LOCALAPPDATA ? path.join(env.LOCALAPPDATA, "Programs", "Python", "Python312", "python.exe") : void 0,
		process.platform === "win32" && env.USERPROFILE ? path.join(env.USERPROFILE, ".dsh", "dsh-runtimes", "dsh-primary-runtime", "dependencies", "python", "python.exe") : void 0,
		process.platform === "win32" ? "python" : "python3"
	];
	for (const python of candidates) {
		if (!python) continue;
		if (path.isAbsolute(python) && !existsSync(python)) continue;
		return {
			command: python,
			args: [
				path.join(root, "psup"),
				"admin",
				"--no-open"
			]
		};
	}
}
async function startAdmin() {
	const root = backendRoot();
	if (!root) return {
		ok: false,
		error: "找不到可用的提示词后台（插件自带后台缺失）。请重新安装 dsh-skynet-prompt，或设置 SKYNET_PROMPT_ROOT 指向 skynet-prompt 源码目录。"
	};
	const launch = launchSpec(root);
	if (!launch) return {
		ok: false,
		error: "找不到可用的 Python 运行环境。"
	};
	let dataDir;
	try {
		dataDir = prepareDataDir(root);
	} catch (error) {
		return {
			ok: false,
			error: `初始化提示词后台数据失败：${error instanceof Error ? error.message : String(error)}`
		};
	}
	let child;
	try {
		child = spawn(launch.command, launch.args, {
			cwd: root,
			env: dataDir ? {
				...process.env,
				SKYNET_PROMPT_DATA: dataDir
			} : process.env,
			detached: true,
			stdio: "ignore",
			windowsHide: true
		});
	} catch (error) {
		return {
			ok: false,
			error: `启动管理后台失败：${error instanceof Error ? error.message : String(error)}`
		};
	}
	let exitCode;
	let spawnError;
	child.once("error", (error) => {
		spawnError = error;
	});
	child.once("exit", (code) => {
		exitCode = code ?? -1;
	});
	child.unref();
	const deadline = Date.now() + START_TIMEOUT_MS;
	while (Date.now() < deadline) {
		if (await adminHealthy()) return {
			ok: true,
			url: ADMIN_ORIGIN
		};
		if (spawnError) return {
			ok: false,
			error: `启动管理后台失败：${spawnError.message}`
		};
		if (exitCode !== void 0) return {
			ok: false,
			error: `管理后台启动失败（退出码 ${exitCode}）。`
		};
		await delay(250);
	}
	return {
		ok: false,
		error: "管理后台启动超时，请稍后重试。"
	};
}
function apply(ctx) {
	let starting;
	const ensureAdmin = async () => {
		if (await adminHealthy()) return {
			ok: true,
			url: ADMIN_ORIGIN
		};
		if (!starting) starting = startAdmin().finally(() => {
			starting = void 0;
		});
		return starting;
	};
	const sendJson = (res, status, payload) => {
		res.statusCode = status;
		res.setHeader("content-type", "application/json; charset=utf-8");
		res.setHeader("cache-control", "no-store");
		res.end(JSON.stringify(payload));
	};
	ctx.effect(() => ctx.webServer.register({
		kind: "exact",
		path: LIBRARY_PATH,
		auth: "required",
		handler: async (req, res, peer) => {
			if (peer?.principal?.kind !== "owner") {
				sendJson(res, 403, {
					ok: false,
					error: "owner access required"
				});
				return;
			}
			if (req.method !== "GET") {
				res.setHeader("allow", "GET");
				sendJson(res, 405, {
					ok: false,
					error: "GET required"
				});
				return;
			}
			try {
				const upstream = await fetch(`${ADMIN_ORIGIN}api/export`, {
					redirect: "error",
					signal: AbortSignal.timeout(2e3)
				});
				if (!upstream.ok) throw new Error("admin unavailable");
				const library = await upstream.json();
				if (!Array.isArray(library?.items)) throw new Error("invalid library");
				sendJson(res, 200, library);
			} catch {
				sendJson(res, 503, {
					ok: false,
					error: "local prompt library unavailable"
				});
			}
		}
	}), "dsh-skynet-prompt: live library");
	ctx.effect(() => ctx.webServer.register({
		kind: "exact",
		path: ADMIN_ENSURE_PATH,
		auth: "required",
		handler: async (req, res, peer) => {
			if (peer?.principal?.kind !== "owner") {
				sendJson(res, 403, {
					ok: false,
					error: "owner access required"
				});
				return;
			}
			if (req.method !== "POST") {
				res.statusCode = 405;
				res.setHeader("allow", "POST");
				res.end();
				return;
			}
			try {
				const result = await ensureAdmin();
				sendJson(res, result.ok ? 200 : 503, result);
			} catch (error) {
				sendJson(res, 500, {
					ok: false,
					error: error instanceof Error ? error.message : String(error)
				});
			}
		}
	}), "dsh-skynet-prompt: admin entry");
}
export { apply, inject, name };
