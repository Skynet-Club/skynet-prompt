"""桌面悬浮选择器的无 GUI 测试：数据加载、筛选、安装脚本逻辑。"""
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


def test_install_vbs_script():
    inst = _load("desktop_install", DESKTOP / "install.py")
    py = str(Path("C:/pythonw.exe"))
    picker = str(Path("C:/picker.py"))
    script = inst.vbs_script(Path(picker), Path(py))
    assert "Wscript.Shell" in script
    assert f'"""{py}"" ""{picker}"""' in script
    assert script.count("\n") >= 2
    assert inst.APP_NAME == "Skynet-Prompt"
    assert inst.AUTOSTART_VBS.name == "Skynet-Prompt.vbs"
    assert inst.LEGACY_AUTOSTART_VBS.name == "skynet-prompt.vbs"


def test_picker_compiles():
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    compile(src, str(DESKTOP / "picker.py"), "exec")
    assert "Ctrl+Alt+P" in src or "ctrl+alt+p" in src
    assert "TRIGGER" in src


def test_svg_icon_and_app_name():
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    assert 'APP_NAME = "Skynet-Prompt"' in src       # 统一显示名称
    assert "QSvgRenderer" in src                     # 用原始 SVG 渲染图标
    assert "setWindowIcon" in src                    # 任务管理器/任务栏图标
    assert "setWindowTitle(APP_NAME)" in src
    # 图标文件存在且与原始 DSH 插件 SVG 同源
    icon = DESKTOP / "prompt.svg"
    original = ROOT / "adapters" / "dsh-plugin" / "assets" / "prompt.svg"
    assert icon.exists() and original.exists()
    assert icon.read_bytes() == original.read_bytes()


def test_hotkey_and_trigger_constants():
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    ns = {}
    # 只取常量行，避免 import PySide6 的显示依赖
    for line in src.splitlines():
        if line.startswith(("HOTKEY =", "TRIGGER =")):
            exec(line, ns)
    assert ns["HOTKEY"] == "ctrl+alt+p"
    assert ns["TRIGGER"].strip() == "；；"


def test_semicolon_trigger_wired():
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    assert 'event.name != ";"' in src           # 监听分号键
    assert "is_workbuddy()" in src              # 仅限 WorkBuddy 前台
    assert 'typed_toggle.emit()' in src         # 触发弹窗
    assert "keyboard.hook(on_key, suppress=True)" in src  # 吞掉分号，不上屏


def test_no_search_box():
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    assert "QLineEdit" not in src               # 无搜索框
    assert "self.search" not in src


def test_tab_and_arrow_interactions():
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    assert "Qt.Key_Tab" in src                  # Tab 切中英文
    assert "self.toggle_lang()" in src
    assert '"en" if self.lang == "zh" else "zh"' in src
    # Tab 必须在列表层用事件过滤器拦截：QWidget 默认拿 Tab 做焦点导航并吞掉事件，
    # 冒泡不到顶层 keyPressEvent —— 这正是「Tab 按了却不切语言」的根因。
    assert "installEventFilter(self)" in src
    assert "def eventFilter(self, obj, event)" in src
    assert "QEvent.KeyPress" in src
    assert "return True                     # 消费：阻止默认焦点跳转" in src
    assert "Qt.Key_Left" in src and "Qt.Key_Right" in src  # ←→ 切栏
    assert "_set_focus_col" in src              # 焦点在两栏间切换
    assert "Qt.Key_Up" in src and "Qt.Key_Down" in src     # ↑↓ 当前栏移动
    assert "_move_current" in src               # 当前栏内移动高亮（循环）
    assert "RowDelegate" in src and "focused" in src  # 自定义绘制的聚焦/非聚焦两套高亮
    assert "elidedText" in src                  # 长标题省略号而非硬裁切
    # 固定列宽：不用 QSplitter 比例分配，避免内容 sizeHint 变化引起栏宽窜动
    assert "FIXED_SCENE_W, FIXED_ITEM_W" in src
    assert "setFixedWidth(FIXED_SCENE_W)" in src
    assert "setFixedWidth(FIXED_ITEM_W)" in src
    assert "QSplitter(Qt.Horizontal)" not in src
    assert "setStretchFactor" not in src


