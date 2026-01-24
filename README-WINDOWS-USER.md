# 🪟 ChartXpert AI - Windows User Guide

## ⚠️ Network Error Solution

If you're seeing "Windows cannot access \\wsl$\..." error, it means WSL is not running or not available.

**Don't worry! Here are better solutions that work directly on Windows:**

---

## ✅ Solution 1: Download from GitHub (RECOMMENDED)

### Using Git:

Open **Command Prompt** or **PowerShell** and run:

```cmd
cd %USERPROFILE%\Desktop
git clone https://github.com/DIFins-Holding/chartxpert-chart.git
cd chartxpert-chart
start test\demo-live.html
```

### Without Git (Manual Download):

1. Go to: https://github.com/DIFins-Holding/chartxpert-chart
2. Click the green **"Code"** button
3. Click **"Download ZIP"**
4. Extract to your Desktop
5. Open folder → `test` → Double-click `demo-live.html`

---

## ✅ Solution 2: Automatic Setup

1. Download `Setup-Windows.bat` from the repository
2. Double-click it
3. Follow the prompts
4. Done!

---

## ✅ Solution 3: Direct ZIP Download

Download the ZIP file directly:

```
https://github.com/DIFins-Holding/chartxpert-chart/archive/refs/heads/claude/chartxpert-charting-library-m2Kwl.zip
```

Then extract and run!

---

## 📂 After Installing

You'll have these files:

```
Desktop\chartxpert-chart\
  ├── test\
  │   ├── demo-live.html      ← START HERE!
  │   ├── demo.html
  │   └── standalone.html
  │
  ├── open-demo.bat           ← Double-click to open demo
  ├── start-server.bat        ← Start local server
  ├── sync-github.bat         ← Sync with GitHub
  │
  └── ... (other files)
```

---

## 🚀 Running the Demo

### Method 1: Double-click
- Navigate to `test` folder
- Double-click `demo-live.html`

### Method 2: Use batch file
- Double-click `open-demo.bat`

### Method 3: Start server
- Double-click `start-server.bat`
- Open browser to: http://localhost:8080/test/demo-live.html

---

## 🔧 Installing Git (if needed)

1. Download: https://git-scm.com/download/win
2. Install with default settings
3. Restart Command Prompt
4. Try the git commands above

---

## 💡 Quick Tips

- **No WSL needed** - Everything works natively on Windows
- **No compilation needed** - demo-live.html works immediately
- **No dependencies** - Just open the HTML file

---

## 📚 Documentation

- `README.md` - Main documentation
- `WINDOWS-GUIDE.md` - Complete Windows guide
- `QUICK-START-WINDOWS.txt` - Quick reference

---

## ❓ Still Having Issues?

### Demo won't open?
- Make sure you're opening `demo-live.html` (not `demo.html`)
- Try opening with different browser

### Can't download from GitHub?
- Check your internet connection
- Try the direct ZIP link above

### Git not working?
- Install Git for Windows (link above)
- Restart Command Prompt after installing

---

## 🎯 Bottom Line

**Easiest way:**
1. Download ZIP from GitHub
2. Extract to Desktop
3. Open `test\demo-live.html`

That's it! 🎉

---

Created: 2024-01-24
Project: ChartXpert AI - Advanced Charting Library
