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
ADMIN_ORIGIN = "http://127.0.0.1:8788/"
ROOT = Path(r"D:\Programs\skynet-prompt")
_lock = Lock()
_child = None


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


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
        entry = ROOT / "psup"
        if os.name != "nt" or not entry.is_file():
            raise HTTPException(503, "Local Skynet Prompt checkout not found")
        try:
            if _child is None or _child.poll() is not None:
                _child = subprocess.Popen(
                    [sys.executable, str(entry), "admin", "--no-open"], cwd=ROOT,
                    creationflags=subprocess.CREATE_NO_WINDOW,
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