def test_tab_switches_language_headless():
    """真实按键验证：Tab 被列表层事件过滤器接管，而不是被 Qt 拿去做焦点导航。"""
    if sys.platform != "win32":
        return
    import os
    os.environ.setdefault("QT_QPA_PLATFORM", "offscreen")
    if str(DESKTOP) not in sys.path:
        sys.path.insert(0, str(DESKTOP))
    from PySide6 import QtCore, QtGui, QtWidgets

    spec = importlib.util.spec_from_file_location("desktop_picker_gui", DESKTOP / "picker.py")
    picker = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(picker)

    app = QtWidgets.QApplication.instance() or QtWidgets.QApplication([])
    w = picker.Picker(picker.load_skill_module(), picker.Bridge())
    w.show()
    app.processEvents()
    # 列宽固定：焦点切换 / 切语言都不能改变布局
    assert w.scene_list.width() == picker.FIXED_SCENE_W
    assert w.item_list.width() == picker.FIXED_ITEM_W

    w._set_focus_col(1)
    target_row = min(3, w.item_list.count() - 1)
    w.item_list.setCurrentRow(target_row)
    zh_title = w.item_list.currentItem().text()
    assert w.lang == "zh"

    def press_tab(target=None):
        QtWidgets.QApplication.sendEvent(
            target or w.item_list,
            QtGui.QKeyEvent(QtCore.QEvent.KeyPress, QtCore.Qt.Key_Tab, QtCore.Qt.NoModifier),
        )

    press_tab()
    assert w.lang == "en"                              # 真的切了语言
    assert w.item_list.currentItem().text() != zh_title
    assert w.focus_col == 1                            # Tab 没把焦点跳到别的栏
    assert w.item_list.currentRow() == target_row      # 选中行保持不变
    assert w.scene_list.width() == picker.FIXED_SCENE_W
    assert w.item_list.width() == picker.FIXED_ITEM_W

    w._set_focus_col(0)
    app.processEvents()
    assert w.scene_list.width() == picker.FIXED_SCENE_W
    assert w.item_list.width() == picker.FIXED_ITEM_W

    press_tab(w.scene_list)  # 焦点在左栏时 Tab 同样生效
    assert w.lang == "zh"
    assert w.item_list.currentItem().text() == zh_title
    assert w.scene_list.width() == picker.FIXED_SCENE_W
    assert w.item_list.width() == picker.FIXED_ITEM_W


def test_global_i18n_switches_all_chrome():
    """Tab 切语言时，列标题 / 场景 / 底栏 / 详情元信息要全部切换，不只是正文。"""
    if sys.platform != "win32":
        return
    import os
    os.environ.setdefault("QT_QPA_PLATFORM", "offscreen")
    if str(DESKTOP) not in sys.path:
        sys.path.insert(0, str(DESKTOP))
    from PySide6 import QtWidgets

    spec = importlib.util.spec_from_file_location("desktop_picker_i18n", DESKTOP / "picker.py")
    picker = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(picker)

    app = QtWidgets.QApplication.instance() or QtWidgets.QApplication([])
    w = picker.Picker(picker.load_skill_module(), picker.Bridge())

    # 中文态：列标题、场景、底栏都是中文
    zh_heads = [h.text() for h, _ in w._col_heads]
    zh_scene = w.scene_list.item(1).text()
    zh_hint = w.hint.text()
    zh_foot = w.col_label.text()
    zh_meta = w.lb_meta.text()
    assert "场" in zh_heads[0] and "提" in zh_heads[1]
    assert zh_scene == "加目标" or zh_scene.startswith("加")
    assert "切栏" in zh_hint
    assert "·  中" in zh_foot
    assert "●" in zh_meta

    # 切到英文
    w.toggle_lang()
    en_heads = [h.text() for h, _ in w._col_heads]
    assert en_heads == ["SCENES", "PROMPTS", "BODY"]
    assert w.scene_list.item(0).text() == "All"       # 全部 → All
    assert w.scene_list.item(1).text() == "Goals"     # 加目标 → Goals
    assert "Column" in w.hint.text() and "切栏" not in w.hint.text()
    assert "EN" in w.col_label.text() and "中" not in w.col_label.text()
    assert "unverified" in w.lb_meta.text()           # verdict 显示英文原键
    assert "逐字引用" not in w.lb_meta.text()

    # 切回中文：全部还原
    w.toggle_lang()
    assert [h.text() for h, _ in w._col_heads] == zh_heads
    assert w.scene_list.item(1).text() == zh_scene
    assert w.hint.text() == zh_hint
    assert w.lb_meta.text() == zh_meta


