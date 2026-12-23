# موقع مؤسسة مربوح لتعليم السياقة

رياكت 19 + تيلويند 4 + موشن (فريمر موشن) + فايت

## التشغيل فالحاسوب
```
npm install
npm run dev
```

## باش تبدل المعلومات
- كل المعلومات ديال المدرسة فـ `src/config.js`: رقم الواتساب، الهاتف، العنوان، الخريطة، أوقات العمل، والأثمنة.
- النصوص ديال الموقع (AR / FR) فـ `src/locales/ar.js` و `src/locales/fr.js` — بدل الجوج بجوج بنفس المفاتيح.
- مقالات المدونة فـ `src/content/blog.js` (6 مقالات بالدارجة والفرنسية). باش تزيد مقال، زيدو للائحة — الصفحة ديالو، الـ sitemap والـ hreflang كيتولدّو أوتوماتيكياً فالـ build.
- كل مقال عندو صفحة خاصة: `/blog/<slug>` (بالدارجة) و `/fr/blog/<slug>` (بالفرنسية). الصفحة الرئيسية: `/` و `/fr`.
- `src/site.js`: الدومين الرسمي `SITE_URL` (للـ canonical، hreflang، JSON-LD والـ sitemap). **بدلو بالدومين الحقيقي** ولا حط `VITE_SITE_URL=https://...` فـ `.env` ولا فإعدادات Vercel.

## باش تخرج نسخة للأنترنت
```
npm run build
```
الكود كيدير:
1. `vite build` — build عادي للـ client فـ `dist/`.
2. `vite build --ssr src/entry-server.jsx --outDir dist-ssr` — bundle مؤقت للـ SSR.
3. `node scripts/prerender.mjs` — كيرندر كل route (AR + FR) فـ HTML ثابت فيه المحتوى، `<title>`، meta description، canonical، hreflang، OpenGraph و JSON-LD (`DrivingSchool`، `BlogPosting`، `BreadcrumbList`، `FAQPage`)، وكيولد `sitemap.xml` و `robots.txt`. من بعد كيمسح `dist-ssr`.

الدوسية `dist` هي الموقع الجاهز (كتحتاج hosting كيخدم static files، بحال Vercel — `vercel.json` موجود). الصفحات كلها prerendered: `/index.html`، `/fr/index.html`، `/blog/<slug>/index.html`، `/fr/blog/<slug>/index.html`.

للتجربة محلياً بعد الـ build: `npm run preview` (وإلا `preview` ما لقاش route معين، جرب `/index.html` ولا استعمل سيرفر static عادي كيحترم `index.html` ديال كل dossier).

⚠️ ملاحظة: `npm run build` هو الطريقة الوحيدة للتحقق من التغييرات (ما كاينش tests ولا lint).
