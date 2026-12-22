@echo off
setlocal EnableExtensions DisableDelayedExpansion
title NetEase TW - Test
set "PATH=%ProgramFiles%\nodejs;%PATH%"
chcp 65001 >nul
node.exe "%~dp0test.cjs"
pause
