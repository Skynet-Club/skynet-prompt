#!/usr/bin/env python3
"""焦点上下文判断：识别当前前台是否为「Agent 会话输入」场景。

设计目标（用户原话）：
  - 任意 Agent 客户端里敲 `;;` 触发：豆包 / WorkBuddy / OpenCode /
    deepseek-harness / 扣子 / Trae / 千问办公 ……
  - 非 Agent 场景不触发：记事本(txt) / 浏览器地址栏 / Word / Excel ……

判断分三层信号（能力边界见 README）：
  1. 前台进程名   —— 桌面 Agent 客户端可精确识别（最强信号）
  2. 窗口标题     —— 浏览器里的网页版 Agent / 终端里的 CLI Agent
  3. UIA 焦点控件 —— 浏览器里排除「地址栏」（可选增强，comtypes 可用时启用）

规则集中在下方常量区，用户要加新 Agent 只需改关键词列表。
只依赖标准库；comtypes/pywinauto 缺失时自动降级为「进程名 + 标题」判断。
"""
from __future__ import annotations

import ctypes
import time
from ctypes import wintypes
from pathlib import Path

# ---------------------------------------------------------------- 规则区（可配置）
# 桌面 Agent 客户端：进程名命中任一关键词即视为会话场景
AGENT_PROCESS_KEYWORDS = (
    "workbuddy", "codebuddy",          # WorkBuddy / CodeBuddy
    "opencode",                        # OpenCode（含 opencode-cli / opencode-pty）
    "deepseek",                        # DeepSeek Harness
    "trae",                            # Trae（字节 AI IDE）
    "doubao", "豆包",                   # 豆包桌面版
    "coze", "扣子",                     # 扣子 desktop
    "qwen", "tongyi", "qianwen", "千问", "通义",   # 千问 / 通义办公
    "cursor", "windsurf",              # 常见 AI IDE
    "claude", "aider", "gemini",       # 常见 Agent CLI/客户端
    "chatgpt", "copilot",              # Copilot / ChatGPT 客户端
)

# 明确排除的进程：即便标题含 Agent 关键词也不触发（文档/办公/系统应用）
EXCLUDED_PROCESSES = (
    "notepad", "notepad++",            # txt
    "winword", "word",                 # Word
    "excel",                           # Excel
    "powerpnt", "powershell",          # PPT / PowerShell（注意与 pwsh 区分）
    "explorer",                        # 资源管理器
    "calc", "mspaint",                 # 计算器 / 画图
    "code.exe",                        # VS Code 本体（避免与 Cursor 混淆；装了 Cursor 时进程名是 Cursor）
)

# 浏览器进程：靠「窗口标题」判断是不是网页版 Agent
BROWSER_PROCESSES = ("msedge", "chrome", "chromium", "firefox", "brave", "360se", "qqbrowser")

# 浏览器里，标题命中这些关键词才触发（网页版豆包/千问/扣子/ChatGPT 等）
AGENT_WEB_TITLE_KEYWORDS = (
    "豆包", "doubao", "扣子", "coze", "千问", "通义", "qwen", "tongyi",
    "chatgpt", "claude", "deepseek", "gemini",
    "元宝", "kimi", "智谱", "glm",
)

# 浏览器标题里出现这些词时，判定为「文档/文章」而非 Agent 会话，不触发
AGENT_WEB_TITLE_DENY = (
    "docs", "documentation", "文档", "教程", "github", "blog", "博客", "mdn",
    "w3school", "stack overflow", "cSDN", "知乎", "简书",
)

# 终端进程：在终端里跑 Agent CLI（如 opencode）时靠标题识别
TERMINAL_PROCESSES = ("windowsterminal", "cmd", "conhost", "pwsh", "powershell")
AGENT_TERMINAL_TITLE_KEYWORDS = (
    "opencode", "deepseek", "claude", "aider", "codex", "gemini", "agent",
)

