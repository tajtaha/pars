# نمون برگ ۱ — یادداشت‌های تکمیل و پیش‌نویس شرح طراحی

طبق شیوه‌نامه، نمون برگ ۱ باید تکمیل‌شده در بستهٔ ZIP قرار گیرد و در توضیحات آن
«توضیح مختصر راجع به نحوهٔ طراحی پروژه» آورده شود. **فرم رسمی را از سامانه یا
پژوهش‌سرای منطقه بگیرید؛ این فایل جایگزین فرم رسمی نیست** و فقط برای پرکردن
سریع‌تر و دقیق‌تر بخش‌ها نوشته شده است.

## ۱. اطلاعاتی که باید از پیش آماده باشد

- [ ] نام و نام خانوادگی اعضای تیم (۱ تا ۳ نفر، طبق شرایط مسابقه)، کد ملی،
      شماره تماس، پایه و رشتهٔ تحصیلی، نام مدرسه، منطقه/ناحیه، استان و شهر.
- [ ] نام و نام خانوادگی سرگروه (کسی که کد ملی او نام فایل ZIP می‌شود).
- [ ] نام و اطلاعات معلم راهنما / مدیر پژوهش‌سرا (در صورت درخواست فرم).
- [ ] کد ثبت‌شدهٔ اثر در سامانه (پس از ثبت‌نام).
- [ ] نام اثر: **ایران نگاشت / Iran Negasht**؛ شعار: «ایران، سرزمین هزار و یک
      روایت»؛ نشانی: `https://irannegasht.ir`؛ مخزن کد:
      `https://github.com/tajtaha/pars`.
- [ ] تاریخ‌ها: نخستین ثبت مخزن ۴ دسامبر ۲۰۲۶ (آذر ۱۴۰۵)؛ نسخهٔ این بسته
      دسامبر ۲۰۲۶. **[تاریخ دقیق ارسال و نسخه را تکمیل کنید.]**

## ۲. پیش‌نویس «توضیح مختصر دربارهٔ نحوهٔ طراحی پروژه»

این متن را می‌توانید در کادر مربوطه در فرم بنویسید یا در یک برگ A4 پیوست کنید.
حدود ۲۰۰ تا ۳۰۰ کلمه مناسب است؛ اگر کادر فرم کوچک‌تر است، پاراگراف اول کافی است.

### متن پیشنهادی (فارسی)

> ایران نگاشت یک وب‌اپلیکیشن دوزبانه (فارسی راست‌به‌چپ و انگلیسی چپ‌به‌راست)
> برای کاوش فرهنگ، تاریخ و هنر ایران است که بر روش «زمینه ← ابزار ← تمرین»
> بنا شده است: دانش‌آموز ابتدا یک صفحهٔ کوتاه دارای منبع را می‌خواند، سپس با
> ابزار تعاملی همان موضوع کار می‌کند و در پایان با یک پرسش یا تمرین یادگیری
> خود را می‌سنجد.
>
> معماری پروژه بر پایهٔ React و Vite است و به‌صورت یک مجموعهٔ چندصفحه‌ای
> (چندین فایل HTML واقعی با متادیتا و canonical مستقل) ساخته می‌شود. هر صفحه
> با بارگذاری تنبل جداگانه بارگیری می‌شود و کتابخانه‌های اصلی در قطعه‌های
> جداگانهٔ قابل کش قرار می‌گیرند. محتوا، پرسش‌ها، سازها و منابع در ماژول‌های
> داده‌ای دوزبانه نگهداری می‌شوند و بخشی از اقلام (خوراک RSS، نقشهٔ سایت،
> زیرنویس‌ها، شاخص جست‌وجو، فایل‌های بارگیری و سرویس‌ورکر آفلاین) در زمان ساخت
> به‌طور خودکار تولید می‌شوند.
>
> بخش‌های اصلی سایت عبارت‌اند از: نقشهٔ تعاملی ایران با داده‌های همراه سایت
> (بدون وابستگی به کاشی بیرونی)، کاوشگر ۱۲ ساز با ۱۱ ضبط دارای مجوز و ذکر
> پدیدآورنده و منبع، شش مسیر یادگیری با پیشرفت محلی، آزمون چهارموضوعی با
> توضیح پاسخ و گواهی مشارکت غیررسمی، چالش روزانه، گالری و ویدیوهای
> زیرنویس‌دار، بخش‌های شاهنامه، حافظ، هفت‌سین، خوراک و آیین‌ها، ابزارهای نام و
> نقش هندسی، و نمایهٔ محلی اختیاری با گذرواژهٔ درهم‌شده (PBKDF2-SHA-256).
>
> نکتهٔ طراحی مهم، صداقت و دسترس‌پذیری است: برای هر ادعای تاریخی یا رسانه‌ای
> منبع و مجوز ذکر می‌شود؛ جایی که ضبط تأییدشده‌ای وجود نداشته (دوتار)، همین
> را صادقانه می‌نویسیم. کنترل خطا در سه لایه (مرز خطای React، پیام‌های سراسری
> دوزبانه و نوار وضعیت) و اعتبارسنجی مشترک فرم‌ها با پیام‌های فارسی/انگلیسی
> پیاده شده است. سایت با سرویس‌ورکر تولیدشده در زمان ساخت، نصب‌شدنی و پس از
> یک بازدید آنلاین آفلاین است. نسخهٔ فعلی کاملاً ایستا است؛ فرم تماس پیام آماده
> را در برنامهٔ ایمیل باز می‌کند و قرارداد سرور آینده (Python/PHP/ASP.NET +
> پایگاه داده) همراه کلاینت آمادهٔ آن در مستندات پروژه آمده است. کد پروژه با
> ۳۴ آزمون واحد، ساخت واقعی و بررسی مرورگر در دو زبان آزموده شده است.

