@echo off
setlocal EnableExtensions DisableDelayedExpansion
title SpotEase - Install
set "PATH=%ProgramFiles%\nodejs;%LOCALAPPDATA%\spicetify;%PATH%"
cd /d "%~dp0" || goto failed
where node.exe >nul 2>&1 || goto failed
where spicetify.exe >nul 2>&1 || goto failed
chcp 65001 >nul
node.exe "%~dp0hub.cjs"
pause
exit /b
:failed
echo Extract ZIP first. Install Node.js 18+ and Spicetify.
pause
