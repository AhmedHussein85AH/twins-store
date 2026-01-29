# التوأم ستور | Twin Store 🛍️

<div align="center">

![Twin Store](https://img.shields.io/badge/Twin%20Store-E--Commerce-gold?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite)

**متجر إلكتروني عصري وجذاب مع لوحة تحكم سهلة الاستخدام**

</div>

---

## 📋 نظرة عامة | Overview

التوأم ستور هو متجر إلكتروني حديث مبني بتقنيات الويب الحديثة، يتميز بـ:

- 🌙 تصميم داكن أنيق (Dark Mode)
- 🌐 دعم اللغتين العربية والإنجليزية
- 📱 متجاوب مع جميع الأجهزة
- 💬 تكامل مباشر مع واتساب للطلبات
- 🎨 تأثيرات حركية جذابة
- 🔐 لوحة تحكم محمية بكلمة مرور

---

## ✨ المميزات | Features

### للعملاء
- ✅ تصفح المنتجات مع البحث والتصفية
- ✅ عرض تفاصيل المنتج مع صور وفيديو
- ✅ طلب مباشر عبر واتساب
- ✅ قسم العروض والخصومات
- ✅ تبديل سهل بين العربية والإنجليزية

### للمسؤولين
- ✅ لوحة تحكم محمية بكلمة مرور
- ✅ إضافة/تعديل/حذف المنتجات
- ✅ إدارة العروض الترويجية
- ✅ فئات مخصصة اختيارية
- ✅ دعم الصور والفيديو للمنتجات

---

## 🛠️ التقنيات المستخدمة | Tech Stack

### Frontend
| التقنية | الوصف |
|---------|-------|
| **React 18** | مكتبة بناء واجهات المستخدم |
| **TypeScript** | JavaScript مع الأنواع |
| **Vite** | أداة بناء سريعة |
| **Tailwind CSS** | إطار عمل CSS |
| **Shadcn/ui** | مكونات UI جاهزة |
| **React Router** | التنقل بين الصفحات |
| **Lucide Icons** | أيقونات حديثة |
| **TanStack Query** | إدارة البيانات |

### التخزين
| النوع | الوصف |
|-------|-------|
| **localStorage** | تخزين محلي في المتصفح |

> ⚠️ **ملاحظة**: البيانات محفوظة محلياً في المتصفح. لتخزين دائم على سيرفر، يمكن ربط قاعدة بيانات لاحقاً.

---

## 📁 هيكل المشروع | Project Structure

```
twin-store/
├── public/                 # الملفات العامة
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── components/         # المكونات
│   │   ├── ui/            # مكونات Shadcn
│   │   ├── Header.tsx     # الهيدر
│   │   ├── Footer.tsx     # الفوتر
│   │   ├── HeroSection.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductsSection.tsx
│   │   ├── OffersSection.tsx
│   │   └── WhatsAppFloat.tsx
│   ├── contexts/          # السياقات
│   │   └── LanguageContext.tsx  # الترجمة
│   ├── hooks/             # الخطافات المخصصة
│   ├── lib/               # المكتبات والأدوات
│   │   ├── store.ts       # إدارة البيانات
│   │   └── utils.ts
│   ├── pages/             # الصفحات
│   │   ├── Index.tsx      # الصفحة الرئيسية
│   │   ├── ProductDetail.tsx
│   │   ├── Admin.tsx      # لوحة التحكم
│   │   └── NotFound.tsx
│   ├── App.tsx            # المكون الرئيسي
│   ├── main.tsx           # نقطة الدخول
│   └── index.css          # الأنماط
├── package.json
├── tailwind.config.ts
├── vite.config.ts
└── README.md
```

---

## 🚀 التشغيل | Getting Started

### المتطلبات
- Node.js 18+
- npm أو bun

### التثبيت

```bash
# استنساخ المشروع
git clone https://github.com/your-username/twin-store.git
cd twin-store

# تثبيت الحزم
npm install
# أو
bun install

# تشغيل التطوير
npm run dev
# أو
bun dev
```

### البناء للإنتاج

```bash
npm run build
# أو
bun run build
```

---

## 🔐 بيانات الدخول للوحة التحكم | Admin Credentials

| البريد الإلكتروني | كلمة المرور |
|------------------|-------------|
| Ahmed@twins.com | Twins@135$#& |
| Mahmoud@twins.com | Twins@135$#& |

> ⚠️ **تنبيه أمني**: يُنصح بتغيير كلمات المرور في بيئة الإنتاج.

---

## ⚙️ الإعدادات | Configuration

### تعديل بيانات المتجر

في ملف `src/lib/store.ts`:

```typescript
export const STORE_CONFIG = {
  name: "التوأم ستور",
  nameEn: "Twin Store",
  whatsappNumber: "201552119251",
  email: "AhmedHusseinElsayed@outlook.com",
  currency: "EGP",
  currencySymbol: "ج.م",
};
```

### تعديل الألوان

في ملف `src/index.css` يمكنك تخصيص الألوان:

```css
:root {
  --gold: 45 93% 47%;
  --gold-light: 48 96% 53%;
  --rose: 350 89% 60%;
}
```

---

## 🌐 النشر | Deployment

### عبر Lovable
اضغط على **Share → Publish** في واجهة Lovable.

### عبر Vercel/Netlify
```bash
npm run build
# ارفع مجلد dist
```

---

## 📱 التواصل | Contact

- 📧 Email: AhmedHusseinElsayed@outlook.com
- 💬 WhatsApp: +201552119251

---

## 📄 الترخيص | License

هذا المشروع مرخص تحت رخصة MIT.

---

<div align="center">

**صُنع بـ ❤️ بواسطة فريق التوأم ستور**

</div>
