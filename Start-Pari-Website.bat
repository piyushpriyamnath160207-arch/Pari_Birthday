@echo off
title Pari Birthday Website Launcher
echo ============================================================
echo   Starting Pari's Birthday Surprise Website...
echo ============================================================
echo.

set "PROJECT_DIR=%~dp0"
set "NODE_EXE=C:\Program Files\nodejs\node.exe"
set "VITE_BIN=%PROJECT_DIR%node_modules\vite\bin\vite.js"
set "CLOUDFLARED=C:\Program Files (x86)\cloudflared\cloudflared.exe"

if not exist "%NODE_EXE%" (
  echo [ERROR] node.exe was not found at "%NODE_EXE%".
  pause
  exit /b 1
)

if not exist "%VITE_BIN%" (
  echo [ERROR] Vite was not found at "%VITE_BIN%".
  echo Make sure dependencies are installed ^(npm install^).
  pause
  exit /b 1
)

if not exist "%CLOUDFLARED%" (
  echo [ERROR] cloudflared.exe was not found at "%CLOUDFLARED%".
  pause
  exit /b 1
)

echo [0/2] Cleaning up any old tunnel or port 4173 process...
taskkill /F /IM cloudflared.exe >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":4173" ^| findstr "LISTENING"') do taskkill /F /PID %%a >nul 2>&1
timeout /t 1 /nobreak >nul

echo [1/2] Starting local production server on http://127.0.0.1:4173 ...
cd /d "%PROJECT_DIR%"
start "Pari Website Server (Keep Open)" /min "%NODE_EXE%" "%VITE_BIN%" preview --port 4173 --host 127.0.0.1 --strictPort

timeout /t 2 /nobreak >nul

echo [2/2] Creating free public HTTPS link via Cloudflare Tunnel...
echo.
echo   Copy the https://....trycloudflare.com link shown below
echo   and send it to Pari! Keep BOTH windows open while she views it.
echo   (Close this window or run Stop-Pari-Website.bat when done.)
echo ============================================================
echo.

"%CLOUDFLARED%" tunnel --url http://127.0.0.1:4173 --edge-ip-version 4 --protocol http2 --no-autoupdate

pause
