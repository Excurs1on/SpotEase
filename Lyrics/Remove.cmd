@echo off
setlocal EnableExtensions DisableDelayedExpansion
title NetEase TW - Remove
set "PATH=%LOCALAPPDATA%\spicetify;%PATH%"
set "ROOT=%APPDATA%\spicetify"
set "EXT=%ROOT%\Extensions\netease-tw.js"
set "CFG=%ROOT%\config-xpui.ini"
where spicetify.exe >nul 2>&1 || goto failed
if not exist "%CFG%" goto failed
if not exist "%EXT%" goto disable
fc /B "%~dp0netease-tw.js" "%EXT%" >nul 2>&1 || goto conflict
:disable
findstr /I /R /C:"^ *extensions *=.*netease-tw\.js" "%CFG%" >nul || goto apply
spicetify.exe config extensions netease-tw.js- || goto failed
:apply
echo Spotify may restart.
spicetify.exe apply || goto failed
if exist "%EXT%" del /Q "%EXT%"
if exist "%EXT%" goto failed
echo NetEase TW removed. Close the NetEase TW helper window if still open.
pause
exit /b 0
:conflict
echo The local extension differs from this package. Nothing changed.
:failed
echo Removal incomplete. See README.txt.
pause
exit /b 1
