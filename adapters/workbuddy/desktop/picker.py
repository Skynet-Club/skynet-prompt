#!/usr/bin/env python3
"""skynet-prompt 桌面悬浮选择器（WorkBuddy 适配器）。

两种唤起方式：(1) 在 WorkBuddy 窗口里敲 "；；"（连续两次分号键）自动弹窗；
(2) 全局热键 Ctrl+Alt+P。分号键用低级钩子抑制（不上屏），所以选中条目后
可直接把提示词正文粘贴到输入框光标处，不覆盖已有内容。

交互：←/→ 切换左栏分类 / 中栏条目；↑/↓ 在当前栏移动并高亮；
Tab 切换中/英文正文；Enter / 双击选中并插入到光标处；Esc 关闭。无搜索框。

设计原则：奥卡姆剃刀——只保留必要的元素。中栏只显示标题，作者 / 场景 /
verdict 等元信息集中在右栏详情，不重复；尺寸紧凑，装饰克制。

数据直接复用已安装 Skill 的 scripts/prompt.py，保证与会话内 Skill 同源。

依赖：PySide6、keyboard（均 --user 安装即可，Windows 下无需管理员权限）。
"""
from __future__ import annotations

import ctypes
import importlib.util
import os
import sys
import threading
import time
from ctypes import wintypes
from pathlib import Path

import keyboard
from context import should_trigger as context_should_trigger
from context import focused_input_rect as context_input_rect

from PySide6 import QtCore, QtGui, QtWidgets
from PySide6.QtCore import Qt, QTimer, QObject, Signal, QPoint, QRect, QRectF, QSize
from PySide6.QtGui import QColor, QFont, QPainter, QPen, QIcon, QPixmap
from PySide6.QtCore import QPropertyAnimation
from PySide6.QtSvg import QSvgRenderer
from PySide6.QtWidgets import (
    QApplication, QWidget, QFrame, QVBoxLayout, QHBoxLayout,
    QListWidget, QListWidgetItem, QLabel,
    QSystemTrayIcon, QMenu, QStyledItemDelegate, QStyle,
)

APP_NAME = "Skynet-Prompt"
HOTKEY = "ctrl+alt+p"
TRIGGER = "；； "

# PyInstaller 打包后资源在 _MEIPASS 临时目录；源码运行时用脚本所在目录
BUNDLE_DIR = Path(getattr(sys, "_MEIPASS", Path(__file__).resolve().parent))
ICON_SVG = BUNDLE_DIR / "prompt.svg"             # 原始项目 SVG（dsh-plugin/assets）
ICON_ICO = BUNDLE_DIR / "prompt.ico"              # EXE / 托盘图标（Windows 托盘对 ICO 支持最好）
SKILL_ROOT = Path.home() / ".workbuddy" / "skynet-prompt"
SKILL_ROOT_ALT = Path.home() / ".workbuddy" / "skills" / "skynet-prompt"
BUNDLED_SKILL = BUNDLE_DIR / "skynet-prompt"      # EXE 内嵌的 Skill 数据副本
# watchdog 用 PID 文件判断进程存活；强杀会留残文件，但进程已死照样能识别并拉起
RUN_DIR = Path.home() / ".skynet-prompt"
PID_FILE = RUN_DIR / "picker.pid"
# 单实例：命名互斥体（Local\ 前缀 = 每会话隔离，兼容 RDP/多用户）；
# 第二实例写 TIP_SIGNAL 请求首个实例弹提示，自己静默退出，不留第二个托盘图标。
MUTEX_NAME = r"Local\Skynet-Prompt-SingleInstance"
TIP_SIGNAL = RUN_DIR / "tip_request.signal"

# ---------------------------------------------------------------- palette
# 低饱和墨绿深色系 —— 靠明度分层，不靠边框与装饰
BASE      = "#0b0f0e"
SURFACE   = "#101614"
SURFACE_2 = "#151e1a"
SURFACE_3 = "#1c2822"
BORDER    = "#212d27"
BORDER_LT = "#2d3d34"
MINT      = "#84d4ac"
MINT_DIM  = "#4f8a6e"
AMBER     = "#d0a35c"
TEXT      = "#e6ede8"
TEXT_2    = "#a2b2a9"
TEXT_3    = "#6a7d72"

# 紧凑布局
SHADOW_MARGIN = 12
SHELL_W, SHELL_H = 820, 500
WIN_W, WIN_H = SHELL_W + SHADOW_MARGIN * 2, SHELL_H + SHADOW_MARGIN * 2
BAR_H, FOOT_H = 36, 30
COL_HEADER_H = 26
ROW_H = 34
FIXED_SCENE_W, FIXED_ITEM_W = 164, 279   # 固定列宽，剩余给正文栏
MIN_POPUP_W = 700                        # 前两列固定 443 + 正文最小宽度，再窄布局会挤坏
PLACE_GAP = 8                            # 弹窗与会话框边缘的间距

# Win32 多屏定位：RDP 下 Qt 可能只枚举到主屏，改用 Win32 拿会话框真实矩形与所在显示器
class _RECT(ctypes.Structure):
    _fields_ = [("left", wintypes.LONG), ("top", wintypes.LONG),
                ("right", wintypes.LONG), ("bottom", wintypes.LONG)]


class _MONITORINFO(ctypes.Structure):
    _fields_ = [("cbSize", wintypes.DWORD), ("rcMonitor", _RECT),
                ("rcWork", _RECT), ("dwFlags", wintypes.DWORD)]


GA_ROOT = 2
MONITOR_DEFAULTTONEAREST = 2

FONT_UI = "Microsoft YaHei UI"
FONT_MONO = "Consolas"

# ---------------------------------------------------------------- i18n
# Tab 切换语言时，整个窗体（列标题 / 场景 / 底栏 / 详情元信息）统一换语言。
# 场景英译只用于界面展示，不改变 id 与数据里的 scene 键。
SCENE_EN = {
    "goal": "Goals", "depth": "Depth", "constraint": "Constraints",
    "breadth": "Breadth", "reader": "Readers", "evidence": "Evidence",
    "time": "Time", "check": "Checks", "execution": "Execution",
}

I18N = {
    "zh": {
        "all": "全部", "col_scene": "场 景", "col_item": "提 示 词", "col_body": "正 文",
        "hint": "← →  切栏     ↑ ↓  移动     Tab  中 / 英     Enter  插入     Esc  关闭",
        "col": "分类", "focus_col": "提示词", "lang": "中",
        "empty": "没有匹配的提示词。", "load_fail": "读取失败：",
    },
    "en": {
        "all": "All", "col_scene": "SCENES", "col_item": "PROMPTS", "col_body": "BODY",
        "hint": "← →  Column     ↑ ↓  Move     Tab  ZH / EN     Enter  Insert     Esc  Close",
        "col": "Scenes", "focus_col": "Prompts", "lang": "EN",
        "empty": "No matching prompts.", "load_fail": "Load failed: ",
    },
}

