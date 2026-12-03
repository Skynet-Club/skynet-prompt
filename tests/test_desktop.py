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
    assert "Qt.WindowStaysOnTopHint" not in src       # 不再全局置顶
    assert "Qt.FramelessWindowHint | Qt.Tool" in src  # 仅无边框工具窗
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
