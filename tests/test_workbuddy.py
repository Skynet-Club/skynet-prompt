"""WorkBuddy adapter: build, install, frontmatter, query helper, widget."""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ADAPTER = ROOT / "adapters" / "workbuddy"
BUILD = ADAPTER / "build.py"
HELPER = ADAPTER / "scripts" / "prompt.py"
EXPECTED = len(json.loads((ROOT / "data" / "prompts.json").read_text(encoding="utf-8"))["items"])


def _run(*args: str, cwd: Path | None = None) -> subprocess.CompletedProcess:
    return subprocess.run(
        [sys.executable, *[str(arg) for arg in args]],
        capture_output=True, text=True, encoding="utf-8", cwd=cwd,
    )


def _build(tmp: Path) -> Path:
    target = tmp / "skills" / "skynet-prompt"
    proc = _run(BUILD, "--target", target)
    assert proc.returncode == 0, proc.stderr
    result = json.loads(proc.stdout)
    assert result["ok"] and result["count"] == EXPECTED
    return target


def test_workbuddy_build_tree_and_frontmatter(tmp: Path):
    target = _build(tmp)
    for rel in ("SKILL.md", "index.tsv", "manifest.json", "scripts/prompt.py"):
        assert (target / rel).is_file(), rel
    assert len(list((target / "prompts").glob("*.md"))) == EXPECTED

    skill = (target / "SKILL.md").read_text(encoding="utf-8")
    assert re.search(r"(?m)^name:\s*skynet-prompt$", skill)
    assert re.search(r"(?m)^description:\s*\S+", skill)
    assert re.search(r"(?m)^agent_created:\s*true$", skill)
    for token in ("{{version}}", "{{count}}", "{{sha}}"):
        assert token not in skill

    manifest = json.loads((target / "manifest.json").read_text(encoding="utf-8"))
    assert manifest["count"] == EXPECTED
    assert manifest["adapter"] == "workbuddy"
    assert re.fullmatch(r"[0-9a-f]{64}", manifest["data_sha256"])


def test_workbuddy_install_is_idempotent_and_upgradeable(tmp: Path):
    target = _build(tmp)
    (target / "prompts" / "upgrade-marker.md").write_text("old", encoding="utf-8")
    proc = _run(BUILD, "--target", target)
    assert proc.returncode == 0, proc.stderr
    assert not (target / "prompts" / "upgrade-marker.md").exists()
    assert not target.with_name(target.name + ".bak").exists()
    assert len(list((target / "prompts").glob("*.md"))) == EXPECTED


def test_workbuddy_helper_query_and_verbatim(tmp: Path):
    target = _build(tmp)
    helper = target / "scripts" / "prompt.py"

    doctor = _run(helper, "doctor")
    assert doctor.returncode == 0, doctor.stderr
    state = json.loads(doctor.stdout)
    assert state["ok"] and state["count"] == EXPECTED

    cats = _run(helper, "categories", "--json")
    assert cats.returncode == 0, cats.stderr
    rows = json.loads(cats.stdout)
    assert len(rows) == 10 and sum(row["count"] for row in rows) == EXPECTED

    listed = _run(helper, "list", "加证据", "--json")
    assert listed.returncode == 0, listed.stderr
    matches = json.loads(listed.stdout)
    assert matches and all(row["scene_name"] == "加证据" for row in matches)

    item_id = matches[0]["id"]
    printed = _run(helper, "print", item_id)
    assert printed.returncode == 0, printed.stderr
    data = json.loads((ROOT / "data" / "prompts.json").read_text(encoding="utf-8"))
    item = next(row for row in data["items"] if row["id"] == item_id)
    assert printed.stdout.rstrip("\n") == item["zh"].rstrip()

    english = _run(helper, "print", item_id, "--field", "en")
    assert english.stdout.rstrip("\n") == item["en"].rstrip()

    missing = _run(helper, "print", "no-such-id")
    assert missing.returncode == 1


def test_workbuddy_widget_is_self_contained_and_uses_sendprompt(tmp: Path):
    target = _build(tmp)
    helper = target / "scripts" / "prompt.py"
    proc = _run(helper, "widget")
    assert proc.returncode == 0, proc.stderr
    page = proc.stdout
    assert "<!DOCTYPE" not in page and "<html" not in page
    assert '<h2 class="sr-only">' in page
    assert "sendPrompt(" in page
    assert "skp-scenes" in page and "skp-items" in page
    assert "var DATA=[[" in page
    assert page.count("[") >= EXPECTED
