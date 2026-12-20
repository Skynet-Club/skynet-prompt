"""管理后台的数据层：增删改、校验、sha 和备份。"""

from __future__ import annotations

import http.client
import json
import shutil
import threading
from http.server import ThreadingHTTPServer
from pathlib import Path

from skynet_prompt.admin import AdminError, AdminHandler, AdminStore


def make_store(tmp: Path) -> AdminStore:
    source = Path(__file__).resolve().parent.parent / "data"
    target = tmp / "data"
    shutil.copytree(source, target, ignore=shutil.ignore_patterns(".backups"))
    return AdminStore(target)


def item(ident: str = "test-admin-01") -> dict:
    return {
        "id": ident,
        "cat": "goal",
        "author": "测试作者",
        "date": "2026-11-26",
        "url": "https://example.com/source",
        "zh": "中文测试正文。",
        "en": "English test body.",
        "nature": "未核实",
        "excerpt": False,
        "evidence": {"verdict": "unverified"},
        "source": {
            "license": "not-declared",
            "rights_basis": "short-quotation-with-attribution",
            "redistribution": "excerpt-only",
            "note": "",
        },
    }


def test_admin_crud_updates_meta_and_backup(tmp: Path):
    store = make_store(tmp)
    before = store.state()
    before_count = before["stats"]["count"]
    assert before_count > 0

    created = store.save_item(None, item())
    assert created["item"]["id"] == "test-admin-01"
    assert created["state"]["stats"]["count"] == before_count + 1
    assert (tmp / "data" / ".backups").is_dir()
    assert created["state"]["meta"]["sha256"] == created["state"]["sha256"]

    updated_payload = item("test-admin-02")
    updated = store.save_item("test-admin-01", updated_payload)
    assert updated["item"]["id"] == "test-admin-02"
    assert updated["state"]["stats"]["count"] == before_count + 1

    deleted = store.delete_item("test-admin-02")
    assert deleted["state"]["stats"]["count"] == before_count
    rows = json.loads((tmp / "data" / "prompts.json").read_text(encoding="utf-8"))["items"]
    assert not any(row["id"] == "test-admin-02" for row in rows)


def test_admin_rejects_bad_scene_and_duplicate_id(tmp: Path):
    store = make_store(tmp)
    bad = item()
    bad["cat"] = "missing"
    try:
        store.save_item(None, bad)
    except AdminError as exc:
        assert "场景" in str(exc)
    else:
        raise AssertionError("bad scene should fail")

    first = item("test-admin-01")
    store.save_item(None, first)
    try:
        store.save_item(None, first)
    except AdminError as exc:
        assert "已存在" in str(exc)
    else:
        raise AssertionError("duplicate id should fail")


def test_admin_update_syncs_derived_source_and_evidence(tmp: Path):
    store = make_store(tmp)
    payload = item("test-admin-01")
    payload["evidence"] = {
        "verdict": "unverified",
        "checked_at": "2000-01-01T00:00:00+08:00",
        "method": "curl",
    }
    created = store.save_item(None, payload)["item"]
    assert created["source"]["published_at"] == payload["date"]
    assert created["source"]["quote"] == payload["en"]

    changed = item("test-admin-02")
    changed.update({
        "author": "另一位作者",
        "date": "2025-01-02",
        "url": "https://example.com/changed",
        "en": "A new English body.",
        "nature": "他人整理",
        "evidence": {"verdict": "paraphrase"},
        "source": {
            "license": "MIT",
            "rights_basis": "explicit-license",
            "redistribution": "full-text",
            "note": "更新后的备注",
        },
    })
    updated = store.save_item("test-admin-01", changed)["item"]
    assert updated["source"]["url"] == changed["url"]
    assert updated["source"]["author"] == changed["author"]
    assert updated["source"]["published_at"] == changed["date"]
    assert updated["source"]["quote"] == changed["en"]
    assert updated["evidence"]["verdict"] == "paraphrase"
    assert updated["evidence"]["method"] == "admin-edit"
    assert updated["evidence"]["checked_at"] != "2000-01-01T00:00:00+08:00"

    explicit = store.save_item("test-admin-02", {
        "en": "Another body.",
        "source": {"quote": "保留我明确给出的引文", "published_at": "2020-01-01"},
    })["item"]
    assert explicit["source"]["quote"] == "保留我明确给出的引文"
    assert explicit["source"]["published_at"] == "2020-01-01"

    same_text = store.save_item("test-admin-02", {"zh": "只改中文，不改英文"})["item"]
    assert same_text["source"]["quote"] == "保留我明确给出的引文"
    state = store.state()
    assert state["sha256"] == state["meta"]["sha256"]


