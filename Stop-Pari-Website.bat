@echo off
title Stop Pari Birthday Website
echo Stopping Cloudflare Tunnel and local preview server...
taskkill /F /IM cloudflared.exe >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":4173" ^| findstr "LISTENING"') do taskkill /F /PID %%a >nul 2>&1
echo Done! The website and public link are now stopped.
pause
