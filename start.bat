@echo off
:: IndieGamer Hub - Quick Start Script for Windows
:: This script starts both backend and frontend automatically

echo.
echo =========================================
echo   IndieGamer Hub - Quick Start
echo =========================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo [✓] Node.js found
echo.

:: Check if MongoDB is running
netstat -ano | find ":27017" >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: MongoDB may not be running!
    echo Please start MongoDB before continuing.
    echo.
    pause
)

:: Start Backend
echo.
echo [Step 1] Starting Backend Server (Port 5000)...
echo.
start cmd /k "cd indiehub-backend && npm run dev"
timeout /t 3 >nul

:: Start Frontend
echo [Step 2] Starting Frontend Server (Port 3000)...
echo.
start cmd /k "cd indiehub-frontend && npm start"
timeout /t 2 >nul

echo.
echo =========================================
echo   Services Starting...
echo =========================================
echo.
echo [→] Backend: http://localhost:5000
echo [→] Frontend: http://localhost:3000
echo.
echo Opening browser in 5 seconds...
timeout /t 5 >nul

:: Open browser
start http://localhost:3000

echo.
echo [✓] IndieGamer Hub is ready!
echo.
echo To stop services:
echo   1. Close both terminal windows
echo   2. Or press Ctrl+C in each terminal
echo.
pause
