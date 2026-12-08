<div align="center">

# البورتفوليو · Portfolio — Mohamed Alkassas

**موقع أعمالي: مواقع وحملات اتعملت من الأول للآخر.**

**My portfolio: websites and campaigns, built end to end.**

[**افتح الموقع · Open the site**](https://mohamedalkassas.github.io/)

[![لقطة من الموقع · Site preview](./og.png)](https://mohamedalkassas.github.io/)

</div>

---

## إيه اللي في الموقع · What's here

موقع ثابت بيجمع المشاريع اللي بنيتها، وكل مشروع فيه بطاقة بلقطة شاشة ووصف ولينك مباشر يتفتح ويتجرّب.

A static site that collects the projects I've built. Every project has a card with a screenshot, a short description and a live link you can open and try.

- **عربي وإنجليزي** — زرار لغة بيبدّل الموقع كله، والاتجاه RTL/LTR مع بعض.  
  **Arabic and English** — one switch flips the whole site, RTL and LTR both.
- **معاينة المشروع جوه الموقع** — تفتح المشروع من غير ما تسيب الصفحة.  
  **In-page project preview**, so a visitor can open a project without leaving the site.
- **شاشات من كل مشروع** — صور من الواجهات الحقيقية.  
  **Real screenshots** for every project.
- **لوحة تحكم للمالك بس** على `/admin/` — تعديل المشاريع والنصوص من غير ما تلمس الكود.  
  **Owner-only admin** at `/admin/` to edit projects and copy without touching code.
- **تواصل مباشر** — واتساب وإيميل.  
  **Direct contact** through WhatsApp and email.

## التقنيات · Tech

- HTML و CSS و JavaScript عادي، من غير أي build step.  
  Plain HTML, CSS and JavaScript, no build step.
- Firebase (Auth + Firestore) للوحة التحكم بس.  
  Firebase Auth and Firestore, for the admin panel only.
- مستضاف على GitHub Pages.  
  Hosted on GitHub Pages.

## الهيكل · Structure

```
index.html          الصفحة الرئيسية · the site shell
admin/index.html    لوحة التحكم · owner admin panel
assets/data.js      بيانات المشاريع والنصوص الافتراضية · default projects and copy
assets/app.js       التوجيه واللغة والمعاينة · routing, language, preview
assets/admin.js     محرر المحتوى · content editor
assets/style.css    التنسيق · styles
img/                لقطات المشاريع · project screenshots
og.png              صورة المشاركة · social share image
```

## تعديل المحتوى · Editing content

- **من لوحة التحكم:** افتح `/admin/` وسجّل دخول بإيميل المالك.  
  Open `/admin/` and sign in with the owner email.
- **من الكود:** المشاريع والنصوص الافتراضية في `assets/data.js`.  
  Default projects and copy live in `assets/data.js`.

## تشغيل محلي · Run locally

```bash
python3 -m http.server 8000
```

وبعدها افتح `http://localhost:8000`.

Then open `http://localhost:8000`.

## الحقوق · Rights

© محمد القصاص · Mohamed Alkassas — الكود والتصميم والصور ملك صاحب الموقع.

All rights reserved.
