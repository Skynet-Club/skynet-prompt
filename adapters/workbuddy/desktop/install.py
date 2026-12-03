#!/usr/bin/env python3
"""安装桌面悬浮选择器：生成静默启动器 + 注册开机自启。

用法：
    python adapters/workbuddy/desktop/install.py            # 安装并自启
    python adapters/workbuddy/desktop/install.py --no-autostart
    python adapters/workbuddy/desktop/install.py --uninstall
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PICKER = HERE / "picker.py"
START_VBS = HERE / "start.vbs"
PYTHONW = Path(sys.executable).with_name("pythonw.exe")
STARTUP = Path.home() / "AppData" / "Roaming" / "Microsoft" / "Windows" / "Start Menu" / "Programs" / "Startup"
APP_NAME = "Skynet-Prompt"
AUTOSTART_VBS = STARTUP / f"{APP_NAME}.vbs"
LEGACY_AUTOSTART_VBS = STARTUP / "skynet-prompt.vbs"   # 旧命名，安装/卸载时清理


def vbs_script(picker: Path, pythonw: Path) -> str:
    # VBS 中两个连续双引号 = 一个字面双引号
    return (
        'Set ws = CreateObject("Wscript.Shell")\n'
        f'ws.Run """{pythonw}"" ""{picker}""", 0, False\n'
    )


def main() -> int:
    ap = argparse.ArgumentParser(prog="desktop install")
    ap.add_argument("--no-autostart", action="store_true")
    ap.add_argument("--uninstall", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    if args.uninstall:
        removed = []
        for candidate in (AUTOSTART_VBS, LEGACY_AUTOSTART_VBS):
            if candidate.exists():
                if not args.dry_run:
                    candidate.unlink()
                removed.append(str(candidate))
        print(json.dumps({"ok": True, "uninstall": True, "removed": removed}, ensure_ascii=False))
        return 0

    problems = []
    if not PICKER.exists():
        problems.append(f"missing {PICKER}")
    if not PYTHONW.exists():
        problems.append(f"missing pythonw: {PYTHONW}")
    try:
        import PySide6  # noqa: F401
        import keyboard  # noqa: F401
    except ImportError as exc:
        problems.append(f"missing dependency: {exc}")
    if problems:
        print(json.dumps({"ok": False, "problems": problems}, ensure_ascii=False))
        return 1

    script = vbs_script(PICKER, PYTHONW)
    if not args.dry_run:
        START_VBS.write_text(script, encoding="utf-8", newline="\n")
        copied = False
        if not args.no_autostart:
            STARTUP.mkdir(parents=True, exist_ok=True)
            # 清掉旧命名启动项，避免任务管理器/启动应用里出现重复条目
            if LEGACY_AUTOSTART_VBS.exists():
                LEGACY_AUTOSTART_VBS.unlink()
            AUTOSTART_VBS.write_text(script, encoding="utf-8", newline="\n")
            copied = True
    else:
        copied = False

    print(json.dumps({
        "ok": True,
        "installer": str(START_VBS),
        "app_name": APP_NAME,
        "autostart": str(AUTOSTART_VBS) if (not args.no_autostart) else None,
        "autostart_installed": copied and not args.dry_run,
        "pythonw": str(PYTHONW),
        "hotkey": "Ctrl+Alt+P",
        "dry_run": args.dry_run,
    }, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
