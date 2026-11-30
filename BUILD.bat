@echo off
REM Builds the Windows installer + portable exe. Needs Node.js (https://nodejs.org) installed once.
cd /d "%~dp0"
call npm install
call npm run build
echo.
echo Done. Your files are in the "dist" folder.
pause
