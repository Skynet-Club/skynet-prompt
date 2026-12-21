"""skynet-prompt Python half.

Registers the ``/skynet-admin`` slash command: ensure the local prompt-library
admin (http://127.0.0.1:8788/) is running, start it if not, and return its URL.
The Desktop half's "Manage prompts" button triggers this command through
``host.request('slash.exec', ...)`` before opening the browser, so one click
starts the backend and opens the page.
"""

from __future__ import annotations

import os
import subprocess
import sys
import time
import urllib.request

ADMIN_ORIGIN = "http://127.0.0.1:8788/"
ADMIN_HEALTH_URL = ADMIN_ORIGIN + "api/health"
# The source checkout that holds psup + skynet_prompt/admin.py (same path the
# Desktop half and start-admin.cmd use on this machine).
ROOT = r"D:\Programs\skynet-prompt"
START_TIMEOUT_S = 12.0
HEALTH_TIMEOUT_S = 0.8

_CREATE_NO_WINDOW = getattr(subprocess, "CREATE_NO_WINDOW", 0)
_DETACHED_PROCESS = getattr(subprocess, "DETACHED_PROCESS", 0)
_FLAGS = (_CREATE_NO_WINDOW | _DETACHED_PROCESS) if os.name == "nt" else 0


def _healthy() -> bool:
    try:
        with urllib.request.urlopen(ADMIN_HEALTH_URL, timeout=HEALTH_TIMEOUT_S) as resp:
            return resp.status == 200
    except Exception:
        return False


def _launch() -> None:
    if os.name == "nt":
        launcher = os.path.join(ROOT, "start-admin.cmd")
        if os.path.exists(launcher):
            subprocess.Popen(
                ["cmd.exe", "/d", "/s", "/c", launcher],
                cwd=ROOT, creationflags=_FLAGS,
                stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
            )
            return
    psup = os.path.join(ROOT, "psup")
    subprocess.Popen(
        [sys.executable, psup, "admin", "--no-open"],
        cwd=ROOT, creationflags=_FLAGS,
        stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def _handler(raw_args: str = "") -> str:
    if _healthy():
        return ADMIN_ORIGIN
    _launch()
    deadline = time.monotonic() + START_TIMEOUT_S
    while time.monotonic() < deadline:
        if _healthy():
            return ADMIN_ORIGIN
        time.sleep(0.25)
    return f"error: prompt admin did not become healthy within {int(START_TIMEOUT_S)}s"


def register(ctx) -> None:
    ctx.register_command(
        "skynet-admin",
        _handler,
        description="Start (if needed) and open the local prompt-library admin",
        args_hint="",
        busy_policy="dispatch",
    )
