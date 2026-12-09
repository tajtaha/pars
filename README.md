# Iran Negasht

Iran Negasht (ایران نگاشت) is a bilingual (Persian RTL / English LTR) school project exploring
Iranian culture and history through accessible stories, interactive tools, and
source-linked features. The interface is built with React, Vite, semantic HTML,
CSS, and JavaScript.

- **Manager, author, and designer:** Taha (tajtaha)
- **Teacher and project supervisor:** Abbas Ashofteh
- **Email:** tajprogram710@gmail.com
- **Phone:** +98 938 759 7786
- **Source code:** https://github.com/tajtaha/pars
- **Interim site URL:** https://irannegasht.vercel.app (confirm the Vercel alias before publishing)
- **First commit:** 4 December 2026

Iran Negasht has no backend: search, quizzes, local progress, the name tool, the pattern
studio, and the Haft-Sin scene all run in the browser. The contact form opens the
visitor's email application; it does not submit data to a server.

## Run locally

```powershell
npm install
npm run dev
```

Open the local address printed by Vite. Live Server alone cannot run the source
tree because JSX and module imports need Vite's transforms. To preview a static
deployment, use `npm run build` and serve the generated `dist/` folder with any
static web server.

## Project layout

- `src/` — React app, shared components, page components, and page registry
- `css/` — shared design system and page-specific styles
- `js/data/` — site, culture, quizzes, news, Haft-Sin, Shahnameh, recipes,
  instruments, ceremonies, alphabet, and Today-in-History content
- `src/assets/haftsin/` — locally bundled CC0 FBX models for the Haft-Sin scene
- `img/` — optimized WebP photos and downloadable artwork
- `pages/` — HTML entry points for the individual routes
- `public/` — favicon, RSS, sitemap, robots, and the self-hosted font
- `tools/` — RSS and sitemap generation

Map records are bundled in `js/data/map-places.json` for offline access and are
sourced from Wikidata and OpenStreetMap. To refresh that dataset, run
`npm run refresh:map-data`, then review the results before publication.

## Generate feeds and build

`npm run generate:rss` writes `feed.xml` at the project root and copies it to
`public/feed.xml`. `npm run generate:sitemap` writes `public/sitemap.xml` and
updates `public/robots.txt`. Both run automatically before the production build:

```powershell
$env:IRAN_NEGASHT_SITE_URL = "https://your-domain.example/"
npm run build
```

Set `IRAN_NEGASHT_SITE_URL` when the final custom domain is confirmed; it is used for
canonical URLs, Open Graph metadata, the RSS feed, the sitemap, and `robots.txt`.
Without it, generated links use `https://irannegasht.vercel.app`. The previous
`PARS_SITE_URL` variable is still read as a fallback. That default is an interim
address: confirm the Vercel alias, or set `IRAN_NEGASHT_SITE_URL` to a URL you
control, before publishing. Publish the
contents of `dist/` at the configured URL. If deploying below a path prefix,
include that prefix in `IRAN_NEGASHT_SITE_URL` and verify the host's fallback to
`404.html`.

## Features and competition areas

- **Heritage and history:** scroll-led timeline, bilingual local heritage
  records, Leaflet/OpenStreetMap map, filters, search, and accessible place list
- **Culture and creativity:** Hafez reading, Persian name lettering, procedural
  pattern studio, interactive 3D Haft-Sin table, Persian alphabet, instrument
  explorer, and a licensed culture gallery
- **Daily history:** Jalali/Gregorian date navigation, 15 sourced entries for the
  Persian year, and reference-linked facts for dates without an entry
- **Storytelling and access:** branching Shahnameh retellings with labeled
  what-if paths, keyboard-friendly controls, and a seasonal theme selector
- **Learning:** four-topic quiz, local progress, and a clearly non-official
  participation certificate; a weighted, for-fun poet quiz
- **Food and calendar:** home-style recipes with scalable ingredients and a
  regional map; ceremony countdowns with downloadable all-day calendar entries
- **Publishing:** five sourced news features, an RSS 2.0 feed, and culture topic
  pages with Wikimedia Commons photography, short locally hosted video clips,
  and attribution
- **Information and access:** About, Contact, FAQ, guided site tour, privacy,
  credits, sitemap, 404 page, theme/language/text-size controls, and local page
  feedback

