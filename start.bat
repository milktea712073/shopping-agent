@echo off
setlocal
cd /d "%~dp0"
title Shopping Agent

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js not found. Please install Node.js 18+ from https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Installing packages for the first time...
  call npm install
  if errorlevel 1 (
    echo [ERROR] npm install failed. Check your network connection.
    pause
    exit /b 1
  )
)

echo Starting server... The browser will open automatically.
echo Close this window or press Ctrl+C to stop.
set "OPEN_PATH=%~1"
if "%OPEN_PATH%"=="" set "OPEN_PATH=/?condition=S1"
call npm run dev -- --open "%OPEN_PATH%"
pause
