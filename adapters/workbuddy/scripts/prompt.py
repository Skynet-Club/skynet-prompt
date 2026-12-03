#!/usr/bin/env python3
"""Deterministic query helper for the installed WorkBuddy skill.

Reads only the installed skill files (index.tsv + prompts/<id>.md + manifest.json).
No dependency on psup, the skynet_prompt package, prompt_toolkit, or the network.
"""
from __future__ import annotations

import argparse
import html
import json
import re
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.tsv"
PROMPTS = ROOT / "prompts"
MANIFEST = ROOT / "manifest.json"

FIELDS = ("id", "scene", "scene_name", "title_zh", "title_en", "author", "verdict", "file")
ZH_RE = re.compile(r"<!-- BEGIN ZH -->\n(.*?)\n<!-- END ZH -->", re.S)
EN_RE = re.compile(r"<!-- BEGIN EN -->\n(.*?)\n<!-- END EN -->", re.S)
ID_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_-]{0,80}$")


class SkillDataError(RuntimeError):
    pass


def manifest() -> dict:
    if not MANIFEST.exists():
        raise SkillDataError("manifest.json missing")
    return json.loads(MANIFEST.read_text(encoding="utf-8"))


def load_index() -> list[dict]:
    if not INDEX.exists():
        raise SkillDataError("index.tsv missing")
    lines = INDEX.read_text(encoding="utf-8").splitlines()
    if not lines or lines[0].split("\t")[: len(FIELDS)] != list(FIELDS):
        raise SkillDataError("bad index.tsv header")
    rows = []
    for line in lines[1:]:
        if not line.strip():
            continue
        cells = line.split("\t")
        rows.append(dict(zip(FIELDS, (cells + [""] * len(FIELDS))[: len(FIELDS)])))
    return rows


def load_entry(item_id: str) -> dict:
    if not ID_RE.match(item_id):
        raise SkillDataError(f"invalid id: {item_id}")
    path = PROMPTS / f"{item_id}.md"
    if not path.exists():
        raise SkillDataError(f"unknown id: {item_id}")
    text = path.read_text(encoding="utf-8")
    body = text.split("---", 2)
    front: dict[str, str] = {}
    if len(body) >= 3:
        for line in body[1].splitlines():
            if ":" not in line:
                continue
            key, value = line.split(":", 1)
            value = value.strip()
            if value.startswith('"'):
                try:
                    value = json.loads(value)
                except json.JSONDecodeError:
                    value = value.strip('"')
            front[key.strip()] = value
    zh = ZH_RE.search(text)
    en = EN_RE.search(text)
    if not zh or not en:
        raise SkillDataError(f"entry missing zh/en: {item_id}")
    return {**front, "id": item_id, "zh": zh.group(1), "en": en.group(1)}


def scenes(rows: list[dict]) -> list[dict]:
    order: list[str] = []
    counts: dict[str, int] = {}
    names: dict[str, str] = {}
    for row in rows:
        key = row["scene"]
        if key not in counts:
            order.append(key)
            counts[key] = 0
            names[key] = row["scene_name"]
        counts[key] += 1
    return [{"scene": key, "scene_name": names[key], "count": counts[key]} for key in order]


def search(rows: list[dict], query: str, category: str = "") -> list[dict]:
    needle = query.casefold().strip()
    cat = category.casefold().strip()
    out = []
    for row in rows:
        if cat and cat not in (row["scene"].casefold(), row["scene_name"].casefold()):
            continue
        if needle:
            haystack = " ".join(row[field] for field in FIELDS if field != "file").casefold()
            if needle not in haystack:
                continue
        out.append(row)
    return out


def fields_of(row: dict, field: str) -> str:
    if field == "zh" or field == "en":
        try:
            return load_entry(row["id"])[field]
        except SkillDataError:
            return ""
    return str(row.get(field, ""))


def cmd_categories(args: argparse.Namespace) -> int:
    rows = scenes(load_index())
    if args.json:
        print(json.dumps(rows, ensure_ascii=False, indent=2))
    else:
        for row in rows:
            print(f"{row['scene']}\t{row['scene_name']}\t{row['count']}")
    return 0


def cmd_list(args: argparse.Namespace) -> int:
    rows = search(load_index(), args.query, args.category)
    if args.limit and args.limit > 0:
        rows = rows[: args.limit]
    if args.json:
        print(json.dumps(rows, ensure_ascii=False, indent=2))
    else:
        for row in rows:
            title = row["title_zh"] or row["title_en"]
            if len(title) > 42:
                title = title[:41] + "…"
            print(f"{row['id']}\t{row['scene_name']}\t{title}\t{row['author']}")
    return 0


def cmd_show(args: argparse.Namespace) -> int:
    entry = load_entry(args.id)
    if args.field:
        print(entry.get(args.field, ""))
        return 0
    keys = ("id", "scene_name", "author", "date", "verdict", "nature", "source", "license", "rights_basis", "redistribution")
    for key in keys:
        if entry.get(key):
            print(f"{key}: {entry[key]}")
    print("\n[中文]\n" + entry["zh"])
    print("\n[English]\n" + entry["en"])
    return 0


def cmd_print(args: argparse.Namespace) -> int:
    entry = load_entry(args.id)
    print(entry.get(args.field, ""))
    return 0


