@echo off
REM Starts the game in the app window without building (for testing).
cd /d "%~dp0"
if not exist node_modules call npm install
call npm start
