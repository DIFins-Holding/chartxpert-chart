# ChartXpert AI - Advanced Features Documentation
# وثائق الميزات المتقدمة - تشارت إكسبرت

> **Latest Demo:** `test/demo-advanced.html`
> **أحدث نسخة تجريبية:** `test/demo-advanced.html`

---

## 📋 Table of Contents | جدول المحتويات

1. [Theme System | نظام الثيمات](#theme-system)
2. [Custom Theme Editor | محرر الثيمات المخصص](#custom-theme-editor)
3. [Local Storage | التخزين المحلي](#local-storage)
4. [Fullscreen Mode | وضع ملء الشاشة](#fullscreen-mode)
5. [Performance Optimizations | تحسينات الأداء](#performance-optimizations)
6. [Price Alerts | التنبيهات السعرية](#price-alerts)
7. [Multiple Timeframes | الأطر الزمنية المتعددة](#multiple-timeframes)
8. [Symbol Support | دعم الرموز المتعددة](#symbol-support)
9. [Replay Mode | وضع إعادة التشغيل](#replay-mode)
10. [Keyboard Shortcuts | اختصارات لوحة المفاتيح](#keyboard-shortcuts)

---

## 🎨 Theme System | نظام الثيمات {#theme-system}

### Available Themes | الثيمات المتاحة

ChartXpert AI includes **8 professional themes** optimized for trading:

تتضمن تشارت إكسبرت **8 ثيمات احترافية** محسّنة للتداول:

| Theme | Description | Use Case |
|-------|-------------|----------|
| **Dark** | Classic dark theme | Default trading environment |
| **Light** | Bright theme for daylight | Day trading |
| **Cyberpunk** | Neon colors on dark | Modern/futuristic look |
| **Matrix** | Green on black | Retro terminal style |
| **Ocean** | Blue tones | Calm, professional |
| **Sunset** | Purple/orange gradient | Warm, relaxing |
| **Nord** | Nordic color palette | Minimalist, elegant |
| **Dracula** | Dracula theme colors | Popular developer theme |

### How to Switch Themes | كيفية تبديل الثيمات

```javascript
// In demo-advanced.html
function changeTheme(themeName) {
    currentTheme = themeName;
    applyTheme(themes[themeName]);
    saveSettings();
}
```

**From UI:**
- Use the theme dropdown in the control panel
- استخدم القائمة المنسدلة للثيمات في لوحة التحكم

### Theme Structure | بنية الثيمة

Each theme defines these CSS variables:

```css
{
    '--bg-primary': '#1a1a2e',      // Main background
    '--bg-secondary': '#16213e',    // Secondary background
    '--text-primary': '#eaeaea',    // Primary text
    '--text-secondary': '#a0a0a0',  // Secondary text
    '--border-color': '#2a2a3e',    // Borders
    '--accent-color': '#0f3460',    // Accent color
    '--up-color': '#26a69a',        // Bullish candles
    '--down-color': '#ef5350',      // Bearish candles
    '--grid-color': 'rgba(255, 255, 255, 0.05)' // Grid lines
}
```

---

## 🎨 Custom Theme Editor | محرر الثيمات المخصص {#custom-theme-editor}

### Features | الميزات

- **Live Preview** - See changes in real-time | معاينة مباشرة للتغييرات
- **Color Pickers** - Visual color selection | منتقي الألوان المرئي
- **Hex Input** - Precise color codes | إدخال رموز الألوان الدقيقة
- **Save to Local Storage** - Persist custom themes | حفظ الثيمات المخصصة

### How to Use | كيفية الاستخدام

1. **Open Custom Theme Panel**
   ```
   Click "Theme" dropdown → Select "Custom"
   ```

2. **Customize Colors**
   - Click color pickers for each element
   - Or enter hex codes directly
   - انقر على منتقي الألوان أو أدخل الرموز مباشرة

3. **Save Changes**
   - Changes are automatically saved to Local Storage
   - التغييرات تُحفظ تلقائياً في التخزين المحلي

### Customizable Elements | العناصر القابلة للتخصيص

```javascript
// Available color options
{
    bgPrimary: '#1a1a2e',        // Main background
    bgSecondary: '#16213e',      // Panel backgrounds
    textPrimary: '#eaeaea',      // Text color
    textSecondary: '#a0a0a0',    // Muted text
    borderColor: '#2a2a3e',      // Borders
    accentColor: '#0f3460',      // Buttons/highlights
    upColor: '#26a69a',          // Bullish candles
    downColor: '#ef5350',        // Bearish candles
    gridColor: 'rgba(255, 255, 255, 0.05)' // Grid
}
```

---

## 💾 Local Storage | التخزين المحلي {#local-storage}

### What is Saved | ما يتم حفظه

All settings are automatically saved to browser Local Storage:

```javascript
{
    theme: 'theme-dark',           // Current theme
    customTheme: { /* colors */ }, // Custom theme settings
    chartType: 'candlestick',      // Chart type
    colorScheme: 'green-red',      // Color scheme
    settings: {
        showVolume: true,
        showGrid: true,
        visibleCandles: 100
    },
    alerts: [                      // Price alerts
        { price: 50000, type: 'above', triggered: false }
    ],
    timeframe: '1h',               // Current timeframe
    symbol: 'BTCUSDT'              // Current symbol
}
```

### Functions | الوظائف

```javascript
// Save settings
saveSettings();

// Load settings (automatic on page load)
loadSettings();

// Clear all settings
localStorage.removeItem('chartxpert_settings');
```

### Storage Location | موقع التخزين

- **Chrome/Edge:** `C:\Users\[YourName]\AppData\Local\Google\Chrome\User Data\Default\Local Storage`
- **Firefox:** `C:\Users\[YourName]\AppData\Roaming\Mozilla\Firefox\Profiles\[profile]\storage\default`

---

## 🖥️ Fullscreen Mode | وضع ملء الشاشة {#fullscreen-mode}

### How to Activate | كيفية التفعيل

**Method 1: Button**
- Click "🖥️ ملء الشاشة" button in control panel
- انقر على زر "🖥️ ملء الشاشة"

**Method 2: Keyboard**
- Press `F11` key (standard browser fullscreen)
- اضغط على مفتاح `F11`

**Method 3: Double-click**
- Double-click on chart canvas
- انقر مرتين على الرسم البياني

### Exit Fullscreen | الخروج من ملء الشاشة

- Click button again | انقر على الزر مرة أخرى
- Press `ESC` key | اضغط على مفتاح `ESC`
- Press `F11` again | اضغط على `F11` مرة أخرى

### Code Implementation | تنفيذ الكود

```javascript
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        container.requestFullscreen().catch(err => {
            console.error('Fullscreen error:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

// Listen for fullscreen changes
document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement) {
        console.log('Entered fullscreen');
    } else {
        console.log('Exited fullscreen');
    }
});
```

---

## ⚡ Performance Optimizations | تحسينات الأداء {#performance-optimizations}

### 1. Visible Candle Limiting | تحديد الشموع المرئية

Only render candles that are visible on screen:

```javascript
// Settings
settings.visibleCandles = 100; // Default

// Implementation
const visibleData = data.slice(-settings.visibleCandles);
```

**Benefits | الفوائد:**
- 60 FPS even with 10,000+ total candles
- Lower memory usage
- Faster rendering

### 2. Optimized Canvas Context | سياق Canvas محسّن

```javascript
const ctx = canvas.getContext('2d', {
    alpha: false,           // No transparency needed
    desynchronized: true    // Better performance
});
```

### 3. Lazy Loading | التحميل الكسول

Load historical data only when needed:

```javascript
let allData = []; // All historical data
let data = [];    // Currently visible data

// Load more when scrolling left
function loadMoreData() {
    if (scrollPosition < 100) {
        const moreData = generateHistoricalData(100);
        data = [...moreData, ...data];
    }
}
```

### 4. Conditional Rendering | الرسم الشرطي

Toggle expensive features:

```javascript
settings.showVolume = false;  // Disable volume bars
settings.showGrid = false;     // Disable grid (faster)
settings.showCrosshair = true; // Keep crosshair
```

### Performance Settings | إعدادات الأداء

| Setting | Default | Impact |
|---------|---------|--------|
| Visible Candles | 100 | High - fewer candles = faster |
| Show Volume | true | Medium - extra drawing |
| Show Grid | true | Low - simple lines |
| Show Crosshair | true | Low - minimal impact |

---

## 🔔 Price Alerts | التنبيهات السعرية {#price-alerts}

### Features | الميزات

- ✅ Real-time price monitoring | مراقبة السعر في الوقت الفعلي
- ✅ Browser notifications | إشعارات المتصفح
- ✅ Audio alerts | تنبيهات صوتية
- ✅ Visual indicators | مؤشرات بصرية
- ✅ Multiple alert types | أنواع تنبيهات متعددة

### How to Add Alert | كيفية إضافة تنبيه

1. **Enter price** in "Add Alert" input
   ```
   Example: 50000 (for BTC)
   ```

2. **Select type:**
   - **Above** - Alert when price goes above | عندما يرتفع السعر
   - **Below** - Alert when price goes below | عندما ينخفض السعر

3. **Click "Add Alert"**
   - Alert will appear in list
   - التنبيه سيظهر في القائمة

### Alert Types | أنواع التنبيهات

```javascript
const alertTypes = {
    above: 'السعر أعلى من',  // Price above
    below: 'السعر أقل من'    // Price below
};
```

### Alert Notifications | إشعارات التنبيه

**Browser Notification:**
```javascript
if (alertTriggered) {
    new Notification('ChartXpert AI - تنبيه السعر', {
        body: `السعر وصل إلى ${alertPrice.toFixed(2)}`,
        icon: '/src/chartxpert-logos/logo.svg'
    });
}
```

**Audio Alert:**
```javascript
function playAlertSound() {
    const audio = new Audio('data:audio/wav;base64,...');
    audio.play();
}
```

### Managing Alerts | إدارة التنبيهات

```javascript
// Add alert
alerts.push({
    price: 50000,
    type: 'above',
    triggered: false,
    timestamp: Date.now()
});

// Remove alert
alerts.splice(index, 1);

// Check alerts (runs every update)
checkAlerts();
```

---

## ⏱️ Multiple Timeframes | الأطر الزمنية المتعددة {#multiple-timeframes}

### Available Timeframes | الأطر الزمنية المتاحة

| Timeframe | Description | Data Points |
|-----------|-------------|-------------|
| **1m** | 1 Minute | 1440/day |
| **5m** | 5 Minutes | 288/day |
| **15m** | 15 Minutes | 96/day |
| **1h** | 1 Hour | 24/day |
| **4h** | 4 Hours | 6/day |
| **1d** | 1 Day | 365/year |
| **1w** | 1 Week | 52/year |

### How to Switch | كيفية التبديل

```javascript
function changeTimeframe() {
    const timeframe = document.getElementById('timeframe').value;
    console.log(`Switching to ${timeframe}`);

    // Generate new data for timeframe
    data = generateDataForTimeframe(timeframe, 200);

    // Update status
    updateStatus();

    // Redraw chart
    drawChart();
}
```

**From UI:**
- Use timeframe dropdown: "1 دقيقة", "5 دقائق", "1 ساعة", etc.
- استخدم القائمة المنسدلة للأطر الزمنية

### Implementation Details | تفاصيل التنفيذ

Each timeframe generates appropriate data:

```javascript
const timeframeConfig = {
    '1m': { interval: 60000, volatility: 0.001 },
    '5m': { interval: 300000, volatility: 0.002 },
    '15m': { interval: 900000, volatility: 0.003 },
    '1h': { interval: 3600000, volatility: 0.005 },
    '4h': { interval: 14400000, volatility: 0.01 },
    '1d': { interval: 86400000, volatility: 0.02 },
    '1w': { interval: 604800000, volatility: 0.05 }
};
```

---

## 📊 Symbol Support | دعم الرموز المتعددة {#symbol-support}

### Supported Symbols | الرموز المدعومة

Currently supports major cryptocurrency pairs:

```javascript
const symbols = {
    'BTCUSDT': { name: 'Bitcoin', basePrice: 45000 },
    'ETHUSDT': { name: 'Ethereum', basePrice: 2500 },
    'BNBUSDT': { name: 'Binance Coin', basePrice: 350 },
    'ADAUSDT': { name: 'Cardano', basePrice: 0.5 }
};
```

### How to Switch Symbol | كيفية تبديل الرمز

```javascript
function changeSymbol() {
    const symbol = document.getElementById('symbol').value;
    console.log(`Switching to ${symbol}`);

    // Generate new data for symbol
    const basePrice = symbols[symbol].basePrice;
    data = generateData(200, basePrice);

    // Redraw
    drawChart();
}
```

**From UI:**
- Use symbol dropdown: "BTC/USDT", "ETH/USDT", etc.
- استخدم القائمة المنسدلة للرموز

### Adding New Symbols | إضافة رموز جديدة

```javascript
// Add to symbols object
symbols['SOLUSDT'] = { name: 'Solana', basePrice: 100 };

// Add to HTML dropdown
<option value="SOLUSDT">SOL/USDT</option>
```

---

## 🎬 Replay Mode | وضع إعادة التشغيل {#replay-mode}

### What is Replay Mode? | ما هو وضع إعادة التشغيل؟

Replay mode allows you to "replay" historical price data, simulating live market conditions for:
- **Backtesting strategies** | اختبار الاستراتيجيات
- **Training** | التدريب
- **Analysis** | التحليل
- **Education** | التعليم

### How to Use | كيفية الاستخدام

1. **Start Replay**
   - Click "▶️ إعادة تشغيل" button
   - Chart will reset to first candle
   - Data will play forward automatically

2. **Watch Playback**
   - Each candle appears every 100ms
   - Mimics real-time trading
   - كل شمعة تظهر كل 100 مللي ثانية

3. **Stop Replay**
   - Click "⏹️ إيقاف" button
   - Playback stops
   - Full data restored

### Implementation | التنفيذ

```javascript
let replayMode = false;
let replayIndex = 0;
let replayInterval = null;

function toggleReplay() {
    if (!replayMode) {
        // Start replay
        replayMode = true;
        const tempData = [...data];
        data = [tempData[0]];
        replayIndex = 1;

        replayInterval = setInterval(() => {
            if (replayIndex < tempData.length) {
                data.push(tempData[replayIndex++]);
                updateStats();
                drawChart();
            } else {
                stopReplay();
            }
        }, 100); // 100ms per candle
    } else {
        // Stop replay
        stopReplay();
    }
}
```

### Configuration | الإعدادات

```javascript
// Replay speed (milliseconds per candle)
const REPLAY_SPEED = 100; // Fast (0.1s per candle)
const REPLAY_SPEED = 500; // Medium (0.5s per candle)
const REPLAY_SPEED = 1000; // Slow (1s per candle)
```

---

## ⌨️ Keyboard Shortcuts | اختصارات لوحة المفاتيح {#keyboard-shortcuts}

### Available Shortcuts | الاختصارات المتاحة

| Key | Action | Arabic |
|-----|--------|--------|
| `F11` | Toggle Fullscreen | تبديل ملء الشاشة |
| `ESC` | Exit Fullscreen | الخروج من ملء الشاشة |
| `Space` | Toggle Replay | تبديل إعادة التشغيل |
| `R` | Refresh Data | تحديث البيانات |
| `T` | Next Theme | الثيمة التالية |
| `←` | Scroll Left | التمرير لليسار |
| `→` | Scroll Right | التمرير لليمين |
| `+` | Zoom In | تكبير |
| `-` | Zoom Out | تصغير |

### Implementation | التنفيذ

```javascript
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'F11':
            e.preventDefault();
            toggleFullscreen();
            break;
        case ' ':
            e.preventDefault();
            toggleReplay();
            break;
        case 'r':
        case 'R':
            generateNewData();
            break;
        // ... more shortcuts
    }
});
```

---

## 🚀 Quick Start Guide | دليل البدء السريع

### 1. Open Demo | فتح النسخة التجريبية

```bash
# Windows
cd C:\Users\ChartXpert.io\OneDrive\Desktop\chartxpert-chart-claude-chartxpert-charting-library-m2Kwl
start test\demo-advanced.html

# Linux/Mac
cd ~/chartxpert-chart
open test/demo-advanced.html
```

### 2. Explore Features | استكشف الميزات

1. **Try different themes** - Use theme dropdown
2. **Add price alert** - Set alert for current price ±10%
3. **Enable fullscreen** - Click fullscreen button
4. **Start replay** - Watch data playback
5. **Change timeframe** - Switch between 1m, 1h, 1d
6. **Customize theme** - Create your own color scheme

### 3. Customize Settings | تخصيص الإعدادات

```javascript
// Performance
settings.visibleCandles = 50;  // Show fewer candles (faster)
settings.visibleCandles = 200; // Show more candles (slower)

// Display
settings.showVolume = false;   // Hide volume (faster)
settings.showGrid = false;     // Hide grid (faster)
```

---

## 📚 API Reference | مرجع الواجهة البرمجية

### Core Functions | الوظائف الأساسية

```javascript
// Theme Management
changeTheme(themeName)
applyTheme(themeConfig)
updateCustomTheme()

// Data Management
generateData(count, basePrice)
updateStats()
drawChart()

// Alerts
addAlert(price, type)
removeAlert(index)
checkAlerts()

// Playback
toggleReplay()
stopReplay()

// Settings
saveSettings()
loadSettings()

// UI
toggleFullscreen()
changeTimeframe()
changeSymbol()
```

---

## 🐛 Troubleshooting | استكشاف الأخطاء

### Issue: Notifications Not Working | المشكلة: الإشعارات لا تعمل

**Solution:**
1. Check browser permissions
2. Enable notifications for the site
3. Try this test:
```javascript
Notification.requestPermission().then(permission => {
    if (permission === 'granted') {
        new Notification('Test', { body: 'Works!' });
    }
});
```

### Issue: Fullscreen Not Working | المشكلة: ملء الشاشة لا يعمل

**Solution:**
- Must be triggered by user interaction (click)
- Browser security prevents automatic fullscreen
- Try clicking the button instead of auto-trigger

### Issue: Slow Performance | المشكلة: الأداء بطيء

**Solution:**
```javascript
// Reduce visible candles
settings.visibleCandles = 50;

// Disable expensive features
settings.showVolume = false;
settings.showGrid = false;
```

### Issue: Settings Not Persisting | المشكلة: الإعدادات لا تُحفظ

**Solution:**
1. Check browser allows Local Storage
2. Check for private browsing mode
3. Clear cache and try again
4. Verify with:
```javascript
console.log(localStorage.getItem('chartxpert_settings'));
```

---

## 📝 Best Practices | أفضل الممارسات

### For Performance | للأداء

1. **Use appropriate visible candles count**
   - Trading: 100-200 candles
   - Analysis: 50-100 candles
   - Overview: 500+ candles

2. **Disable unnecessary features**
   - Turn off volume if not needed
   - Hide grid for faster rendering

3. **Use appropriate timeframe**
   - Short-term: 1m, 5m, 15m
   - Medium-term: 1h, 4h
   - Long-term: 1d, 1w

### For Alerts | للتنبيهات

1. **Set realistic price levels**
   - Not too close to current price
   - Consider volatility

2. **Limit number of alerts**
   - Too many alerts = alert fatigue
   - Focus on key levels

3. **Test notifications first**
   - Request permission on page load
   - Test with dummy alert

### For Themes | للثيمات

1. **Choose theme for your environment**
   - Bright room: Light theme
   - Dark room: Dark theme
   - Personal preference: Custom

2. **High contrast for accessibility**
   - Ensure readable text
   - Distinct up/down colors

---

## 🔄 Update History | سجل التحديثات

### Version 1.0 - Advanced Features Release

**Added:**
- ✅ 8 Professional themes
- ✅ Custom theme editor
- ✅ Local Storage persistence
- ✅ Fullscreen mode
- ✅ Performance optimizations
- ✅ Price alerts system
- ✅ Multiple timeframes (7 options)
- ✅ Symbol support (4 pairs)
- ✅ Replay mode
- ✅ Keyboard shortcuts

**File:** `test/demo-advanced.html`
**Date:** 2024-01-24

---

## 📞 Support | الدعم

### Documentation Files | ملفات التوثيق

- `README.md` - Main documentation
- `WINDOWS-GUIDE.md` - Windows-specific guide
- `ADVANCED-FEATURES.md` - This file
- `QUICK-START-WINDOWS.txt` - Quick start for Windows

### File Structure | هيكل الملفات

```
chartxpert-chart/
├── test/
│   ├── demo-live.html      ← Basic demo
│   ├── demo-pro.html       ← Professional demo with logo
│   └── demo-advanced.html  ← Full featured demo ⭐
├── src/
│   ├── chartxpert-logos/
│   │   └── logo.svg
│   ├── core/
│   ├── indicators/
│   └── ChartXpert.ts
└── docs/
    └── ADVANCED-FEATURES.md ← You are here
```

---

## 🎯 Next Steps | الخطوات التالية

1. **Open demo-advanced.html** and explore features
2. **Try different themes** to find your favorite
3. **Set up price alerts** for key levels
4. **Experiment with replay mode** for learning
5. **Customize your theme** to match your brand
6. **Report any issues** you encounter

---

**Built with ❤️ by ChartXpert AI Team**
**صُنع بـ ❤️ من قبل فريق تشارت إكسبرت**

---

*Last Updated: 2024-01-24*
*Version: 1.0 - Advanced Features Release*