def test_focus_and_owner_scope():
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    picker = src.split("class Picker(QWidget):", 1)[1].split("class StartupToast", 1)[0]
    assert "Qt.WindowStaysOnTopHint" not in picker    # 选择器本身不再全局置顶
    assert "Qt.FramelessWindowHint | Qt.Tool" in picker  # 仅无边框工具窗
    assert "SetForegroundWindow(hwnd)" in src         # 弹出即抢真实键盘焦点
    assert "BringWindowToTop(hwnd)" in src
    assert "GWLP_HWNDPARENT = -8" in src              # 会话窗口设为 owner
    assert "SetWindowLongPtrW" in src
    assert "def _grab_focus(self)" in src
    assert "QTimer.singleShot(0, self._grab_focus)" in src


def test_inserts_body_at_cursor():
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    assert 'entry.get(self.lang) or entry.get("zh", "")' in src  # 按当前语言取正文
    assert 'keyboard.send("ctrl+v")' in src     # 粘贴到光标处
    assert 'keyboard.send("ctrl+a")' not in src  # 不再全选覆盖，保留已有内容
    assert "backspace" not in src               # 不再逐字退格（会错位）


def test_readme_documents_workflow():
    readme = (DESKTOP / "README.md").read_text(encoding="utf-8")
    for token in ("Ctrl+Alt+P", "install.py", "pythonw", "Tab", "光标处"):
        assert token in readme, token


def test_placement_uses_win32_not_primary_screen():
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    assert "GetWindowRect" in src                 # 用 Win32 取会话框真实矩形
    assert "MonitorFromWindow" in src             # 取会话框所在显示器（支持多屏）
    assert "GetMonitorInfoW" in src               # 取工作区，避开任务栏
    assert "MONITOR_DEFAULTTONEAREST" in src
    assert "primaryScreen()" not in src.split("def _place_near_target(self):")[1].split("def _fallback_center")[0]  # 主路径不用主屏


def test_placement_geometry_headless():
    """注入假会话框矩形，验证同宽 / 上方 / 不遮挡 / 边缘夹紧。"""
    if sys.platform != "win32":
        return
    import os
    os.environ.setdefault("QT_QPA_PLATFORM", "offscreen")
    sys.path.insert(0, str(DESKTOP))   # context 模块同目录，需入 path
    from PySide6 import QtCore, QtWidgets
    app = QtWidgets.QApplication.instance() or QtWidgets.QApplication([])

    picker_mod = _load("desktop_picker_place", DESKTOP / "picker.py")
    w = picker_mod.Picker(picker_mod.load_skill_module(), picker_mod.Bridge())
    W, H = picker_mod.WIN_H, picker_mod.WIN_H  # 高度固定

    # 场景1：屏幕2 上的会话框 (1000,600)-(1800,1000)，上方空间充足
    target = QtCore.QRect(1000, 600, 800, 400)
    work = QtCore.QRect(900, 0, 1020, 1040)
    w._target_rect = lambda: (target, work)
    w._place_near_target()
    assert w.width() == 800                       # 与会话框同宽
    assert w.pos().x() == 1000                    # 左对齐会话框
    assert w.pos().y() + H <= target.top()        # 完全在会话框上方，不遮挡
    assert w.pos().y() + H == target.top() - picker_mod.PLACE_GAP
    assert w.pos().y() >= work.top()              # 未越过屏幕顶

    # 场景2：会话框靠上但下方空间充足 → 退到下方
    target2 = QtCore.QRect(1000, 10, 700, 400)
    w._target_rect = lambda: (target2, work)
    w._place_near_target()
    assert w.width() == 700
    assert w.pos().y() >= target2.bottom()        # 在会话框下方，不遮挡

    # 场景3：会话框比屏幕还宽 → 宽度夹到工作区宽、水平不越界
    target3 = QtCore.QRect(800, 200, 3000, 600)
    w._target_rect = lambda: (target3, work)
    w._place_near_target()
    assert w.width() == work.width()
    assert w.pos().x() >= work.left()
    assert w.pos().x() + w.width() <= work.left() + work.width()  # 开区间右边界不越界
    # 上下都放不下 → 贴会话框顶部，不遮挡底部输入框
    assert w.pos().y() == target3.top()

    # 场景4：取不到目标 → 回退居中，不崩溃
    w._target_rect = lambda: (None, None)
    w._place_near_target()                        # 不抛异常即可

    app.processEvents()


