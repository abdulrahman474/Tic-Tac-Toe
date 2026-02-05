# 🎮 لعبة X-O الاحترافية | Professional Tic Tac Toe Game

<div align="center">

![Game Preview](https://img.shields.io/badge/Version-2.0-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

**لعبة X-O كلاسيكية بتصميم عصري واحترافي**

[العربية](#-المميزات) • [English](#-features)

</div>

---

## 🌟 المميزات

### 🎨 تصميم عصري واحترافي
- واجهة مستخدم حديثة مع تدرجات لونية جذابة
- تصميم متجاوب يعمل على جميع الأجهزة (Desktop, Tablet, Mobile)
- ألوان متناسقة مع تأثيرات الإضاءة (Glow Effects)
- خلفية متحركة بتأثير Blur

### ✨ تأثيرات حركية متقدمة
- **Animation عند بداية اللعبة**: ظهور تدريجي للوحة والعناصر
- **Animation للخلايا**: حركة عند الضغط على كل خلية
- **Animation للعلامات (X/O)**: ظهور دوراني ثلاثي الأبعاد
- **Animation عند الفوز**: 
  - تسليط الضوء على الخلايا الفائزة
  - تأثير اهتزاز للوحة
  - Confetti احتفالي منثور
- **Hover Effects**: تأثيرات عند المرور على الأزرار والخلايا
- **Smooth Transitions**: انتقالات سلسة بين جميع الحالات

### 🎯 مميزات اللعب
- لوحة نتائج تفاعلية (Scoreboard) تحفظ النتائج
- مؤشر اللاعب الحالي بتأثيرات حية
- نافذة منبثقة (Modal) جميلة عند الفوز/التعادل
- زر إعادة اللعبة الحالية
- زر بدء لعبة جديدة (مع إعادة تعيين النتائج)
- دعم لوحة المفاتيح (Enter/Space للتفاعل)
- دعم قارئات الشاشة (Accessibility)

### 🎪 تأثيرات خاصة
- Confetti Animation عند الفوز باستخدام Canvas
- تأثيرات ضوئية (Text Shadow & Box Shadow)
- خطوط متوهجة على النتائج
- تأثيرات 3D Perspective على اللوحة

---

## 🌟 Features

### 🎨 Modern Professional Design
- Modern UI with attractive color gradients
- Responsive design works on all devices
- Harmonious colors with glow effects
- Animated blurred background

### ✨ Advanced Animations
- **Game Start Animation**: Progressive appearance
- **Cell Animations**: Movement on click
- **Mark Animations (X/O)**: 3D rotational appearance
- **Win Animations**: 
  - Highlight winning cells
  - Board shake effect
  - Celebratory confetti
- **Hover Effects**: On buttons and cells
- **Smooth Transitions**: Between all states

### 🎯 Gameplay Features
- Interactive scoreboard
- Current player indicator with live effects
- Beautiful modal on win/draw
- Reset current game button
- New game button (with score reset)
- Keyboard support
- Screen reader support (Accessibility)

---

## 📁 هيكل المشروع | Project Structure

```
tic-tac-toe/
│
├── index.html          # الهيكل الأساسي للصفحة
├── style.css           # جميع التنسيقات والـ Animations
├── script.js           # منطق اللعبة والتفاعلات
├── pattern.jpg         # صورة الخلفية
└── README.md          # التوثيق
```

---

## 🚀 كيفية الاستخدام | How to Use

### التشغيل المباشر
1. افتح ملف `index.html` في أي متصفح حديث
2. ابدأ اللعب مباشرة!

### استخدام Live Server (VSCode)
```bash
# Install Live Server extension in VSCode
# Right click on index.html → Open with Live Server
```

### استضافة على GitHub Pages
1. ارفع الملفات إلى مستودع GitHub
2. اذهب إلى Settings → Pages
3. اختر الفرع الرئيسي (main/master)
4. احفظ - سيكون الرابط جاهزًا خلال دقائق

---

## 🎮 كيفية اللعب | How to Play

1. **اللاعب الأول (X)** يبدأ اللعبة باللون الأزرق السماوي
2. **اللاعب الثاني (O)** يلعب باللون البرتقالي
3. اضغط على أي خلية فارغة لوضع علامتك
4. الهدف: الحصول على 3 علامات متتالية (أفقي/عمودي/قطري)
5. عند الفوز: ستظهر تأثيرات احتفالية ونافذة الفوز
6. استخدم زر "إعادة اللعبة" لجولة جديدة مع الاحتفاظ بالنتائج
7. استخدم زر "لعبة جديدة" لإعادة تعيين كل شيء

---

## 🎨 لوحة الألوان | Color Palette

```css
الأزرق السماوي (X): #22d3ee
البرتقالي (O):      #fb923c  
البنفسجي (Accent):  #8b5cf6
الأخضر (Success):   #22c55e
الأصفر (Draw):      #eab308
```

---

## 💡 التقنيات المستخدمة | Technologies Used

### HTML5
- Semantic HTML
- Accessibility attributes (ARIA)
- Modern structure

### CSS3
- CSS Grid & Flexbox
- CSS Custom Properties (Variables)
- CSS Animations & Transitions
- Media Queries for responsiveness
- Modern selectors & pseudo-elements

### Vanilla JavaScript
- ES6+ syntax
- DOM manipulation
- Event handling
- Canvas API (for confetti)
- No external libraries

---

## 📱 التجاوب | Responsiveness

اللعبة متجاوبة تمامًا مع:
- 🖥️ Desktop (1920px+)
- 💻 Laptop (1024px - 1920px)
- 📱 Tablet (768px - 1024px)
- 📱 Mobile (320px - 768px)

---

## ⚡ الأداء | Performance

- ✅ لا توجد مكتبات خارجية ثقيلة
- ✅ CSS animations بدلاً من JavaScript للأداء الأفضل
- ✅ Optimized DOM manipulation
- ✅ Efficient event listeners
- ✅ Canvas API لتأثيرات الـ Confetti

---

## 🔮 التطويرات المستقبلية | Future Enhancements

- [ ] وضع اللعب ضد الكمبيوتر (AI)
- [ ] مستويات صعوبة متعددة
- [ ] حفظ النتائج في Local Storage
- [ ] أوضاع لعب مختلفة (4x4, 5x5)
- [ ] مؤثرات صوتية
- [ ] وضع اللعب الجماعي أونلاين
- [ ] سمات ألوان متعددة

---

## 🤝 المساهمة | Contributing

المساهمات مرحب بها! لا تتردد في:
1. عمل Fork للمشروع
2. إنشاء branch جديد
3. إضافة تحسيناتك
4. عمل Pull Request

---

## 📄 الترخيص | License

هذا المشروع مفتوح المصدر ومتاح للاستخدام الحر.

---

## 👨‍💻 المطور | Developer

تم التطوير بواسطة Claude AI 🤖
مع التحسينات والتطويرات الاحترافية

---

## 📞 التواصل | Contact

لأي استفسارات أو اقتراحات، لا تتردد في التواصل!

---

<div align="center">

**صُنع بـ ❤️ باستخدام HTML, CSS & JavaScript**

⭐ إذا أعجبك المشروع، لا تنسى إضافة نجمة على GitHub!

</div>
