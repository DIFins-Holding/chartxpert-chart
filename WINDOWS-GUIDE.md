# 🪟 ChartXpert AI - دليل Windows

---

## 📍 المشروع على Windows

المشروع موجود في مجلد المستخدم على Linux/WSL، لكن يمكنك الوصول إليه من Windows!

---

## 🎯 3 طرق للوصول للمشروع على Windows:

### الطريقة 1️⃣: نسخ المشروع إلى مجلد Windows

افتح **Command Prompt** أو **PowerShell** وقم بتنفيذ:

```cmd
# إنشاء مجلد على سطح المكتب
mkdir "%USERPROFILE%\Desktop\chartxpert-chart"

# نسخ الملفات (إذا كنت تستخدم WSL)
wsl cp -r /home/user/chartxpert-chart/* /mnt/c/Users/%USERNAME%/Desktop/chartxpert-chart/
```

أو **يدوياً**:
1. افتح مستكشف الملفات (File Explorer)
2. اذهب إلى سطح المكتب
3. أنشئ مجلد جديد اسمه `chartxpert-chart`
4. انسخ محتويات المشروع إليه

---

### الطريقة 2️⃣: استخدام WSL للوصول

إذا كان لديك WSL (Windows Subsystem for Linux):

```cmd
# من Command Prompt
wsl

# ثم
cd /home/user/chartxpert-chart
python3 -m http.server 8080
```

---

### الطريقة 3️⃣: الوصول عبر شبكة WSL

من Windows، يمكنك الوصول إلى ملفات WSL عبر:

```
\\wsl$\Ubuntu\home\user\chartxpert-chart
```

في File Explorer:
1. اضغط `Win + R`
2. اكتب: `\\wsl$\Ubuntu\home\user\chartxpert-chart`
3. اضغط Enter

---

## 🚀 تشغيل المشروع على Windows

### الطريقة الأسهل - فتح HTML مباشرة:

1. افتح **File Explorer**
2. اذهب إلى مجلد المشروع
3. افتح مجلد `test`
4. **انقر مرتين** على `demo-live.html`

سيفتح في متصفحك الافتراضي! 🎉

---

### استخدام Python Server على Windows:

```cmd
# من Command Prompt في مجلد المشروع
cd %USERPROFILE%\Desktop\chartxpert-chart
python -m http.server 8080
```

ثم افتح في المتصفح:
```
http://localhost:8080/test/demo-live.html
```

---

### استخدام npm على Windows:

```cmd
cd %USERPROFILE%\Desktop\chartxpert-chart

# تثبيت المتطلبات
npm install

# بناء المشروع
npm run build

# تشغيل السيرفر
npm run serve
```

---

## 🔄 Git على Windows

### تثبيت Git for Windows:
قم بتحميل وتثبيت Git من:
https://git-scm.com/download/win

### المزامنة مع GitHub:

```cmd
cd %USERPROFILE%\Desktop\chartxpert-chart

# التحقق من الحالة
git status

# سحب التحديثات
git pull origin claude/chartxpert-charting-library-m2Kwl

# رفع التغييرات
git add .
git commit -m "تحديث من Windows"
git push origin claude/chartxpert-charting-library-m2Kwl
```

---

## 📝 ملفات Batch للـ Windows

سأنشئ لك ملفات `.bat` تعمل على Windows مباشرة!

---

## 🎨 فتح العرض التوضيحي

ببساطة افتح الملف:
```
test\demo-live.html
```

بالنقر المزدوج عليه! 🖱️

---

## 💡 نصائح Windows:

1. **استخدم Git Bash** بدلاً من CMD للحصول على تجربة أفضل
2. **VS Code** يعمل بشكل رائع مع WSL
3. يمكنك استخدام **Windows Terminal** للوصول إلى WSL بسهولة

---

## ⚡ الحل السريع:

إذا كان لديك WSL:

```powershell
# في PowerShell
wsl
cd /home/user/chartxpert-chart
python3 -m http.server 8080
```

ثم افتح في المتصفح:
```
http://127.0.0.1:8080/test/demo-live.html
```

---

**الآن يجب أن يعمل على Windows! 🪟✨**
