# بستهٔ ارسال (ZIP) — فهرست، ساخت و بررسی

طبق شیوه‌نامه، همهٔ مستندات باید در **یک فایل ZIP با نام کد ملی سرگروه تیم**
ارسال شوند. ارسال ناقص مستندات یا فیلم به معنای عدم امکان داوری است. این سند
ساختار بسته، چک‌لیست و اسکریپت خودکار را توضیح می‌دهد.

## ۱. اقلام الزامی و مسئول تهیه

| # | قلم | وضعیت در مخزن امروز | چه کسی / چگونه |
| --- | --- | --- | --- |
| ۱ | نمون برگ ۱ تکمیل‌شده (شرح کوتاه طراحی پروژه) | پیش‌نویس متن در `docs/form-1.md` آماده است؛ فرم رسمی باید از سامانه/پژوهش‌سرا گرفته و امضا شود | دانش‌آموز + معلم راهنما |
| ۲ | کد اصلی (منبع) + تمام منابع نرم‌افزاری استفاده‌شده + راهنمای نصب دقیق | ✅ در مخزن: `src/`, `js/`, `css/`, `pages/`, `tools/`, `public/`, `package.json`, `THIRD-PARTY.md`؛ راهنمای نصب: `INSTALL.md` همراه با تصاویر `docs/images/` | اسکریپت بسته‌بندی خودکار کپی می‌کند |
| ۳ | فایل پایگاه داده همراه با اسکریپت ایجاد دادهٔ اولیه | ✅ پیاده‌شده: سرور Python 3 (کتابخانهٔ استاندارد) + SQLite در `server/`: `app.py`، `db.py`، `schema.sql`، `seed.py`، `admin.py`، آزمون‌ها (۲۸ آزمون) و پایگاه‌دادهٔ آمادهٔ `server/data/irannegasht.db` با ردیف‌های نمایشی ساختگی. مستندات: `docs/backend-contract.md`، `server/README.md`، `deploy/README.md` | اسکریپت بسته‌بندی خودکار پوشهٔ `server/` را در `03_database/` کپی می‌کند |
| ۴ | فیلم اثر (مشخصات فنی بخش ۴ شیوه‌نامه) | ⏳ باید ضبط شود؛ متن و زمان‌بندی در `docs/video-script.md` | دانش‌آموزان |
| ۵ | گواهی عضویت در انجمن علمی‌پژوهشی مدرسه (با آدرس انجمن و مهر مدرسه) | ⏳ باید از مدرسه گرفته شود | دانش‌آموز + مدرسه |
| ۶ | مستندات (راهنمای نصب با عکس، توضیح کد، طرح توسعه، گزارش هوش مصنوعی و …) | ✅ در `docs/` و `INSTALL.md` | اسکریپت خودکار کپی می‌کند |

> **وضعیت سرور و پایگاه داده:** قلم ۳ اکنون پیاده‌سازی شده و در `server/` قرار
> دارد (Python 3 بدون بستهٔ اضافی + SQLite + اسکریپت دادهٔ اولیه + ۲۸ آزمون +
> ابزار مدیریت). نسخهٔ production سایت (`.env.production`) فرم تماس و درخواست
> عضویت را به `/api/*` روی همان دامنه می‌فرستد. راه‌اندازی روی VPS مدرسه در
> `deploy/README.md` (فارسی و انگلیسی) آمده است. اقلام «فقط دانش‌آموز» (فرم ۱،
> فیلم، گواهی عضویت، تکمیل گزارش هوش مصنوعی) همچنان باید تهیه شوند و اسکریپت
> بسته‌بندی بدون `-AllowIncomplete` تا آماده‌نبودن آن‌ها بستهٔ نهایی نمی‌سازد.

## ۲. ساختار پوشه‌های داخل ZIP

```
<کد ملی سرگروه>/
├── 00_form1/            نمون برگ 1 تکمیل‌شده (PDF/تصویر اسکن)
├── 01_source/           کد کامل پروژه (frontend + server/ + deploy/؛ بدون node_modules، dist، .git)
├── 02_built-site/       خروجی آمادهٔ dist/ (نسخهٔ production؛ فرم‌ها به /api/ همان دامنه وصل‌اند)
├── 03_database/         سرور Python + SQLite: schema.sql، seed.py، data/irannegasht.db، admin.py، ۲۸ آزمون
├── 04_docs/             INSTALL.md + docs/ + deploy/ + README.md + THIRD-PARTY.md + تصاویر
├── 05_film/             فیلم نهایی MP4
├── 06_certificate/      گواهی عضویت انجمن (اسکن/عکس)
└── README-for-judges.txt  فهرست بسته، مشخصات تیم و وضعیت اقلام
```

