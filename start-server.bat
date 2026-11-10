@echo off
cd /d "%~dp0"
echo ========================================================
echo  ODEN Technologies - Enterprise Web Server
echo ========================================================
echo.
echo Launching server at http://localhost:3000 ...
timeout /t 2 /nobreak >nul
start http://localhost:3000
npm.cmd start
pause

