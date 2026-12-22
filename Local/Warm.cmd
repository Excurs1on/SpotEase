@echo off
setlocal EnableExtensions DisableDelayedExpansion
cd /d "%~dp0"
title Local Lyrics - Traditional Chinese
set "PATH=%ProgramFiles%\nodejs;%LOCALAPPDATA%\Programs\Ollama;%PATH%"
where node.exe >nul 2>&1
if errorlevel 1 (
 echo Install Node.js LTS from https://nodejs.org/ then reopen Start.cmd
 start "" "https://nodejs.org/"
 pause
 exit /b 1
)
node.exe "%~dp0lyrics.cjs" --warm
if errorlevel 1 pause
