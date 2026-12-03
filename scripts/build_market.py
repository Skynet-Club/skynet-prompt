#!/usr/bin/env python3
"""Market packaging for dsh-skynet-prompt.

The publishable artifact is ``adapters/dsh-plugin``. This script generates the
two files that must never drift from ``data/prompts.json``:

- ``adapters/dsh-plugin/NOTICE``   per-entry attribution, license and counts
- ``dist/market/index.json``       a format-1 plugin market index entry

and validates the package before ``npm publish`` or a Git release.

Usage::

    python scripts/build_market.py                 # regenerate NOTICE + index
    python scripts/build_market.py --check         # validate only, no writes
    python scripts/build_market.py --repository https://github.com/me/skynet-prompt

The index entry is a fragment with one plugin. Merge its ``plugins[0]`` into the
index you publish, or serve this file as a one-entry index.
"""

from __future__ import annotations

import argparse
import base64
import hashlib
import json
import re
import sys
import time
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_PACKAGE = ROOT / "adapters" / "dsh-plugin"
DEFAULT_DATA = ROOT / "data"
DEFAULT_OUT = ROOT / "dist" / "market"
ICON_MAX_BYTES = 256 * 1024
SEMVER = re.compile(r"^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$")

SCENE_EN = {
    "goal": "Goal", "depth": "Depth", "breadth": "Breadth",
    "constraint": "Constraints", "evidence": "Evidence", "check": "Check",
    "reader": "Reader", "execution": "Execution", "time": "Time",
}
FULL_TEXT_LICENSES = {"MIT", "CC0-1.0"}


def _sha256(body: bytes) -> str:
    return hashlib.sha256(body).hexdigest()


def _load_data(data_dir: Path) -> tuple[dict, dict, str]:
    data_path = data_dir / "prompts.json"
    meta_path = data_dir / "meta.json"
    body = data_path.read_bytes()
    data = json.loads(body)
    meta = json.loads(meta_path.read_text(encoding="utf-8"))
    return data, meta, _sha256(body)


def _license_of(item: dict) -> str:
    return str((item.get("source") or {}).get("license") or "not-declared")


def _verdict_of(item: dict) -> str:
    return str((item.get("evidence") or {}).get("verdict") or "unverified")


def render_notice(items: list[dict], meta: dict, package: dict, data_sha: str) -> str:
    licenses = Counter(_license_of(item) for item in items)
    verdicts = Counter(_verdict_of(item) for item in items)
    scenes = Counter(item["cat"] for item in items)
    full = sum(1 for item in items if _license_of(item) in FULL_TEXT_LICENSES)
    quoted = len(items) - full
    scene_order = [
        ("加目标", "goal"), ("加深度", "depth"), ("加广度", "breadth"),
        ("加约束", "constraint"), ("加证据", "evidence"), ("加检验", "check"),
        ("加读者", "reader"), ("加执行", "execution"), ("加时间", "time"),
    ]
    scene_line = " · ".join(f"{name} {scenes.get(key, 0)}" for name, key in scene_order)
    license_line = " · ".join(f"{name} {count}" for name, count in sorted(licenses.items()))
    verdict_line = " · ".join(f"{name} {count}" for name, count in sorted(verdicts.items()))

    out = [
        "skynet-prompt — attribution and licensing",
        "=" * 41,
        "",
        f"Package        {package['name']} {package['version']}",
        "Code license   MIT (see LICENSE)",
        f"Data           data/prompts.json, version {meta.get('version', '')}",
        f"Data sha256    {data_sha}",
        f"Entries        {len(items)}",
        f"Evidence       {verdict_line}",
        f"Licenses       {license_line}",
        f"Redistribution {full} full text · {quoted} short quotation",
        f"Scenes         {scene_line}",
        "",
        "The full-text entries are redistributed under their own MIT or CC0-1.0",
        "license. The short-quotation entries keep author, date and source link;",
        "they are included under short quotation with attribution and are removed",
        "on request by the author. MIT covers this project's code and its",
        "arrangement of the translations, not the quoted text.",
        "",
        "id\tscene\tauthor\tdate\tlicense\tverdict\tnature\turl",
    ]
    for item in items:
        nature = str(item.get("nature") or "")
        out.append("\t".join([
            str(item["id"]), SCENE_EN.get(item["cat"], item["cat"]),
            str(item["author"]), str(item["date"]), _license_of(item),
            _verdict_of(item), nature, str(item["url"]),
        ]))
    out.append("")
    return "\n".join(out)


