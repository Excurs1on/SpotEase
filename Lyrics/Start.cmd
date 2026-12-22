@echo off
setlocal EnableExtensions DisableDelayedExpansion
title NetEase TW - Traditional Chinese
set "PATH=%ProgramFiles%\nodejs;%PATH%"
where node.exe >nul 2>&1 || goto missing
chcp 65001 >nul
node.exe "%~dp0server.cjs"
if errorlevel 1 goto failed
exit /b 0
:missing
echo Node.js is required. Check your installation.
:failed
pause
exit /b 1
