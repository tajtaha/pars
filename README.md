# Pars

Pars is a bilingual (Persian RTL / English LTR) student project exploring
Iranian culture and history through accessible stories, interactive tools, and
reference-linked sample content. The interface is built with React, Vite,
semantic HTML, CSS, and JavaScript.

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

Map records are bundled in `js/data/map-places.json` for offline access. To
refresh that dataset from Wikidata, run `npm run refresh:map-data`, then review
the results and verification flags before publication.

## Generate feeds and build

`npm run generate:rss` writes `feed.xml` at the project root and copies it to
`public/feed.xml`. `npm run generate:sitemap` writes `public/sitemap.xml` and
updates `public/robots.txt`. Both run automatically before the production build:

```powershell
$env:PARS_SITE_URL = "https://your-domain.example/"
npm run build
```

Replace the example URL with the actual public site URL before building for
deployment. Without it, generated links use `https://pars.example`. The same
placeholder appears in canonical and social metadata. Publish the contents of
`dist/` at the configured URL. If deploying below a path prefix, include that
prefix in `PARS_SITE_URL` and verify the host's fallback to `404.html`.

## Features and competition areas

- **Heritage and history:** scroll-led timeline, bilingual local heritage
  records, Leaflet/OpenStreetMap map, filters, search, and accessible place list
- **Culture and creativity:** Hafez reading, Persian name lettering, procedural
  pattern studio, interactive 3D Haft-Sin table, Persian alphabet, and
  instrument explorer
- **Daily history:** Jalali/Gregorian date navigation, twelve clearly marked
  event placeholders, and reference-linked fallback facts
- **Storytelling and access:** branching Shahnameh retellings with labeled
  what-if paths, keyboard-friendly controls, and a seasonal theme selector
- **Learning:** four-topic quiz, local progress, and a clearly non-official
  participation certificate; a weighted, for-fun poet quiz
- **Food and calendar:** sample recipes with scalable ingredients and a
  regional map; ceremony countdowns with downloadable all-day calendar entries
- **Publishing:** sample news posts, RSS 2.0 feed, and culture topic pages
- **Information and access:** About, Contact, FAQ, guided site tour, privacy,
  credits, sitemap, 404 page, theme/language/text-size controls, and local page
  feedback

## Content and publishing checklist

- Replace the About-page creation date, project timeline, manager, authors, and
  designers with approved details.
- Replace the Contact page's `contact@example.com`, postal address, and phone
  placeholders. The current form opens the visitor's email application; it
  does not send anything to a Pars server.
- Verify every map name, location, era, category, description, source, and
  downloaded data record. Entries carry a verification flag; broad location
  matching is not a substitute for editorial review.
- Verify the quiz answers/explanations, culture facts and references, Haft-Sin
  meanings, and all Hafez text and references before educational use.
- Verify the Shahnameh retellings against their Ganjoor references; their
  alternate paths are explicitly fictional and all story claims are flagged.
- Replace all twelve Today-in-History placeholders with verified events, dates,
  categories, and sources; review the sourced fallback facts too.
- Verify Persian letter forms, sounds, example-word meanings, transliterations,
  and the dot-count markers; pronunciation appears only when a Persian device
  voice is available.
- Verify recipe regions, history notes, quantities, units, and steps; replace
  the placeholder references before publication.
- Verify instrument descriptions and add licensed audio only when available;
  the guessing game currently uses written clues, not generated audio.
- Verify ceremony dates and traditions. Add verified annual UTC astronomical
  moments for Nowruz and Yalda in `js/data/ceremonies.js` before publishing
  exact-time countdowns; the current countdown uses calendar dates.
- Review the poet quiz's result descriptions, work titles, and scoring weights.
- Confirm each Haft-Sin model is an appropriate illustration. The bundled
  Kenney Food Kit assets are CC0; some are stylized substitutes, not exact
  depictions of the traditional items.
- Replace the five sample news posts with reviewed material and update their
  dates, author, source links, image descriptions, and image licenses.
- Review every photograph's Commons source, author, and license; replace
  mismatched sample gallery images (especially cuisine, music, and crafts).
- Replace the `https://pars.example` deployment placeholder by setting
  `PARS_SITE_URL`, then check canonical URLs, Open Graph previews, RSS, sitemap,
  and `robots.txt` on the deployed host.
- Review the privacy wording and local-storage behavior if new analytics,
  services, or data collection are added.
- Check the site with keyboard-only navigation, a screen reader, and 200% zoom.

## Lighthouse