def cmd_doctor(args: argparse.Namespace) -> int:
    meta = manifest()
    rows = load_index()
    ids = [row["id"] for row in rows]
    problems = []
    if len(ids) != len(set(ids)):
        problems.append("duplicate id in index.tsv")
    if len(ids) != meta.get("count"):
        problems.append(f"count mismatch: index={len(ids)} manifest={meta.get('count')}")
    for row in rows:
        if not (PROMPTS / f"{row['id']}.md").exists():
            problems.append(f"missing prompts/{row['id']}.md")
    if problems:
        print(json.dumps({"ok": False, "problems": problems}, ensure_ascii=False))
        return 1
    print(json.dumps({
        "ok": True,
        "count": len(rows),
        "version": meta.get("version"),
        "data_sha256": meta.get("data_sha256"),
        "scenes": len(scenes(rows)),
    }, ensure_ascii=False))
    return 0


WIDGET_STYLE = (
    "<style>"
    ".sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;"
    "clip:rect(0,0,0,0);white-space:nowrap;border:0}"
    ".skp-btn{font:inherit;cursor:pointer;background:var(--color-background-primary);"
    "color:var(--color-text-primary);border:0.5px solid var(--color-border-tertiary);"
    "border-radius:var(--border-radius-md);padding:6px 10px;text-align:left}"
    ".skp-btn:hover{border-color:var(--color-border-secondary)}"
    ".skp-btn[data-on='1']{background:var(--color-background-info);color:var(--color-text-info);"
    "border-color:var(--color-border-info)}"
    "</style>"
)


def widget_html() -> str:
    rows = load_index()
    meta = manifest()
    # Compact rows: id, scene_name, title_zh, author. Full text is loaded on demand.
    data = [[row["id"], row["scene_name"], row["title_zh"] or row["title_en"], row["author"]] for row in rows]
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    count = meta.get("count", len(rows))
    return (
        WIDGET_STYLE
        + '<h2 class="sr-only">提示词选择器：按场景浏览本地提示词库</h2>'
        + '<div style="font-family:var(--font-sans);color:var(--color-text-primary);max-width:680px;">'
        + '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;">'
        + '<span style="font-size:14px;font-weight:500;">提示词库</span>'
        + f'<span style="font-size:12px;color:var(--color-text-tertiary);">{count} 条 · {len(scenes(rows))} 个场景</span>'
        + '</div>'
        + '<div id="skp-scenes" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;"></div>'
        + '<div id="skp-items" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;"></div>'
        + '</div>'
        + '<script>(function(){'
        + 'var DATA=' + payload + ';'
        + 'var sceneBox=document.getElementById("skp-scenes");'
        + 'var itemBox=document.getElementById("skp-items");'
        + 'var current="全部";'
        + 'var sceneNames=["全部"];'
        + 'for(var i=0;i<DATA.length;i++){if(sceneNames.indexOf(DATA[i][1])<0)sceneNames.push(DATA[i][1]);}'
        + 'function renderScenes(){sceneBox.innerHTML="";for(var i=0;i<sceneNames.length;i++){'
        + 'var b=document.createElement("button");b.className="skp-btn";b.textContent=sceneNames[i];'
        + 'b.setAttribute("data-on",sceneNames[i]===current?"1":"0");'
        + 'b.onclick=function(){current=this.textContent;renderScenes();renderItems();};'
        + 'sceneBox.appendChild(b);}}'
        + 'function renderItems(){itemBox.innerHTML="";for(var i=0;i<DATA.length;i++){'
        + 'var r=DATA[i];if(current!=="全部"&&r[1]!==current)continue;'
        + 'var b=document.createElement("button");b.className="skp-btn";'
        + 'b.textContent=r[2]+"  ↗";b.title=r[0]+" · "+r[3];'
        + 'b.onclick=function(id){return function(){if(typeof sendPrompt==="function")sendPrompt("；； "+id);};}(r[0]);'
        + 'itemBox.appendChild(b);}}'
        + 'renderScenes();renderItems();'
        + '})();</script>'
    )


def cmd_widget(args: argparse.Namespace) -> int:
    sys.stdout.write(widget_html())
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="prompt.py")
    sub = parser.add_subparsers(dest="command", required=True)

    p = sub.add_parser("categories")
    p.add_argument("--json", action="store_true")
    p.set_defaults(func=cmd_categories)

    p = sub.add_parser("list")
    p.add_argument("query", nargs="?", default="")
    p.add_argument("--category", default="")
    p.add_argument("--limit", type=int, default=0)
    p.add_argument("--json", action="store_true")
    p.set_defaults(func=cmd_list)

    p = sub.add_parser("show")
    p.add_argument("id")
    p.add_argument("--field", default="")
    p.set_defaults(func=cmd_show)

    p = sub.add_parser("print")
    p.add_argument("id")
    p.add_argument("--field", default="zh", choices=("zh", "en", "id", "author", "date", "url", "scene_name", "verdict"))
    p.set_defaults(func=cmd_print)

    p = sub.add_parser("doctor")
    p.set_defaults(func=cmd_doctor)

    p = sub.add_parser("widget")
    p.set_defaults(func=cmd_widget)
    return parser


def main() -> int:
    args = build_parser().parse_args()
    try:
        return args.func(args)
    except SkillDataError as exc:
        print(f"prompt.py: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