## Sources, credits, and licences

- Hafez text and references: [Ganjoor](https://ganjoor.net/hafez/)
- Text references: [Encyclopaedia Iranica](https://iranicaonline.org/) and
  [UNESCO](https://whc.unesco.org/), plus Britannica entries for modern-history
  dates
- Place records: Wikidata and OpenStreetMap contributors (ODbL)
- Photographs: Wikimedia Commons, with author and licence credited beneath each
  image and on the Credits page
- Video clips: Wikimedia Commons, downloaded at 480p, converted to MP4, and
  credited beneath each clip and on the Credits page. The four clips cover
  Persepolis, sprouting greens for Haft-Sin, bread baking in Isfahan, and
  Tehran's bazaar, with poster frames stored in `media/`
- Vazirmatn by Saber Rastikerdar — SIL Open Font License 1.1
- Leaflet 1.9.4 — BSD 2-Clause; React 19.1.0 — MIT; Vite 6.3.5 — MIT;
  Three.js 0.180.0 — MIT
- Haft-Sin scene models: Kenney Food Kit (CC0)

## Content notes

- Iran Negasht is a student project, not an official heritage authority. Each section
  links to its source so readers can check a detail independently.
- Quiz questions draw on the site's sourced pages; the participation
  certificate is not an official certification.
- The five news features are evergreen, source-linked explainers rather than a
  live news feed.
- Recipe quantities are approximate and scale with the serving count; check
  product labels for allergens.
- The Shahnameh "what if" paths are explicitly fictional; the traditional
  account and its Ganjoor reference are shown alongside.
- The pattern studio is a contemporary geometric exercise, not a reconstruction
  of a specific historical design.
- Countdowns use calendar dates; the exact astronomical moment of Nowruz and
  Yalda varies each year.
- No account system, analytics, public comment feed, or visitor counter is
  operated. Language, theme, text size, quiz progress, and optional page
  feedback stay in this browser's local storage. Map tiles come from
  OpenStreetMap, the name tool may load calligraphy fonts from Google Fonts, and
  Hafez readings may request public text from Ganjoor.

## Lighthouse

Build and preview the production output, then open Chrome DevTools â†’ Lighthouse.
Run Accessibility, Best Practices, SEO, and Performance audits on the home, map,
quiz, cuisine, and one culture detail page at both desktop and mobile sizes.
Check map requests separately: Leaflet tiles need an internet connection.

Run `npm test` to check the poet-quiz scoring and Jalali calendar conversion.
Site photographs are converted to WebP for display; total local downloads stay
well below 5 GB.

---

# ایران نگاشت

ایران نگاشت پروژه‌ای دانش‌آموزی و دوزبانه (فارسی راست‌به‌چپ / انگلیسی چپ‌به‌راست) برای
کاوش فرهنگ و تاریخ ایران با روایت‌های دسترس‌پذیر، ابزارهای تعاملی و نوشته‌های
دارای ارجاع است. رابط با React، Vite، HTML معنایی، CSS و JavaScript ساخته شده است.

- **مدیر، نویسنده و طراح:** تها (tajtaha)
- **آموزگار و ناظر پروژه:** عباس آشفته
- **ایمیل:** tajprogram710@gmail.com
- **تلفن:** ‎+98 938 759 7786
- **کد منبع:** https://github.com/tajtaha/pars
- **نشانی موقت سایت:** https://irannegasht.vercel.app (پیش از انتشار، نامک Vercel را بررسی و متصل کنید)
- **نخستین commit:** ۴ دسامبر ۲۰۲۶

ایران نگاشت سرور ندارد: جست‌وجو، آزمون‌ها، پیشرفت محلی، ابزار نام، استودیو نقش و صحنهٔ
هفت‌سین 모두 در مرورگر اجرا می‌شوند. فرم تماس برنامهٔ ایمیل بازدیدکننده را باز
می‌کند و چیزی به سرور نمی‌فرستد.

## اجرای محلی

```powershell
npm install
npm run dev
```

نشانی محلی‌ای را که Vite نمایش می‌دهد باز کنید. Live Server به‌تنهایی نمی‌تواند
کد منبع را اجرا کند، چون JSX و importها به پردازش Vite نیاز دارند. برای پیش‌نمایش
نسخهٔ ایستا، `npm run build` را اجرا و پوشهٔ `dist/` را با یک وب‌سرور ایستا نمایش دهید.

## ساختار پروژه

- `src/` — برنامه و اجزای React، صفحه‌ها و فهرست مسیرها
- `css/` — نظام طراحی مشترک و سبک‌های اختصاصی صفحه‌ها
- `js/data/` — داده‌های مکان‌ها، فرهنگ، آزمون‌ها، تازه‌ها، هفت‌سین، دستورها،
  سازها، آیین‌ها، الفبا و داستان‌های شاهنامه
- `src/assets/haftsin/` — مدل‌های FBX محلی با مجوز CC0 برای سفرهٔ هفت‌سین
- `img/` — عکس‌های WebP بهینه‌شده و تصویرهای قابل بارگیری
- `pages/` — ورودی‌های HTML صفحه‌ها
- `public/` — نشان سایت، RSS، نقشهٔ سایت، robots و قلم محلی
- `tools/` — ساخت خوراک RSS و نقشهٔ سایت

رکوردهای نقشه برای استفادهٔ محلی در `js/data/map-places.json` قرار دارند و از
ویکی‌داده و OpenStreetMap گرفته شده‌اند. برای به‌روزرسانی داده‌ها، دستور
`npm run refresh:map-data` را اجرا و پیش از انتشار نتایج را بررسی کنید.

## ساخت خوراک‌ها و نسخهٔ نهایی

`npm run generate:rss` فایل `feed.xml` را در ریشه می‌سازد و آن را در
`public/feed.xml` نیز کپی می‌کند. `npm run generate:sitemap` نقشهٔ سایت را در
`public/sitemap.xml` می‌سازد و `public/robots.txt` را به‌روز می‌کند. هر دو پیش از
ساخت نسخهٔ نهایی اجرا می‌شوند:

```powershell
$env:IRAN_NEGASHT_SITE_URL = "https://your-domain.example/"
npm run build
```

پس از تأیید دامنهٔ نهایی، `IRAN_NEGASHT_SITE_URL` را تنظیم کنید؛ همین مقدار در canonical،
فرادادهٔ شبکه‌های اجتماعی، خوراک RSS، نقشهٔ سایت و `robots.txt` به کار می‌رود. اگر
متغیر تنظیم نشود، پیوندها از `https://irannegasht.vercel.app` ساخته می‌شوند؛ این نشانی
موقت است و باید پیش از انتشار، نامک Vercel را بررسی کنید یا
`IRAN_NEGASHT_SITE_URL` را به نشانی نهایی تنظیم کنید. محتوای `dist/` را در نشانی
تنظیم‌شده منتشر و مسیر صفحهٔ `404.html` را در میزبان بررسی کنید.

## قابلیت‌ها و حوزه‌های مسابقه

- **میراث و تاریخ:** خط زمانی پیمایشی، رکوردهای دوزبانه، نقشهٔ Leaflet با داده‌های
  محلی، فیلتر و جست‌وجو و فهرست دسترس‌پذیر مکان‌ها
- **فرهنگ و خلاقیت:** خوانش حافظ، نوشتن نام فارسی، استودیو نقش هندسی، سفرهٔ سه‌بعدی
  هفت‌سین، کاوشگر الفبا، کاوشگر سازها و گالری تصاویر دارای مجوز
- **تاریخ روزانه:** پیمایش تاریخ شمسی و میلادی، ۱۵ مدخل دارای منبع برای سال شمسی و
  واقعیت‌های ارجاع‌دار برای تاریخ‌های بدون مدخل
- **روایت و دسترس‌پذیری:** روایت‌های انتخابی شاهنامه با شاخه‌های «چه می‌شد اگر»،
  کنترل‌های صفحه‌کلیدی و انتخاب پوستهٔ فصلی
- **یادگیری:** آزمون چهارموضوعی، ذخیرهٔ محلی پیشرفت و گواهی مشارکتِ غیررسمی
- **خوراک و گاه‌شمار:** دستورهای خانگی با اندازهٔ قابل تغییر و نقشهٔ منطقه‌ای؛
  شمارش آیین‌ها و دریافت رویداد تقویمی
- **سرگرمی:** آزمون شاعر فارسی با امتیازدهی وزنی و نتیجهٔ قابل بارگیری
- **انتشار:** پنج نوشتهٔ مستند، خوراک RSS 2.0 و صفحه‌های موضوعی فرهنگ همراه با
  عکس‌های ویکی‌مدیا کامانز، ویدیوهای کوتاه محلی و اعتباردهی
- **اطلاعات و دسترس‌پذیری:** درباره، تماس، پرسش‌های متداول، تور راهنما، حریم خصوصی،
  منابع، نقشهٔ سایت، صفحهٔ 404، تنظیمات پوسته/زبان/اندازهٔ متن و بازخورد محلی

## منابع، اعتبارها و مجوزها

- متن و ارجاع‌های حافظ: [گنجور](https://ganjoor.net/hafez/)
- منابع متنی: [دانشنامهٔ ایرانیکا](https://iranicaonline.org/) و
  [یونسکو](https://whc.unesco.org/)، به‌همراه مدخل‌های بریتانیکا برای تاریخ معاصر
- داده‌های مکان: ویکی‌داده و مشارکت‌کنندگان OpenStreetMap (ODbL)
- عکس‌ها: ویکی‌مدیا کامانز، با ذکر نویسنده و مجوز زیر هر تصویر
- وزیرمتن، ساختهٔ صابر راستی‌کردار — مجوز SIL Open Font License 1.1
- Leaflet 1.9.4 — BSD 2-Clause؛ React 19.1.0 — MIT؛ Vite 6.3.5 — MIT؛
  Three.js 0.180.0 — MIT
- مدل‌های صحنهٔ هفت‌سین: Kenney Food Kit (CC0)

## یادداشت‌های محتوا

- ایران نگاشت یک پروژهٔ دانش‌آموزی است، نه مرجع رسمی میراث. هر بخش پیوند منبع خود را
  دارد تا خواننده جزئیات را مستقل بررسی کند.
- پرسش‌های آزمون بر پایهٔ صفحه‌های دارای منبع سایت‌اند و گواهی مشارکت رسمی نیست.
- پنج نوشتهٔ تازه‌ها یادداشت‌های مستند و همیشگی‌اند، نه خبر زنده.
- مقدارهای دستور تقریبی‌اند و با تعداد نفرات مقیاس می‌شوند؛ برچسب مواد را برای
  حساسیت‌ها بررسی کنید.
- شاخه‌های «چه می‌شد اگر» شاهنامه آشکارا خیالی‌اند و روایت اصلی همراه با ارجاع
  گنجور نمایش داده می‌شود.
- استودیو نقش یک تمرین هندسی امروزی است، نه بازسازی یک نقش تاریخی مشخص.
- شمارش‌ها بر پایهٔ تاریخ تقویمی‌اند؛ لحظهٔ نجومی دقیق نوروز و یلدا هر سال تغییر
  می‌کند.
- سایت حساب کاربری، ابزار آمار، دیدگاه عمومی یا شمارندهٔ بازدید ندارد. زبان، پوسته،
  اندازهٔ متن، پیشرفت آزمون و بازخورد اختیاری فقط در حافظهٔ محلی همین مرورگر
  می‌مانند. کاشی‌های نقشه از OpenStreetMap می‌آیند، ابزار نام ممکن است قلم‌های
  خوش‌نویسی را از Google Fonts بارگیری کند و خوانش حافظ ممکن است متن عمومی را از
  گنجور بخواند.

## Lighthouse

خروجی production را بسازید و پیش‌نمایش کنید؛ سپس در Chrome DevTools → Lighthouse
ممیزی‌های Accessibility، Best Practices، SEO و Performance را برای خانه، نقشه،
آزمون و یک صفحهٔ جزئیات فرهنگ در اندازهٔ دسکتاپ و موبایل اجرا کنید. کاشی‌های نقشه
به اتصال اینترنت نیاز دارند.

برای آزمون امتیازدهی شاعر و تبدیل تقویم جلالی، `npm test` را اجرا کنید. عکس‌های
سایت برای نمایش به WebP تبدیل شده‌اند و مجموع بارگیری‌های محلی بسیار کمتر از ۵
گیگابایت است.