def _icon_data_url(path: Path) -> str:
    raw = path.read_bytes()
    if len(raw) > ICON_MAX_BYTES:
        raise SystemExit(f"icon too large: {len(raw)} bytes (max {ICON_MAX_BYTES})")
    mime = {
        ".svg": "image/svg+xml", ".png": "image/png",
        ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
    }.get(path.suffix.lower(), "application/octet-stream")
    return f"data:{mime};base64,{base64.b64encode(raw).decode()}"


def build_index(package: dict, meta: dict, items: list[dict], icon_path: Path,
                published_at: int, repository: str | None, homepage: str | None) -> dict:
    title_zh = "提示词选择器"
    title_en = "Prompt picker"
    desc_zh = f"按场景浏览 {len(items)} 条带出处的提示词，把中文或英文正文补到光标处。"
    desc_en = f"Browse {len(items)} sourced prompts by scene and insert the Chinese or English text at the cursor."
    plugin: dict = {
        "name": package["name"],
        "title": {"en": title_en, "zh": title_zh},
        "description": {"en": desc_en, "zh": desc_zh},
        "icon": _icon_data_url(icon_path),
        "author": package.get("author") or "skynet-prompt contributors",
        "metadata": {
            "category": "prompts",
            "keywords": list(package.get("keywords") or []),
            "labels": [],
            "sortKeys": {},
        },
        "versions": [{
            "version": package["version"],
            "publishTimestamp": published_at,
            "source": {"type": "npm"},
            "engines": {"dsh": (package.get("engines") or {}).get("dsh", "")},
        }],
    }
    if repository:
        plugin["repository"] = {"url": repository}
    if homepage:
        plugin["homepage"] = homepage
    return {
        "format": 1,
        "title": {"en": "skynet-prompt", "zh": "skynet-prompt 提示词库"},
        "description": {
            "en": "Sourced prompts for AI agent conversation, browsed by scene.",
            "zh": "给 AI 会话补一条带出处的提示词，按场景浏览。",
        },
        "metadata": {
            "categories": {"prompts": {"title": {"en": "Prompts", "zh": "提示词"}}},
            "labels": {},
            "sortKeys": {},
        },
        "plugins": [plugin],
    }


def validate(package_dir: Path, package: dict, items: list[dict],
             data_sha: str, meta: dict, notice: str | None) -> tuple[list[str], list[str]]:
    problems: list[str] = []
    warnings: list[str] = []

    for field in ("name", "version", "description", "license"):
        if not package.get(field):
            problems.append(f"package.json: missing {field}")
    if package.get("private"):
        problems.append("package.json: private=true blocks npm publish")
    if not SEMVER.match(str(package.get("version", ""))):
        problems.append("package.json: version is not exact SemVer")

    dsh = package.get("dsh") or {}
    patch = (dsh.get("bundle") or {}).get("patch")
    if not patch:
        problems.append("package.json: dsh.bundle.patch missing")
    elif not (package_dir / patch).is_file():
        problems.append(f"dsh.bundle.patch does not exist: {patch}")
    if (dsh.get("client") or {}).get("platform") != "web":
        problems.append("package.json: dsh.client.platform must be web")
    if not (package.get("engines") or {}).get("dsh"):
        problems.append("package.json: engines.dsh missing")

    for rel in ("lib/index.js", "lib/client.js", "cordis.patch.yml"):
        if not (package_dir / rel).is_file():
            problems.append(f"missing runtime file: {rel}")

    files = package.get("files") or []
    for needed in ("NOTICE", "locale/*.json", "docs"):
        if needed not in files:
            problems.append(f"package.json: files must include {needed}")

    locales = {}
    for lang in ("en", "zh"):
        path = package_dir / "locale" / f"{lang}.json"
        if not path.is_file():
            problems.append(f"missing locale/{lang}.json")
            continue
        try:
            locales[lang] = json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            problems.append(f"locale/{lang}.json is not JSON: {exc}")
            continue
        meta_locale = locales[lang].get("meta") or {}
        for field in ("title", "description"):
            if not str(meta_locale.get(field) or "").strip():
                problems.append(f"locale/{lang}.json: meta.{field} missing")
        detail = str(meta_locale.get("detail") or "")
        if not detail:
            warnings.append(f"locale/{lang}.json: meta.detail missing; details fall back to README")
        elif not (package_dir / detail).is_file():
            problems.append(f"locale/{lang}.json: meta.detail does not exist: {detail}")

    icon = package.get("icon")
    if not icon:
        problems.append("package.json: icon missing")
    else:
        icon_path = package_dir / icon
        if not icon_path.is_file():
            problems.append(f"icon does not exist: {icon}")
        elif icon_path.stat().st_size > ICON_MAX_BYTES:
            problems.append(f"icon over {ICON_MAX_BYTES} bytes: {icon_path.stat().st_size}")

    if meta.get("sha256") != data_sha:
        problems.append("meta.json sha256 does not match prompts.json")
    if meta.get("count") != len(items):
        problems.append("meta.json count does not match prompts.json")

    if notice is None:
        problems.append("NOTICE is missing; run without --check to generate it")
    else:
        missing = [item["id"] for item in items if item["id"] not in notice]
        if missing:
            problems.append(f"NOTICE is missing {len(missing)} entries: {missing[:3]}")
        if data_sha not in notice:
            problems.append("NOTICE does not carry the current data sha256")

    if not package.get("repository"):
        warnings.append("package.json: repository missing; publish still works")
    if not package.get("author"):
        warnings.append("package.json: author missing; index shows the default credit")
    return problems, warnings


