@echo off
echo.
echo ========================================
echo   ChartXpert AI - GitHub Sync
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    echo.
    pause
    exit /b
)

echo [OK] Git found
echo.

REM Check current branch
echo Current branch:
git branch --show-current
echo.

REM Show status
echo Git status:
git status --short
echo.

REM Ask user what to do
echo.
echo What would you like to do?
echo   1. Pull (download) latest changes from GitHub
echo   2. Push (upload) my changes to GitHub
echo   3. Status only (check changes)
echo   4. Exit
echo.
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" goto pull
if "%choice%"=="2" goto push
if "%choice%"=="3" goto status
if "%choice%"=="4" goto end

echo Invalid choice!
goto end

:pull
echo.
echo Pulling latest changes from GitHub...
git pull origin claude/chartxpert-charting-library-m2Kwl
echo.
echo [SUCCESS] Updated!
goto end

:push
echo.
set /p message="Enter commit message: "
if "%message%"=="" set message=Update from Windows - %date% %time%
echo.
echo Adding files...
git add .
echo.
echo Committing changes...
git commit -m "%message%"
echo.
echo Pushing to GitHub...
git push origin claude/chartxpert-charting-library-m2Kwl
echo.
echo [SUCCESS] Synced with GitHub!
goto end

:status
echo.
git status
goto end

:end
echo.
echo Done!
echo.
pause
