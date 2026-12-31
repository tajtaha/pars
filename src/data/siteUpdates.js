// Dated record of changes that visitors can see. The entries follow the
// project's own commit history, so the page and the "last updated" line stay
// truthful instead of showing a hard-coded date.
export const siteUpdates = [
  {
    id: "collections-map-teacher-daily",
    date: "2026-12-31",
    title: {
      fa: "مجموعه‌ها، نقشهٔ تعاملی، حالت معلم و آیین روز",
      en: "Collections, scroll map, Teacher Mode, and Daily Ritual"
    },
    summary: {
      fa: "مجموعه‌های دست‌چین‌شده (یک روز در اصفهان، شاهنامه در هفت نگاره، نوروز در هفت قاب)، نقشهٔ تعاملی ایران روی صفحهٔ اصلی، حالت معلم برای ساخت برگهٔ تمرین چاپی، آیین روز با زنجیرهٔ شخصی، ذخیره‌کردن مطالب در مجموعهٔ من، جست‌وجو با سابقهٔ اخیر و نسخهٔ تازهٔ نشان سایت اضافه شد.",
      en: "Curated collections (One day in Isfahan, Shahnameh in seven paintings, Nowruz in seven frames), an interactive scroll-through map of Iran on the home page, Teacher Mode for printable worksheets, the Daily Ritual with a personal streak, saving items to My Collection, recent searches, and a refreshed site mark were added."
    },
    links: ["collections", "teacher", "daily-ritual", "saved", "map", "updates"]
  },
  {
    id: "form-validation-error-handling-docs-package",
    date: "2026-12-16",
    title: {
      fa: "اعتبارسنجی فرم‌ها، مدیریت خطا و بستهٔ مستندات",
      en: "Form validation, error handling, and the documentation package"
    },
    summary: {
      fa: "فرم تماس و نمایهٔ محلی حالا ورودی‌ها را در مرورگر با قواعد مشترک بررسی می‌کنند و پیام‌های فارسی یا انگلیسی را کنار همان کادر با فوکوس روی اولین خطا نشان می‌دهند. خطای رندر صفحه به‌جای صفحهٔ سفید یک صفحهٔ جایگزین دوزبانه دارد و خطاهای سراسری در نوار وضعیت سایت با پیام قابل‌بستن نمایش داده می‌شوند. کد آمادهٔ اتصال به سرور آینده نیز اضافه شده؛ تا وقتی سرور راه‌اندازی نشود، فرم تماس همان پیام آماده در برنامهٔ ایمیل را باز می‌کند و چیزی جایی فرستاده نمی‌شود. همهٔ فایل‌های کد سرصفحهٔ توضیحی دارند و راهنمای نصب با تصویر، طرح توسعه، گزارش هوش مصنوعی، متن فیلم و راهنمای دفاع در پوشهٔ مستندات آمده است.",
      en: "The contact form and local profile now check their fields in the browser with shared rules and show Persian or English messages beside each field, moving focus to the first problem. A page that fails to render gets a bilingual fallback instead of a blank screen, and uncaught errors appear as dismissible notices in the site's status bar. A client for a future server is also included; until a server exists the contact form keeps opening a prepared message in the visitor's email app and sends nothing away. Every source file now starts with an explanatory header, and an illustrated install guide, development plan, AI usage report, film script, and defence guide are in the documentation folder."
    },
    links: ["contact", "account", "guide", "privacy", "updates"]
  },
  {
    id: "installable-offline-search-variants",
    date: "2026-12-16",
    title: {
      fa: "نصب روی دستگاه، خواندن آفلاین، و جست‌وجوی هوشمندتر",
      en: "Installable app, offline reading, and smarter search"
    },
    summary: {
      fa: "ایران نگاشت حالا روی دستگاه نصب می‌شود و پس از یک بازدید آنلاین، صفحه‌ها، فونت، زیرنویس‌ها و نقشهٔ همراه سایت بدون اینترنت باز می‌شوند. عکس‌ها، صدا و ویدیو فقط وقتی باز شوند در حافظهٔ آفلاین می‌مانند و صفحهٔ «آفلاین» برای نشانی‌های ذخیره‌نشده راهنما نشان می‌دهد. جست‌وجوی سربرگ شکل‌های مختلف نوشتن را می‌شناسد: «حافظ»، «Hafez» و «Hafiz» به یک نتیجه می‌رسند و «تخت جمشید» با «Persepolis» یا «اصفهان» با «Esfahan» یکی می‌شوند. نسخهٔ تازه هرگز خودبه‌خود روی صفحهٔ باز شما نمی‌آید و فقط با پذیرش شما بارگذاری می‌شود.",
      en: "Iran Negasht can now be installed on a device and, after one online visit, its pages, font, captions, and bundled map open without a connection. Photographs, audio, and video are kept only once they have been opened, and a bilingual offline page covers addresses that were never cached. The header search now folds Persian and Arabic letter forms and common spellings, so Hafiz, Hāfez, and حافظ reach the same entries and Takht-e Jamshid matches Persepolis. A new version never takes over an open tab by itself: the page reloads only when you accept it."
    },
    links: ["paths", "map", "instruments", "account", "guide", "updates"]
  },
  {
    id: "learning-paths-daily-reading-pass",
    date: "2026-12-15",
    title: {
      fa: "مسیرهای یادگیری با پیشرفت، چالش روزانه و خوانایی بهتر",
      en: "Learning paths with progress, a daily challenge, and a reading pass"
    },
    summary: {
      fa: "صفحهٔ تازهٔ «مسیرهای یادگیری» شش مسیر کوتاه را با مخاطب، زمان، هدف، گام‌های پیوسته و تمرین پایانی یک‌جا نشان می‌دهد؛ می‌توانی گام‌ها را تیک بزنی و پیشرفت فقط در همین مرورگر می‌ماند. «چالش امروز» در خانه هر روز یک پرسش از بانک آزمون را با پاسخ و توضیح نشان می‌دهد و زنجیرهٔ روزهای پیاپی را محلی نگه می‌دارد. متن پایه به ۱۷ پیکسل رسید، اندازهٔ نوشته‌های ریز بالا رفت، کنتراست و حلقهٔ تمرکز تقویت شد، فهرست کوتاه سازها افزوده شد و ویدیوها دیگر پیش از پخش بارگیری نمی‌شوند.",
      en: "A new Learning Paths page gathers six short paths with audience, time, goal, ordered steps, and a final check; you can tick steps and the progress stays in this browser. The daily challenge on Home shows one question from the quiz bank each day with its answer and explanation, and keeps the streak locally. The base text size is now 17 pixels, small labels are larger, contrast and focus rings are stronger, instruments gained a quick-reference table, and videos no longer preload before play."
    },
    links: ["paths", "home", "instruments", "updates", "guide"]
  },
  {
    id: "instrument-audio-pbkdf2",
    date: "2026-12-15",
    title: {
      fa: "صدای هفت ساز تازه، درهم‌سازی قوی‌تر و سند بررسی",
      en: "Audio for seven more instruments, stronger hashing, and verification notes"
    },
    summary: {
      fa: "هفت ضبط دارای مجوز برای نی، دف، تنبک، تنبور، سرنا، دایره و نی‌انبان افزوده شد و شمار سازهای دارای صدا به یازده از دوازده رسید. هر قطعه نام پدیدآورنده، مجوز و منبع را کنار پخش‌کننده نشان می‌دهد و قطعه‌های ساز مرتبط (تنبور ترکی، سرنای ترکی و دف برای دایره) آشکارا برچسب خورده‌اند. برای دوتار ضبط تأییدشده‌ای پیدا نشد و همان‌جا توضیح داده شده است. گذرواژهٔ نمایهٔ محلی اکنون با PBKDF2-SHA-256 و ۶۰۰٬۰۰۰ دور درهم‌سازی می‌شود و نمایه‌های قدیمی هنگام ورود به‌طور خودکار ارتقا می‌یابند.",
      en: "Seven licensed recordings were added for the ney, daf, tombak, tanbur, sorna, dayereh, and ney-anban, bringing the instrument explorer to eleven of twelve with audio. Each clip shows its creator, licence, and source beside the player, and related-instrument clips (Turkish tanbur, Turkish zurna, and a daf on the dayereh page) are labelled explicitly. No verified dotar recording was found, and the card says so. The local profile now hashes its passphrase with PBKDF2-SHA-256 at 600,000 iterations, and older profiles upgrade automatically at sign-in."
    },
    links: ["instruments", "account", "credits", "privacy"]
  },
  {
    id: "gallery-archive-account",
    date: "2026-12-14",
    title: {
      fa: "گالری، آرشیو، نمایهٔ محلی و مسیرهای یادگیری",
      en: "Gallery, archive, local profile, and learning paths"
    },
    summary: {
      fa: "گالری جست‌وجوپذیر تصاویر با دسته‌بندی و اعتبار منبع، آرشیو نوشته‌ها و تغییرها با صافی سال و بارگیری JSON، و صفحهٔ «ایران نگاشت من» با نمایهٔ محلی، گذرواژهٔ درهم‌سازی‌شده، عضویت و لغو عضویت، بارگیری داده و حذف کامل افزوده شد. رنگ تأکید قابل انتخاب، آمار بازدید محلی، ارسال بازخورد با ایمیل، ارجاع درون‌متنی نوشته‌ها، استانداردهای تحریریه، پیوند سایت‌های مرتبط و چهار مسیر یادگیری برای آموزگاران و خانواده‌ها هم اضافه شدند.",
      en: "A searchable image gallery with categories and source credits, a searchable archive of features and changes with year filters and JSON export, and a My Iran Negasht page with a local profile, hashed passphrase, subscribe/unsubscribe controls, data export, and full deletion were added. The update also brings an accent-colour choice, local visit statistics, emailed feedback, in-text citations for features, editorial standards, related-site links, and four learning paths for teachers and families."
    },
    links: ["gallery", "archive", "account", "guide", "about", "privacy"]
  },
  {
    id: "emblem-story-links",
    date: "2026-12-13",
    title: {
      fa: "نشان تازه، پیوند داستان‌ها و بارگذاری سبک‌تر",
      en: "New emblem, story links, and lighter loading"
    },
    summary: {
      fa: "سربرگ و پانوشت اکنون نشان دروازهٔ هخامنشی را که برای پروژه در اختیار گذاشته شده است نمایش می‌دهند. مدخل‌های فهرست شاهنامه که روایت تعاملی دارند به همان داستان پیوند شدند. کتابخانه‌های مشترک به بسته‌های جداگانه تقسیم شدند تا با تغییر یک بخش، مرورگر ناچار به بارگیری دوبارهٔ کل برنامه نشود؛ پرونده‌های بی‌استفادهٔ صحنهٔ سه‌بعدی نیز حذف شدند.",
      en: "The header and footer now show the supplied Achaemenid gateway emblem. Shahnameh index entries with an interactive retelling now link to that story. Shared libraries were split into separate cacheable bundles, so changing one part no longer forces a full re-download; unused 3D scene files were removed as well."
    },
    links: ["shahnameh", "credits"]
  },
  {
    id: "haftsin-navigation-polish",
    date: "2026-12-13",
    title: {
      fa: "سفرهٔ هفت‌سین تازه و پیمایش پایدار",
      en: "New Haft-Sin builder and steadier navigation"
    },
    summary: {
      fa: "چیدمان هفت‌سین بازطراحی شد: سفرهٔ گرد با چیدمان خودکار، کتابخانهٔ چهارده قلم، شمارندهٔ هفت قلم اصلی، معنی هر قلم و دکمه‌های روشن برای افزودن و خالی کردن. نوار پیمایش هنگام اسکرول پایدار ماند و سفر دوره‌ها تمام صفحهٔ نمایش را پر می‌کند. دکمهٔ بازگشت به بالا با نشانگر روشن و شکل درست بازسازی شد و فصل سایت خودکار و هم‌خوان با تاریخ شد.",
      en: "The Haft-Sin layout was rebuilt: a round table with automatic placement, a library of fourteen items, an essential-seven counter, each item's meaning, and clear add and clear actions. The navigation bar now stays steady while scrolling and the era journey fills the viewport. The back-to-top button was rebuilt with a visible arrow, and the site season now follows the real date automatically."
    },
    links: ["haftsin", "about"]
  },
  {
    id: "search-downloads",
    date: "2026-12-12",
    title: {
      fa: "جست‌وجوی سراسری، مرکز بارگیری و فهرست صفحه",
      en: "Full-site search, downloads hub, and page contents"
    },
    summary: {
      fa: "جست‌وجو اکنون متن خوراک‌ها، مکان‌ها، شاهنامه، سازها و نوشتارها را هم می‌بیند. مرکز بارگیری برای ویدیوها، دادهٔ نقشه و مجموعه‌های چاپی ساخته شد؛ صفحه‌های بلند فهرست مطالب گرفتند و پیوندهای مستقیم به مکان‌ها و روایت‌های شاهنامه افزوده شد. چهار ساز ضبط دارای مجوز گرفتند و ویدیوها زیرنویس صحنه و رونوشت دیدنی دارند.",
      en: "Search now covers recipes, places, Shahnameh entries, instruments, and features. A downloads hub collects videos, map data, and printable collections; long pages gained a table of contents and direct links to map sites and Shahnameh stories. Four instruments gained licensed recordings, and videos now have scene captions and visible transcripts."
    },
    links: ["downloads", "map", "shahnameh", "instruments"]
  },
  {
    id: "navigation-map",
    date: "2026-12-12",
    title: {
      fa: "منوی تازه و جزئیات روی نقشه",
      en: "New navigation and map details"
    },
    summary: {
      fa: "پیمایش به پنج گروه روشن تقسیم شد و کلیک روی نشانگرهای نقشه اکنون پنجرهٔ اطلاعات و پیوند جزئیات کامل دارد.",
      en: "Navigation was split into five clear groups, and map markers now open an information popup with a link to the full record."
    },
    links: ["map", "about"]
  },
  {
    id: "shahnameh-cycles",
    date: "2026-12-11",
    title: {
      fa: "چرخه‌های تازه در نمایشگاه شاهنامه",
      en: "New cycles in the Shahnameh theater"
    },
    summary: {
      fa: "داستان زال و رودابه و چرخهٔ کیکاووس به نمایشگاه افزوده شد؛ فهرست داستان‌ها و نبردها به ۵۷ مدخل در چهار گروه رسید.",
      en: "The Zal and Rudabeh story and the Kay Kavus cycle joined the theater; the stories and battles index reached 57 entries in four groups."
    },
    links: ["shahnameh"]
  },
  {
    id: "era-pages",
    date: "2026-12-10",
    title: {
      fa: "صفحه‌های دوره‌های تاریخی",
      en: "Historical era pages"
    },
    summary: {
      fa: "برای دوره‌های هخامنشی تا قاجار صفحهٔ مستقل با تصویر دارای مجوز، توضیح و منابع ساخته شد. «امروز در تاریخ» هم مدخل‌های ارجاع‌دار گرفت.",
      en: "Each era from the Achaemenids to the Qajars received its own page with a licensed photograph, an overview, and references. Today in History also gained sourced entries."
    },
    links: ["today", "map"]
  },
  {
    id: "rebrand",
    date: "2026-12-09",
    title: {
      fa: "نام تازه: ایران نگاشت",
      en: "A new name: Iran Negasht"
    },
    summary: {
      fa: "هویت سایت به ایران نگاشت تغییر کرد؛ نشان، رنگ‌ها، سربرگ، پانویس و فراداده‌های اشتراک‌گذاری یک‌دست شدند.",
      en: "The site identity became Iran Negasht; the mark, colors, header, footer, and sharing metadata were made consistent."
    },
    links: ["about"]
  },
  {
    id: "sourced-media",
    date: "2026-12-08",
    title: {
      fa: "عکس‌ها و ویدیوهای دارای مجوز",
      en: "Licensed photographs and videos"
    },
    summary: {
      fa: "عکس سازها و ویدیوهای کوتاه از ویکی‌مدیا کامانز با نام سازنده و مجوز افزوده شد. صفحهٔ منابع و سپاسگزاری برای بررسی مستقل ساخته شد.",
      en: "Instrument photographs and short videos from Wikimedia Commons were added with author and license credits. A Credits & References page made the sources independently checkable."
    },
    links: ["instruments", "credits"]
  },
  {
    id: "first-data",
    date: "2026-12-06",
    title: {
      fa: "داده‌های تاریخی، عکس خوراک و نگاره‌های شاهنامه",
      en: "Historical data, recipe photos, and Shahnameh paintings"
    },
    summary: {
      fa: "رکوردهای میراثی، عکس‌های خوراک و نگاره‌های تاریخی شاهنامه به صفحه‌ها اضافه شدند.",
      en: "Heritage records, recipe photographs, and historical Shahnameh paintings were added to the pages."
    },
    links: ["cuisine", "shahnameh", "map"]
  },
  {
    id: "launch",
    date: "2026-12-04",
    title: {
      fa: "آغاز پروژه",
      en: "Project launch"
    },
    summary: {
      fa: "نخستین صفحه‌ها ساخته شدند: فرهنگ و هنر، تازه‌ها، آزمون، نمایشگاه شاهنامه، آیین‌ها، خوراک، سازها، ابزار نام و استودیو نقش.",
      en: "The first pages were built: Culture & Arts, News, the quiz, Shahnameh theater, ceremonies, cuisine, instruments, the name tool, and Pattern Studio."
    },
    links: ["culture", "news", "quiz"]
  }
];

export const latestUpdate = siteUpdates[0];

export const latestUpdateDate = latestUpdate.date;