فایل ZIP خروجی در پوشهٔ `submission/` با نام `<کد ملی>.zip` ساخته می‌شود.
(اگر دبیرخانهٔ مسابقه نام‌گذاری دیگری خواسته باشد، همان را رعایت کنید و نام
فایل ZIP را پیش از ارسال مطابق بخشنامه تغییر دهید.)

## ۳. ساخت خودکار با اسکریپت

پیش‌نیاز: ویندوز با PowerShell 5.1 یا بالاتر (یا PowerShell 7)، Node.js 20+، و
انجام `npm install` در پوشهٔ پروژه. اسکریپت `tools/package-submission.ps1` این
کارها را انجام می‌دهد:

1. کد ملی را بررسی می‌کند (تبدیل ارقام فارسی/عربی و بررسی ۱۰ رقمی بودن).
2. `npm test` و `npm run build` را اجرا می‌کند؛ سپس در صورت نصب بودن Python،
   ۲۸ آزمون بک‌اند را هم اجرا می‌کند؛ در صورت خطا متوقف می‌شود.
3. پوشهٔ موقت `submission/<کد ملی>/` را می‌سازد و کد منبع (شامل `server/` و
   `deploy/`)، خروجی `dist`، مستندات و اقلام داده‌شده (فیلم، گواهی، فرم ۱) را
   کپی می‌کند؛ `server/` به‌طور خودکار در `03_database/` قرار می‌گیرد.
4. `README-for-judges.txt` را با فهرست محتوا، وضعیت اقلام و تاریخ می‌نویسد.
5. ZIP را با نام `<کد ملی>.zip` در `submission/` می‌سازد.
6. اگر فیلم، گواهی یا فرم ۱ داده نشده باشد، پیام هشدار صریح می‌دهد. بدون
   `-AllowIncomplete` متوقف می‌شود تا سهواً بستهٔ ناقص ارسال نشود؛ با این سوییچ
   فقط برای پیش‌نویس/بررسی ZIP می‌سازد.

نمونهٔ کامل:

```powershell
powershell -ExecutionPolicy Bypass -File tools\package-submission.ps1 `
  -NationalCode 0012345678 `
  -Film "D:\competition\irannegasht-film.mp4" `
  -Certificate "D:\competition\certificate.jpg" `
  -Form1 "D:\competition\form1.pdf"
```

پوشهٔ سرور به‌طور خودکار از `server/` پروژه در `03_database/` قرار می‌گیرد؛ در صورت
نیاز می‌توانید `-DatabaseDir` را هم بدهید. اسکریپت اگر Python در دسترس باشد آزمون‌های
بک‌اند (۲۸ آزمون) را هم اجرا می‌کند.

پیش‌نویس بدون اقلام دانش‌آموز (فقط برای اطمینان از درست‌بودن ساختار):

```powershell
powershell -ExecutionPolicy Bypass -File tools\package-submission.ps1 `
  -NationalCode 0012345678 -AllowIncomplete