Build and preview the production output, then open Chrome DevTools → Lighthouse.
Run Accessibility, Best Practices, SEO, and Performance audits on the home,
map, quiz, cuisine, and one culture detail page at both desktop and mobile sizes. Check
map requests separately: Leaflet tiles need an internet connection.

The self-hosted Vazirmatn variable font is distributed under the SIL Open Font
License; its license is in `public/fonts/OFL.txt`. Site photographs are
converted to WebP for display; their original JPEG sources remain in `img/`.
Run `npm test` to check the poet-quiz scoring and Jalali calendar conversion.
The optional seasonal override is stored only in local storage on this device.

---

# پارس

پارس پروژه‌ای دانشجویی و دوزبانه (فارسی راست‌به‌چپ / انگلیسی چپ‌به‌راست) برای
کاوش فرهنگ و تاریخ ایران با روایت‌های دسترس‌پذیر، ابزارهای تعاملی و محتوای نمونهٔ
دارای ارجاع است. رابط با React، Vite، HTML معنایی، CSS و JavaScript ساخته شده است.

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

رکوردهای نقشه برای استفادهٔ محلی در `js/data/map-places.json` قرار دارند. برای
به‌روزرسانی داده‌ها از Wikidata، دستور `npm run refresh:map-data` را اجرا کنید و
پیش از انتشار نتایج و پرچم‌های راستی‌آزمایی را بررسی کنید.

## ساخت خوراک‌ها و نسخهٔ نهایی

`npm run generate:rss` فایل `feed.xml` را در ریشه می‌سازد و آن را در
`public/feed.xml` نیز کپی می‌کند. `npm run generate:sitemap` نقشهٔ سایت را در
`public/sitemap.xml` می‌سازد و `public/robots.txt` را به‌روز می‌کند. هر دو پیش از
ساخت نسخهٔ نهایی اجرا می‌شوند:

```powershell
$env:PARS_SITE_URL = "https://your-domain.example/"
npm run build
```

پیش از انتشار، نشانی نمونه را با نشانی عمومی واقعی جایگزین کنید. اگر متغیر تنظیم
نشود، پیوندهای ساخته‌شده از `https://pars.example` استفاده می‌کنند. همین جای‌نگهدار
در canonical و فرادادهٔ شبکه‌های اجتماعی هم وجود دارد. محتوای `dist/` را در نشانی
تنظیم‌شده منتشر کنید و مسیر صفحهٔ `404.html` را در میزبان بررسی کنید.

## قابلیت‌ها و حوزه‌های مسابقه

- **میراث و تاریخ:** خط زمانی پیمایشی، رکوردهای دوزبانه، نقشهٔ Leaflet با داده‌های
  محلی، فیلتر و جست‌وجو و فهرست دسترس‌پذیر مکان‌ها
- **فرهنگ و خلاقیت:** خوانش حافظ، نوشتن نام فارسی، استودیو نقش هندسی، سفرهٔ سه‌بعدی
  هفت‌سین، کاوشگر الفبا و کاوشگر سازها
- **تاریخ روزانه:** پیمایش تاریخ شمسی و میلادی، دوازده جای‌نگهدار رویداد و واقعیت‌های
  نمونهٔ دارای ارجاع برای تاریخ‌های بدون مدخل
- **روایت و دسترس‌پذیری:** روایت‌های انتخابی شاهنامه با شاخه‌های «چه می‌شد اگر»،
  کنترل‌های صفحه‌کلیدی و انتخاب پوستهٔ فصلی
- **یادگیری:** آزمون چهارموضوعی، ذخیرهٔ محلی پیشرفت و گواهی مشارکتِ غیررسمی
- **خوراک و گاه‌شمار:** دستورهای نمونه با اندازهٔ قابل تغییر و نقشهٔ منطقه‌ای؛
  شمارش آیین‌ها و دریافت رویداد تقویمی
- **سرگرمی:** آزمون شاعر فارسی با امتیازدهی وزنی و نتیجهٔ قابل بارگیری
- **انتشار:** نوشته‌های نمونه، خوراک RSS 2.0 و صفحه‌های موضوعی فرهنگ
- **اطلاعات و دسترس‌پذیری:** درباره، تماس، پرسش‌های متداول، تور راهنما، حریم خصوصی،
  منابع، نقشهٔ سایت، صفحهٔ 404، تنظیمات پوسته/زبان/اندازهٔ متن و بازخورد محلی

## فهرست بررسی محتوا و انتشار

- تاریخ ایجاد، پیشینه، مدیر، نویسندگان و طراحان را در صفحهٔ درباره با اطلاعات
  تأییدشده جایگزین کنید.
