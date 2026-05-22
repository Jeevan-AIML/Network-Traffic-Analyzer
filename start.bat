@echo off
echo ========================================
echo  RTP Analyzer - Setup Script
echo ========================================
echo.
echo Navigating to frontend directory...
cd /d "%~dp0"

echo Installing npm packages...
npm install

echo.
echo Starting development server...
npm run dev
