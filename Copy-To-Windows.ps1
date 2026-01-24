# ChartXpert AI - Copy to Windows Desktop
# PowerShell Script

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ChartXpert AI - Copy to Windows" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$DesktopPath = [Environment]::GetFolderPath("Desktop")
$TargetPath = Join-Path $DesktopPath "ChartXpert"

Write-Host "[INFO] Target location:" -ForegroundColor Yellow
Write-Host "  $TargetPath" -ForegroundColor White
Write-Host ""

# Check if WSL is available
try {
    $wslCheck = wsl --status 2>&1
    Write-Host "[OK] WSL is available" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] WSL is not available!" -ForegroundColor Red
    Write-Host "Please install WSL first." -ForegroundColor Yellow
    pause
    exit
}

# Create target directory
if (!(Test-Path $TargetPath)) {
    Write-Host "[INFO] Creating directory..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $TargetPath | Out-Null
    Write-Host "[OK] Directory created" -ForegroundColor Green
} else {
    Write-Host "[WARNING] Directory already exists" -ForegroundColor Yellow
    $overwrite = Read-Host "Overwrite? (y/n)"
    if ($overwrite -ne 'y') {
        Write-Host "Cancelled." -ForegroundColor Red
        pause
        exit
    }
}

Write-Host ""
Write-Host "[INFO] Copying files from WSL..." -ForegroundColor Yellow
Write-Host "This may take a minute..." -ForegroundColor Gray
Write-Host ""

# Copy files
try {
    wsl cp -r /home/user/chartxpert-chart/* $TargetPath.Replace('\','/')/ 2>&1
    Write-Host "[SUCCESS] Files copied successfully!" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Failed to copy files!" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    pause
    exit
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Copy Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Project location:" -ForegroundColor Yellow
Write-Host "  $TargetPath" -ForegroundColor White
Write-Host ""
Write-Host "To open demo:" -ForegroundColor Yellow
Write-Host "  1. Open File Explorer" -ForegroundColor White
Write-Host "  2. Go to Desktop\ChartXpert" -ForegroundColor White
Write-Host "  3. Double-click: open-demo.bat" -ForegroundColor White
Write-Host ""
Write-Host "Or open directly:" -ForegroundColor Yellow
Write-Host "  test\demo-live.html" -ForegroundColor White
Write-Host ""

# Ask if user wants to open the folder
$openFolder = Read-Host "Open folder now? (y/n)"
if ($openFolder -eq 'y') {
    explorer $TargetPath
}

Write-Host ""
Write-Host "Done!" -ForegroundColor Green
Write-Host ""
pause
