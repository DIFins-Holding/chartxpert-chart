@echo off
echo.
echo ========================================
echo   ChartXpert AI - Opening Demo
echo ========================================
echo.

REM Check if demo file exists
if exist "test\demo-live.html" (
    echo [OK] Found demo-live.html
    echo.
    echo Opening in default browser...
    start "" "test\demo-live.html"
    echo.
    echo [SUCCESS] Demo opened!
) else (
    echo [ERROR] demo-live.html not found!
    echo Expected: test\demo-live.html
)

echo.
pause