# verdict 三档的中文标签（数据里是英文键；英文态直接显示原键）
VERDICT_ZH = {"verbatim": "逐字引用", "paraphrase": "改写", "unverified": "未核实"}


def scene_label(row: dict, lang: str) -> str:
    """场景显示名：中文用数据里的 scene_name，英文用英译映射。"""
    if lang == "en":
        return SCENE_EN.get(row.get("scene", ""), row.get("scene_name", ""))
    return row.get("scene_name", "")


def make_font(px: int, bold: bool = False, mono: bool = False) -> QFont:
    f = QFont(FONT_MONO if mono else FONT_UI)
    f.setPixelSize(px)
    f.setBold(bold)
    return f


# ---------------------------------------------------------------- data layer
def load_skill_module():
    """加载提示词数据层。优先级：已安装 Skill（与会话内同源）> EXE 内嵌副本。

    源码开发态依赖已安装 Skill；打包为独立 EXE 后用内嵌副本，
    这样没装 WorkBuddy / 没装 Skill 的机器也能直接用。
    """
    candidates = (SKILL_ROOT, SKILL_ROOT_ALT, BUNDLED_SKILL)
    script = next((r / "scripts" / "prompt.py" for r in candidates
                   if (r / "scripts" / "prompt.py").exists()), None)
    if script is None:
        raise RuntimeError(
            "找不到 skynet-prompt 数据层（scripts/prompt.py）。\n"
            "源码运行请先执行 python adapters/workbuddy/build.py 安装。"
        )
    spec = importlib.util.spec_from_file_location("skp_prompt", script)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


# ---------------------------------------------------------------- bridge
class Bridge(QObject):
    toggle = Signal()
    typed_toggle = Signal()
    quit_app = Signal()


# ---------------------------------------------------------------- row delegate
class RowDelegate(QStyledItemDelegate):
    """列表项绘制：单行标题 + 聚焦态强调竖条。

    scene 行右侧带计数徽章；item 行只有标题——作者 / 场景 / verdict 都在
    右栏详情里，这里不重复。
    """
    def __init__(self, parent=None, kind: str = "scene", focused: bool = True):
        super().__init__(parent)
        self.kind = kind              # "scene" 带计数 / "item" 纯标题
        self.focused = focused

    def sizeHint(self, option, index) -> QSize:
        return QSize(10, ROW_H)

    def paint(self, painter: QPainter, option, index):
        rect = option.rect
        selected = bool(option.state & QStyle.State_Selected)
        hover = bool(option.state & QStyle.State_MouseOver)
        p = rect.adjusted(4, 1, -4, -1)

        painter.save()
        painter.setRenderHint(QPainter.Antialiasing, True)

        if selected:
            bg = QColor(SURFACE_3) if self.focused else QColor("#18211d")
            painter.setPen(Qt.NoPen)
            painter.setBrush(bg)
            painter.drawRoundedRect(p, 6, 6)
            bar = QRect(p.left() + 1, p.top() + 7, 2, p.height() - 14)
            painter.setBrush(QColor(MINT) if self.focused else QColor(MINT_DIM))
            painter.drawRoundedRect(bar, 1, 1)
            left = p.left() + 12
        elif hover:
            painter.setPen(Qt.NoPen)
            painter.setBrush(QColor(SURFACE_3))
            painter.drawRoundedRect(p, 6, 6)
            left = p.left() + 10
        else:
            left = p.left() + 10

        title = str(index.data(Qt.DisplayRole) or "")

        def elide(text: str, width: int) -> str:
            # 长标题省略号，不硬裁切
            return painter.fontMetrics().elidedText(text, Qt.ElideRight, max(1, width))

        # 计数徽章只留给场景栏
        badge = str(index.data(Qt.UserRole + 1) or "") if self.kind == "scene" else ""
        badge_w = 28 if badge else 0

        painter.setFont(make_font(12, bold=selected and self.focused))
        painter.setPen(QColor(TEXT if (selected or self.focused) else TEXT_2))
        tr = QRect(left, p.top(), max(1, p.width() - (left - p.left()) - badge_w - 4), p.height())
        painter.drawText(tr, Qt.AlignVCenter, elide(title, tr.width()))

        if badge:
            painter.setFont(make_font(10, mono=True))
            painter.setPen(QColor(AMBER if selected and self.focused else TEXT_3))
            br = QRect(p.right() - badge_w, p.top(), badge_w - 4, p.height())
            painter.drawText(br, Qt.AlignRight | Qt.AlignVCenter, badge)

        painter.restore()


# ---------------------------------------------------------------- foreground helpers
def foreground_window() -> str:
    """返回前台窗口的可执行文件名（小写），失败返回空串。"""
    try:
        u32 = ctypes.windll.user32
        hwnd = u32.GetForegroundWindow()
        if not hwnd:
            return ""
        pid = wintypes.DWORD()
        u32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
        PROCESS_QUERY_LIMITED_INFORMATION = 0x1000
        k32 = ctypes.windll.kernel32
        hproc = k32.OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, False, pid.value)
        if not hproc:
            return ""
        buf = ctypes.create_unicode_buffer(260)
        size = wintypes.DWORD(260)
        ok = k32.QueryFullProcessImageNameW(hproc, 0, buf, ctypes.byref(size))
        k32.CloseHandle(hproc)
        if ok:
            return Path(buf.value).name.lower()
    except Exception:
        pass
    return ""


def is_workbuddy() -> bool:
    """前台是否为 WorkBuddy / Electron 会话窗体。"""
    name = foreground_window()
    return any(k in name for k in ("workbuddy", "codebuddy", "electron"))


