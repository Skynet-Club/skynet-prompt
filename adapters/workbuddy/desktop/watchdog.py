#!/usr/bin/env python3
"""Skynet-Prompt 进程守护：进程不在时自动拉起。

由 Windows 计划任务每 1 分钟触发一次（登录时也触发），不依赖任何 agent。
检测方式：读 picker 写的 PID 文件，用 tasklist 按 PID 确认进程存活
（RDP/受限会话下 OpenProcess 会误判）。进程不在 → 静默拉起 picker。

用法：
    python watchdog.py              # 检查一次，不在则拉起
    python watchdog.py --status     # 只报告状态，不拉起
    python watchdog.py --install    # 注册计划任务（登录时 + 每 1 分钟）
    python watchdog.py --uninstall  # 卸载计划任务
"""
from __future__ import annotations

import argparse
import ctypes
import json
import os
import subprocess
import sys
from ctypes import wintypes
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

HERE = Path(__file__).resolve().parent
PICKER = HERE / "picker.py"
RUN_DIR = Path.home() / ".skynet-prompt"
PID_FILE = RUN_DIR / "picker.pid"
LOG_FILE = RUN_DIR / "watchdog.log"
# 拉起用的解释器：优先 pythonw（无窗口）；某些会话下 pythonw 会被作业对象清理，
# 计划任务场景下脱离作业对象，pythonw 正常。
PYTHONW = Path(sys.executable).with_name("pythonw.exe")
PYTHON_EXE = Path(sys.executable)
TASK_NAME = "Skynet-Prompt-Watchdog"

PROCESS_QUERY_LIMITED_INFORMATION = 0x1000
STILL_ACTIVE = 259


def _pid_alive(pid: int) -> bool:
    """判断 PID 是否存活。

    OpenProcess 在受限会话（RDP / 非管理员）下常返回 0 造成误判，
    改用 tasklist 按 PID 查询——它是系统工具，跨权限可靠。
    """
    if pid <= 0:
        return False
    try:
        r = subprocess.run(
            ["tasklist", "/FI", f"PID eq {pid}", "/FO", "CSV", "/NH"],
            capture_output=True, text=True, encoding="utf-8", errors="replace",
            timeout=8,
        )
        # 有匹配行且不是"信息: 没有运行的任务..."提示
        return f'"{pid}"' in r.stdout and "pythonw" in r.stdout.lower()
    except Exception:
        return False


def read_pid() -> int | None:
    try:
        return int(PID_FILE.read_text(encoding="utf-8").strip())
    except Exception:
        return None


def status() -> dict:
    pid = read_pid()
    alive = _pid_alive(pid) if pid is not None else False
    return {"pid": pid, "alive": alive, "pid_file": str(PID_FILE)}


def log(msg: str) -> None:
    try:
        RUN_DIR.mkdir(parents=True, exist_ok=True)
        with LOG_FILE.open("a", encoding="utf-8") as f:
            from datetime import datetime
            f.write(f"{datetime.now():%Y-%m-%d %H:%M:%S} {msg}\n")
    except Exception:
        pass


def ensure_running() -> dict:
    st = status()
    if st["alive"]:
        return {**st, "action": "already-running"}
    # 进程不在 → 清理 stale PID 文件并静默拉起
    try:
        PID_FILE.unlink(missing_ok=True)
    except Exception:
        pass
    if not PYTHONW.exists():
        return {**st, "action": "error", "reason": f"no pythonw: {PYTHONW}"}
    try:
        # 不用 DETACHED_PROCESS：RDP 会话下该标志会让 pythonw 进程异常退出。
        # 用 pythonw 本身已无控制台窗口，直接启动即可稳定常驻。
        kwargs = {}
        if os.name == "nt":
            kwargs["stdout"] = subprocess.DEVNULL
            kwargs["stderr"] = subprocess.DEVNULL
            kwargs["stdin"] = subprocess.DEVNULL
        subprocess.Popen(
            [str(PYTHONW), str(PICKER)],
            close_fds=True,
            cwd=str(HERE),
            **kwargs,
        )
        log(f"launched picker via {PYTHONW}")
        return {**st, "action": "launched"}
    except Exception as exc:
        log(f"launch failed: {exc}")
        return {**st, "action": "error", "reason": str(exc)}


def install() -> dict:
    """注册计划任务：登录时触发 + 每 1 分钟重复。用 schtasks，系统级不依赖 agent。"""
    pythonw = Path(sys.executable).with_name("pythonw.exe")
    if not pythonw.exists():
        return {"ok": False, "reason": f"no pythonw: {pythonw}"}
    task_run = f'"{pythonw}" "{HERE / "watchdog.py"}"'
    cmds = [
        # 每 1 分钟，无限期；/RU 当前用户 /F 覆盖已有
        ["schtasks", "/Create", "/TN", TASK_NAME, "/TR", task_run,
         "/SC", "MINUTE", "/MO", "1", "/RU", os.environ.get("USERNAME", ""),
         "/F"],
    ]
    out = []
    for cmd in cmds:
        r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
        out.append({"cmd": " ".join(cmd[:6]), "rc": r.returncode,
                    "out": (r.stdout or r.stderr or "").strip()[:200]})
    return {"ok": all(o["rc"] == 0 for o in out), "task": TASK_NAME, "details": out}


def uninstall() -> dict:
    r = subprocess.run(["schtasks", "/Delete", "/TN", TASK_NAME, "/F"],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    return {"ok": r.returncode == 0, "task": TASK_NAME,
            "out": (r.stdout or r.stderr or "").strip()[:200]}


def main() -> int:
    ap = argparse.ArgumentParser(prog="watchdog")
    ap.add_argument("--status", action="store_true")
    ap.add_argument("--install", action="store_true")
    ap.add_argument("--uninstall", action="store_true")
    args = ap.parse_args()

    if args.install:
        result = install()
    elif args.uninstall:
        result = uninstall()
    elif args.status:
        result = status()
    else:
        result = ensure_running()
    print(json.dumps(result, ensure_ascii=False))
    return 0 if result.get("ok", True) else 1


if __name__ == "__main__":
    raise SystemExit(main())