def test_admin_rejects_malformed_nested_fields(tmp: Path):
    store = make_store(tmp)
    before_data = store.path.read_bytes()
    before_meta = store.meta_path.read_bytes()
    bad_values = [
        ("evidence", ["not", "an", "object"]),
        ("evidence", "unverified"),
        ("evidence", {"verdict": ["verbatim"]}),
        ("source", ["not", "an", "object"]),
        ("source", "bad"),
        ("source", {"license": ["MIT"]}),
        ("source", {"rights_basis": ["explicit-license"]}),
        ("source", {"redistribution": ["full-text"]}),
        ("source", {"note": ["note"]}),
        ("excerpt", "false"),
    ]
    for index, (field, value) in enumerate(bad_values):
        payload = item(f"test-bad-{index}")
        payload[field] = value
        try:
            store.save_item(None, payload)
        except AdminError:
            pass
        else:
            raise AssertionError(f"{field}={value!r} should be rejected")
    assert store.path.read_bytes() == before_data
    assert store.meta_path.read_bytes() == before_meta
    assert not (tmp / "data" / ".backups").exists()


def test_admin_http_crud_and_bad_content_length(tmp: Path):
    store = make_store(tmp)
    server = ThreadingHTTPServer(("127.0.0.1", 0), AdminHandler)
    server.store = store  # type: ignore[attr-defined]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    host, port = server.server_address

    def request(method: str, path: str, payload: object | None = None) -> tuple[int, dict]:
        body = json.dumps(payload, ensure_ascii=False).encode() if payload is not None else None
        headers = {"Content-Type": "application/json"} if body is not None else {}
        conn = http.client.HTTPConnection(host, port, timeout=5)
        try:
            conn.request(method, path, body=body, headers=headers)
            response = conn.getresponse()
            return response.status, json.loads(response.read())
        finally:
            conn.close()

    try:
        status, initial = request("GET", "/api/state")
        assert status == 200
        before = initial["stats"]["count"]

        status, created = request("POST", "/api/items", item("test-http-01"))
        assert status == 201
        assert created["state"]["stats"]["count"] == before + 1

        status, updated = request("PUT", "/api/items/test-http-01",
                                  {**item("test-http-02"), "zh": "更新后的中文"})
        assert status == 200
        assert updated["item"]["id"] == "test-http-02"
        assert updated["item"]["zh"] == "更新后的中文"

        status, current = request("GET", "/api/state")
        ids = [row["id"] for row in current["items"]]
        assert status == 200 and "test-http-01" not in ids and "test-http-02" in ids

        status, deleted = request("DELETE", "/api/items/test-http-02")
        assert status == 200 and deleted["state"]["stats"]["count"] == before

        status, bad = request("POST", "/api/items", {**item("test-http-03"), "evidence": ["bad"]})
        assert status == 400 and "evidence" in bad["error"]

        conn = http.client.HTTPConnection(host, port, timeout=5)
        try:
            conn.putrequest("POST", "/api/items")
            conn.putheader("Content-Type", "application/json")
            conn.putheader("Content-Length", "abc")
            conn.endheaders()
            response = conn.getresponse()
            body = json.loads(response.read())
            assert response.status == 400
            assert "Content-Length" in body["error"]
        finally:
            conn.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)
