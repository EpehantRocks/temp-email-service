@echo off
title Temporary Email Service
color 0A

echo ================================================
echo   Starting Temporary Email Service
echo ================================================
echo.
echo [1/3] Killing any existing Node processes...
taskkill /F /IM node.exe >nul 2>&1
echo.
echo [2/3] Starting Backend Server...
echo   - API Server: http://localhost:4000
echo   - SMTP Server: localhost:2525
echo.
echo [3/3] Starting Frontend Server...
echo   - Web UI: http://localhost:5173
echo.
echo ================================================
echo   SERVERS ARE STARTING...
echo   Browser will open automatically in 5 seconds
echo   Keep this window open while using the service
echo   Press Ctrl+C to stop all servers
echo ================================================
echo.

cd /d "%~dp0"

REM Start backend in background
start "Backend Server" /MIN cmd /c "cd /d "%~dp0backend" && npm run dev"

REM Wait 2 seconds for backend to start
timeout /t 2 /nobreak >nul

REM Start frontend in new window
start "Frontend Server" cmd /c "cd /d "%~dp0frontend" && npm run dev"

REM Wait 3 seconds then open browser
timeout /t 3 /nobreak >nul
start http://localhost:5173

echo.
echo ================================================
echo   SUCCESS! Servers are running!
echo ================================================
echo.
echo   Backend: http://localhost:4000
echo   Frontend: http://localhost:5173
echo.
echo   Check the other windows for server logs
echo   Close those windows or press Ctrl+C to stop
echo ================================================
echo.

pause
