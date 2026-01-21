@echo off
chcp 65001 >nul
title ADAM - Virtual OS Launcher
color 0A

echo ========================================
echo   ADAM - Virtual OS Launcher
echo ========================================
echo.

REM Change to project directory
cd /d "%~dp0"

REM Check if node_modules exists
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    call npm install
    echo.
)

REM Kill any existing processes on port 3001
echo [INFO] Checking for existing processes on port 3001...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3001') do (
    taskkill /F /PID %%a >nul 2>&1
)
timeout /t 2 >nul

echo.
echo ========================================
echo   Starting ADAM Virtual OS...
echo ========================================
echo.

REM Start Vite Dev Server (Port 3001)
echo [1/2] Starting Dev Server (Port 3001)...
start "🟢 ADAM - Virtual OS" cmd /k "title ADAM - Virtual OS && color 0B && echo ======================================== && echo   ADAM VIRTUAL OS - Port 3001 && echo ======================================== && echo. && npm run dev -- --port 3001"
timeout /t 5 >nul

REM Open browser
echo [2/2] Opening browser...
timeout /t 2 >nul
start http://localhost:3001

echo.
echo ========================================
echo   ✅ ADAM Virtual OS Started!
echo ========================================
echo.
echo Service:
echo   🟢 Dev Server:      http://localhost:3001
echo.
echo Press any key to exit...
pause >nul
exit