- ایمیل `contact@example.com`، نشانی پستی و تلفن نمونه را در صفحهٔ تماس جایگزین
  کنید. فرم کنونی برنامهٔ ایمیل بازدیدکننده را باز می‌کند و چیزی به سرور پارس
  نمی‌فرستد.
- نام، موقعیت، دوره، دسته‌بندی، توضیحات و منابع مکان‌ها و داده‌های دریافت‌شده را
  بررسی کنید؛ پرچم راستی‌آزمایی جای بررسی تحریریه را نمی‌گیرد.
- پاسخ‌ها و توضیحات آزمون، واقعیت‌ها و منابع فرهنگی، معنی اقلام هفت‌سین و متن و
  ارجاع‌های حافظ را پیش از استفادهٔ آموزشی بررسی کنید.
- بازگویی داستان‌های شاهنامه را با ارجاع‌های گنجور بررسی کنید؛ شاخه‌های جایگزین
  داستانی و خیالی‌اند و ادعاهای داستانی پرچم بررسی دارند.
- دوازده جای‌نگهدار «امروز در تاریخ» را با رویداد، تاریخ، دسته‌بندی و منبع
  راستی‌آزمایی‌شده جایگزین کنید؛ واقعیت‌های جایگزین را نیز بررسی کنید.
- شکل حروف فارسی، آواها، معنی واژه‌های نمونه، آوانویسی‌ها و نشانگرهای نقطه را
  بررسی کنید؛ تلفظ فقط با صدای فارسی دستگاه در دسترس است.
- منطقه، یادداشت تاریخی، اندازه‌ها، واحدها و مراحل هر دستور را بررسی و منابع
  جای‌نگهدار را پیش از انتشار جایگزین کنید.
- شرح سازها را بررسی کنید و فقط در صورت دسترسی به فایل مجاز، صدا اضافه کنید؛ بازی
  فعلی از سرنخ متنی استفاده می‌کند و صدای ساختگی ندارد.
- تاریخ‌ها و رسم‌های آیین‌ها را بررسی کنید. پیش از نمایش زمان دقیق نوروز و یلدا،
  لحظهٔ نجومی سالانهٔ تأییدشده را در `js/data/ceremonies.js` وارد کنید؛ شمارش فعلی
  بر پایهٔ تاریخ تقویمی است.
- شرح نتیجه‌ها، عنوان آثار و وزن‌های آزمون شاعر را بازبینی کنید.
- مناسب‌بودن مدل‌های سفره را بررسی کنید. مدل‌های Kenney Food Kit با مجوز CC0
  هستند؛ برخی تصویرسازی‌ها جایگزین سبک‌پردازی‌شده‌اند، نه بازنمایی دقیق اقلام.
- پنج نوشتهٔ نمونهٔ تازه‌ها را با محتوای بازبینی‌شده جایگزین و تاریخ، نویسنده،
  منبع، شرح تصویر و مجوز را اصلاح کنید.
- منبع، نویسنده و مجوز هر عکس را بررسی کنید؛ تصویرهای نمونهٔ نامتناسب در گالری
  خوراک، موسیقی و هنرهای دستی را جایگزین کنید.
- پیش از انتشار `https://pars.example` را با `PARS_SITE_URL` جایگزین و canonical،
  پیش‌نمایش شبکه‌های اجتماعی، RSS، sitemap و `robots.txt` را بررسی کنید.
- اگر ابزار آمار، سرویس بیرونی یا گردآوری داده اضافه شد، متن حریم خصوصی را اصلاح
  کنید.
- پیمایش فقط با صفحه‌کلید، صفحه‌خوان و بزرگ‌نمایی ۲۰۰٪ را بررسی کنید.
- برای آزمون امتیازدهی شاعر و تبدیل تقویم جلالی، `npm test` را اجرا کنید.
- انتخاب فصل فقط در حافظهٔ محلی همین دستگاه ذخیره می‌شود.

## Lighthouse

خروجی production را بسازید و پیش‌نمایش کنید؛ سپس در Chrome DevTools → Lighthouse
ممیزی‌های Accessibility، Best Practices، SEO و Performance را برای خانه، نقشه،
آزمون و یک صفحهٔ جزئیات فرهنگ در اندازهٔ دسکتاپ و موبایل اجرا کنید. کاشی‌های نقشه
به اتصال اینترنت نیاز دارند.

قلم متغیر Vazirmatn به‌صورت محلی و با مجوز SIL Open Font توزیع شده است؛ متن مجوز
در `public/fonts/OFL.txt` قرار دارد. عکس‌های سایت برای نمایش به WebP تبدیل شده‌اند
و نسخه‌های اصلی JPEG در `img/` باقی مانده‌اند.
