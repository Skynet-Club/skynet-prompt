#!/usr/bin/env python3
"""把 skynet-prompt 悬浮选择器打包为独立 Windows EXE。

产物：dist/skynet-prompt/Skynet-Prompt.exe（单文件，免安装）
内嵌 Skill 数据副本，因此未安装 WorkBuddy / 未安装 Skill 的机器也能直接运行。

用法：
    python adapters/workbuddy/desktop/build_exe.py

依赖：pyinstaller、pyside6、keyboard、pillow（仅生成 ICO 时用，已生成可跳过）
"""
from __future__ import annotations

import importlib.util
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ADAPTER = HERE.parent
PROJECT = ADAPTER.parent.parent
DATA = PROJECT / "data"
DIST = PROJECT / "dist" / "skynet-prompt"
NAME = "Skynet-Prompt"


def build_skill_tree(staging: Path) -> dict:
    """从项目原始 data/prompts.json 生成 Skill 数据树（不依赖已安装目录）。"""
    spec = importlib.util.spec_from_file_location("build_skill", PROJECT / "scripts" / "build_skill.py")
    bs = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(bs)
    import json
    data = json.loads((DATA / "prompts.json").read_text(encoding="utf-8"))
    meta = json.loads((DATA / "meta.json").read_text(encoding="utf-8"))
    scenes = {k: v.get("name", k) for k, v in (meta.get("cats") or {}).items()}
    (staging / "prompts").mkdir(parents=True, exist_ok=True)
    (staging / "index.tsv").write_text(bs._index(data["items"], scenes), encoding="utf-8", newline="\n")
    for item in data["items"]:
        (staging / "prompts" / f"{item['id']}.md").write_text(
            bs._prompt_file(item, scenes[item["cat"]]), encoding="utf-8", newline="\n"
        )
    (staging / "scripts").mkdir(parents=True, exist_ok=True)
    shutil.copy2(ADAPTER / "scripts" / "prompt.py", staging / "scripts" / "prompt.py")
    manifest = {
        "schema_version": 1,
        "generator": "build_exe.py",
        "source": "data/prompts.json",
        "count": len(data["items"]),
        "version": str(meta.get("version", "")),
    }
    (staging / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    return manifest


def make_ico() -> Path:
    ico = HERE / "prompt.ico"
    if ico.exists():
        return ico
    from PIL import Image
    src = HERE / "icons" / "prompt-512.png"
    Image.open(src).convert("RGBA").save(
        ico, format="ICO", sizes=[(16, 16), (24, 24), (32, 32), (48, 48),
                                  (64, 64), (128, 128), (256, 256)]
    )
    return ico


def stage_data(staging: Path) -> None:
    """组装打包用的数据目录：_MEIPASS 下放 prompt.svg / prompt.ico / skynet-prompt/"""
    staging.mkdir(parents=True, exist_ok=True)
    shutil.copy2(HERE / "prompt.svg", staging / "prompt.svg")
    shutil.copy2(make_ico(), staging / "prompt.ico")
    manifest = build_skill_tree(staging / "skynet-prompt")
    print(f"内嵌数据：{manifest['count']} 条提示词（来源 {manifest['source']}）", flush=True)


def main() -> None:
    DIST.mkdir(parents=True, exist_ok=True)
    # 全部构建中间产物放系统临时目录，with 退出自动清理，不污染项目目录
    with tempfile.TemporaryDirectory(prefix="skynet-exe-") as td:
        BUILD = Path(td)
        stage_data(BUILD)
        work = BUILD / "work"

        sep = ";" if sys.platform == "win32" else ":"
        cmd = [
            sys.executable, "-m", "PyInstaller",
            "--noconfirm", "--clean", "--onefile", "--windowed",
            "--name", NAME,
            "--icon", str(BUILD / "prompt.ico"),
            "--distpath", str(DIST),
            "--workpath", str(work),
            "--specpath", str(BUILD),
            "--add-data", f"{BUILD / 'prompt.svg'}{sep}.",
            "--add-data", f"{BUILD / 'prompt.ico'}{sep}.",
            "--add-data", f"{BUILD / 'skynet-prompt'}{sep}skynet-prompt",
            "--hidden-import", "PySide6.QtSvg",
            # prompt.py 是 importlib 动态加载的，PyInstaller 静态分析看不到它的依赖
            "--hidden-import", "html",
            "--hidden-import", "html.entities",
            "--hidden-import", "argparse",
            "--collect-submodules", "keyboard",
            str(HERE / "picker.py"),
        ]
        print("开始 PyInstaller 打包（约 1-3 分钟）...", flush=True)
        subprocess.run(cmd, check=True, cwd=str(HERE))

    exe = DIST / f"{NAME}.exe"
    print(f"\n完成：{exe}  ({exe.stat().st_size / 1024 / 1024:.1f} MB)")


if __name__ == "__main__":
    main()
