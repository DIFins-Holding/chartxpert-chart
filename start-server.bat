@echo off
echo.
echo ========================================
echo   ChartXpert AI - Starting Server
echo ========================================
echo.

echo Checking for Python...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed!
    echo Please install Python from: https://www.python.org/downloads/
    echo.
    pause
    exit /b
)

echo [OK] Python found
echo.
echo Starting HTTP server on port 8080...
echo.
echo ========================================
echo   Server URL:
echo   http://localhost:8080/test/demo-live.html
echo ========================================
echo.
echo Press Ctrl+C to stop the server
echo.

python -m http.server 8080

pause
