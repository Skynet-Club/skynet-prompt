#!/usr/bin/env python3
"""打包 WorkBuddy 市场版 Skill（skynet-prompt）。

产物：dist/workbuddy/skynet-prompt-0.0.1.zip
ZIP 根目录第一层直接是 SKILL.md / index.tsv / prompts/ / scripts/ / manifest.json，
没有多余的外层目录（WorkBuddy 市场格式校验要求）。

与 build.py 的区别：
- build.py 装到本地 ~/.workbuddy/skills/，version 取数据版本；
- market.py 打市场 ZIP，version 固定为插件包版本 0.0.1（三段式，平台校验要求）。

用法：
    python adapters/workbuddy/market.py            # 生成 ZIP
    python adapters/workbuddy/market.py --check    # 只校验，不写
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import re
import sys
import tempfile
import zipfile
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parents[2]
ADAPTER = Path(__file__).resolve().parent
DATA = ROOT / "data"
DIST = ROOT / "dist" / "workbuddy"
PLUGIN_VERSION = "0.0.1"
ZIP_NAME = f"skynet-prompt-{PLUGIN_VERSION}.zip"
REQUIRED_FIELDS = ("version", "display_name", "display_name_en", "description_zh", "description_en")


def _load_module(name: str, path: Path):
    spec = importlib.util.spec_from_file_location(name, path)
    if not spec or not spec.loader:
        raise SystemExit(f"cannot load {path}")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def build_tree(staging: Path) -> dict:
    """复用 build.py 生成自包含 skill 树，再把 version 覆盖为插件包版本。"""
    build = _load_module("workbuddy_build", ADAPTER / "build.py")
    manifest = build.build_skill_tree(staging, DATA)
    build.validate_tree(staging)

    # 覆盖 SKILL.md frontmatter 的 version：数据版本 → 插件包版本
    skill_path = staging / "SKILL.md"
    text = skill_path.read_text(encoding="utf-8")
    text = re.sub(r"(?m)^version:.*$", f"version: {PLUGIN_VERSION}", text, count=1)
    skill_path.write_text(text, encoding="utf-8", newline="\n")

    manifest = dict(manifest)
    manifest["plugin_version"] = PLUGIN_VERSION
    (staging / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n"
    )
    return manifest


def validate_tree(staging: Path) -> None:
    """市场发布前的完整校验。"""
    problems: list[str] = []

    # 1) 必要文件
    required = ["SKILL.md", "index.tsv", "manifest.json", "scripts/prompt.py"]
    for rel in required:
        if not (staging / rel).is_file():
            problems.append(f"missing file: {rel}")

    # 2) frontmatter 五字段 + 版本号三段式
    skill = (staging / "SKILL.md").read_text(encoding="utf-8")
    fm = skill.split("---", 2)[1] if skill.startswith("---") else ""
    for field in REQUIRED_FIELDS:
        if not re.search(rf"(?m)^{field}:\s*\S+", fm):
            problems.append(f"missing frontmatter field: {field}")
    mv = re.search(r"(?m)^version:\s*(\S+)", fm)
    if mv and not re.fullmatch(r"\d+\.\d+\.\d+", mv.group(1)):
        problems.append(f"version not three-part: {mv.group(1)}")
    if mv and mv.group(1) != PLUGIN_VERSION:
        problems.append(f"version mismatch: {mv.group(1)} != {PLUGIN_VERSION}")
    for token in ("{{version}}", "{{count}}", "{{sha}}"):
        if token in skill:
            problems.append(f"unresolved template token: {token}")
    if "agent_created: true" not in skill:
        problems.append("missing agent_created flag")

    # 3) 数据一致性
    manifest = json.loads((staging / "manifest.json").read_text(encoding="utf-8"))
    index_lines = (staging / "index.tsv").read_text(encoding="utf-8").splitlines()
    if len(index_lines) - 1 != manifest["count"]:
        problems.append("index count mismatch")
    prompts = list((staging / "prompts").glob("*.md"))
    if len(prompts) != manifest["count"]:
        problems.append("prompts count mismatch")
    if manifest.get("plugin_version") != PLUGIN_VERSION:
        problems.append("manifest plugin_version mismatch")

    # 4) 敏感信息扫描（包内不得有密钥/Cookie/口令）
    secret_pat = re.compile(
        r"(?i)(api[_-]?key\s*[:=]\s*['\"]?[A-Za-z0-9_\-]{16,}|"
        r"ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|"
        r"password\s*[:=]\s*['\"]?\S{8,}|"
        r"cookie\s*[:=]\s*['\"]?\S{16,})"
    )
    for path in staging.rglob("*"):
        if path.is_file():
            hit = secret_pat.search(path.read_text(encoding="utf-8", errors="replace"))
            if hit:
                problems.append(f"possible secret in {path.relative_to(staging)}: {hit.group(0)[:20]}")

    if problems:
        raise SystemExit("PROBLEMS:\n  - " + "\n  - ".join(problems))


def validate_zip(zip_path: Path) -> None:
    """校验 ZIP 结构：根目录第一层即 SKILL.md，无多余外层目录。"""
    problems: list[str] = []
    with zipfile.ZipFile(zip_path) as zf:
        names = zf.namelist()
        top = {n.split("/", 1)[0] for n in names}
        if "SKILL.md" not in top:
            problems.append("SKILL.md not at ZIP root")
        # 若所有文件都被包在一个同名目录里 → 违规
        if len(top) == 1 and "skynet-prompt" in top:
            problems.append("extra outer directory skynet-prompt/")
        for need in ("index.tsv", "manifest.json", "scripts/prompt.py"):
            if need not in names:
                problems.append(f"missing in zip: {need}")
        if not any(n.startswith("prompts/") and n.endswith(".md") for n in names):
            problems.append("no prompt files in zip")
        skill = zf.read("SKILL.md").decode("utf-8")
        if not re.search(r"(?m)^version:\s*0\.0\.1\s*$", skill):
            problems.append("zip SKILL.md version not 0.0.1")
    if problems:
        raise SystemExit("ZIP PROBLEMS:\n  - " + "\n  - ".join(problems))


def main() -> int:
    parser = argparse.ArgumentParser(prog="workbuddy market")
    parser.add_argument("--check", action="store_true", help="只校验，不写 ZIP")
    args = parser.parse_args()

    with tempfile.TemporaryDirectory(prefix="skynet-market-") as tmp:
        staging = Path(tmp) / "skynet-prompt"
        staging.mkdir()
        manifest = build_tree(staging)
        validate_tree(staging)

        if args.check:
            print(json.dumps({"ok": True, "check_only": True, "version": PLUGIN_VERSION,
                              "count": manifest["count"]}, ensure_ascii=False))
            return 0

        DIST.mkdir(parents=True, exist_ok=True)
        zip_path = DIST / ZIP_NAME
        with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
            for path in sorted(staging.rglob("*")):
                if path.is_file():
                    zf.write(path, path.relative_to(staging).as_posix())
        validate_zip(zip_path)
        print(json.dumps({"ok": True, "zip": str(zip_path), "version": PLUGIN_VERSION,
                          "count": manifest["count"], "data_sha256": manifest["data_sha256"],
                          "size": zip_path.stat().st_size}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
