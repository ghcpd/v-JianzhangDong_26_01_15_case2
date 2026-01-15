@echo off
REM ============================================================================
REM Movie Collection Dashboard - Startup Script
REM ============================================================================
REM 
REM This script starts the Movie Collection Dashboard React application.
REM It will:
REM   1. Install dependencies (if node_modules doesn't exist)
REM   2. Start the development server
REM   3. Automatically open the browser to view the application
REM 
REM Prerequisites:
REM   - Node.js (v14 or higher) must be installed
REM   - npm must be available in PATH
REM 
REM Usage:
REM   Simply double-click this file or run: start.bat
REM ============================================================================

echo.
echo ============================================================
echo   Movie Collection Dashboard - Starting Application
echo ============================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo [INFO] Node.js version:
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed or not in PATH.
    echo Please install Node.js which includes npm.
    echo.
    pause
    exit /b 1
)

REM Display npm version
echo [INFO] npm version:
npm --version
echo.

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    npm install
    if %ERRORLEVEL% NEQ 0 (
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

REM Start the development server
echo [INFO] Starting development server...
echo.
echo ============================================================
echo   The application will open in your default browser.
echo   If it doesn't open automatically, go to:
echo   http://localhost:3000
echo.
echo   Press Ctrl+C to stop the server.
echo ============================================================
echo.

REM Start the React development server (this will open the browser automatically)
npm start
