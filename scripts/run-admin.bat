@echo off
REM ============================================================
REM  Start CMS dev server in background + open Admin in browser
REM ============================================================
setlocal
cd /d "d:\CMS Management System"

echo [run-admin] Killing any process on port 3000...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do (
    taskkill /F /PID %%a >nul 2>&1
)
timeout /t 2 /nobreak >nul

echo [run-admin] Starting dev server in background (detached)...
start "CMS Dev Server" /MIN cmd /c "npm run dev > dev-server.log 2>&1"

echo [run-admin] Waiting for server to be ready (up to 60s)...
set /a COUNT=0
:WAITLOOP
set /a COUNT+=1
timeout /t 2 /nobreak >nul
curl -s -o nul http://127.0.0.1:3000/admin/login
if %ERRORLEVEL%==0 goto READY
if %COUNT% LSS 30 goto WAITLOOP
echo [run-admin] TIMEOUT - server did not start. Check dev-server.log
exit /b 1

:READY
echo [run-admin] Server is READY. Opening Admin login in browser...
timeout /t 1 /nobreak >nul
start http://127.0.0.1:3000/admin/login
echo.
echo [run-admin] DONE
echo    Admin URL: http://127.0.0.1:3000/admin/login
echo    Email:     admin@cms.local
echo    Password:  password123
echo.
endlocal