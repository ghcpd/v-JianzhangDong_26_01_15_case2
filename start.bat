@echo off
REM ============================================
REM Movie Collection Dashboard - Startup Script
REM ============================================
REM
REM This script will:
REM 1. Check if Node.js is installed
REM 2. Install dependencies if needed
REM 3. Start the development server
REM 4. Automatically open the application in your default browser
REM
REM Usage: Simply double-click this file or run "start.bat" in command prompt
REM ============================================

echo.
echo ========================================
echo   Movie Collection Dashboard
echo   Starting Application...
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo After installation, run this script again.
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed!
    echo.
    echo npm should come with Node.js. Please reinstall Node.js.
    echo.
    pause
    exit /b 1
)

echo [OK] npm is installed
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo [INFO] Dependencies not found. Installing...
    echo This may take a few minutes on first run.
    echo.
    call npm install
    if %errorlevel% neq 0 (
        echo.
        echo [ERROR] Failed to install dependencies!
        echo Please check your internet connection and try again.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [OK] Dependencies installed successfully
) else (
    echo [OK] Dependencies already installed
)

echo.
echo ========================================
echo   Starting Development Server...
echo ========================================
echo.
echo The application will open automatically in your browser.
echo If it doesn't open, navigate to: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server when you're done.
echo.

REM Start the React development server
REM The server will automatically open the browser
call npm start

REM If the server stops, pause to show any error messages
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to start the development server!
    echo.
    pause
)
