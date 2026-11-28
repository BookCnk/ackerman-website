@echo off
title Ackerman Website - Dev Server
cd /d "%~dp0"

echo Stopping any existing process on port 3000...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3000" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)

if exist ".next\dev\lock" del /f /q ".next\dev\lock" >nul 2>&1

echo Starting Ackerman Website on http://localhost:3000 ...
echo Waiting for server to be ready before opening browser...
start "" /b powershell -NoProfile -WindowStyle Hidden -Command "while ($true) { try { $r = Invoke-WebRequest -Uri 'http://localhost:3000' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -ge 200) { Start-Process 'http://localhost:3000'; break } } catch {} Start-Sleep -Milliseconds 500 }"

call npm run dev
pause
