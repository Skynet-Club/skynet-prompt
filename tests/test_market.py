"""WorkBuddy 市场包测试：ZIP 结构、frontmatter 字段、数据一致性、无敏感信息。"""
from __future__ import annotations

import json
import re
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "adapters" / "workbuddy"))
import market  # noqa: E402

ADAPTER = ROOT / "adapters" / "workbuddy"
ZIP_PATH = ROOT / "dist" / "workbuddy" / "skynet-prompt-0.0.1.zip"
DATA = json.loads((ROOT / "data" / "prompts.json").read_text(encoding="utf-8"))
META = json.loads((ROOT / "data" / "meta.json").read_text(encoding="utf-8"))
COUNT = len(DATA["items"])

# 全新克隆没有 dist/：测试前按需生成市场包
if not ZIP_PATH.is_file():
    subprocess.run([sys.executable, str(ADAPTER / "market.py")], check=True)


def test_frontmatter_has_all_market_fields():
    text = (ADAPTER / "SKILL.md").read_text(encoding="utf-8")
    fm = text.split("---", 2)[1]
    for field in ("name", "description", "version", "display_name",
                  "display_name_en", "description_zh", "description_en"):
        assert re.search(rf"(?m)^{field}:\s*\S+", fm), f"missing field: {field}"
    assert re.search(r"(?m)^version:\s*0\.0\.1\s*$", fm)


def test_market_script_exists_and_checks():
    src = (ADAPTER / "market.py").read_text(encoding="utf-8")
    assert "validate_tree" in src
    assert "validate_zip" in src
    assert "REQUIRED_FIELDS" in src
    assert "secret_pat" in src                       # 敏感信息扫描
    assert "extra outer directory" in src            # 禁止多余外层目录
    assert "PLUGIN_VERSION = \"0.0.1\"" in src


def test_market_zip_generated():
    assert ZIP_PATH.is_file(), f"missing {ZIP_PATH}"
    assert ZIP_PATH.stat().st_size > 10_000          # 99 条正文，非空壳


def test_market_zip_structure():
    with zipfile.ZipFile(ZIP_PATH) as zf:
        names = zf.namelist()
        top = {n.split("/", 1)[0] for n in names}
        assert "SKILL.md" in top                     # 根目录第一层即 SKILL.md
        assert "skynet-prompt" not in top            # 无多余外层目录
        for need in ("index.tsv", "manifest.json", "scripts/prompt.py"):
            assert need in names, need
        prompts = [n for n in names if n.startswith("prompts/") and n.endswith(".md")]
        assert len(prompts) == COUNT


def test_market_zip_frontmatter_and_manifest():
    with zipfile.ZipFile(ZIP_PATH) as zf:
        skill = zf.read("SKILL.md").decode("utf-8")
        fm = skill.split("---", 2)[1]
        for field in market.REQUIRED_FIELDS:
            assert re.search(rf"(?m)^{field}:\s*\S+", fm), field
        assert re.search(r"(?m)^version:\s*0\.0\.1\s*$", fm)
        for token in ("{{version}}", "{{count}}", "{{sha}}"):
            assert token not in skill
        manifest = json.loads(zf.read("manifest.json").decode("utf-8"))
        assert manifest["count"] == COUNT
        assert manifest["plugin_version"] == "0.0.1"
        assert manifest["data_sha256"] == META["sha256"]
        index = zf.read("index.tsv").decode("utf-8").splitlines()
        assert len(index) - 1 == COUNT               # 减表头


def test_market_zip_no_secrets():
    secret_pat = re.compile(
        r"(?i)(api[_-]?key\s*[:=]\s*['\"]?[A-Za-z0-9_\-]{16,}|"
        r"ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,})"
    )
    with zipfile.ZipFile(ZIP_PATH) as zf:
        for name in zf.namelist():
            text = zf.read(name).decode("utf-8", errors="replace")
            assert not secret_pat.search(text), f"secret in {name}"


def test_dsh_plugin_ships_bundled_backend():
    """A marketplace install has no repo beside it; the admin must be inside the package."""
    plugin = ROOT / "adapters" / "dsh-plugin"
    backend = plugin / "backend"
    for rel in (
        "psup", "skynet_prompt/admin.py", "skynet_prompt/catalog.py",
        "skynet_prompt/admin_ui/index.html", "data/prompts.json", "data/meta.json",
    ):
        bundled = backend / rel
        assert bundled.is_file(), f"missing bundled backend file: {rel}"
        if rel.startswith("skynet_prompt/") or rel.startswith("data/"):
            source = ROOT / (rel if rel.startswith("data/") else rel)
            assert bundled.read_bytes() == source.read_bytes(), f"stale bundled file: {rel}"
    package = json.loads((plugin / "package.json").read_text(encoding="utf-8"))
    assert "backend" in package["files"]
    host = (plugin / "src" / "index.ts").read_text(encoding="utf-8")
    assert "BUNDLED_BACKEND_DIR" in host and "SKYNET_PROMPT_DATA" in host
    assert not list(backend.rglob("__pycache__")), "rebuild backend before publishing"
