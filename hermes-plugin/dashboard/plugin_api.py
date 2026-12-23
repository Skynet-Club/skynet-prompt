"""Hermes adapter for the existing local Skynet Prompt admin, not another store."""
import json
import os
from pathlib import Path
import subprocess
import sys
from threading import Lock
import time
import urllib.request

from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse

router = APIRouter()
PLUGIN_ID = "skynet-prompt"
ADMIN_ORIGIN = "http://127.0.0.1:8788/"
_lock = Lock()
_child = None

# Only the variables the Windows Python runtime needs. Hermes's own environment
# (provider keys, tokens, session paths) is not passed to the child process.
_CHILD_ENV_KEYS = (
    "SYSTEMROOT", "SYSTEMDRIVE", "WINDIR", "COMSPEC", "PATHEXT",
    "PATH", "TEMP", "TMP", "USERPROFILE", "LOCALAPPDATA", "APPDATA",
    "PROGRAMDATA", "PROGRAMFILES", "PROGRAMFILES(X86)", "OS",
    "NUMBER_OF_PROCESSORS", "PROCESSOR_ARCHITECTURE",
)


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def _admin_dir():
    """The checkout chosen under Settings -> Plugins; empty means the button starts nothing."""
    try:
        from hermes_cli.config import load_config_readonly
        config = load_config_readonly() or {}
        plugin = config.get("plugins") if isinstance(config, dict) else None
        entries = plugin.get("entries") if isinstance(plugin, dict) else None
        entry = entries.get(PLUGIN_ID) if isinstance(entries, dict) else None
        settings = entry.get("settings") if isinstance(entry, dict) else None
        raw = settings.get("admin_dir") if isinstance(settings, dict) else ""
    except Exception:
        return None
    if not isinstance(raw, str) or not raw.strip():
        return None
    return Path(raw.strip()).expanduser()


def _child_env():
    env = {key: os.environ[key] for key in _CHILD_ENV_KEYS if key in os.environ}
    env["PYTHONUTF8"] = "1"
    env["PYTHONIOENCODING"] = "utf-8"
    return env


def _read_library():
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect())
    with opener.open(ADMIN_ORIGIN + "api/export", timeout=1.5) as response:
        if not response.headers.get("Server", "").startswith("skynet-prompt-admin "):
            raise ValueError("wrong admin server")
        data = json.load(response)
    if not isinstance(data, dict) or not isinstance(data.get("items"), list):
        raise ValueError("invalid prompt library")
    return data


def _ready():
    try:
        _read_library()
        return True
    except (OSError, ValueError):
        return False


@router.get("/library")
def library():
    try:
        return JSONResponse(_read_library(), headers={"Cache-Control": "no-store"})
    except (OSError, ValueError) as exc:
        raise HTTPException(503, "Shared prompt admin is not available") from exc


@router.post("/admin/ensure")
def ensure_admin():
    global _child
    with _lock:
        if _ready():
            return {"ok": True}
        root = _admin_dir()
        if root is None:
            raise HTTPException(409, "Set the Skynet Prompt folder in Settings -> Plugins first")
        entry = root / "psup"
        if os.name != "nt" or not entry.is_file():
            raise HTTPException(503, "Skynet Prompt folder has no psup entry point")
        try:
            if _child is None or _child.poll() is not None:
                _child = subprocess.Popen(
                    [sys.executable, str(entry), "admin", "--no-open"], cwd=root,
                    env=_child_env(), creationflags=subprocess.CREATE_NO_WINDOW,
                    stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                )
        except OSError as exc:
            raise HTTPException(503, "Could not start the shared prompt admin") from exc
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            if _ready():
                return {"ok": True}
            if _child.poll() is not None:
                break
            time.sleep(0.2)
        raise HTTPException(503, "Shared prompt admin failed to become ready")
