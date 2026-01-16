@echo off
:: ============================================
:: Game Collection Tracker - Startup Script
:: ============================================
:: This script installs dependencies and starts the development server.
:: The browser will automatically open to view the application.
::
:: Requirements:
:: - Node.js (v16 or higher) must be installed
:: - npm (comes with Node.js)
::
:: Usage: Double-click this file or run from command prompt
:: ============================================

echo.
echo ============================================
echo   Game Collection Tracker
echo   Personal Game Collection ^& Play Tracker
echo ============================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

:: Display Node.js version
echo [INFO] Checking Node.js version...
node --version
echo.

:: Check if node_modules exists
if not exist "node_modules\" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes on first run...
    echo.
    call npm install
    if %ERRORLEVEL% neq 0 (
        echo.
        echo [ERROR] Failed to install dependencies.
        echo Please check your internet connection and try again.
        pause
        exit /b 1
    )
    echo.
    echo [SUCCESS] Dependencies installed successfully!
    echo.
) else (
    echo [INFO] Dependencies already installed.
    echo.
)

:: Start the development server
echo [INFO] Starting development server...
echo.
echo The application will open automatically in your default browser.
echo.
echo Press Ctrl+C to stop the server when you're done.
echo ============================================
echo.

:: Run the development server (auto-opens browser)
call npm run dev
