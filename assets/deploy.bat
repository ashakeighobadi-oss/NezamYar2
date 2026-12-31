@echo off
setlocal
cd /d "%~dp0"
title NezamYar - Build and Deploy

echo.
echo ==========================================
echo       NezamYar - Build and Deploy
echo ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed.
  echo Install Node.js 22 LTS, then run this file again.
  echo https://nodejs.org/
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm was not found. Reinstall Node.js with npm included.
  pause
  exit /b 1
)

echo [1/3] Checking and installing project dependencies...
call npm install
if errorlevel 1 goto failed

echo.
echo [2/3] Building the production website...
call npm run build
if errorlevel 1 goto failed

if not exist dist\index.html (
  echo [ERROR] Build finished but dist\index.html was not created.
  goto failed
)

echo.
echo [3/3] Deploying to Cloudflare Workers...
echo If requested, sign in to Cloudflare in the browser window.
call npx wrangler deploy
if errorlevel 1 goto failed

echo.
echo ==========================================
echo Deployment command completed.
echo Copy the https URL printed above to open NezamYar.
echo ==========================================
pause
exit /b 0

:failed
echo.
echo Deployment did not finish. Read the error shown above.
pause
exit /b 1
