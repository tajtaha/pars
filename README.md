# Iran Negasht

Iran Negasht (ایران نگاشت) is a bilingual (Persian RTL / English LTR) school project exploring
Iranian culture and history through accessible stories, interactive tools, and
source-linked features. The interface is built with React, Vite, semantic HTML,
CSS, and JavaScript.

- **Manager, author, and designer:** Taha Farzaneh (tajtaha)
- **Teacher and project supervisor:** Abbas Ashofteh
- **Email:** tajprogram710@gmail.com
- **Phone:** +98 938 759 7786
- **Source code:** https://github.com/tajtaha/pars
- **Site URL:** https://irannegasht.ir
- **First commit:** 4 December 2026

Iran Negasht has no backend in this submission: search, quizzes, local progress,
the optional local profile, the name tool, the pattern studio, the gallery
filters, and the Haft-Sin table all run in the browser. The contact form
validates in the browser and opens the visitor's email application with a
prepared message; it does not submit data to a server. The profile passphrase is
salted and hashed with PBKDF2-SHA-256 (600,000 iterations) in the browser and is
never stored in plain text.

The browser code is ready for an optional server (`VITE_API_BASE`, see
`.env.example` and `docs/backend-contract.md`); until a server exists the static
fallback remains active. **New here? Start with [`INSTALL.md`](INSTALL.md)** for
the step-by-step guide with screenshots.

## Run locally

Requires Node.js 20 or newer (tested with Node 26.15.0 and npm 11.21.3). Run
locally:

```powershell
npm install
npm test
npm run dev
```

Open the local address printed by Vite. `npm test` runs the 34 unit tests.
Live Server alone cannot run the source tree because JSX and module imports
need Vite's transforms. To preview a static deployment, use `npm run build` and
serve the generated `dist/` folder with any static web server.

## Project layout

- `src/` — React app: shell, pages, shared components, page registry, shared
  validation/API helpers (`src/lib/`), local profile, and status bus
- `css/` — shared design system and page-specific styles
- `js/` — framework-free logic and unit tests (`*.test.js`, 34 tests)
- `js/data/` — site, culture, quizzes, news, Haft-Sin, Shahnameh, recipes,
  instruments, ceremonies, alphabet, and Today-in-History content
- `img/` — optimized WebP photos and downloadable artwork
- `media/` — licensed audio clips, captioned video clips, posters, captions
- `pages/` — HTML entry points for the individual routes
- `public/` — favicon, RSS, sitemap, robots, the self-hosted font, the install
  manifest, and the offline fallback page
- `docs/` — installation screenshots, architecture, code style, code tour,
  backend contract, future plan, AI usage report, film script, defence notes,
  verification evidence, judges' map, and audio credits
- `tools/` — RSS, sitemap, captions, search index, downloads, service-worker
  generation, data refresh scripts, and the submission packager

Top-level guides: `INSTALL.md` (install/run/deploy with screenshots),
`THIRD-PARTY.md` (libraries, data, and media licences), and `docs/judges.md`
(where each rubric item can be found).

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

Set `IRAN_NEGASHT_SITE_URL` when the final custom domain changes; it is used for
canonical URLs, Open Graph metadata, the RSS feed, the sitemap, and `robots.txt`.
Without it, generated links use `https://irannegasht.ir`. The previous
`PARS_SITE_URL` variable is still read as a fallback. Publish the
contents of `dist/` at the configured URL. If deploying below a path prefix,
include that prefix in `IRAN_NEGASHT_SITE_URL` and verify the host's fallback to
`404.html`.

The build ends with `postbuild`, which writes `dist/sw.js`: a service worker whose
precache list is read from the finished build, so hashed filenames never go stale.
The worker resolves every URL against its own scope, so a path-prefix deployment
keeps working. Serve `sw.js` with `Cache-Control: no-cache` (see
`public/_headers`) so new builds are noticed, and use HTTPS: browsers only enable
service workers on secure origins and `localhost`.

## Features and competition areas

- **Heritage and history:** scroll-led timeline, bilingual local heritage
  records, a Leaflet map with bundled offline Natural Earth boundaries, filters,
  search, and an accessible place list
- **Search and discovery:** one header search across pages and content that folds
  Persian and Arabic letter forms, ignores diacritics and apostrophes, and treats
  `Hafiz`, `Hāfez`, and `حافظ` (or `Esfahan` and `اصفهان`) as the same name
- **Culture and creativity:** Hafez reading, Persian name lettering, procedural
  pattern studio, interactive Haft-Sin table builder, Persian alphabet, instrument
  explorer with 11 licensed recordings and labelled related-instrument clips, and
  a licensed culture gallery
