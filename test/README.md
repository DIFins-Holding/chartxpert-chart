# 🧪 دليل اختبار ChartXpert AI السريع

## 🚀 3 طرق للاختبار

### 1️⃣ الطريقة الأسرع - Demo (بدون بناء)

```bash
# افتح الملف مباشرة في المتصفح
open test/demo.html
```

**المميزات:**
- ✅ لا يحتاج بناء
- ✅ يعمل فوراً
- ✅ واجهة تفاعلية

---

### 2️⃣ الطريقة الكاملة - Standalone (مع المكتبة المبنية)

```bash
# 1. ثبت المتطلبات
npm install

# 2. ابن المكتبة
npm run build

# 3. شغل السيرفر واختبر
npm run demo
```

أو يدوياً:

```bash
# بناء المكتبة
npm run build

# تشغيل سيرفر محلي
npm run serve:standalone

# أو استخدم http-server مباشرة
npx http-server -p 8080

# ثم افتح في المتصفح
# http://localhost:8080/test/standalone.html
```

---

### 3️⃣ الطريقة المتقدمة - اختبار في مشروعك

```bash
# في مجلد المكتبة
npm link

# في مشروعك
npm link @chartxpert/chart
```

ثم استخدمها:

```javascript
import { ChartXpert, Themes } from '@chartxpert/chart';

const chart = new ChartXpert({
  container: document.getElementById('chart'),
  chartType: 'candlestick',
  theme: Themes.Dark
});

chart.setData(yourData);
```

---

## 📁 ملفات الاختبار

| الملف | الوصف | يحتاج بناء؟ |
|-------|--------|-------------|
| `demo.html` | عرض توضيحي تفاعلي | ❌ لا |
| `standalone.html` | اختبار مع المكتبة المبنية | ✅ نعم |

---

## 🎯 السكريبتات المتاحة

```bash
# بناء المكتبة
npm run build

# بناء مع المراقبة
npm run dev

# تشغيل Demo
npm run serve

# تشغيل Standalone
npm run serve:standalone

# بناء وتشغيل
npm run demo

# الاختبارات
npm test
npm run test:watch
npm run test:coverage

# Linting
npm run lint
npm run format
```

---

## 🔍 كيفية الاختبار

### اختبار الميزات الأساسية

1. **أنواع الرسومات:**
   - Candlestick (شموع يابانية)
   - Line (خط)
   - Area (منطقة)
   - Heikin-Ashi

2. **المؤشرات:**
   - SMA, EMA, WMA
   - RSI, MACD, Stochastic
   - Bollinger Bands, ATR
   - OBV, VWAP

3. **الثيمات:**
   - Dark, Light
   - Cyberpunk, Matrix
   - Ocean, Sunset
   - Nord, Dracula

4. **التفاعل:**
   - Zoom (scroll)
   - Pan (click + drag)
   - Crosshair (hover)
   - Double-click reset

---

## 🐛 استكشاف الأخطاء

### المشكلة: "Module not found"

```bash
# تأكد من البناء
npm run build

# تحقق من وجود dist/
ls -la dist/
```

### المشكلة: CORS Error

```bash
# استخدم سيرفر محلي
npm run serve

# أو
npx http-server -p 8080
```

### المشكلة: Canvas فارغ

- تأكد من أن الحاوية لها width و height
- افتح Console وتحقق من الأخطاء
- تأكد من تمرير البيانات

---

## ✅ قائمة التحقق السريعة

- [ ] `npm install` - تثبيت المتطلبات
- [ ] `npm run build` - بناء المكتبة
- [ ] افتح `test/demo.html` - اختبار سريع
- [ ] افتح `test/standalone.html` - اختبار كامل
- [ ] جرب أنواع الرسومات المختلفة
- [ ] أضف بعض المؤشرات
- [ ] جرب الثيمات المختلفة
- [ ] اختبر Zoom و Pan

---

## 🎨 أمثلة الكود

### مثال بسيط

```html
<div id="chart" style="width: 800px; height: 600px;"></div>

<script type="module">
import { ChartXpert, Themes } from '../dist/index.esm.js';

const chart = new ChartXpert({
  container: document.getElementById('chart'),
  chartType: 'candlestick',
  theme: Themes.Dark
});

// بيانات تجريبية
const data = generateSampleData(100);
chart.setData(data);
</script>
```

### إضافة مؤشرات

```javascript
// RSI
chart.addIndicator({
  id: 'rsi-14',
  type: 'rsi',
  params: { period: 14 },
  visible: true
});

// Bollinger Bands
chart.addIndicator({
  id: 'bb-20',
  type: 'bollinger-bands',
  params: { period: 20, stdDev: 2 },
  visible: true
});
```

### تحديثات الوقت الفعلي

```javascript
// تحديث آخر شمعة
setInterval(() => {
  chart.updateLastCandle({
    timestamp: Date.now(),
    open: 30000,
    high: 30100,
    low: 29900,
    close: 30050,
    volume: 1234567
  });
}, 1000);
```

---

## 📞 الدعم

إذا واجهت أي مشاكل:

1. راجع [TESTING.md](../TESTING.md) للتفاصيل الكاملة
2. افتح Console في المتصفح
3. أنشئ Issue على GitHub

---

**Happy Testing! 🚀**
