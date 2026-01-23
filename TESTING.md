# 🧪 دليل اختبار ChartXpert AI

هذا الدليل يشرح كيفية اختبار مكتبة ChartXpert AI بطرق مختلفة.

---

## 📋 جدول المحتويات

1. [الاختبار السريع (Demo)](#1-الاختبار-السريع-demo)
2. [بناء المكتبة](#2-بناء-المكتبة)
3. [الاختبار المحلي](#3-الاختبار-المحلي)
4. [اختبارات الوحدة](#4-اختبارات-الوحدة)
5. [أمثلة الاستخدام](#5-أمثلة-الاستخدام)

---

## 1. الاختبار السريع (Demo)

### الطريقة الأسهل - بدون بناء!

افتح ملف Demo مباشرة في المتصفح:

```bash
# من جذر المشروع
open test/demo.html

# أو على Linux
xdg-open test/demo.html

# أو على Windows
start test/demo.html
```

**المميزات:**
- ✅ لا يحتاج بناء المكتبة
- ✅ بيانات تجريبية جاهزة
- ✅ واجهة تفاعلية كاملة
- ✅ يعمل فوراً

---

## 2. بناء المكتبة

### الخطوة 1: تثبيت المتطلبات

```bash
npm install
```

### الخطوة 2: بناء المكتبة

```bash
npm run build
```

سيتم إنشاء ملفات المكتبة في مجلد `dist/`:
- `dist/index.js` - نسخة CommonJS
- `dist/index.esm.js` - نسخة ES Module
- `dist/index.d.ts` - تعريفات TypeScript

### الخطوة 3: التحقق من البناء

```bash
ls -lh dist/
```

---

## 3. الاختبار المحلي

### الطريقة 1: استخدام npm link

```bash
# في مجلد المكتبة
npm link

# في مشروعك
npm link @chartxpert/chart
```

### الطريقة 2: استخدام المسار المحلي

في `package.json` لمشروعك:

```json
{
  "dependencies": {
    "@chartxpert/chart": "file:../chartxpert-chart"
  }
}
```

### الطريقة 3: استخدام Server محلي

```bash
# تثبيت http-server
npm install -g http-server

# تشغيل السيرفر
http-server -p 8080

# افتح في المتصفح
# http://localhost:8080/test/demo.html
```

---

## 4. اختبارات الوحدة

### تشغيل الاختبارات

```bash
# تشغيل جميع الاختبارات
npm test

# تشغيل الاختبارات مع التغطية
npm test -- --coverage

# تشغيل الاختبارات في وضع المراقبة
npm test -- --watch
```

### كتابة اختبارات جديدة

أنشئ ملف `*.test.ts` في أي مجلد:

```typescript
// src/core/__tests__/DataManager.test.ts
import { DataManager } from '../DataManager';

describe('DataManager', () => {
  it('should add data correctly', () => {
    const manager = new DataManager();
    const candle = {
      timestamp: 1000,
      open: 100,
      high: 110,
      low: 90,
      close: 105,
      volume: 1000
    };

    manager.addData(candle);
    expect(manager.count()).toBe(1);
  });
});
```

---

## 5. أمثلة الاستخدام

### مثال بسيط في HTML

```html
<!DOCTYPE html>
<html>
<head>
    <title>ChartXpert Test</title>
</head>
<body>
    <div id="chart" style="width: 100%; height: 600px;"></div>

    <script type="module">
        import { ChartXpert, Themes } from './dist/index.esm.js';

        const chart = new ChartXpert({
            container: document.getElementById('chart'),
            chartType: 'candlestick',
            theme: Themes.Dark
        });

        // بيانات تجريبية
        const data = [];
        let timestamp = Date.now();
        let price = 30000;

        for (let i = 0; i < 100; i++) {
            price += (Math.random() - 0.5) * 500;
            data.push({
                timestamp: timestamp,
                open: price,
                high: price + Math.random() * 200,
                low: price - Math.random() * 200,
                close: price + (Math.random() - 0.5) * 100,
                volume: Math.random() * 1000000
            });
            timestamp += 3600000;
        }

        chart.setData(data);
    </script>
</body>
</html>
```

### مثال مع React

```jsx
import React, { useEffect, useRef } from 'react';
import { ChartXpert, Themes } from '@chartxpert/chart';

function ChartComponent({ data }) {
  const containerRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (containerRef.current && !chartRef.current) {
      chartRef.current = new ChartXpert({
        container: containerRef.current,
        chartType: 'candlestick',
        theme: Themes.Dark
      });
    }
  }, []);

  useEffect(() => {
    if (chartRef.current && data) {
      chartRef.current.setData(data);
    }
  }, [data]);

  return <div ref={containerRef} style={{ width: '100%', height: '600px' }} />;
}
```

### مثال مع Vue

```vue
<template>
  <div ref="chartContainer" style="width: 100%; height: 600px;"></div>
</template>

<script>
import { ChartXpert, Themes } from '@chartxpert/chart';

export default {
  name: 'ChartComponent',
  props: ['data'],
  mounted() {
    this.chart = new ChartXpert({
      container: this.$refs.chartContainer,
      chartType: 'candlestick',
      theme: Themes.Dark
    });

    if (this.data) {
      this.chart.setData(this.data);
    }
  },
  watch: {
    data(newData) {
      if (this.chart) {
        this.chart.setData(newData);
      }
    }
  },
  beforeUnmount() {
    if (this.chart) {
      this.chart.destroy();
    }
  }
}
</script>
```

---

## 🔍 اختبار الميزات

### 1. اختبار أنواع الرسومات

```javascript
// Candlestick
chart.setChartType('candlestick');

// Line
chart.setChartType('line');

// Area
chart.setChartType('area');

// Heikin-Ashi
chart.setChartType('heikin-ashi');
```

### 2. اختبار المؤشرات

```javascript
// RSI
chart.addIndicator({
  id: 'rsi-14',
  name: 'RSI',
  type: 'rsi',
  params: { period: 14 },
  visible: true,
  style: {
    colors: ['#9C27B0'],
    lineWidth: 2,
    opacity: 1,
    showLabels: true
  }
});

// Bollinger Bands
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
    showLabels: true
  }
});

// MACD
chart.addIndicator({
  id: 'macd',
  name: 'MACD',
  type: 'macd',
  params: { fastPeriod: 12, slowPeriod: 26, signalPeriod: 9 },
  visible: true,
  pane: 1,
  style: {
    colors: ['#2196F3', '#FF5252', '#4CAF50'],
    lineWidth: 2,
    opacity: 1,
    showLabels: true
  }
});
```

### 3. اختبار الثيمات

```javascript
import { Themes } from '@chartxpert/chart';

// جرب جميع الثيمات
chart.setTheme(Themes.Dark);
chart.setTheme(Themes.Light);
chart.setTheme(Themes.Cyberpunk);
chart.setTheme(Themes.Matrix);
chart.setTheme(Themes.Ocean);
chart.setTheme(Themes.Sunset);
chart.setTheme(Themes.Nord);
chart.setTheme(Themes.Dracula);
```

### 4. اختبار التحديثات الفورية

```javascript
// محاكاة تحديثات الوقت الفعلي
setInterval(() => {
  const lastCandle = data[data.length - 1];
  chart.updateLastCandle({
    ...lastCandle,
    close: lastCandle.close + (Math.random() - 0.5) * 10,
    high: Math.max(lastCandle.high, lastCandle.close + Math.random() * 5),
    volume: lastCandle.volume + Math.random() * 10000
  });
}, 1000);
```

### 5. اختبار التنبيهات

```javascript
chart.addAlert({
  id: 'alert-1',
  price: 31000,
  condition: 'above',
  message: 'السعر تجاوز $31,000!',
  active: true,
  triggered: false
});

chart.addAlert({
  id: 'alert-2',
  price: 29000,
  condition: 'below',
  message: 'السعر انخفض عن $29,000!',
  active: true,
  triggered: false
});
```

---

## 🐛 استكشاف الأخطاء

### المشكلة: المكتبة لا تعمل

**الحل:**
```bash
# تأكد من تثبيت المتطلبات
npm install

# أعد البناء
npm run build

# تحقق من وجود dist/
ls -la dist/
```

### المشكلة: Canvas فارغ

**الحل:**
- تأكد من أن الحاوية (container) لها عرض وارتفاع
- تحقق من تمرير البيانات بشكل صحيح
- افتح console المتصفح للأخطاء

### المشكلة: الأداء بطيء

**الحل:**
- قلل عدد النقاط المعروضة
- استخدم `autoScale: false` إذا لم تكن بحاجة للتحجيم التلقائي
- قلل عدد المؤشرات

---

## ✅ قائمة التحقق

- [ ] تثبيت المتطلبات (`npm install`)
- [ ] بناء المكتبة (`npm run build`)
- [ ] فتح صفحة Demo (`test/demo.html`)
- [ ] اختبار أنواع الرسومات المختلفة
- [ ] اختبار الثيمات
- [ ] إضافة المؤشرات
- [ ] اختبار التكبير والتحريك
- [ ] اختبار التحديثات الفورية
- [ ] التحقق من الأداء

---

## 📞 الدعم

إذا واجهت أي مشاكل:

1. راجع console المتصفح للأخطاء
2. تحقق من [Issues](https://github.com/DIFins-Holding/chartxpert-chart/issues)
3. أنشئ issue جديد مع:
   - وصف المشكلة
   - خطوات إعادة الإنتاج
   - رسائل الأخطاء
   - بيئة التشغيل

---

**استمتع باستخدام ChartXpert AI! 🚀**