def main() -> int:
    parser = argparse.ArgumentParser(prog="build_market.py")
    parser.add_argument("--package", type=Path, default=DEFAULT_PACKAGE)
    parser.add_argument("--data", type=Path, default=DEFAULT_DATA)
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT)
    parser.add_argument("--repository", default=None, help="repository web URL, e.g. https://github.com/me/skynet-prompt")
    parser.add_argument("--homepage", default=None)
    parser.add_argument("--author", default=None)
    parser.add_argument("--published-at", type=int, default=None, help="Unix seconds; defaults to now")
    parser.add_argument("--check", action="store_true", help="validate only; write nothing")
    parser.add_argument("--json", action="store_true", help="print only the JSON result")
    args = parser.parse_args()

    data, meta, data_sha = _load_data(args.data)
    items = data.get("items") or []
    if not items:
        raise SystemExit("no prompts in data")
    if data.get("count") != len(items):
        raise SystemExit("prompts.json count mismatch")

    package_path = args.package / "package.json"
    package = json.loads(package_path.read_text(encoding="utf-8"))
    notices_path = args.package / "NOTICE"
    notice = notices_path.read_text(encoding="utf-8") if notices_path.is_file() else None

    changed = False
    if not args.check:
        if args.repository and package.get("repository") is None:
            package["repository"] = {"type": "git", "url": args.repository}
            changed = True
        if args.homepage and package.get("homepage") is None:
            package["homepage"] = args.homepage
            changed = True
        if args.author and package.get("author") is None:
            package["author"] = args.author
            changed = True
        if changed:
            package_path.write_text(
                json.dumps(package, ensure_ascii=False, indent=2) + "\n",
                encoding="utf-8", newline="\n",
            )

        notice = render_notice(items, meta, package, data_sha)
        notices_path.write_text(notice, encoding="utf-8", newline="\n")

        index = build_index(
            package, meta, items, args.package / (package.get("icon") or "assets/prompt.svg"),
            args.published_at or int(time.time()), args.repository, args.homepage,
        )
        args.out.mkdir(parents=True, exist_ok=True)
        (args.out / "index.json").write_text(
            json.dumps(index, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8", newline="\n",
        )

    problems, warnings = validate(args.package, package, items, data_sha, meta, notice)
    result = {
        "ok": not problems,
        "package": str(args.package),
        "name": package.get("name"),
        "version": package.get("version"),
        "entries": len(items),
        "data_sha256": data_sha,
        "notice_bytes": len(notice.encode()) if notice else 0,
        "index": None if args.check else str(args.out / "index.json"),
        "problems": problems,
        "warnings": warnings,
    }
    if args.json:
        print(json.dumps(result, ensure_ascii=False))
    else:
        for line in problems:
            print(f"PROBLEM {line}", file=sys.stderr)
        for line in warnings:
            print(f"WARN    {line}", file=sys.stderr)
        print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if not problems else 1


if __name__ == "__main__":
    raise SystemExit(main())
