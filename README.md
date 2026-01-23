# ChartXpert AI - Advanced Charting Library

<div align="center">

![ChartXpert Logo](https://via.placeholder.com/400x100/131722/00ffff?text=ChartXpert+AI)

**مكتبة رسومات بيانية متقدمة تتفوق على TradingView**

[![npm version](https://img.shields.io/npm/v/@chartxpert/chart.svg)](https://www.npmjs.com/package/@chartxpert/chart)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-blue.svg)](https://www.typescriptlang.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/DIFins-Holding/chartxpert-chart/pulls)

[English](#english) | [العربية](#arabic)

</div>

---

## 🚀 Features | المميزات

### 🎯 Core Features | المميزات الأساسية

- ⚡ **High Performance** - Optimized rendering for 60fps with thousands of data points
- 📊 **Multiple Chart Types** - Candlestick, Line, Area, Bar, Heikin-Ashi, Renko, and more
- 📈 **50+ Technical Indicators** - Comprehensive collection of professional indicators
- 🎨 **8+ Professional Themes** - Beautiful pre-built themes with custom theme support
- ✏️ **Advanced Drawing Tools** - Fibonacci, Trend Lines, Shapes, and more
- 🖱️ **Interactive Controls** - Zoom, Pan, Crosshair, Tooltips
- 📱 **Mobile Support** - Touch gestures and responsive design
- 🔔 **Price Alerts** - Custom price alert system
- 🌐 **Real-time Updates** - Optimized for live data streaming
- 🎭 **Multi-pane Support** - Multiple indicator panes

### 📊 Supported Chart Types | أنواع الرسومات المدعومة

- Candlestick (الشموع اليابانية)
- Line (الخط)
- Area (المنطقة)
- Bar (الأعمدة)
- Heikin-Ashi (هيكين آشي)
- Renko (رينكو)
- Kagi (كاجي)
- Point & Figure (النقطة والرقم)
- Baseline (الخط الأساسي)

### 📈 Technical Indicators | المؤشرات الفنية

#### Moving Averages | المتوسطات المتحركة
- SMA (Simple Moving Average)
- EMA (Exponential Moving Average)
- WMA (Weighted Moving Average)
- VWMA (Volume Weighted Moving Average)
- HMA (Hull Moving Average)
- DEMA, TEMA, SMMA

#### Momentum Indicators | مؤشرات الزخم
- RSI (Relative Strength Index)
- MACD (Moving Average Convergence Divergence)
- Stochastic Oscillator
- CCI (Commodity Channel Index)
- MFI (Money Flow Index)
- Williams %R
- ROC (Rate of Change)
- TSI (True Strength Index)

#### Volatility Indicators | مؤشرات التقلب
- Bollinger Bands
- Keltner Channels
- Donchian Channels
- ATR (Average True Range)
- Standard Deviation

#### Volume Indicators | مؤشرات الحجم
- OBV (On Balance Volume)
- Accumulation/Distribution
- Chaikin Money Flow
- VWAP (Volume Weighted Average Price)
- Volume Profile

#### Trend Indicators | مؤشرات الاتجاه
- ADX (Average Directional Index)
- Aroon Indicator
- Parabolic SAR
- Ichimoku Cloud
- SuperTrend

### ✏️ Drawing Tools | أدوات الرسم

- Trend Lines (خطوط الاتجاه)
- Horizontal/Vertical Lines (الخطوط الأفقية/العمودية)
- Rectangles & Circles (المستطيلات والدوائر)
- Fibonacci Retracement (فيبوناتشي التصحيحي)
- Fibonacci Extension (فيبوناتشي التمديدي)
- Fibonacci Fan (مروحة فيبوناتشي)
- Fibonacci Arc (قوس فيبوناتشي)
- Gann Fan (مروحة جان)
- Pitchfork (المذراة)
- Arrows & Text (الأسهم والنصوص)
- Brush & Highlighter (الفرشاة والقلم)

---

## 📦 Installation | التثبيت

```bash
npm install @chartxpert/chart
```

```bash
yarn add @chartxpert/chart
```

```bash
pnpm add @chartxpert/chart
```

---

## 🎓 Quick Start | البدء السريع

### Basic Usage | الاستخدام الأساسي

```typescript
import { ChartXpert, Themes } from '@chartxpert/chart';

// Create container element
const container = document.getElementById('chart-container');

// Initialize chart
const chart = new ChartXpert({
  container: container,
  width: 1200,
  height: 600,
  chartType: 'candlestick',
  timeFrame: '1h',
  theme: Themes.Dark,
  enableCrosshair: true,
  enableTooltip: true,
  enableZoom: true,
  enablePan: true,
  enableDrawing: true,
  autoScale: true,
});

// Set data
const data = [
  {
    timestamp: 1609459200000,
    open: 29000,
    high: 29500,
    low: 28800,
    close: 29200,
    volume: 1234567,
  },
  // ... more candles
];

chart.setData(data);
```

### Real-time Updates | التحديثات الفورية

```typescript
// Update last candle
chart.updateLastCandle({
  timestamp: 1609459200000,
  open: 29000,
  high: 29600,
  low: 28800,
  close: 29400,
  volume: 1334567,
});

// Add new candle
chart.addData({
  timestamp: 1609462800000,
  open: 29400,
  high: 29800,
  low: 29300,
  close: 29700,
  volume: 987654,
});
```

### Adding Indicators | إضافة المؤشرات

```typescript
// Add SMA indicator
chart.addIndicator({
  id: 'sma-20',
  name: 'SMA 20',
  type: 'sma',
  params: { period: 20 },
  visible: true,
  style: {
    colors: ['#2196F3'],
    lineWidth: 2,
    opacity: 1,
    showLabels: true,
  },
});

// Add RSI indicator
chart.addIndicator({
  id: 'rsi-14',
  name: 'RSI 14',
  type: 'rsi',
  params: { period: 14 },
  visible: true,
  pane: 1,
  style: {
    colors: ['#9C27B0'],
    lineWidth: 2,
    opacity: 1,
    showLabels: true,
  },
});

// Add Bollinger Bands
chart.addIndicator({
  id: 'bb-20',
  name: 'Bollinger Bands',
  type: 'bollinger-bands',
  params: { period: 20, stdDev: 2 },
  visible: true,
  style: {
    colors: ['#FF9800', '#FF9800', '#FF9800'],
    lineWidth: 1,
    opacity: 0.5,
    showLabels: true,
  },
});
```

### Changing Themes | تغيير الثيمات

```typescript
import { Themes } from '@chartxpert/chart';

// Apply dark theme
chart.setTheme(Themes.Dark);

// Apply light theme
chart.setTheme(Themes.Light);

// Apply cyberpunk theme
chart.setTheme(Themes.Cyberpunk);

// Apply custom theme
chart.setTheme({
  name: 'Custom',
  styles: {
    backgroundColor: '#1a1a2e',
    gridColor: '#16213e',
    textColor: '#eee',
    upColor: '#00d4aa',
    downColor: '#ff5252',
    volumeUpColor: 'rgba(0, 212, 170, 0.3)',
    volumeDownColor: 'rgba(255, 82, 82, 0.3)',
    crosshairColor: '#888',
    borderColor: '#333',
  },
});
```

### Price Alerts | التنبيهات السعرية

```typescript
// Add price alert
chart.addAlert({
  id: 'alert-1',
  price: 30000,
  condition: 'above',
  message: 'BTC crossed $30,000!',
  active: true,
  triggered: false,
});

// Remove alert
chart.removeAlert('alert-1');
```

### Chart Types | تغيير نوع الرسم

```typescript
// Candlestick
chart.setChartType('candlestick');

// Line chart
chart.setChartType('line');

// Area chart
chart.setChartType('area');

// Heikin-Ashi
chart.setChartType('heikin-ashi');
```

---

## 🎨 Available Themes | الثيمات المتاحة

| Theme | Preview |
|-------|---------|
| Dark | Professional dark theme (default) |
| Light | Clean light theme |
| Cyberpunk | Futuristic neon theme |
| Matrix | Green matrix-style theme |
| Ocean | Deep blue ocean theme |
| Sunset | Purple and orange theme |
| Nord | Nordic color scheme |
| Dracula | Popular Dracula theme |

---

## 🔧 Advanced Features | المميزات المتقدمة

### Custom Indicators | مؤشرات مخصصة

```typescript
import { IndicatorCalculator } from '@chartxpert/chart';

const data = chart.getData();
const closePrices = data.map(d => d.close);

// Calculate custom SMA
const sma50 = IndicatorCalculator.SMA(closePrices, 50);

// Calculate MACD
const macd = IndicatorCalculator.MACD(closePrices, 12, 26, 9);
console.log(macd.macd, macd.signal, macd.histogram);

// Calculate Bollinger Bands
const bb = IndicatorCalculator.BollingerBands(closePrices, 20, 2);
console.log(bb.upper, bb.middle, bb.lower);
```

### Drawing Tools API | واجهة أدوات الرسم

```typescript
// Enable drawing mode
chart.drawingToolManager.setSelectedTool('trendline');

// Get all drawings
const drawings = chart.drawingToolManager.getAllDrawings();

// Remove specific drawing
chart.drawingToolManager.removeDrawing('drawing-id');

// Lock/unlock drawing
drawing.locked = true;
```

### Event Handling | معالجة الأحداث

```typescript
chart.eventManager.on('click', (event) => {
  console.log('Chart clicked at:', event.position);
});

chart.eventManager.on('crosshair', (event) => {
  console.log('Price:', event.price, 'Time:', event.time);
});
```

---

## 🏗️ Architecture | البنية المعمارية

```
ChartXpert/
├── Core/
│   ├── Renderer (Canvas rendering engine)
│   ├── DataManager (Data management)
│   ├── TimeScale (Time axis)
│   ├── PriceScale (Price axis)
│   └── EventManager (Event handling)
├── Series/
│   ├── CandlestickSeries
│   ├── LineSeries
│   ├── AreaSeries
│   └── HeikinAshiSeries
├── Indicators/
│   └── IndicatorCalculator (50+ indicators)
├── Tools/
│   └── DrawingToolManager (15+ tools)
└── Themes/
    └── 8 Professional themes
```

---

## 📊 Performance | الأداء

- ⚡ **60 FPS** rendering with 10,000+ data points
- 🚀 **Optimized Canvas** rendering with hardware acceleration
- 💾 **Memory efficient** data structures
- 🔄 **Smooth animations** and transitions
- 📱 **Mobile optimized** with touch gestures

---

## 🤝 Why ChartXpert AI? | لماذا ChartXpert AI؟

| Feature | ChartXpert AI | TradingView | Lightweight-Charts |
|---------|---------------|-------------|-------------------|
| 📊 Chart Types | 9+ | 10+ | 3 |
| 📈 Indicators | 50+ | 100+ | Limited |
| ✏️ Drawing Tools | 15+ | 50+ | None |
| 🎨 Themes | 8+ Custom | Many | Limited |
| 💰 Price | **Free & Open Source** | Paid Plans | Free |
| 🔧 Customization | **Full Control** | Limited | Moderate |
| 📦 Bundle Size | ~150KB | N/A | ~50KB |
| 🚀 Performance | **Excellent** | Good | Excellent |
| 📱 Mobile Support | **Native** | Good | Limited |
| 🔌 Extensibility | **Fully Extensible** | Moderate | Limited |

---

## 🛠️ Development | التطوير

```bash
# Install dependencies
npm install

# Build
npm run build

# Development mode
npm run dev

# Run tests
npm test

# Lint
npm run lint

# Format code
npm run format
```

---

## 📝 API Reference | مرجع الواجهة البرمجية

### ChartXpert Class

```typescript
class ChartXpert {
  constructor(config: ChartConfig)

  // Data methods
  setData(data: OHLCV[]): void
  addData(candle: OHLCV): void
  updateLastCandle(candle: OHLCV): void

  // Chart configuration
  setChartType(type: ChartType): void
  setTheme(theme: ThemeConfig): void
  resize(width?: number, height?: number): void

  // Indicators
  addIndicator(indicator: Indicator): void
  removeIndicator(id: string): void

  // Alerts
  addAlert(alert: Alert): void
  removeAlert(id: string): void

  // Lifecycle
  destroy(): void
}
```

---

## 🌟 Examples | الأمثلة

Check the `/examples` directory for more detailed examples:

- Basic candlestick chart
- Real-time crypto chart
- Multiple indicators
- Custom themes
- Drawing tools
- Price alerts

---

## 📄 License | الترخيص

MIT License - see [LICENSE](LICENSE) file for details

---

## 🤝 Contributing | المساهمة

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

---

## 📧 Support | الدعم

- 📫 Email: support@chartxpert.ai
- 💬 Discord: [Join our community](https://discord.gg/chartxpert)
- 🐛 Issues: [GitHub Issues](https://github.com/DIFins-Holding/chartxpert-chart/issues)
- 📖 Docs: [Full Documentation](https://docs.chartxpert.ai)

---

## 🙏 Acknowledgments | شكر وتقدير

Built with ❤️ by the ChartXpert AI Team

Special thanks to all contributors and the open-source community.

---

<div align="center">

**⭐ If you like ChartXpert AI, give us a star on GitHub! ⭐**

Made with 💙 for traders and developers worldwide

</div>
