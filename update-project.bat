@echo off
echo.
echo ========================================
echo   ChartXpert AI - Update Project
echo   تحديث مشروع تشارت اكسبرت
echo ========================================
echo.

REM Get latest updates from GitHub
echo [INFO] Pulling latest updates from GitHub...
echo [معلومات] جاري سحب آخر التحديثات من GitHub...
echo.

git pull origin claude/chartxpert-charting-library-m2Kwl

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to pull updates!
    echo [خطأ] فشل سحب التحديثات!
    echo.
    echo Please check:
    echo 1. Internet connection
    echo 2. Git is installed
    echo.
    pause
    exit /b
)

echo.
echo ========================================
echo   Update Complete!
echo   تم التحديث بنجاح!
echo ========================================
echo.
echo New files added:
echo الملفات الجديدة:
echo   - test\demo-advanced.html
echo   - ADVANCED-FEATURES.md
echo.

set /p OPEN_DEMO="Open advanced demo now? (y/n) | فتح النسخة المتقدمة الآن؟ (y/n): "
if /i "%OPEN_DEMO%"=="y" (
    start test\demo-advanced.html
    echo.
    echo [SUCCESS] Demo opened!
    echo [نجاح] تم فتح النسخة التجريبية!
)

echo.
echo Done! | تم!
echo.
pause