- **Daily history:** Jalali/Gregorian date navigation, 15 sourced entries for the
  Persian year, and reference-linked facts for dates without an entry
- **Storytelling and access:** branching Shahnameh retellings with labeled
  what-if paths, keyboard-friendly controls, and a seasonal theme that follows the date
- **Learning:** six guided paths with local progress, a four-topic quiz, a daily
  challenge, and a clearly non-official participation certificate; a weighted,
  for-fun poet quiz
- **Food and calendar:** home-style recipes with scalable ingredients and a
  regional map; ceremony countdowns with downloadable all-day calendar entries
- **Publishing:** five sourced news features with in-text citation markers, an
  RSS 2.0 feed, and culture topic pages with Wikimedia Commons photography,
  short locally hosted video clips, and attribution
- **Gallery and archive:** a searchable, categorised gallery of every licensed
  photograph and video still, and a dated archive of features and site changes
  with year/type filters and JSON export
- **Local profile and preferences:** an optional device-local profile with a
  hashed passphrase, sign-in/sign-out, subscribe/unsubscribe controls, data
  export and deletion, an accent-colour palette, and local visit statistics
- **Learning and support:** six source-linked learning paths for teachers and
  families, a guided site tour, and printable collections
- **Installable and offline:** a web app manifest with four shortcuts and a service
  worker generated at build time. Every page, the variable font, the captions, and
  the bundled map stay available after one visit; photographs, audio, and video are
  cached only as they are opened, and a bilingual `offline.html` covers uncached URLs
- **Information and access:** About, Contact, FAQ, guided site tour, privacy,
  editorial standards, credits, sitemap, 404 page, theme/language/text-size
  controls, sharing, and local page feedback

## Sources, credits, and licences

