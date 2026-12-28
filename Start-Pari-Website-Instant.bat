@echo off
title Pari Birthday Website (Instant SSH Link)
echo ============================================================
echo   Starting Pari's Birthday Surprise Website (Instant Link)...
echo ============================================================
echo.

set "PROJECT_DIR=%~dp0"
set "NODE_EXE=C:\Program Files\nodejs\node.exe"
set "VITE_BIN=%PROJECT_DIR%node_modules\vite\bin\vite.js"

if not exist "%NODE_EXE%" (
  echo [ERROR] node.exe was not found at "%NODE_EXE%".
  pause
  exit /b 1
)

echo [1/2] Starting local production server on http://127.0.0.1:4173 ...
cd /d "%PROJECT_DIR%"
start "Pari Website Server (Keep Open)" /min "%NODE_EXE%" "%VITE_BIN%" preview --port 4173 --host 127.0.0.1 --strictPort

timeout /t 2 /nobreak >nul

echo [2/2] Opening instant free HTTPS link via localhost.run...
echo   Look for the https://....lhr.life link shown below.
echo   Keep BOTH windows open while Pari views the website.
echo ============================================================
echo.

ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=NUL -o ServerAliveInterval=30 -o ServerAliveCountMax=3 -T -R 80:127.0.0.1:4173 nokey@localhost.run

pause
