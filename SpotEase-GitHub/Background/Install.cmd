@echo off
setlocal EnableExtensions DisableDelayedExpansion
title NetEase TW Lyrics - install
set "PATH=%ProgramFiles%\nodejs;%PATH%"
cd /d "%~dp0" || goto failed
where node.exe >nul 2>&1 || goto missing
if not exist "%~dp0control.cjs" goto failed
chcp 65001 >nul
:run
node.exe "%~dp0control.cjs" install
set "rc=%errorlevel%"
if not "%rc%"=="10" goto result
echo Close the OLD NetEase TW lyrics window first, then press any key here to retry.
pause >nul
goto run
:result
if not "%rc%"=="0" goto failed
echo.
echo Done. You may close this window.
pause
exit /b 0
:missing
echo Node.js 18 or later is required.
:failed
echo Action incomplete. See the message above. Please extract the entire ZIP first.
pause
exit /b 1
