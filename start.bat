@echo off
REM ========================================
REM Game Collection Tracker - Startup Script
REM ========================================
REM This script automatically:
REM 1. Checks if Node.js is installed
REM 2. Installs dependencies if needed
REM 3. Starts the development server
REM 4. Opens the app in your default browser
REM ========================================

echo.
echo ========================================
echo  Game Collection Tracker - Starting...
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed!
    echo.
    echo Please reinstall Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [OK] npm is installed
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo [INFO] Dependencies not found. Installing...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] Failed to install dependencies!
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [OK] Dependencies installed successfully!
    echo.
) else (
    echo [OK] Dependencies already installed
    echo.
)

REM Start the development server
echo ========================================
echo  Starting Development Server...
echo ========================================
echo.
echo The app will open automatically in your browser at:
echo http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

REM Start the server (webpack-dev-server will open the browser automatically)
call npm start

REM If npm start fails, keep the window open
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Failed to start the server!
    echo.
    pause
)
