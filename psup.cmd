@echo off
setlocal
set "PYTHONUTF8=1"
set "PY=%LOCALAPPDATA%\Programs\Python\Python312\python.exe"
if not exist "%PY%" set "PY=python"
"%PY%" "%~dp0psup" %*
exit /b %ERRORLEVEL%