# 浏览器地址栏控件的 UIA 名称：焦点落在这些控件上时不触发
ADDRESSBAR_NAME_KEYWORDS = ("address", "search bar", "地址", "搜索栏", "网址")

# ---------------------------------------------------------------- Win32 基础信号
_u32 = ctypes.windll.user32
_k32 = ctypes.windll.kernel32
_PROCESS_QUERY_LIMITED_INFORMATION = 0x1000


def foreground_snapshot() -> dict:
    """返回前台窗口的 {hwnd, pid, process, title, window_class}。"""
    out = {"hwnd": 0, "pid": 0, "process": "", "title": "", "window_class": ""}
    try:
        hwnd = _u32.GetForegroundWindow()
        if not hwnd:
            return out
        out["hwnd"] = hwnd
        pid = wintypes.DWORD()
        _u32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
        out["pid"] = pid.value
        n = _u32.GetWindowTextLengthW(hwnd)
        buf = ctypes.create_unicode_buffer(n + 1)
        _u32.GetWindowTextW(hwnd, buf, n + 1)
        out["title"] = buf.value
        cls = ctypes.create_unicode_buffer(256)
        _u32.GetClassNameW(hwnd, cls, 256)
        out["window_class"] = cls.value
        hproc = _k32.OpenProcess(_PROCESS_QUERY_LIMITED_INFORMATION, False, pid.value)
        if hproc:
            pb = ctypes.create_unicode_buffer(260)
            sz = wintypes.DWORD(260)
            if _k32.QueryFullProcessImageNameW(hproc, 0, pb, ctypes.byref(sz)):
                out["process"] = Path(pb.value).name.lower()
            _k32.CloseHandle(hproc)
    except Exception:
        pass
    return out


# ---------------------------------------------------------------- UIA 焦点信号（可选）
_uia = None
_uia_failed = False


def _get_uia():
    """惰性加载 IUIAutomation；不可用时返回 None（降级为进程/标题判断）。"""
    global _uia, _uia_failed
    if _uia is not None or _uia_failed:
        return _uia
    try:
        import comtypes.client
        from comtypes.gen import UIAutomationClient as UIA
        _uia = comtypes.client.CreateObject(UIA.CUIAutomation, interface=UIA.IUIAutomation)
    except Exception:
        _uia_failed = True
    return _uia


def focus_snapshot() -> dict:
    """返回当前焦点控件 {control_type, class_name, name, pid}；不可用时空 dict。"""
    uia = _get_uia()
    if not uia:
        return {}
    try:
        el = uia.GetFocusedElement()
        if not el:
            return {}
        return {
            "control_type": el.CurrentControlType,
            "class_name": el.CurrentClassName,
            "name": el.CurrentName or "",
            "pid": el.CurrentProcessId,
        }
    except Exception:
        return {}


# UIA ControlTypeId：可输入控件。WorkBuddy/豆包等 Electron 输入框是 Edit(50004)。
_INPUT_CONTROL_TYPES = {50004, 50030}   # Edit, Document(contenteditable)


def focused_input_rect() -> tuple[int, int, int, int] | None:
    """返回当前焦点【输入框】的屏幕矩形 (l, t, r, b)，拿不到返回 None。

    与 GetWindowRect(整个 agent 窗体) 区分：弹窗要跟会话输入框左右对齐，
    而不是跟整个应用窗体同宽（窗体含左侧会话列表，宽度远大于输入框）。

    仅接受可输入控件，避免焦点落在按钮/列表项时误用其矩形。
    """
    uia = _get_uia()
    if not uia:
        return None
    try:
        el = uia.GetFocusedElement()
        if not el or el.CurrentControlType not in _INPUT_CONTROL_TYPES:
            return None
        br = el.CurrentBoundingRectangle
        l, t, r, b = br.left, br.top, br.right, br.bottom
        if r - l < 80 or b - t < 16:      # 明显不是可用的输入框尺寸
            return None
        return l, t, r, b
    except Exception:
        return None


