@echo off
setlocal EnableExtensions DisableDelayedExpansion
title NetEase TW 1.1 - Install or Upgrade
set "PATH=%ProgramFiles%\nodejs;%LOCALAPPDATA%\spicetify;%PATH%"
cd /d "%~dp0" || goto failed
where node.exe >nul 2>&1 || goto failed
where spicetify.exe >nul 2>&1 || goto failed
if not exist "%~dp0Start.cmd" goto failed
if not exist "%~dp0setup.cjs" goto failed
chcp 65001 >nul
node.exe "%~dp0setup.cjs"
if "%errorlevel%"=="10" goto running
if errorlevel 1 goto failed
call "%~dp0Start.cmd"
exit /b %errorlevel%
:running
echo Already running. Keep your original server window open.
pause
exit /b 0
:failed
echo Setup incomplete. Extract the entire ZIP first. Requires Node.js 18+ and Spicetify.
pause
exit /b 1
