#!/usr/bin/env python3
"""实验：用裁剪 spec 打包精简版 EXE，对比体积与验证可用性。"""
from __future__ import annotations

import os
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parent.parent.parent
DIST = PROJECT / "dist" / "skynet-prompt-slim"


def main() -> None:
    import build_exe
    DIST.mkdir(parents=True, exist_ok=True)
    upxdir = HERE
    with tempfile.TemporaryDirectory(prefix="skynet-slim-") as td:
        bundle = Path(td)
        build_exe.stage_data(bundle)
        env = dict(os.environ, SKYNET_BUNDLE_DIR=str(bundle))
        cmd = [
            sys.executable, "-m", "PyInstaller",
            "--noconfirm", "--clean",
            "--upx-dir", str(upxdir),
            "--distpath", str(DIST),
            "--workpath", str(bundle / "work"),
            str(HERE / "skynet-prompt.spec"),
        ]
        print("开始精简打包（裁剪 + UPX）...", flush=True)
        r = subprocess.run(cmd, check=True, cwd=str(HERE), env=env)
    exe = DIST / "Skynet-Prompt.exe"
    print(f"\n完成：{exe}  ({exe.stat().st_size / 1024 / 1024:.1f} MB)")


if __name__ == "__main__":
    main()