# ---------------------------------------------------------------- 判断主逻辑
def _has(text: str, keywords) -> bool:
    t = text.lower()
    return any(k.lower() in t for k in keywords)


def _exact_process(proc: str, keywords) -> bool:
    """进程名精确匹配：去掉 .exe 后与关键词全等，避免 code.exe 误伤 opencode.exe。"""
    stem = proc.lower().removesuffix(".exe")
    return any(stem == k.lower().removesuffix(".exe") for k in keywords)


# 触发判断结果短缓存：连续两个分号间隔很短、前台窗口几乎不会变，
# 没必要每次都重复做 UIA 焦点查询（单次约 2ms，会拖慢全局键盘钩子）。
# 键包含 hwnd + 进程 + 标题，前台任一变化即失效，保证跨应用切换判断正确。
_CACHE_TTL = 0.25          # 秒
_cache = [None, 0.0, None, None]   # [键, 到期时间, 判定, 理由]


def should_trigger() -> tuple[bool, str]:
    """返回 (是否应触发, 判定理由)。理由便于调试与托盘日志。"""
    snap = foreground_snapshot()
    key = (snap["hwnd"], snap["process"], snap["title"])
    now = time.monotonic()
    if _cache[0] == key and _cache[2] is not None and now < _cache[1]:
        return _cache[2], _cache[3]

    result = _decide(snap)
    _cache[0] = key
    _cache[1] = now + _CACHE_TTL
    _cache[2], _cache[3] = result
    return result


def _decide(snap: dict) -> tuple[bool, str]:
    """真正的前台判定逻辑（由 should_trigger 缓存调用）。"""
    proc = snap["process"]
    title = snap["title"]

    # 没有前台进程信息 → 保守不触发
    if not proc:
        return False, "no-foreground"

    # 1) 明确排除的文档/办公/系统应用（精确匹配，避免子串误伤）
    if _exact_process(proc, EXCLUDED_PROCESSES):
        return False, f"excluded-process:{proc}"

    # 2) 桌面 Agent 客户端（最强信号）
    if _has(proc, AGENT_PROCESS_KEYWORDS):
        return True, f"agent-process:{proc}"

    # 3) 浏览器：标题命中网页版 Agent 才触发，并用 UIA 排除地址栏
    if _has(proc, BROWSER_PROCESSES):
        if _has(title, AGENT_WEB_TITLE_DENY):
            return False, f"browser-doc-page:{title[:30]}"
        if not _has(title, AGENT_WEB_TITLE_KEYWORDS):
            return False, f"browser-not-agent:{title[:30]}"
        focus = focus_snapshot()
        if focus and _has(focus.get("name", ""), ADDRESSBAR_NAME_KEYWORDS):
            return False, "browser-address-bar"
        return True, f"agent-web:{title[:30]}"

    # 4) 终端里跑 Agent CLI：靠标题识别
    if _has(proc, TERMINAL_PROCESSES):
        if _has(title, AGENT_TERMINAL_TITLE_KEYWORDS):
            return True, f"agent-terminal:{title[:30]}"
        return False, f"terminal-not-agent:{title[:30]}"

    # 5) 其他（txt 之外的普通应用、未知进程）→ 保守不触发
    return False, f"unknown-process:{proc}"


# ---------------------------------------------------------------- 兼容旧接口
def is_workbuddy() -> bool:
    """旧接口兼容：仅判断是否为 WorkBuddy 前台（picker 已改用 should_trigger）。"""
    return "workbuddy" in foreground_snapshot()["process"] or "codebuddy" in foreground_snapshot()["process"]


if __name__ == "__main__":
    import json
    snap = foreground_snapshot()
    ok, reason = should_trigger()
    print(json.dumps({
        "foreground": snap,
        "focus": focus_snapshot(),
        "trigger": ok,
        "reason": reason,
    }, ensure_ascii=False, indent=2))