```

پارامترها:

| پارامتر | اجباری | توضیح |
| --- | --- | --- |
| `-NationalCode` | بله | کد ملی ۱۰ رقمی سرگروه (ارقام فارسی هم پذیرفته می‌شود). |
| `-Film` | برای بستهٔ کامل | مسیر فایل MP4 نهایی. |
| `-Certificate` | برای بستهٔ کامل | مسیر اسکن/عکس گواهی عضویت انجمن. |
| `-Form1` | برای بستهٔ کامل | مسیر PDF/تصویر نمون برگ ۱. |
| `-DatabaseDir` | خیر | پوشهٔ سرور/پایگاه داده؛ پیش‌فرض: پوشهٔ `server` خود پروژه (شامل کد پایتون، `schema.sql`، `seed.py`، `data/irannegasht.db`، آزمون‌ها و `admin.py`). فقط اگر فایل‌ها جای دیگری است تعیین کنید. |
| `-AllowIncomplete` | خیر | ساخت بستهٔ پیش‌نویس با وجود هشدار اقلام ناقص. |
| `-SkipBuild` | خیر | صرف‌نظر از `npm test` و `npm run build` (فقط وقتی مطمئنید خروجی به‌روز است). |
| `-OutputRoot` | خیر | پوشهٔ خروجی؛ پیش‌فرض `submission` در ریشهٔ پروژه. |

یادداشت: `01_source` فایل‌های داخلی `StillMissing.txt` و تصاویر خام و بی‌استفادهٔ
برند (`*removalai_preview*.png` و `Ancient Persian Gateway and PARS Emblem*.png`)
را کپی نمی‌کند؛ `server/.env`، `.ip_salt`، `__pycache__` و فایل‌های موقت
`*.db-wal`/`*.db-shm` هم حذف می‌شوند. `.env.production` (تنظیم حالت سرور) و
پایگاه‌دادهٔ تمیز `server/data/irannegasht.db` کپی می‌شوند.

## ۴. بررسی نهایی ZIP (قبل از ارسال)

- [ ] نام فایل ZIP همان کد ملی سرگروه است.
- [ ] فایل ZIP با برنامهٔ فشرده‌ساز باز می‌شود و همهٔ پوشه‌های ۰۰ تا ۰۶ (به‌جز
      مواردی که هنوز آماده نیستند) دیده می‌شوند.
- [ ] `00_form1` فرم رسمی تکمیل‌شده است (نام، مشخصات، شرح طراحی، امضاها).
- [ ] `01_source/package.json` وجود دارد و داخل `01_source` پوشهٔ `node_modules`
      یا `.git` نیست.
- [ ] `02_built-site/index.html` وجود دارد؛ می‌توانید پیش‌نمایش را از روی همین
      پوشه اجرا کنید.
- [ ] `04_docs/INSTALL.md` و پوشهٔ `04_docs/docs/images` شامل ۸ تصویر است.
- [ ] `05_film/irannegasht-film.mp4` مشخصات فنی را دارد (با `ffprobe` در
      `docs/video-script.md` بررسی کنید): MP4/H.264، 1280×720، 25 fps، 10–15
      دقیقه، 60–90 مگابایت.
- [ ] `06_certificate` شامل مهر مدرسه و آدرس انجمن است.
- [ ] `03_database` هم فایل پایگاه داده (`data/irannegasht.db`) و هم اسکریپت
      ساخت (`schema.sql` / `seed.py`) و کد سرور پایتون را دارد؛ دستور ساخت
      (`python3 server/seed.py --reset`)، اجرا (`python3 server/run.py`) و
      راه‌اندازی VPS در `04_docs/deploy/README.md` و
      `04_docs/docs/backend-contract.md` توضیح داده شده است.
- [ ] `README-for-judges.txt` تاریخ ساخت، مشخصات تماس، و وضعیت هر قلم را
      درست نشان می‌دهد.
- [ ] یک نسخهٔ پشتیبان از ZIP روی حافظهٔ دیگر یا فضای ابری نگه دارید.

## ۵. کارهای باقی‌مانده که فقط اعضای تیم می‌توانند انجام دهند

| کار | جای راهنما |
| --- | --- |
| پرکردن و امضای نمون برگ ۱ رسمی | `docs/form-1.md` |
| ضبط و تدوین فیلم | `docs/video-script.md` |
| گرفتن گواهی عضویت انجمن از مدرسه | — |
| نهایی‌کردن گزارش هوش مصنوعی (ابزارها، تاریخ‌ها، امضاها) | `docs/ai-usage.md` |
| تکمیل اطلاعات اعضای تیم در نقش‌ها و متن فیلم | `docs/defense.md`، `docs/video-script.md` |
| راه‌اندازی روی VPS و DNS/HTTPS (توسط صاحب سرور مدرسه؛ همهٔ فایل‌ها آماده است) | `deploy/README.md` |
| بررسی دوبارهٔ `docs/verification.md` پس از هر تغییر | `docs/verification.md` |

## ۶. اعتبارسنجی خودکار ZIP (اختیاری)

پس از ساخت، می‌توانید این دستور را در PowerShell اجرا کنید تا فقط نام و حجم
فایل و فهرست اقلام مهم نمایش داده شود:

```powershell
Get-Item .\submission\0012345678.zip | Select-Object Name, @{Name="MB";Expression={[math]::Round($_.Length/1MB,1)}}
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path .\submission\0012345678.zip))
$zip.Entries | Where-Object { $_.FullName -match '^(00_|01_source/package.json|02_built-site/index.html|03_|04_docs/INSTALL.md|05_|06_|README-for-judges)' } | Select-Object -First 20 FullName, Length
$zip.Dispose()
```
