@echo off
setlocal
set "PATH=%LOCALAPPDATA%\Programs\Ollama;%PATH%"
set "OLLAMA_HOST=127.0.0.1:11434"
echo Stop the lyrics window with Ctrl+C first. This unloads qwen2.5:1.5b for all local users of this model.
ollama.exe stop qwen2.5:1.5b
ollama.exe ps
pause