def test_target_prefers_input_box_over_window():
    """弹窗目标必须是 UIA 焦点输入框，而不是整个 agent 窗体。"""
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    ctx = (DESKTOP / "context.py").read_text(encoding="utf-8")
    assert "focused_input_rect" in ctx              # context 提供输入框矩形
    assert "CurrentBoundingRectangle" in ctx        # 用 UIA 控件矩形，不是窗口矩形
    assert "50004" in ctx                           # Edit 控件类型
    assert "context_input_rect" in src              # picker 引用输入框矩形
    body = src.split("def _target_rect(self):")[1].split("def _place_near_target")[0]
    assert "context_input_rect()" in body           # 优先取输入框
    assert "GetWindowRect" in body                  # 回退到窗口矩形
    assert body.index("context_input_rect()") < body.index("GetWindowRect")  # 输入框优先


def test_input_box_alignment_headless():
    """真实场景：输入框在窗体内部且偏右 → 弹窗与输入框左右对齐、同宽。"""
    if sys.platform != "win32":
        return
    import os
    os.environ.setdefault("QT_QPA_PLATFORM", "offscreen")
    sys.path.insert(0, str(DESKTOP))
    from PySide6 import QtCore, QtWidgets
    app = QtWidgets.QApplication.instance() or QtWidgets.QApplication([])

    picker_mod = _load("desktop_picker_input", DESKTOP / "picker.py")
    w = picker_mod.Picker(picker_mod.load_skill_module(), picker_mod.Bridge())

    # 真实测得：agent 窗体 (259,65)-(1699,965) 宽1440；输入框 (744,810)-(1484,874) 宽740
    window_rect = QtCore.QRect(259, 65, 1440, 900)
    input_rect = QtCore.QRect(744, 810, 740, 64)
    work = QtCore.QRect(0, 0, 1828, 1040)

    captured = {"input_called": False}

    def fake_target():
        # 模拟真实 _target_rect：优先输入框，且输入框在窗体内部
        captured["input_called"] = True
        return input_rect, work

    w._target_rect = fake_target
    w._place_near_target()

    assert captured["input_called"]
    assert w.width() == input_rect.width(), "弹窗宽度应等于输入框宽度，不是窗体宽度"
    assert w.width() != window_rect.width(), "不应与 agent 窗体同宽"
    assert w.pos().x() == input_rect.left(), "弹窗左边缘应与输入框左对齐"
    assert w.pos().x() + w.width() == input_rect.left() + input_rect.width(), "弹窗右边缘应与输入框右对齐"
    assert w.pos().y() + w.height() <= input_rect.top(), "弹窗应在输入框正上方，不遮挡"
    app.processEvents()


def test_watchdog_pid_detection_and_launch():
    """watchdog 应检测 PID 存活、用 tasklist（非 OpenProcess，避免 RDP 误判）。"""
    import os
    sys.path.insert(0, str(DESKTOP))
    wd = _load("desktop_watchdog", DESKTOP / "watchdog.py")

    # 当前 python.exe 进程不应被误判为 pythonw 存活
    assert wd._pid_alive(os.getpid()) is False
    assert wd._pid_alive(0) is False                     # 非法 PID
    assert wd._pid_alive(99999999) is False              # 不存在的 PID
    src = (DESKTOP / "watchdog.py").read_text(encoding="utf-8")
    assert '"tasklist"' in src               # 用 tasklist 做存活判断
    alive_body = src.split("def _pid_alive")[1].split("def read_pid")[0]
    assert "subprocess.run" in alive_body    # 实际调用系统命令，不是 ctypes OpenProcess
    assert "k32.OpenProcess" not in alive_body
    assert "def ensure_running" in src
    assert "def install" in src and "schtasks" in src
    assert "def uninstall" in src
    assert "TASK_NAME" in src


def test_picker_writes_pid_file():
    src = (DESKTOP / "picker.py").read_text(encoding="utf-8")
    assert "def write_pid" in src
    assert "def clear_pid" in src
    assert "PID_FILE.write_text" in src
    assert "app.aboutToQuit.connect(cleanup)" in src
    assert "clear_pid()" in src
