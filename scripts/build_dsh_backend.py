"""Copy the stdlib-only prompt admin into the DSH npm package.

The marketplace install has no source checkout beside it, so the plugin ships
this backend as a self-contained fallback. The live data directory is still
user-owned and may be overridden with SKYNET_PROMPT_DATA.
"""

from __future__ import annotations

import hashlib
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLUGIN = ROOT / "adapters" / "dsh-plugin"
DEST = PLUGIN / "backend"


def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def build() -> int:
    if DEST.exists():
        shutil.rmtree(DEST)
    (DEST / "data").mkdir(parents=True)
    shutil.copy2(ROOT / "psup", DEST / "psup")
    shutil.copytree(
        ROOT / "skynet_prompt",
        DEST / "skynet_prompt",
        ignore=shutil.ignore_patterns("__pycache__", "*.pyc"),
    )
    for name in ("prompts.json", "meta.json"):
        shutil.copy2(ROOT / "data" / name, DEST / "data" / name)
    required = (
        DEST / "psup",
        DEST / "skynet_prompt" / "admin.py",
        DEST / "skynet_prompt" / "catalog.py",
        DEST / "skynet_prompt" / "admin_ui" / "index.html",
        DEST / "skynet_prompt" / "admin_ui" / "app.js",
        DEST / "skynet_prompt" / "admin_ui" / "style.css",
        DEST / "data" / "prompts.json",
        DEST / "data" / "meta.json",
    )
    missing = [str(path.relative_to(DEST)) for path in required if not path.is_file()]
    if missing:
        print("missing bundled backend files: " + ", ".join(missing), file=sys.stderr)
        return 1
    for path in required[-2:]:
        original = ROOT / "data" / path.name
        if digest(original) != digest(path):
            print(f"bundled data mismatch: {path.name}", file=sys.stderr)
            return 1
    files = sum(1 for path in DEST.rglob("*") if path.is_file())
    print(f"bundled backend ready: {files} files, {sum(path.stat().st_size for path in DEST.rglob('*') if path.is_file())} bytes")
    return 0


if __name__ == "__main__":
    raise SystemExit(build())