### متن پیشنهادی (English — only if the form asks for an English summary)

> Iran Negasht is a bilingual (Persian RTL / English LTR) web application for
> exploring Iranian culture, history, and art. Its teaching method is **context
> → tool → check**: read a short sourced page, use an interactive tool on the
> same theme, then answer a question or complete a task.
>
> The application is built with React and Vite as a static multi-page site:
> every route is a real HTML page with its own metadata and canonical URL, page
> components are lazy-loaded, and shared libraries are split into cacheable
> vendor chunks. Bilingual content records feed the pages, and the RSS feed,
> sitemap, captions, search index, downloadable files, and offline service
> worker are regenerated at build time.
>
> Main features include an offline-capable map of Iran using bundled data, an
> instrument explorer with twelve instruments and eleven licensed recordings
> (each with creator, licence, and source), six learning paths with local
> progress, a four-topic quiz with explanations and a non-official
> participation certificate, a daily challenge, a gallery and captioned videos,
> sections on the Shahnameh, Hafez, Haft-Sin, cuisine and ceremonies, name and
> pattern creation tools, and an optional device-local profile whose passphrase
> is hashed with PBKDF2-SHA-256.
>
> Honesty and accessibility are central: every factual claim and every media
> item names its source or licence, and a missing verified recording (the
> dotar) is stated instead of being replaced. Errors are handled in three
> layers (React error boundary, bilingual global notices, and a status bar),
> forms share one validation module with Persian/English messages, and a
> build-time service worker makes the site installable and readable offline
> after one online visit. The current version is fully static; the contact form
> opens a prepared email. A server contract (Python/PHP/ASP.NET and a database)
> with a ready client is included in the documentation. The code is checked by
> 34 unit tests, a real production build, and browser checks in both languages.

## ۳. نکته‌های پرکردن فرم

- مشخصات اعضا را دقیقاً مطابق کارت ملی/سامانه وارد کنید؛ تیم باید از یک
  منطقه، دوره و جنسیت باشد (شرایط عمومی مسابقه).
- در بخش «نام اثر» همان نام فارسی و انگلیسی را بنویسید: «ایران نگاشت / Iran
  Negasht».
- اگر فرم جای دیگری برای «تکنولوژی‌های استفاده‌شده» یا «زبان برنامه‌نویسی» دارد:
  در سمت کاربر HTML، CSS و JavaScript (با چارچوب React و ابزار ساخت Vite)؛
  در آیندهٔ سرور: Python/PHP/ASP.NET طبق شیوه‌نامه. صادقانه بنویسید که بخش
  سرور/پایگاه داده در این نسخه پیاده نشده و طرح آن پیوست است.
- اگر پرسیده شد «آیا از هوش مصنوعی استفاده شده؟»: بله، با جزئیات در
  `docs/ai-usage.md`؛ آن را پیوست کنید و خلاصه‌ای صادقانه بنویسید.
- فرم را کامل امضا کنید و در صورت نیاز مهر مدرسه/پژوهش‌سرا بگیرید. تصویر یا
  PDF خوانا از فرم تکمیل‌شده را در پوشهٔ `00_form1/` بستهٔ ZIP قرار دهید.
- فرم رسمی را از سامانه/پژوهش‌سرا دریافت کنید؛ این فایل فقط راهنماست.
