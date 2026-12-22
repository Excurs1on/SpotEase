@echo off
setlocal EnableExtensions DisableDelayedExpansion
title Signature 3.0 - Rollback
set "PATH=%ProgramFiles%\nodejs;%LOCALAPPDATA%\spicetify;%PATH%"
cd /d "%~dp0" || goto failed
where node.exe >nul 2>&1 || goto failed
where spicetify.exe >nul 2>&1 || goto failed
if not exist "%~dp0setup.cjs" goto failed
if not exist "%~dp0xlg-excurs1on.js" goto failed
chcp 65001 >nul
node.exe "%~dp0setup.cjs" restore
if errorlevel 1 goto failed
pause
exit /b 0
:failed
echo Rollback incomplete. Extract the complete ZIP. Requires Node.js and Spicetify.
pause
exit /b 1
