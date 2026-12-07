# PyInstaller spec：Skynet-Prompt 精简打包
# 在 Analysis 后剔除 Qt hook 无条件收集、但本程序从不使用的二进制/插件，
# 从源头减小 onefile 体积。数据源与外部数据由 build_exe.py 通过 --add-data 注入；
# 本 spec 用 EXTRA_BINARIES / EXTRA_DATAS 环境变量接收 staging 目录。
import os
from pathlib import Path

BUNDLE = Path(os.environ.get("SKYNET_BUNDLE_DIR", ""))
sep = ";" if os.name == "nt" else ":"

# 需要剔除的二进制（按文件名/子路径匹配）
DROP_BINARIES = (
    "opengl32sw.dll",     # 软件 OpenGL 后备渲染器 19.7MB —— 纯 2D 程序用不到
    "libEGL.dll", "libGLESv2.dll", "d3dcompiler_",  # ANGLE / OpenGL ES
    "libcrypto", "libssl",            # OpenSSL —— 无网络请求
    "Qt6Network.dll", "QtNetwork.pyd",  # 无网络
    "qdirect2d.dll",                  # 平台插件，qwindows.dll 足够
    "qtiff.dll", "qjpeg.dll", "qwebp.dll", "qmng.dll", "qtga.dll",  # 图片格式；保留 qico.dll（托盘 ICO 图标依赖它）
    "qopensslbackend.dll",            # TLS 插件
)
# 需要剔除的数据（Qt 自带翻译）
DROP_DATA_SUFFIX = (".qm",)

analysis = Analysis(
    ["picker.py"],
    pathex=[str(Path(SPECPATH))],
    binaries=[],
    datas=[
        (str(BUNDLE / "prompt.svg"), "."),
        (str(BUNDLE / "prompt.ico"), "."),
        (str(BUNDLE / "skynet-prompt"), "skynet-prompt"),
    ],
    hiddenimports=[
        "PySide6.QtSvg", "html", "html.entities", "argparse",
    ],
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[
        "PySide6.QtNetwork", "PySide6.QtOpenGL", "PySide6.QtMultimedia",
        "PySide6.QtQml", "PySide6.QtQuick", "PySide6.QtSql", "PySide6.QtTest",
        "PySide6.QtWebEngineCore", "PySide6.Qt3DCore", "PySide6.QtCharts",
        "PySide6.QtPdf", "PySide6.QtSensors", "PySide6.QtSerialPort",
    ],
    noarchive=False,
)

def _should_drop_bin(name):
    low = name.replace("\\", "/").lower()
    return any(k.lower() in low for k in DROP_BINARIES)

dropped = [b[0] for b in analysis.binaries if _should_drop_bin(b[0])]
analysis.binaries = [b for b in analysis.binaries if not _should_drop_bin(b[0])]
analysis.datas = [d for d in analysis.datas if not d[0].lower().endswith(DROP_DATA_SUFFIX)]
print(f"[spec] dropped {len(dropped)} binaries:")
for d in dropped:
    print("  -", d)

pyz = PYZ(analysis.pure)

exe = EXE(
    pyz,
    analysis.scripts,
    analysis.binaries,
    analysis.datas,
    [],
    name="Skynet-Prompt",
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=False,            # UPX 压缩会破坏 onefile 启动；关闭以保稳定
    upx_exclude=[],
    runtime_tmpdir=None,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
    icon=str(BUNDLE / "prompt.ico"),
)
