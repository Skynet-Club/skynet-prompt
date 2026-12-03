#!/usr/bin/env python3
"""Build and install the WorkBuddy skill for skynet-prompt.

Produces a self-contained user-level Skill at ~/.workbuddy/skills/skynet-prompt/
with: SKILL.md, index.tsv, prompts/<id>.md, scripts/prompt.py, manifest.json.

Installation is transactional: build into a staging directory, validate, then
atomically replace the target (previous install kept as a .bak directory).
"""
from __future__ import annotations

import argparse
import hashlib
import importlib.util
import json
import os
import shutil
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parents[2]
ADAPTER = Path(__file__).resolve().parent
DATA = ROOT / "data"
DEFAULT_TARGET = Path.home() / ".workbuddy" / "skills" / "skynet-prompt"


def load_build_skill():
    spec = importlib.util.spec_from_file_location("build_skill", ROOT / "scripts" / "build_skill.py")
    if not spec or not spec.loader:
        raise SystemExit("cannot load scripts/build_skill.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def build_skill_tree(staging: Path, data_dir: Path) -> dict:
    """Generate index.tsv + prompts/*.md from the validated data source."""
    bs = load_build_skill()
    data_path = data_dir / "prompts.json"
    meta_path = data_dir / "meta.json"
    data = json.loads(data_path.read_text(encoding="utf-8"))
    meta = json.loads(meta_path.read_text(encoding="utf-8"))
    items = data.get("items") or []
    if not items or data.get("count") != len(items):
        raise SystemExit("data count mismatch")
    ids = [item["id"] for item in items]
    if len(ids) != len(set(ids)):
        raise SystemExit("duplicate id")
    scenes = meta.get("cats") or {}
    scene_names = {key: row.get("name", key) for key, row in scenes.items()}
    if {item["cat"] for item in items} - set(scene_names):
        raise SystemExit("unknown scene")
    sha = hashlib.sha256(data_path.read_bytes()).hexdigest()
    if meta.get("sha256") != sha:
        raise SystemExit("meta sha256 mismatch")

    (staging / "prompts").mkdir(parents=True, exist_ok=True)
    (staging / "index.tsv").write_text(bs._index(items, scene_names), encoding="utf-8", newline="\n")
    for item in items:
        (staging / "prompts" / f"{item['id']}.md").write_text(
            bs._prompt_file(item, scene_names[item["cat"]]), encoding="utf-8", newline="\n"
        )

    template = (ADAPTER / "SKILL.md").read_text(encoding="utf-8")
    skill_md = (template
                .replace("{{version}}", str(meta.get("version", "")))
                .replace("{{count}}", str(len(items)))
                .replace("{{sha}}", sha))
    (staging / "SKILL.md").write_text(skill_md, encoding="utf-8", newline="\n")

    (staging / "scripts").mkdir(parents=True, exist_ok=True)
    shutil.copy2(ADAPTER / "scripts" / "prompt.py", staging / "scripts" / "prompt.py")

    manifest = {
        "schema_version": 1,
        "adapter": "workbuddy",
        "version": meta.get("version", ""),
        "count": len(items),
        "data_sha256": sha,
        "built_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "source": str(data_path),
    }
    (staging / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n"
    )
    return manifest


def validate_tree(staging: Path) -> None:
    required = ["SKILL.md", "index.tsv", "manifest.json", "scripts/prompt.py"]
    for rel in required:
        if not (staging / rel).is_file():
            raise SystemExit(f"missing built file: {rel}")
    manifest = json.loads((staging / "manifest.json").read_text(encoding="utf-8"))
    index_lines = (staging / "index.tsv").read_text(encoding="utf-8").splitlines()
    if len(index_lines) - 1 != manifest["count"]:
        raise SystemExit("built index count mismatch")
    prompts = list((staging / "prompts").glob("*.md"))
    if len(prompts) != manifest["count"]:
        raise SystemExit("built prompts count mismatch")
    skill = (staging / "SKILL.md").read_text(encoding="utf-8")
    for token in ("{{version}}", "{{count}}", "{{sha}}"):
        if token in skill:
            raise SystemExit(f"unresolved template token: {token}")
    if "agent_created: true" not in skill:
        raise SystemExit("missing agent_created flag")


def install(target: Path, data_dir: Path, dry_run: bool = False) -> dict:
    if target.exists() and not target.is_dir():
        raise SystemExit(f"target is not a directory: {target}")
    with tempfile.TemporaryDirectory(prefix="skynet-workbuddy-") as tmp:
        staging = Path(tmp) / "skynet-prompt"
        staging.mkdir()
        manifest = build_skill_tree(staging, data_dir)
        validate_tree(staging)

        if dry_run:
            return {"ok": True, "dry_run": True, "target": str(target), **manifest}

        target.parent.mkdir(parents=True, exist_ok=True)
        backup = None
        if target.exists():
            backup = target.with_name(target.name + ".bak")
            if backup.exists():
                shutil.rmtree(backup)
            target.rename(backup)
        try:
            shutil.move(str(staging), str(target))
        except Exception:
            if backup and backup.exists():
                shutil.move(str(backup), str(target))
            raise
        if backup and backup.exists():
            shutil.rmtree(backup, ignore_errors=True)
        return {
            "ok": True,
            "target": str(target),
            "count": manifest["count"],
            "version": manifest["version"],
            "data_sha256": manifest["data_sha256"],
        }


def main() -> int:
    parser = argparse.ArgumentParser(prog="workbuddy build")
    parser.add_argument("--target", type=Path, default=DEFAULT_TARGET)
    parser.add_argument("--data", type=Path, default=DATA)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    print(json.dumps(install(args.target, args.data, args.dry_run), ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
