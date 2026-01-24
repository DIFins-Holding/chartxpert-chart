@echo off
echo.
echo ========================================
echo   ChartXpert AI - Windows Setup
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed!
    echo.
    echo Please install Git first:
    echo https://git-scm.com/download/win
    echo.
    echo After installing Git, run this script again.
    echo.
    pause
    exit /b
)

echo [OK] Git is installed
echo.

REM Ask user where to install
set INSTALL_PATH=%USERPROFILE%\Desktop\ChartXpert
echo Default installation path:
echo %INSTALL_PATH%
echo.
set /p CUSTOM_PATH="Press Enter to use default, or type a custom path: "

if not "%CUSTOM_PATH%"=="" set INSTALL_PATH=%CUSTOM_PATH%

echo.
echo Installing to: %INSTALL_PATH%
echo.

REM Check if folder exists
if exist "%INSTALL_PATH%" (
    echo [WARNING] Folder already exists!
    set /p OVERWRITE="Do you want to delete and reinstall? (y/n): "
    if /i "%OVERWRITE%"=="y" (
        echo Removing old installation...
        rmdir /s /q "%INSTALL_PATH%"
    ) else (
        echo Installation cancelled.
        pause
        exit /b
    )
)

echo.
echo [INFO] Cloning from GitHub...
echo This may take a minute...
echo.

git clone https://github.com/DIFins-Holding/chartxpert-chart.git "%INSTALL_PATH%"

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to clone repository!
    echo Please check your internet connection.
    echo.
    pause
    exit /b
)

echo.
echo ========================================
echo   Installation Complete!
echo ========================================
echo.
echo Project location:
echo %INSTALL_PATH%
echo.
echo To open the demo:
echo   1. Go to the folder above
echo   2. Open "test" folder
echo   3. Double-click "demo-live.html"
echo.
echo Or run: open-demo.bat
echo.

set /p OPEN_NOW="Open demo now? (y/n): "
if /i "%OPEN_NOW%"=="y" (
    cd /d "%INSTALL_PATH%"
    start test\demo-live.html
    echo.
    echo [SUCCESS] Demo opened in browser!
)

echo.
echo Done!
echo.
pause