# ---------------------------------------------------------------- main window
class Picker(QWidget):
    def __init__(self, skill, bridge: Bridge):
        super().__init__()
        self.skill = skill
        self.bridge = bridge
        self.rows = skill.load_index()
        self.target_hwnd = None
        self.scene_key = ""
        self.lang = "zh"          # Tab 切换 zh / en
        self.focus_col = 0        # 0=左栏场景  1=中栏条目；←→ 切栏，↑↓ 在当前栏移动
        self._drag_pos = None

        # 不全局置顶：只做无边框工具窗，靠 owner 保持在触发会话之上，
        # 切到其他应用时随会话一起被覆盖。
        self.setWindowFlags(Qt.FramelessWindowHint | Qt.Tool)
        self.setAttribute(Qt.WA_TranslucentBackground, True)
        # 宽度随目标会话框变化（下方 _place_near_target 会 resize），高度保持固定
        self.setFixedHeight(WIN_H)
        self.setMinimumWidth(MIN_POPUP_W)
        self.resize(WIN_W, WIN_H)
        self.setWindowTitle(APP_NAME)
        self.setWindowIcon(make_icon())   # 任务管理器 / 任务栏显示此图标

        # 外壳：圆角 + 柔和外阴影，四周留透明边距给阴影
        shell = QFrame(self)
        shell.setObjectName("shell")
        shell.setGeometry(SHADOW_MARGIN, SHADOW_MARGIN, SHELL_W, SHELL_H)
        shell.setStyleSheet(
            f"QFrame#shell{{background:{SURFACE};border:1px solid {BORDER};"
            f"border-radius:12px;}}"
        )
        # 静态阴影：QGraphicsDropShadowEffect 会强制软件合成，实测让弹出从
        # 3.5ms 涨到 8ms（峰值 22ms）。这里只画一次到 pixmap，弹出时零开销。
        # 宽度变化时由 _rebuild_shell 重绘，仍保持"每次弹出不重绘"。
        self._shadow = self._make_shadow(WIN_W)
        self.shell = shell

        outer = QVBoxLayout(shell)
        outer.setContentsMargins(0, 0, 0, 0)
        outer.setSpacing(0)

        # ---------------- 顶栏：仅标识 + 拖动区，不堆统计
        bar = QFrame()
        bar.setFixedHeight(BAR_H)
        bar.setStyleSheet(
            f"QFrame{{background:{SURFACE_2};border-top-left-radius:12px;"
            f"border-top-right-radius:12px;border-bottom:1px solid {BORDER};}}"
        )
        bl = QHBoxLayout(bar)
        bl.setContentsMargins(18, 0, 18, 0)
        brand = QLabel(APP_NAME.upper())
        brand.setFont(make_font(10, mono=True))
        brand.setStyleSheet(f"color:{TEXT_3};letter-spacing:2px;")
        bl.addWidget(brand)
        bl.addStretch(1)
        self.bar = bar
        outer.addWidget(bar)

        # ---------------- 三栏
        # 固定列宽，不用 QSplitter：它会随内容 sizeHint（中/英标题长度不同）
        # 重新分配空间，切焦点或切语言时栏宽会窜动。
        self.scene_list = QListWidget()
        self.item_list = QListWidget()
        self.scene_list.setHorizontalScrollBarPolicy(Qt.ScrollBarAlwaysOff)
        self.item_list.setHorizontalScrollBarPolicy(Qt.ScrollBarAlwaysOff)

        self.scene_delegate = RowDelegate(self, kind="scene", focused=True)
        self.item_delegate = RowDelegate(self, kind="item", focused=False)
        self._row_delegates = (self.scene_delegate, self.item_delegate)
        self.scene_list.setItemDelegate(self.scene_delegate)
        self.item_list.setItemDelegate(self.item_delegate)

        # Tab 必须在这里拦截：QWidget 默认把 Tab 当作「焦点跳到下一个控件」
        # 并消费掉，事件不会冒泡到顶层 keyPressEvent，toggle_lang 永远收不到。
        self.scene_list.installEventFilter(self)
        self.item_list.installEventFilter(self)

        list_qss = (
            f"QListWidget{{background:transparent;border:0;outline:0;}}"
            f"QScrollBar:vertical{{background:transparent;width:7px;margin:0;}}"
            f"QScrollBar::handle:vertical{{background:{BORDER_LT};border-radius:3px;"
            f"min-height:30px;}}"
            f"QScrollBar::add-line:vertical,QScrollBar::sub-line:vertical{{height:0;}}"
        )
        self.scene_list.setStyleSheet(list_qss)
        self.item_list.setStyleSheet(list_qss)

        self._col_heads = []

        def column(i18n_key: str):
            host = QWidget()
            hl = QVBoxLayout(host)
            hl.setContentsMargins(0, 0, 0, 0)
            hl.setSpacing(0)
            head = QLabel(I18N[self.lang][i18n_key])
            head.setFixedHeight(COL_HEADER_H)
            head.setFont(make_font(10))
            head.setStyleSheet(f"color:{TEXT_3};letter-spacing:2px;padding-left:14px;")
            hl.addWidget(head)
            self._col_heads.append((head, i18n_key))
            return host, hl

        scene_col, scene_hl = column("col_scene")
        item_col, item_hl = column("col_item")
        detail_col, detail_hl = column("col_body")

        scene_hl.addWidget(self.scene_list, 1)
        item_hl.addWidget(self.item_list, 1)

        # 右栏详情：元信息集中在这里，中栏不再重复
        detail_card = QFrame()
        detail_card.setObjectName("detailCard")
        detail_card.setStyleSheet(
            f"QFrame#detailCard{{background:{SURFACE_2};border:1px solid {BORDER};"
            f"border-radius:9px;}}"
        )
        dc = QVBoxLayout(detail_card)
        dc.setContentsMargins(16, 14, 16, 14)
        dc.setSpacing(0)

        self.lb_title = QLabel()
        self.lb_title.setFont(make_font(13, bold=True))
        self.lb_title.setWordWrap(True)
        self.lb_title.setStyleSheet(f"color:{TEXT};")
        dc.addWidget(self.lb_title)

        self.lb_meta = QLabel()
        self.lb_meta.setFont(make_font(10))
        self.lb_meta.setStyleSheet(f"color:{TEXT_3};margin-top:8px;")
        dc.addWidget(self.lb_meta)

        sep = QFrame()
        sep.setFixedHeight(1)
        sep.setStyleSheet(f"background:{BORDER};")
        sep.setContentsMargins(0, 12, 0, 12)
        dc.addWidget(sep)
        dc.addSpacing(12)

        self.lb_body = QLabel()
        self.lb_body.setFont(make_font(14))
        self.lb_body.setWordWrap(True)
        self.lb_body.setAlignment(Qt.AlignTop)
        self.lb_body.setStyleSheet(f"color:{TEXT};line-height:165%;")
        dc.addWidget(self.lb_body, 1)

        detail_hl.addWidget(detail_card, 1)
        detail_hl.setContentsMargins(10, 0, 14, 12)

        scene_col.setFixedWidth(FIXED_SCENE_W)
        item_col.setFixedWidth(FIXED_ITEM_W)
        detail_col.setMinimumWidth(0)

        def vline():
            line = QFrame()
            line.setFixedWidth(1)
            line.setStyleSheet(f"background:{BORDER};")
            return line

        cols = QWidget()
        cl = QHBoxLayout(cols)
        cl.setContentsMargins(0, 0, 0, 0)
        cl.setSpacing(0)
        cl.addWidget(scene_col)
        cl.addWidget(vline())
        cl.addWidget(item_col)
        cl.addWidget(vline())
        cl.addWidget(detail_col, 1)
        outer.addWidget(cols, 1)

        # ---------------- 底栏：一行极简键位提示，不用胶囊堆砌
        foot = QFrame()
        foot.setFixedHeight(FOOT_H)
        foot.setStyleSheet(
            f"QFrame{{background:{SURFACE_2};border-top:1px solid {BORDER};"
            f"border-bottom-left-radius:12px;border-bottom-right-radius:12px;}}"
        )
        fl = QHBoxLayout(foot)
        fl.setContentsMargins(18, 0, 18, 0)

        self.hint = QLabel(I18N[self.lang]["hint"])
        self.hint.setFont(make_font(10))
        self.hint.setStyleSheet(f"color:{TEXT_3};")
        fl.addWidget(self.hint)
        fl.addStretch(1)

        self.col_label = QLabel()
        self.col_label.setFont(make_font(10))
        self.col_label.setStyleSheet(f"color:{TEXT_2};")
        fl.addWidget(self.col_label)
        outer.addWidget(foot)

        # ---------------- 信号
        self.scene_list.currentRowChanged.connect(self._on_scene)
        self.item_list.currentRowChanged.connect(self._on_item)
        self.scene_list.itemClicked.connect(lambda *_: self._set_focus_col(0))
        self.item_list.itemClicked.connect(lambda *_: self._set_focus_col(1))
        self.item_list.itemDoubleClicked.connect(lambda *_: self.insert_selection())
        self.bridge.toggle.connect(self.toggle)
        self.bridge.typed_toggle.connect(self.toggle_typed)
        self.bridge.quit_app.connect(QApplication.quit)

        self._render_scenes()
        self._render_items()        # _render_scenes 屏蔽了信号，这里显式初始化条目
        self._update_foot()

    # ---- window control ----
    def _make_shadow(self, width: int) -> QPixmap:
        """按给定宽度渲染静态阴影（含透明边距）。"""
        pix = QPixmap(width, WIN_H)
        pix.fill(Qt.transparent)
        sp = QPainter(pix)
        sp.setRenderHint(QPainter.Antialiasing, True)
        sp.setPen(Qt.NoPen)
        shell_w = width - SHADOW_MARGIN * 2
        for i in range(8, 0, -1):
            spread = i * 1.6
            alpha = int(30 * (9 - i) / 8)
            sp.setBrush(QColor(0, 0, 0, alpha))
            sp.drawRoundedRect(
                QRectF(SHADOW_MARGIN - spread, SHADOW_MARGIN - spread + 3,
                       shell_w + spread * 2, SHELL_H + spread * 2),
                12 + spread, 12 + spread,
            )
        sp.end()
        return pix

    def _rebuild_shell(self, width: int):
        """窗口宽度变化时，同步外壳几何与阴影。前两列固定宽不变，正文栏吃掉剩余。"""
        shell_w = width - SHADOW_MARGIN * 2
        self.shell.setGeometry(SHADOW_MARGIN, SHADOW_MARGIN, shell_w, SHELL_H)
        self._shadow = self._make_shadow(width)

    def _target_rect(self):
        """返回 (会话输入框 QRect, 所在屏幕工作区 QRect)，失败返回 (None, None)。

        优先用 UIA 焦点【输入框】矩形：弹窗要与会话输入框左右对齐、同宽，
        而不是跟整个 agent 窗体同宽（窗体含左侧会话列表，宽得多）。
        取不到输入框时回退到前台窗口矩形，保证不崩溃。

        显示器/工作区用 Win32 按窗口句柄取：RDP 下 Qt 可能只枚举到主屏。
        """
        if not self.target_hwnd:
            return None, None
        try:
            u = ctypes.windll.user32
            mi = _MONITORINFO()
            mi.cbSize = ctypes.sizeof(_MONITORINFO)
            mon = u.MonitorFromWindow(self.target_hwnd, MONITOR_DEFAULTTONEAREST)
            if not u.GetMonitorInfoW(mon, ctypes.byref(mi)):
                return None, None
            w = mi.rcWork
            work = QRect(w.left, w.top, w.right - w.left, w.bottom - w.top)

            # 1) 首选：UIA 焦点输入框（真正的会话框），与它左右对齐
            try:
                box = context_input_rect()
            except Exception:
                box = None
            if box:
                l, t, r, b = box
                rect = QRect(l, t, r - l, b - t)
                if not rect.isEmpty() and rect.intersects(work):
                    return rect, work

            # 2) 回退：整个前台窗口矩形
            r = _RECT()
            if not u.GetWindowRect(self.target_hwnd, ctypes.byref(r)):
                return None, None
            return (
                QRect(r.left, r.top, r.right - r.left, r.bottom - r.top),
                work,
            )
        except Exception:
            return None, None

    def _place_near_target(self):
        """弹窗与目标会话框同宽、贴在其正上方（不遮挡）；空间不足时退到下方。

        取不到目标窗口时回退到"当前屏幕居中"，行为与旧版一致。
        """
        rect, work = self._target_rect()
        if rect is None or work is None or rect.isEmpty() or work.isEmpty():
            self._fallback_center()
            return

        # 宽度 = 会话框宽度，夹在 [最小可读宽度, 工作区宽度] 之间
        width = max(MIN_POPUP_W, min(rect.width(), work.width()))
        if width != self.width():
            self.resize(width, WIN_H)
            self._rebuild_shell(width)

        # 水平：与会话框左对齐；若会话框比屏幕宽（跨屏），夹回工作区
        x = rect.left()
        x = max(work.left(), min(x, work.left() + work.width() - width))

        # 垂直：优先放在会话框正上方，留 PLACE_GAP 间距（完全不遮挡）
        y = rect.top() - WIN_H - PLACE_GAP
        if y < work.top():                       # 上方空间不够 → 尝试会话框下方
            y = rect.bottom() + PLACE_GAP
        if y + WIN_H > work.top() + work.height():
            # 上下都放不下（会话框几乎占满屏幕）：贴会话框顶部，
            # 宁可盖住历史消息区，也不遮挡底部输入框（用户正在打字的位置）。
            y = rect.top()
        y = max(work.top(), min(y, work.top() + work.height() - WIN_H))

        self.move(x, y)

    def _fallback_center(self):
        screen = QApplication.primaryScreen().geometry()
        self.move((screen.width() - self.width()) // 2, (screen.height() - self.height()) // 3)

    def _open(self):
        if self.isVisible():
            self.hide()
            return
        try:
            self.target_hwnd = ctypes.windll.user32.GetForegroundWindow()
        except Exception:
            self.target_hwnd = None
        # 场景列表固定，构造时已渲染；这里只重置选中项，不再 clear+重建整张列表
        # （重建会连带触发 currentRowChanged → _on_scene → _render_items 整串刷新）。
        if self.scene_list.currentRow() != 0:
            self.scene_list.setCurrentRow(0)
        else:
            self.scene_key = ""
            self._render_items()
        self._place_near_target()
        self.show()
        self.raise_()
        self.activateWindow()
        self._set_focus_col(0)      # 默认光标落在左侧分类栏
        # activateWindow() 在全局钩子触发时拿不到真正的前台焦点，方向键会失灵。
        # show() 后 winId 已有效，立即抢一次；下一轮兜底一次应对前台锁定。
        self._grab_focus()
        QTimer.singleShot(0, self._grab_focus)

    def _grab_focus(self):
        try:
            user32 = ctypes.windll.user32
            hwnd = int(self.winId())
            owner = self.target_hwnd
            if owner and owner != hwnd:
                set_owner = getattr(user32, "SetWindowLongPtrW", None) or user32.SetWindowLongW
                set_owner(hwnd, -8, owner)     # GWLP_HWNDPARENT = -8
            user32.BringWindowToTop(hwnd)
            user32.SetForegroundWindow(hwnd)
        except Exception:
            pass
        self.scene_list.setFocus()

    def toggle(self):
        self._open()

    def toggle_typed(self):
        # 用户在 WorkBuddy 输入框敲了「；；」自动弹窗（两个分号已被钩子吞掉）
        self._open()

    def paintEvent(self, event):
        # 把预渲染阴影画到透明背景上，随后子控件（shell）覆盖其上
        painter = QPainter(self)
        painter.setRenderHint(QPainter.Antialiasing, True)
        painter.drawPixmap(0, 0, self._shadow)
        painter.end()

    def mousePressEvent(self, event):
        local = event.position().toPoint() - QPoint(SHADOW_MARGIN, SHADOW_MARGIN)
        if event.button() == Qt.LeftButton and self.bar.geometry().contains(local):
            self._drag_pos = event.globalPosition().toPoint() - self.frameGeometry().topLeft()
            event.accept()
        else:
            super().mousePressEvent(event)

    def mouseMoveEvent(self, event):
        if self._drag_pos is not None and event.buttons() & Qt.LeftButton:
            self.move(event.globalPosition().toPoint() - self._drag_pos)
            event.accept()
        else:
            super().mousePressEvent(event)

    def mouseReleaseEvent(self, event):
        self._drag_pos = None
        super().mouseReleaseEvent(event)

    def eventFilter(self, obj, event):
        """在列表控件消费按键之前接管 Tab。

        焦点在 QListWidget 上时，QWidget 默认会用 Tab 做焦点导航（跳到另一栏）
        并吞掉事件，顶层 keyPressEvent 收不到。这里提前截获，只切语言、不换焦点。
        """
        if (event.type() == QtCore.QEvent.KeyPress
                and obj in (self.scene_list, self.item_list)
                and event.key() == Qt.Key_Tab):
            self.toggle_lang()
            return True                     # 消费：阻止默认焦点跳转
        return super().eventFilter(obj, event)

    def keyPressEvent(self, event):
        k = event.key()
        if k == Qt.Key_Escape:
            self.hide()
        elif k == Qt.Key_Tab:
            self.toggle_lang()
        elif k in (Qt.Key_Enter, Qt.Key_Return):
            self.insert_selection()
        elif k in (Qt.Key_Left, Qt.Key_Right):
            # ←→ 在两栏之间切换焦点（左栏分类 ↔ 中栏条目）
            self._set_focus_col(0 if k == Qt.Key_Left else 1)
        elif k in (Qt.Key_Up, Qt.Key_Down):
            # ↑↓ 在当前聚焦的栏内移动并高亮
            self._move_current(-1 if k == Qt.Key_Up else 1)
        else:
            super().keyPressEvent(event)

    def _active_list(self):
        return self.scene_list if self.focus_col == 0 else self.item_list

    def _set_focus_col(self, col: int):
        self.focus_col = col
        target = self._active_list()
        self.scene_delegate.focused = (col == 0)
        self.item_delegate.focused = (col == 1)
        self.scene_list.viewport().update()
        self.item_list.viewport().update()
        target.setFocus()
        self._update_foot()

    def _move_current(self, delta: int):
        lst = self._active_list()
        n = lst.count()
        if not n:
            return
        lst.setCurrentRow((lst.currentRow() + delta) % n)   # 循环移动并高亮

    def toggle_lang(self):
        row = self.item_list.currentRow()   # 先记住选中行，切语言后不跳回第一条
        self.lang = "en" if self.lang == "zh" else "zh"
        self._apply_language()              # 列标题 / 场景 / 底栏 / 详情元信息全部切换
        self._render_scenes()               # 重建场景列表为对应语言
        self._render_items()
        if self.item_list.count():
            self.item_list.setCurrentRow(min(max(row, 0), self.item_list.count() - 1))
        self._on_item(self.item_list.currentRow())  # 用新语言刷新详情栏

    def _apply_language(self):
        """把窗体内所有静态文案统一切到当前语言。"""
        t = I18N[self.lang]
        for head, key in self._col_heads:
            head.setText(t[key])
        self.hint.setText(t["hint"])
        self._update_foot()

    def _update_foot(self):
        t = I18N[self.lang]
        col_txt = t["col"] if self.focus_col == 0 else t["focus_col"]
        self.col_label.setText(f"{col_txt}  ·  {t['lang']}")

    # ---- rendering ----
    def _render_scenes(self):
        t = I18N[self.lang]
        keep_key = self.scene_key
        blocker = QtCore.QSignalBlocker(self.scene_list)
        self.scene_list.clear()
        counts = {}
        for row in self.rows:
            counts[row["scene"]] = counts.get(row["scene"], 0) + 1
        first = QListWidgetItem(t["all"])
        first.setData(Qt.DisplayRole, t["all"])
        first.setData(Qt.UserRole, "")
        first.setData(Qt.UserRole + 1, str(len(self.rows)))
        self.scene_list.addItem(first)
        seen = set()
        for row in self.rows:
            key = row["scene"]
            if key in seen:
                continue
            seen.add(key)
            label = scene_label(row, self.lang)
            it = QListWidgetItem(label)
            it.setData(Qt.DisplayRole, label)
            it.setData(Qt.UserRole, key)
            it.setData(Qt.UserRole + 1, str(counts[key]))
            it.setToolTip(label)
            self.scene_list.addItem(it)
        # 尽量保留当前场景选中项；信号屏蔽期间恢复，不触发 _on_scene 连锁
        target = 0
        for i in range(self.scene_list.count()):
            if (self.scene_list.item(i).data(Qt.UserRole) or "") == keep_key:
                target = i
                break
        self.scene_list.setCurrentRow(target)
        del blocker
        self.scene_key = keep_key

    def _filtered(self):
        out = []
        for row in self.rows:
            if self.scene_key and row["scene"] != self.scene_key:
                continue
            out.append(row)
        return out

    def _render_items(self, *_):
        # 重建列表会触发 currentRowChanged → _on_item → load_entry 一整串连锁；
        # 这里先屏蔽信号，末尾只按需刷新一次详情，避免重复 IO 与绘制。
        blocker = QtCore.QSignalBlocker(self.item_list)
        self.item_list.clear()
        for row in self._filtered():
            title = row["title_zh"] if self.lang == "zh" else (row["title_en"] or row["title_zh"])
            it = QListWidgetItem(title)
            it.setData(Qt.DisplayRole, title)
            it.setData(Qt.UserRole, row["id"])
            it.setToolTip(title)
            self.item_list.addItem(it)
        if self.item_list.count():
            self.item_list.setCurrentRow(0)
        else:
            self.lb_title.setText("")
            self.lb_meta.setText("")
            self.lb_body.setText(I18N[self.lang]["empty"])
        del blocker
        self._on_item(self.item_list.currentRow())   # 屏蔽期只在这里刷新一次详情

    def _on_scene(self, row_idx):
        if row_idx < 0:
            return
        item = self.scene_list.item(row_idx)
        if item:
            self.scene_key = item.data(Qt.UserRole) or ""
            self._render_items()

    def _on_item(self, row_idx):
        if row_idx < 0:
            return
        item = self.item_list.item(row_idx)
        if not item:
            return
        item_id = item.data(Qt.UserRole)
        t = I18N[self.lang]
        try:
            entry = self.skill.load_entry(item_id)
        except Exception as exc:
            self.lb_body.setText(f'{t["load_fail"]}{exc}')
            return
        body_key = "zh" if self.lang == "zh" else "en"
        body = entry.get(body_key) or entry.get("zh", "")
        # 场景名与 verdict 随语言切换：英文态显示英译场景 + 原始 verdict 键
        scene = scene_label(entry, self.lang) or entry.get("scene_name", "")
        verdict = entry.get("verdict", "")
        if verdict and self.lang == "zh":
            verdict = VERDICT_ZH.get(verdict, verdict)
        meta = f'{entry.get("id", item_id)}  ·  {scene}  ·  {entry.get("author", "")}'
        if verdict:
            meta += f'  ·  ● {verdict}'
        self.lb_title.setText(item.text())
        self.lb_meta.setText(meta)
        self.lb_body.setText(body)

    @staticmethod
    def _esc(text: str) -> str:
        return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\n", "<br>")

    # ---- insert ----
    def insert_selection(self):
        item = self.item_list.currentItem()
        if not item:
            return
        item_id = item.data(Qt.UserRole)
        try:
            entry = self.skill.load_entry(item_id)
            payload = entry.get(self.lang) or entry.get("zh", "")
        except Exception:
            payload = f"{TRIGGER}{item_id}"
        self.hide()
        QApplication.clipboard().setText(payload)
        QTimer.singleShot(120, self._paste)

    def _paste(self):
        # 分号键已被低级钩子抑制、不会上屏，所以直接 Ctrl+V 插入光标处即可，
        # 不覆盖输入框已有内容。
        if self.target_hwnd:
            try:
                user32 = ctypes.windll.user32
                if user32.IsIconic(self.target_hwnd):
                    user32.ShowWindow(self.target_hwnd, 9)  # SW_RESTORE
                user32.SetForegroundWindow(self.target_hwnd)
            except Exception:
                pass
        QTimer.singleShot(80, lambda: keyboard.send("ctrl+v"))


# ---------------------------------------------------------------- tray + app
class StartupToast(QWidget):
    """启动提示卡片：不依赖 Windows 通知设置，必定可见。

    Windows 下 QSystemTrayIcon.showMessage 走传统 balloon，受「专注助手 /
    ToastEnabled=0 / 远程会话」等影响经常被系统吞掉。这里自绘一张置顶卡片，
    显示在托盘上方，淡入 → 停留 → 淡出后自毁，不抢焦点、不进任务栏。
    """
    CARD_W, CARD_H = 340, 78
    MARGIN = 10                       # 透明边距给阴影
    LIFE_MS = 3200                    # 停留时长

    def __init__(self, icon: QIcon, title: str, subtitle: str):
        super().__init__()
        self.setWindowFlags(
            Qt.FramelessWindowHint | Qt.Tool | Qt.WindowStaysOnTopHint
        )
        self.setAttribute(Qt.WA_TranslucentBackground, True)
        self.setAttribute(Qt.WA_ShowWithoutActivating, True)
        self.setFixedSize(self.CARD_W + self.MARGIN * 2, self.CARD_H + self.MARGIN * 2)
        self.setWindowTitle(APP_NAME)

        cw, ch = self.CARD_W, self.CARD_H
        m = self.MARGIN

        # 静态阴影（画一次到 pixmap，避免 QGraphicsDropShadowEffect 的合成开销）
        self._shadow = QPixmap(self.size())
        self._shadow.fill(Qt.transparent)
        sp = QPainter(self._shadow)
        sp.setRenderHint(QPainter.Antialiasing)
        for i in range(10, 0, -1):
            a = int(28 * (1 - i / 11.0))
            sp.setPen(Qt.NoPen)
            sp.setBrush(QColor(0, 0, 0, a))
            sp.drawRoundedRect(
                m - i, m - i, cw + i * 2, ch + i * 2, 14 + i, 14 + i
            )
        sp.end()

        # 卡片内容
        icon_lbl = QLabel(self)
        icon_lbl.setGeometry(m + 16, m + 19, 40, 40)
        icon_lbl.setPixmap(icon.pixmap(40, 40))
        icon_lbl.setAttribute(Qt.WA_TransparentForMouseEvents, True)

        t = QLabel(title, self)
        t.setGeometry(m + 68, m + 17, cw - 84, 22)
        t.setFont(make_font(11, bold=True))
        t.setStyleSheet(f"color:{MINT};background:transparent;")
        t.setAttribute(Qt.WA_TransparentForMouseEvents, True)

        s = QLabel(subtitle, self)
        s.setGeometry(m + 68, m + 40, cw - 84, 20)
        s.setFont(make_font(9))
        s.setStyleSheet(f"color:{TEXT_2};background:transparent;")
        s.setAttribute(Qt.WA_TransparentForMouseEvents, True)
        self._anim = None

    def paintEvent(self, _event):
        p = QPainter(self)
        p.setRenderHint(QPainter.Antialiasing)
        p.drawPixmap(0, 0, self._shadow)
        m = self.MARGIN
        p.setPen(Qt.NoPen)
        p.setBrush(QColor(SURFACE_2))
        p.drawRoundedRect(m, m, self.CARD_W, self.CARD_H, 12, 12)
        p.setBrush(Qt.NoBrush)
        p.setPen(QPen(QColor(BORDER_LT), 1))
        p.drawRoundedRect(m + 0.5, m + 0.5, self.CARD_W - 1, self.CARD_H - 1, 12, 12)
        # 左侧柠檬绿竖条点缀
        p.setPen(Qt.NoPen)
        p.setBrush(QColor(MINT))
        p.drawRoundedRect(m, m + 16, 3, self.CARD_H - 32, 1.5, 1.5)
        p.end()

    def _place(self):
        """定位到主屏工作区右下角（托盘上方），用 Win32 坐标兼容 RDP 多屏。"""
        u = ctypes.windll.user32
        mi = _MONITORINFO()
        mi.cbSize = ctypes.sizeof(_MONITORINFO)
        mon = u.MonitorFromWindow(u.GetDesktopWindow(), MONITOR_DEFAULTTONEAREST)
        if u.GetMonitorInfoW(mon, ctypes.byref(mi)):
            r = mi.rcWork
            x = r.right - self.width() - 12
            y = r.bottom - self.height() - 12
        else:
            sw, sh = u.GetSystemMetrics(0), u.GetSystemMetrics(1)
            x, y = sw - self.width() - 12, sh - self.height() - 12
        self.move(x, y)

    def popup(self):
        self._place()
        self.setWindowOpacity(0.0)
        self.show()
        self.raise_()
        self._fade(0.0, 1.0, 260, self._hold)

    def _fade(self, frm, to, dur, done):
        self._anim = QPropertyAnimation(self, b"windowOpacity")
        self._anim.setDuration(dur)
        self._anim.setStartValue(frm)
        self._anim.setEndValue(to)
        self._anim.finished.connect(done)
        self._anim.start()

    def _hold(self):
        QTimer.singleShot(self.LIFE_MS, lambda: self._fade(1.0, 0.0, 380, self.close))


def make_icon() -> QIcon:
    """用项目原始 SVG（prompt.svg）渲染多尺寸图标。

    原始 SVG 是黑底 + 柠檬绿双图形标志，与 DSH 插件 / 项目品牌一致。
    直接渲染 SVG 而非手绘，保证托盘与任务管理器里的图标同源。
    """
    icon = QIcon()
    if ICON_ICO.exists():
        icon.addFile(str(ICON_ICO))
        if not icon.isNull():
            return icon
    if ICON_SVG.exists():
        renderer = QSvgRenderer(str(ICON_SVG))
        if renderer.isValid():
            for size in (16, 20, 24, 32, 48, 64, 128, 256):
                pix = QPixmap(size, size)
                pix.fill(Qt.transparent)
                p = QPainter(pix)
                p.setRenderHint(QPainter.Antialiasing, True)
                renderer.render(p)
                p.end()
                icon.addPixmap(pix)
            if not icon.isNull():
                return icon
    # 兜底：SVG 缺失时手绘一个简约图标
    pix = QPixmap(64, 64)
    pix.fill(Qt.transparent)
    p = QPainter(pix)
    p.setRenderHint(QPainter.Antialiasing)
    p.setBrush(QColor(MINT))
    p.setPen(Qt.NoPen)
    p.drawRoundedRect(6, 6, 52, 52, 13, 13)
    p.end()
    return QIcon(pix)


def write_pid():
    """写 PID 文件供 watchdog 检测存活。"""
    try:
        RUN_DIR.mkdir(parents=True, exist_ok=True)
        PID_FILE.write_text(str(os.getpid()), encoding="utf-8")
    except Exception:
        pass


def clear_pid():
    try:
        if PID_FILE.exists() and PID_FILE.read_text(encoding="utf-8").strip() == str(os.getpid()):
            PID_FILE.unlink()
    except Exception:
        pass


def acquire_single_instance():
    """获取单实例锁。

    返回 (is_first, mutex_handle)。获取失败时保守当作首个实例，
    避免互斥体异常导致程序完全无法启动。
    """
    k32 = ctypes.windll.kernel32
    k32.CreateMutexW.argtypes = [wintypes.LPVOID, wintypes.BOOL, wintypes.LPCWSTR]
    k32.CreateMutexW.restype = wintypes.HANDLE
    k32.GetLastError.restype = wintypes.DWORD
    mutex = k32.CreateMutexW(None, False, MUTEX_NAME)
    if not mutex:
        return True, None
    if k32.GetLastError() == 183:  # ERROR_ALREADY_EXISTS
        k32.CloseHandle(mutex)
        return False, None
    return True, mutex   # 句柄保持不关闭，进程退出时系统自动释放


def request_tip():
    """第二实例：写信号文件，请首个实例弹一次 tips。"""
    try:
        RUN_DIR.mkdir(parents=True, exist_ok=True)
        TIP_SIGNAL.write_text(str(time.time_ns()), encoding="utf-8")
    except Exception:
        pass


def selftest() -> int:
    """无 GUI 自检：验证数据层与内嵌资源，结果写到文件（供打包后验证用）。"""
    result = RUN_DIR / "selftest.txt"
    lines = []
    try:
        mod = load_skill_module()
        rows = mod.load_index()
        entry = mod.load_entry(rows[0]["id"])
        lines += [f"OK data: {len(rows)} rows",
                  f"OK load_entry: {rows[0]['id']} -> {list(entry)[:5]}",
                  f"icon ico: {ICON_ICO.exists()}  svg: {ICON_SVG.exists()}"]
    except Exception as exc:
        import traceback
        lines += ["FAIL: " + repr(exc), traceback.format_exc()]
    RUN_DIR.mkdir(parents=True, exist_ok=True)
    result.write_text("\n".join(lines), encoding="utf-8")
    return 0 if lines[0].startswith("OK") else 1


def traycheck() -> int:
    """带 GUI 的托盘诊断：真实创建 QApplication + 托盘，把状态写入文件。

    与 selftest 不同，这里必须创建 QApplication（isSystemTrayAvailable 需要它，
    否则会段错误）。用于验证打包后 qico.dll / 托盘 / 气泡是否真的可用。
    """
    result = RUN_DIR / "traycheck.txt"
    lines: list[str] = []

    def save():
        RUN_DIR.mkdir(parents=True, exist_ok=True)
        result.write_text("\n".join(lines), encoding="utf-8")

    try:
        app = QApplication(sys.argv)
        app.setQuitOnLastWindowClosed(False)
        lines.append("QApplication: OK")
        try:
            lines.append(f"isSystemTrayAvailable: {QSystemTrayIcon.isSystemTrayAvailable()}")
        except Exception as exc:
            lines.append(f"isSystemTrayAvailable ERROR: {exc!r}")
        icon = make_icon()
        lines.append(f"icon isNull: {icon.isNull()}")
        lines.append(f"icon sizes: {[ (s.width(), s.height()) for s in icon.availableSizes() ]}")
        tray = QSystemTrayIcon(icon, app)
        tray.setToolTip(f"{APP_NAME} · 托盘诊断")
        tray.show()
        lines.append(f"tray visible (immediate): {tray.isVisible()}")

        def finish():
            lines.append(f"tray visible (after 1.2s loop): {tray.isVisible()}")
            try:
                tray.showMessage(
                    f"{APP_NAME} 已启动",
                    "托盘诊断气泡 · 能看到即说明托盘正常",
                    QSystemTrayIcon.Information,
                    4000,
                )
                lines.append("showMessage: called")
            except Exception as exc:
                lines.append(f"showMessage ERROR: {exc!r}")
            save()
            app.quit()

        QTimer.singleShot(1200, finish)
        return app.exec()
    except Exception as exc:
        import traceback
        lines.append("FAIL: " + repr(exc))
        lines.append(traceback.format_exc())
        save()
        return 1


def main() -> int:
    if "--selftest" in sys.argv:
        return selftest()
    if "--traycheck" in sys.argv:
        return traycheck()
    # 单实例 gate：必须最先做。已有实例时只请求它弹 tips，本进程立即退出，
    # 不建托盘、不注册热键、不写 PID（避免多图标 / 多钩子抢占 / watchdog 误判）。
    is_first, mutex = acquire_single_instance()
    if not is_first:
        request_tip()
        return 0
    write_pid()
    app = QApplication(sys.argv)
    app.setQuitOnLastWindowClosed(False)
    try:
        skill = load_skill_module()
    except Exception as exc:
        QtWidgets.QMessageBox.critical(None, APP_NAME, str(exc))
        return 1

    bridge = Bridge()
    picker = Picker(skill, bridge)

    app_icon = make_icon()
    app.setWindowIcon(app_icon)
    tray = QSystemTrayIcon(app_icon, app)
    tray.setToolTip(f"{APP_NAME} · 热键 {HOTKEY}")
    menu = QMenu()
    menu.setStyleSheet(
        f"QMenu{{background:{SURFACE_2};color:{TEXT};border:1px solid {BORDER};"
        f"border-radius:8px;padding:4px;}}"
        f"QMenu::item{{padding:8px 18px;border-radius:5px;}}"
        f"QMenu::item:selected{{background:{SURFACE_3};color:{MINT};}}"
    )
    act_show = menu.addAction("显示选择器")
    act_show.triggered.connect(bridge.toggle.emit)
    menu.addSeparator()
    act_quit = menu.addAction("退出")
    act_quit.triggered.connect(bridge.quit_app.emit)
    tray.setContextMenu(menu)
    tray.activated.connect(lambda reason: bridge.toggle.emit()
                           if reason == QSystemTrayIcon.Trigger else None)
    tray.show()

    keyboard.add_hotkey(HOTKEY, bridge.toggle.emit)

    # 敲「；；」自动弹窗。用 suppress 钩子把两个分号都吞掉（不上屏），
    # 这样输入框里不会残留 ；；，选中后正文可直接插到光标处。
    # 若 1.2s 内只敲了一个分号（不是触发词），补发该分号，避免正常输入丢失。
    last_semi = [0.0]

    def on_key(event):
        if event.event_type != "down" or event.name != ";":
            return True                       # 非分号键：放行
        agent, reason = context_should_trigger()  # 判断当前焦点是否为 Agent 会话
        if not agent:
            return True                       # 非 Agent 场景（txt/浏览器地址栏/Word/Excel）：放行
        now = time.monotonic()
        if now - last_semi[0] < 1.2:
            last_semi[0] = 0.0
            bridge.typed_toggle.emit()        # 第二个分号：吞掉并弹窗
            return False
        last_semi[0] = now

        def restore():
            # 若这次分号未被第二次消费，说明用户只是想输入一个分号 → 补发
            if last_semi[0] == now:
                last_semi[0] = 0.0
                try:
                    keyboard.write(";")       # 注入事件不会再被 blocking hook 吞掉
                except Exception:
                    pass

        timer = threading.Timer(1.2, restore)
        timer.daemon = True
        timer.start()
        return False                          # 第一个分号：先吞掉

    keyboard.hook(on_key, suppress=True)

    def cleanup():
        try:
            keyboard.unhook_all()
        except Exception:
            pass
        try:
            if mutex:
                ctypes.windll.kernel32.CloseHandle(mutex)
        except Exception:
            pass
        clear_pid()

    app.aboutToQuit.connect(cleanup)

    # 启动提示：双保险。
    # 1) 自绘卡片——不依赖 Windows 通知设置，必定可见（主力）；
    # 2) Qt 托盘气泡——部分环境能显示，作为补充，失败也无副作用。
    def show_tip():
        toast = StartupToast(
            app_icon,
            f"{APP_NAME} 已启动",
            f"托盘常驻 · 按 {HOTKEY.upper()} 或输入 ；； 唤起选择器",
        )
        app._startup_toast = toast   # 持有引用，防止被 GC 提前销毁（新 toast 会替换旧的）
        toast.popup()
        tray.showMessage(
            f"{APP_NAME} 已启动",
            f"托盘常驻 · 按 {HOTKEY} 或输入 ；； 唤起选择器",
            QSystemTrayIcon.Information,
            4000,
        )

    QTimer.singleShot(800, show_tip)

    # 单实例：轮询信号文件。第二实例双击时只写信号后退出，由本实例弹 tips，
    # 因此托盘始终只有一个图标、只有一个键盘钩子。
    last_tip = [TIP_SIGNAL.read_text(encoding="utf-8").strip()
                if TIP_SIGNAL.exists() else ""]

    def watch_tip_request():
        try:
            cur = TIP_SIGNAL.read_text(encoding="utf-8").strip() if TIP_SIGNAL.exists() else ""
        except OSError:
            return
        if cur and cur != last_tip[0]:
            last_tip[0] = cur
            show_tip()

    tip_watch = QTimer()
    tip_watch.timeout.connect(watch_tip_request)
    tip_watch.start(500)
    app._tip_watch = tip_watch   # 持有引用
    return app.exec()


if __name__ == "__main__":
    raise SystemExit(main())
