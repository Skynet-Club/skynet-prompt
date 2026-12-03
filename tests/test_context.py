"""焦点上下文判断测试：Agent 会话触发 / 普通应用不触发。纯规则，无需真实前台。"""
from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DESKTOP = ROOT / "adapters" / "workbuddy" / "desktop"


def _load(name: str, path: Path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_agent_clients_trigger():
    if sys.platform != "win32":
        return
    ctx = _load("ctx_agents", DESKTOP / "context.py")
    agents = [
        ("workbuddy.exe", "WorkBuddy"),
        ("OpenCode.exe", "Skynet-prompt 插件适配 opencode · OpenCode"),
        ("opencode-cli.exe", ""),
        ("DeepSeek Harness.exe", ""),
        ("Trae.exe", "Trae IDE"),
        ("Doubao.exe", "豆包"),
        ("Coze.exe", "扣子"),
        ("Qianwen.exe", "千问办公"),
        ("CodeBuddy.exe", "CodeBuddy"),
        ("Cursor.exe", "Cursor"),
    ]
    original = ctx.foreground_snapshot
    try:
        for proc, title in agents:
            ctx.foreground_snapshot = (
                lambda p=proc, t=title: {"process": p, "title": t, "pid": 1,
                                         "hwnd": 1, "window_class": ""}
            )
            ok, reason = ctx.should_trigger()
            assert ok, f"{proc} 应触发，实际 {reason}"
    finally:
        ctx.foreground_snapshot = original


def test_trigger_cache_invalidates_on_foreground_change():
    """前台应用变化时必须立即失效缓存，否则从 Agent 切到 Word 会误触发。"""
    if sys.platform != "win32":
        return
    ctx = _load("ctx_cache", DESKTOP / "context.py")
    original = ctx.foreground_snapshot
    try:
        ctx.foreground_snapshot = lambda: {
            "process": "workbuddy.exe", "title": "WorkBuddy", "pid": 1,
            "hwnd": 100, "window_class": "",
        }
        ok1, _ = ctx.should_trigger()
        assert ok1 is True

        # 同一前台：命中缓存
        ctx.foreground_snapshot = lambda: {
            "process": "workbuddy.exe", "title": "WorkBuddy", "pid": 1,
            "hwnd": 100, "window_class": "",
        }
        ok2, _ = ctx.should_trigger()
        assert ok2 is True

        # 切到 Word：hwnd + 进程都变了，缓存必须失效
        ctx.foreground_snapshot = lambda: {
            "process": "winword.exe", "title": "报告.docx", "pid": 2,
            "hwnd": 200, "window_class": "",
        }
        ok3, reason = ctx.should_trigger()
        assert ok3 is False, f"切到 Word 不应触发，实际 {reason}"
    finally:
        ctx.foreground_snapshot = original


def test_web_and_terminal_agents_trigger():
    if sys.platform != "win32":
        return
    ctx = _load("ctx_web", DESKTOP / "context.py")
    cases = [
        ("msedge.exe", "豆包 - 深度思考"),
        ("chrome.exe", "通义千问"),
        ("WindowsTerminal.exe", "opencode - powershell"),
        ("cmd.exe", "claude code"),
    ]
    original = ctx.foreground_snapshot
    try:
        for proc, title in cases:
            ctx.foreground_snapshot = (
                lambda p=proc, t=title: {"process": p, "title": t, "pid": 1,
                                         "hwnd": 1, "window_class": ""}
            )
            ok, reason = ctx.should_trigger()
            assert ok, f"{proc}/{title} 应触发，实际 {reason}"
    finally:
        ctx.foreground_snapshot = original


def test_non_agent_apps_do_not_trigger():
    if sys.platform != "win32":
        return
    ctx = _load("ctx_exclude", DESKTOP / "context.py")
    cases = [
        ("notepad.exe", "无标题 - 记事本"),      # txt
        ("WINWORD.EXE", "报告.docx - Word"),     # Word
        ("EXCEL.EXE", "数据.xlsx - Excel"),      # Excel
        ("msedge.exe", "GitHub Copilot CLI - GitHub Docs"),  # 文档页非 Agent
        ("msedge.exe", "百度一下，你就知道"),     # 普通网页/地址栏
        ("explorer.exe", "此电脑"),
        ("powershell.exe", "Windows PowerShell"),
        ("Code.exe", "picker.py - Visual Studio Code"),  # 排除规则不能误伤 opencode
    ]
    original = ctx.foreground_snapshot
    try:
        for proc, title in cases:
            ctx.foreground_snapshot = (
                lambda p=proc, t=title: {"process": p, "title": t, "pid": 1,
                                         "hwnd": 1, "window_class": ""}
            )
            ok, reason = ctx.should_trigger()
            assert not ok, f"{proc}/{title} 不应触发，实际 {reason}"
    finally:
        ctx.foreground_snapshot = original


def test_picker_uses_context_module():
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    assert "from context import should_trigger" in src
    assert "context_should_trigger()" in src