- Hafez text and references: [Ganjoor](https://ganjoor.net/hafez/)
- Text references: [Encyclopaedia Iranica](https://iranicaonline.org/) and
  [UNESCO](https://whc.unesco.org/), plus Britannica entries for modern-history
  dates
- Place records: Wikidata and OpenStreetMap contributors (ODbL)
- Map boundaries: [Natural Earth](https://www.naturalearthdata.com/) (public
  domain), bundled as `src/data/iranMap.json`; no external tile service is used
- Photographs: Wikimedia Commons, with author and licence credited beneath each
  image and on the Credits page
- Instrument audio: eleven clips in `media/audio/`, each trimmed and re-encoded
  to 128 kbps MP3 with the performer, licence, and source shown beside the player.
  Five come from Freesound (CC0, CC BY 3.0, or CC BY 4.0), one from Wikimedia
  Commons (public domain, 1930), one from the Internet Archive (CC BY-NC-SA 3.0),
  and four were already in the project. Clips of a related instrument are labelled
  as such: the tanbur page uses a Turkish tanbur, the sorna page a Turkish zurna,
  and the dayereh page a daf. The dotar has no verified recording and says so.
  Full table: [`docs/audio-credits.md`](docs/audio-credits.md).
- Video clips: Wikimedia Commons, downloaded at 480p, converted to MP4, and
  credited beneath each clip and on the Credits page. The four clips cover
  Persepolis, sprouting greens for Haft-Sin, bread baking in Isfahan, and
  Tehran's bazaar, with poster frames stored in `media/`
- Site emblem: an Achaemenid gateway and mountain, original artwork supplied for
  this project
- Vazirmatn by Saber Rastikerdar — SIL Open Font License 1.1
- Leaflet 1.9.4 — BSD 2-Clause; React — MIT; Ant Design — MIT; Vite — MIT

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
- There is no online account system, server analytics, public comment feed, or
  shared visitor counter. The optional My Iran Negasht profile, its hashed
  passphrase, language/theme/accent/text-size choices, quiz progress, page
  feedback, update-note preference, and local visit counts stay in this browser.
  Map boundaries ship with the site and make no tile requests; the name tool may
  load calligraphy fonts from Google Fonts, and Hafez readings may request public
  text from Ganjoor.
- Security headers are provided in `public/_headers` for hosts that support
  Netlify/Cloudflare-style header files, and `public/.well-known/security.txt`
  gives a contact for security reports. Set the same headers at the host when the
  host ignores `_headers`.

## Lighthouse

Build and preview the production output, then open Chrome DevTools â†’ Lighthouse.
Run Accessibility, Best Practices, SEO, and Performance audits on the home, map,
quiz, cuisine, and one culture detail page at both desktop and mobile sizes.
The heritage map is fully local: it loads bundled boundaries instead of tiles.

Run `npm test` to check the poet-quiz scoring, Jalali calendar conversion, ceremony
dates, learning progress, the daily question, audio credits, local-profile
hashing, search spelling variants, form validation rules, and the offline
precache rules (34 tests). Site photographs are converted to WebP for display;
total local downloads stay well below 5 GB.

Verification evidence is recorded in [`docs/verification.md`](docs/verification.md).
Reviewers can start from the rubric map in [`docs/judges.md`](docs/judges.md) or
the three-minute walkthrough in [`docs/demo.md`](docs/demo.md). For the fuller
deliverables see:

- [`INSTALL.md`](INSTALL.md) — complete install guide with real screenshots
- [`docs/architecture.md`](docs/architecture.md) — how the site is built
- [`docs/code-style.md`](docs/code-style.md) — naming, comments, validation, tests
- [`docs/code-tour.md`](docs/code-tour.md) — important code explained
- [`docs/backend-contract.md`](docs/backend-contract.md) — planned server API,
  error codes, database schema, and seed notes
- [`docs/future-plan.md`](docs/future-plan.md) — development and
  commercialisation plan (Persian)
- [`docs/ai-usage.md`](docs/ai-usage.md) — AI tools usage report (Persian)
- [`docs/video-script.md`](docs/video-script.md) — film timing, narration,
  encoding, and checks (Persian)
- [`docs/defense.md`](docs/defense.md) — interview preparation (Persian)
- [`docs/packaging.md`](docs/packaging.md) and [`docs/form-1.md`](docs/form-1.md)
  — submission ZIP structure and Form 1 notes
- [`THIRD-PARTY.md`](THIRD-PARTY.md) — libraries, data sources, and licences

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
- **نشانی سایت:** https://irannegasht.ir
- **نخستین commit:** ۴ دسامبر ۲۰۲۶

ایران نگاشت در این نسخه سرور ندارد: جست‌وجو، آزمون‌ها، پیشرفت محلی، نمایهٔ محلی
اختیاری، ابزار نام، استودیو نقش، صافی‌های گالری و صحنهٔ هفت‌سین همه در مرورگر اجرا
می‌شوند. فرم تماس ابتدا در مرورگر اعتبارسنجی می‌شود و سپس برنامهٔ ایمیل بازدیدکننده
را با پیامی آماده باز می‌کند؛ چیزی به سرور فرستاده نمی‌شود. کد آمادهٔ اتصال به سرور
آینده (`VITE_API_BASE`؛ `.env.example` و `docs/backend-contract.md`) در پروژه هست،
اما تا زمانی که سروری راه‌اندازی نشود، همان حالت ایستا فعال است. راهنمای گام‌به‌گام
نصب با تصویر در [`INSTALL.md`](INSTALL.md) آمده است. گذرواژهٔ نمایه با نمک و
PBKDF2-SHA-256 (۶۰۰٬۰۰۰ دور) در مرورگر درهم‌سازی می‌شود و به‌صورت ساده ذخیره
نمی‌شود.

## اجرای محلی

```powershell
npm install
npm test
npm run dev
```

نشانی محلی‌ای را که Vite نمایش می‌دهد باز کنید (Node.js نسخهٔ ۲۰ یا بالاتر لازم
است؛ آزموده‌شده با Node 26.15.0). Live Server به‌تنهایی نمی‌تواند کد منبع را اجرا
کند، چون JSX و importها به پردازش Vite نیاز دارند. برای پیش‌نمایش نسخهٔ ایستا،
`npm run build` را اجرا و پوشهٔ `dist/` را با یک وب‌سرور ایستا نمایش دهید.

## ساختار پروژه

- `src/` — برنامهٔ React: پوسته، صفحه‌ها، اجزای مشترک، فهرست مسیرها، منطق مشترک
  اعتبارسنجی و API (`src/lib/`) و نمایهٔ محلی
- `css/` — نظام طراحی مشترک و سبک‌های اختصاصی صفحه‌ها
- `js/` — منطق بدون وابستگی به React و آزمون‌های واحد (`*.test.js`، ۳۴ آزمون)
- `js/data/` — داده‌های مکان‌ها، فرهنگ، آزمون‌ها، تازه‌ها، هفت‌سین، دستورها،
  سازها، آیین‌ها، الفبا و داستان‌های شاهنامه
- `img/` — عکس‌های WebP بهینه‌شده و تصویرهای قابل بارگیری
- `media/` — قطعه‌های صوتی دارای مجوز، ویدیوهای زیرنویس‌دار، پوسترها و زیرنویس‌ها
- `pages/` — ورودی‌های HTML صفحه‌ها
- `public/` — نشان سایت، RSS، نقشهٔ سایت، robots، قلم محلی، مانیفست و صفحهٔ آفلاین
- `docs/` — تصاویر نصب، معماری، سبک کد، بررسی کد، قرارداد سرور، طرح توسعه، گزارش
  هوش مصنوعی، متن فیلم، راهنمای دفاع، شواهد بررسی، نقشهٔ داوری و اعتبار صداها
- `tools/` — ساخت خوراک RSS، نقشهٔ سایت، زیرنویس‌ها، شاخص جست‌وجو، بارگیری‌ها،
  سرویس‌ورکر، به‌روزرسانی داده‌ها و بسته‌بندی ارسال

راهنماهای اصلی: [`INSTALL.md`](INSTALL.md) (نصب، اجرا و انتشار با تصویر)،
[`THIRD-PARTY.md`](THIRD-PARTY.md) (کتابخانه‌ها، داده‌ها و مجوزها) و
[`docs/judges.md`](docs/judges.md) (محل هر معیار داوری).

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
متغیر تنظیم نشود، پیوندها از `https://irannegasht.ir` ساخته می‌شوند. محتوای `dist/` را در
نشانی تنظیم‌شده منتشر و مسیر صفحهٔ `404.html` را در میزبان بررسی کنید.

## قابلیت‌ها و حوزه‌های مسابقه

- **میراث و تاریخ:** خط زمانی پیمایشی، رکوردهای دوزبانه، نقشهٔ Leaflet با داده‌های
  محلی، فیلتر و جست‌وجو و فهرست دسترس‌پذیر مکان‌ها
- **فرهنگ و خلاقیت:** خوانش حافظ، نوشتن نام فارسی، استودیو نقش هندسی، سازندهٔ تعاملی
  هفت‌سین، کاوشگر الفبا، کاوشگر سازها با ۱۱ ضبط دارای مجوز و برچسب ساز مرتبط، و
  گالری تصاویر دارای مجوز
- **تاریخ روزانه:** پیمایش تاریخ شمسی و میلادی، ۱۵ مدخل دارای منبع برای سال شمسی و
  واقعیت‌های ارجاع‌دار برای تاریخ‌های بدون مدخل
- **روایت و دسترس‌پذیری:** روایت‌های انتخابی شاهنامه با شاخه‌های «چه می‌شد اگر»،
  کنترل‌های صفحه‌کلیدی و پوستهٔ فصلی هم‌خوان با تاریخ
- **یادگیری:** شش مسیر یادگیری با پیشرفت محلی، آزمون چهارموضوعی، چالش روزانه و
  گواهی مشارکتِ غیررسمی
- **خوراک و گاه‌شمار:** دستورهای خانگی با اندازهٔ قابل تغییر و نقشهٔ منطقه‌ای؛
  شمارش آیین‌ها و دریافت رویداد تقویمی
- **سرگرمی:** آزمون شاعر فارسی با امتیازدهی وزنی و نتیجهٔ قابل بارگیری
- **انتشار:** پنج نوشتهٔ مستند با نشانگر ارجاع درون‌متنی، خوراک RSS 2.0 و صفحه‌های
  موضوعی فرهنگ همراه با عکس‌های ویکی‌مدیا کامانز، ویدیوهای کوتاه محلی و اعتباردهی
- **گالری و آرشیو:** گالری جست‌وجوپذیر و دسته‌بندی‌شدهٔ همهٔ عکس‌ها و تصاویر ویدیو،
  و آرشیو تاریخ‌دار نوشته‌ها و تغییرها با صافی سال و نوع و بارگیری JSON
- **نمایه و ترجیح‌های محلی:** نمایهٔ اختیاری روی دستگاه با گذرواژهٔ درهم‌سازی‌شده،
  ورود و خروج، عضویت و لغو عضویت، بارگیری و حذف داده، پالت رنگ تأکید و آمار بازدید محلی
- **یادگیری و پشتیبانی:** شش مسیر یادگیری دارای منبع برای آموزگاران و خانواده‌ها،
  تور راهنمای سایت و مجموعه‌های چاپی
- **اطلاعات و دسترس‌پذیری:** درباره، تماس، پرسش‌های متداول، تور راهنما، حریم خصوصی،
  استانداردهای تحریریه، منابع، نقشهٔ سایت، صفحهٔ 404، تنظیمات پوسته/زبان/رنگ/اندازهٔ
  متن، اشتراک‌گذاری و بازخورد محلی

## منابع، اعتبارها و مجوزها

- متن و ارجاع‌های حافظ: [گنجور](https://ganjoor.net/hafez/)
- منابع متنی: [دانشنامهٔ ایرانیکا](https://iranicaonline.org/) و
  [یونسکو](https://whc.unesco.org/)، به‌همراه مدخل‌های بریتانیکا برای تاریخ معاصر
- داده‌های مکان: ویکی‌داده و مشارکت‌کنندگان OpenStreetMap (ODbL)
- عکس‌ها: ویکی‌مدیا کامانز، با ذکر نویسنده و مجوز زیر هر تصویر
- صدای سازها: یازده قطعه در `media/audio/`، هرکدام برش‌خورده و با ۱۲۸ کیلوبیت بر
  ثانیه به MP3 تبدیل شده، با نام نوازنده، مجوز و منبع کنار پخش‌کننده. پنج قطعه از
  فری‌ساند (CC0، CC BY 3.0 یا CC BY 4.0)، یکی از ویکی‌مدیا کامانز (پابلیک دامن،
  ۱۹۳۰)، یکی از بایگانی اینترنت (CC BY-NC-SA 3.0) و چهار قطعه از پیش در پروژه
  بودند. قطعه‌های ساز مرتبط آشکارا برچسب خورده‌اند: صفحهٔ تنبور از تنبور ترکی، صفحهٔ
  سرنا از سرنای ترکی و صفحهٔ دایره از دف استفاده می‌کند. برای دوتار ضبط تأییدشده‌ای
  پیدا نشد و همین نکته در صفحه ذکر شده است. جدول کامل:
  [`docs/audio-credits.md`](docs/audio-credits.md).
- نشان سایت: دروازه و کوه هخامنشی، اثر اصلی که برای این پروژه در اختیار قرار گرفته است
- وزیرمتن، ساختهٔ صابر راستی‌کردار — مجوز SIL Open Font License 1.1
- Leaflet 1.9.4 — BSD 2-Clause؛ React — MIT؛ Ant Design — MIT؛ Vite — MIT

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
- حساب آنلاین، ابزار آمار سروری، دیدگاه عمومی یا شمارندهٔ بازدید مشترک وجود ندارد.
  نمایهٔ اختیاری «ایران نگاشت من»، گذرواژهٔ درهم‌سازی‌شدهٔ آن، زبان، پوسته، رنگ تأکید،
  اندازهٔ متن، پیشرفت آزمون، بازخورد صفحه، ترجیح یادداشت‌های به‌روزرسانی و شمار بازدید
  محلی فقط در حافظهٔ همین مرورگر می‌مانند. مرزهای نقشه همراه سایت عرضه می‌شوند و
  درخواستی به سرویس کاشی نمی‌فرستند؛ ابزار نام ممکن است قلم‌های خوش‌نویسی را از
  Google Fonts بارگیری کند و خوانش حافظ ممکن است متن عمومی را از گنجور بخواند.
- سرصفحه‌های امنیتی در `public/_headers` برای میزبان‌هایی که پروندهٔ سرصفحهٔ
  Netlify/Cloudflare را می‌خوانند آمده‌اند و `public/.well-known/security.txt`
  نشانی گزارش امنیتی را می‌دهد. اگر میزبان `_headers` را نادیده می‌گیرد، همین
  سرصفحه‌ها را در میزبان تنظیم کنید.

## Lighthouse

خروجی production را بسازید و پیش‌نمایش کنید؛ سپس در Chrome DevTools → Lighthouse
ممیزی‌های Accessibility، Best Practices، SEO و Performance را برای خانه، نقشه،
آزمون و یک صفحهٔ جزئیات فرهنگ در اندازهٔ دسکتاپ و موبایل اجرا کنید. نقشهٔ میراث
کاملاً محلی است و مرزهای همراه سایت را بارگیری می‌کند، نه کاشی‌های بیرونی.

برای آزمون امتیازدهی شاعر، تبدیل تقویم جلالی، تاریخ آیین‌ها، پیشرفت مسیرهای
یادگیری، پرسش روزانه، اعتبار صداها و درهم‌سازی نمایهٔ محلی، `npm test` را اجرا کنید.
سند شواهد بررسی در [`docs/verification.md`](docs/verification.md)، نقشهٔ داوری در
[`docs/judges.md`](docs/judges.md) و متن نمایش در
[`docs/demo.md`](docs/demo.md) آمده است. عکس‌های
سایت برای نمایش به WebP تبدیل شده‌اند و مجموع بارگیری‌های محلی بسیار کمتر از ۵
گیگابایت است.
