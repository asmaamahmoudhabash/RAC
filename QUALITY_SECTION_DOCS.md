# قسم الجودة المعتمدة - Quality & Certifications Section

## نظرة عامة
تم إنشاء قسم احترافي متقدم لعرض الشهادات الدولية والمعايير العالمية التي تلتزم بها الشركة، مع تأثيرات حركية جذابة وتصميم premium.

## الموقع
- **الصفحة الرئيسية**: `index.html` (بين قسم المنتجات وقسم CTA)
- **صفحة المنتجات**: `pages/products.html` (قبل الـ Footer)

## المكونات الرئيسية

### 1. العنوان والوصف (Section Header)
- **Badge**: شارة "التزامنا بالتميز" مع أيقونة
- **العنوان**: "جودة معتمدة عالمياً" مع تأثير gradient
- **الوصف**: نص توضيحي عن التزام الشركة بالمعايير الدولية

### 2. بطاقات الشهادات (Certifications Grid)
أربع شهادات دولية معروضة في grid:

#### ISO 9001:2015
- **الأيقونة**: Shield (درع)
- **الوصف**: نظام إدارة الجودة
- **السنة**: منذ 2018

#### ISO 14001:2015
- **الأيقونة**: Tree (شجرة)
- **الوصف**: الإدارة البيئية
- **السنة**: منذ 2019

#### API Q1 & Q2
- **الأيقونة**: Droplet (قطرة)
- **الوصف**: معايير البترول الأمريكية
- **السنة**: منذ 2020

#### ISO 45001:2018
- **الأيقونة**: Heart Pulse (نبض القلب)
- **الوصف**: الصحة والسلامة المهنية
- **السنة**: منذ 2021

### 3. الإحصائيات (Quality Stats)
أربع بطاقات إحصائية مع counter animation:

- **100%** - نسبة الجودة
- **15+** - شهادة دولية
- **50+** - دولة حول العالم
- **500+** - عميل راضٍ

### 4. وعد الجودة (Quality Promise)
بطاقة بارزة بخلفية gradient تحتوي على:
- أيقونة كبيرة متحركة
- عنوان "التزامنا بالجودة"
- نص توضيحي عن معايير الاختبار

## التأثيرات الحركية (Animations)

### 1. AOS (Animate On Scroll)
- **fade-up**: ظهور تدريجي من الأسفل للأعلى
- **zoom-in**: تكبير تدريجي
- **delays**: تأخيرات متدرجة (100ms, 200ms, 300ms, 400ms)

### 2. Background Shapes
- ثلاثة أشكال دائرية متحركة في الخلفية
- حركة float مع rotation
- مدة الأنيميشن: 20 ثانية

### 3. Pulse Animation
- تأثير نبض للأيقونات الدائرية
- box-shadow يتوسع ويختفي
- مدة: 2 ثانية

### 4. Counter Animation
- الأرقام تزداد تدريجياً من 0 إلى القيمة المستهدفة
- يتم تفعيلها عند ظهور القسم في viewport
- مدة: 2 ثانية
- استخدام Intersection Observer

### 5. Hover Effects
- **البطاقات**: ترتفع 10px مع تغيير الظل
- **الخط العلوي**: يظهر gradient line في الأعلى
- **الإحصائيات**: تكبير 1.05x مع خلفية ملونة

### 6. Rotating Background
- خلفية دوارة في بطاقة Quality Promise
- radial gradient
- مدة: 20 ثانية

### 7. Bounce Animation
- الأيقونة الرئيسية في Quality Promise
- حركة صعود وهبوط
- مدة: 2 ثانية

## الألوان المستخدمة

### Primary Colors
- **Teal**: `#008B8B`
- **Light Teal**: `#20B2AA`
- **Accent**: `#48D1CC`

### Secondary Colors
- **Red Badge**: `#ff6b6b` to `#ee5a6f`
- **Dark Text**: `#2c3e50`
- **Gray Text**: `#6c757d`

### Backgrounds
- **White**: `#ffffff`
- **Light Gray**: `#f8f9fa`
- **Gradients**: متعددة مع شفافية

## الملفات المعدلة

### 1. index.html
- إضافة رابط AOS CSS في `<head>`
- استبدال قسم Certifications القديم بالقسم الجديد
- إضافة AOS JavaScript
- إضافة Counter Animation Script

### 2. pages/products.html
- نفس التعديلات على index.html
- القسم موجود قبل Footer

### 3. css/style.css
- إضافة 350+ سطر من CSS
- Animations متعددة
- Responsive design
- Hover effects

## المكتبات المستخدمة

### AOS (Animate On Scroll)
```html
<!-- CSS -->
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">

<!-- JavaScript -->
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
```

### Bootstrap Icons
- bi-award-fill
- bi-shield-fill-check
- bi-tree-fill
- bi-droplet-fill
- bi-heart-pulse-fill
- bi-check2-circle
- bi-award
- bi-globe2
- bi-people
- bi-patch-check-fill

## Responsive Design

### Desktop (> 768px)
- 4 أعمدة للشهادات
- 4 أعمدة للإحصائيات
- أيقونات بحجم 100px
- أرقام بحجم 3rem

### Mobile (≤ 768px)
- عمودين للشهادات
- عمودين للإحصائيات
- أيقونات بحجم 80px
- أرقام بحجم 2.5rem
- padding مخفض

## الأداء والتحسينات

### Performance
- استخدام `transform` بدلاً من `position` للأنيميشن
- `will-change` للعناصر المتحركة
- Intersection Observer لتفعيل Counter فقط عند الظهور

### Accessibility
- ألوان متباينة للقراءة
- أحجام خطوط مناسبة
- تأثيرات hover واضحة

### SEO
- عناوين دلالية (h2, h4, h5)
- نصوص وصفية واضحة
- بنية HTML منطقية

## التخصيص

### تغيير الشهادات
يمكن إضافة أو تعديل الشهادات بتعديل HTML:
```html
<div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="100">
    <div class="certification-card">
        <!-- المحتوى -->
    </div>
</div>
```

### تغيير الإحصائيات
تعديل قيمة `data-target` لتغيير الرقم المستهدف:
```html
<div class="stat-number" data-target="100">0</div>
```

### تعديل الألوان
تعديل المتغيرات في CSS:
```css
:root {
    --primary-color: #008B8B;
    --primary-light: #20B2AA;
}
```

## الميزات الاحترافية

✅ تصميم premium عصري
✅ animations سلسة ومتقنة
✅ responsive على جميع الأجهزة
✅ counter animation تفاعلي
✅ hover effects جذابة
✅ gradient backgrounds
✅ floating shapes في الخلفية
✅ pulse animation للأيقونات
✅ rotating background
✅ bounce animation
✅ clean code structure
✅ performance optimized

## الخلاصة
تم إنشاء قسم احترافي متكامل يعرض الشهادات والجودة بشكل جذاب وتفاعلي، مع التزام كامل بأفضل ممارسات التصميم والبرمجة.
