/**
 * Route registry: ids, HTML files, bilingual titles, descriptions, and navigation groups.
 */
export const pages = [
  { id: "map", route: "map.html", group: "explore", fa: "نقشه ایران", en: "Map of Iran", descFa: "کاوش مکان‌های تاریخی ایران روی نقشه.", descEn: "Explore historic places in Iran on an interactive map." },
  { id: "today", route: "today.html", group: "explore", fa: "امروز در تاریخ", en: "Today in History", descFa: "تاریخ شمسی و میلادی با مدخل‌های دارای منبع و واقعیت‌های ارجاع‌دار.", descEn: "Persian and Gregorian dates with sourced entries and reference facts." },
  { id: "news", route: "news.html", group: "explore", fa: "تازه‌ها", en: "News & Stories", descFa: "یادداشت‌های مستند درباره فرهنگ و میراث ایران، همراه با منابع.", descEn: "Sourced features on Iranian culture and heritage." },
  { id: "gallery", route: "gallery.html", group: "culture", fa: "گالری تصاویر", en: "Image Gallery", descFa: "گالری جست‌وجوپذیر عکس‌های دارای مجوز از میراث، فرهنگ، خوراک و هنر ایران.", descEn: "A searchable gallery of licensed photographs of Iranian heritage, culture, food, and art." },
  { id: "culture", route: "culture.html", group: "culture", fa: "فرهنگ و هنر", en: "Culture & Arts", descFa: "آشنایی با هنرها، آیین‌ها و زندگی فرهنگی ایران.", descEn: "Discover Iranian arts, traditions, and cultural life." },
  { id: "poetry", route: "poetry.html", group: "culture", fa: "شعر و ادب", en: "Poetry & Literature", descFa: "نگاهی به شاعران و سنت‌های ادبی فارسی.", descEn: "Explore Persian poets and literary traditions." },
  { id: "collections", route: "collections.html", group: "culture", fa: "مجموعه‌ها", en: "Collections", descFa: "مسیرهای کوتاه و دست‌چین‌شده برای گشتن در ایران.", descEn: "Short curated routes for exploring Iran." },
  { id: "daily-ritual", route: "daily-ritual.html", group: "learn", fa: "آیین روز", en: "Daily Ritual", descFa: "یک نکته، یک بیت و یک پرسش هر روز با زنجیرهٔ روزانه.", descEn: "One fact, one verse, and one question each day with a local streak." },
  { id: "teacher", route: "teacher.html", group: "learn", fa: "حالت معلم", en: "Teacher Mode", descFa: "ساخت برگهٔ تمرین چاپی با کلید پاسخ برای کلاس‌ها.", descEn: "Build printable worksheets with answer keys for classrooms." },
  { id: "saved", route: "saved.html", group: "more", fa: "مجموعهٔ من", en: "My Collection", descFa: "آنچه در این دستگاه ذخیره کرده‌ای.", descEn: "Everything you bookmarked on this device." },
  { id: "proverbs", route: "proverbs.html", group: "culture", fa: "ضرب‌المثل‌ها", en: "Proverbs", descFa: "ضرب‌المثل‌های فارسی با معنا، برابر انگلیسی و آزمون کوتاه.", descEn: "Persian proverbs with meanings, English renderings, and a short quiz." },
  { id: "shahnameh", route: "shahnameh.html", group: "culture", fa: "نمایشگاه داستان‌های شاهنامه", en: "Shahnameh Story Theater", descFa: "داستان‌های انتخابی شاهنامه با مسیرهای اصلی و خیالی.", descEn: "Branching Shahnameh retellings with traditional and what-if paths." },
  { id: "music", route: "music.html", group: "culture", fa: "موسیقی", en: "Music", descFa: "آشنایی با سنت‌های موسیقی ایران.", descEn: "Discover Iranian musical traditions." },
  { id: "crafts", route: "crafts.html", group: "culture", fa: "هنرهای دستی", en: "Crafts", descFa: "نگاهی به مهارت‌ها و سنت‌های هنرهای دستی.", descEn: "Explore craft practices and skills." },
  { id: "instruments", route: "instruments.html", group: "culture", fa: "کاوشگر سازها", en: "Instrument Explorer", descFa: "سازهای ایرانی را بشناس و با هم مقایسه کن.", descEn: "Explore and compare Iranian musical instruments." },
  { id: "architecture", route: "architecture.html", group: "living", fa: "معماری", en: "Architecture", descFa: "کاوش در معماری و بناهای تاریخی ایران.", descEn: "Explore Iranian architecture and historic buildings." },
  { id: "cuisine", route: "cuisine.html", group: "living", fa: "خوراک", en: "Cuisine", descFa: "نگاهی به خوراک‌ها و تنوع منطقه‌ای ایران.", descEn: "Explore Iranian foods and regional variety." },
  { id: "festivals", route: "festivals.html", group: "living", fa: "جشن‌ها و آیین‌ها", en: "Festivals & Traditions", descFa: "آشنایی با نوروز، یلدا و آیین‌های زنده.", descEn: "Discover Nowruz, Yalda, and living traditions." },
  { id: "ceremonies", route: "ceremonies.html", group: "living", fa: "شمارش آیین‌ها", en: "Ceremonies Countdown", descFa: "روزهای پیش‌رو برای جشن‌ها و آیین‌های ایرانی.", descEn: "Count down to Iranian festivals and ceremonies." },
  { id: "haftsin", route: "haftsin.html", group: "living", fa: "سفره هفت‌سین", en: "Haft-Sin Builder", descFa: "سفره نوروزی خود را بچین و با اقلام آن آشنا شو.", descEn: "Arrange a Nowruz table and explore its traditional items." },
  { id: "paths", route: "paths.html", group: "learn", fa: "مسیرهای یادگیری", en: "Learning Paths", descFa: "شش مسیر کوتاه با هدف، گام‌های پیوسته و تمرین پایانی.", descEn: "Six short paths with goals, ordered steps, and a final check." },
  { id: "alphabet", route: "alphabet.html", group: "learn", fa: "الفبای فارسی", en: "Persian Alphabet", descFa: "۳۲ حرف فارسی، شکل‌های پیوسته، کارت تمرین و آزمون.", descEn: "Explore 32 Persian letters, connected forms, flashcards, and a quiz." },
  { id: "name", route: "name.html", group: "learn", fa: "نامت به فارسی", en: "Write Your Name in Persian", descFa: "نامت را با صفحه‌کلید فارسی و چند سبک خوش‌نویسی بیازما.", descEn: "Try your name with a Persian on-screen keyboard and calligraphic styles." },
  { id: "hafez", route: "hafez.html", group: "learn", fa: "حافظ", en: "Fal-e Hafez", descFa: "فال حافظ با بیت‌های واقعی و ارجاع به گنجور.", descEn: "A Fal-e Hafez experience with real couplets and Ganjoor references." },
  { id: "pattern", route: "pattern.html", group: "learn", fa: "استودیو نقش", en: "Pattern Studio", descFa: "نقش‌های هندسی را بساز، تغییر بده و بارگیری کن.", descEn: "Create, customize, and download geometric patterns." },
  { id: "quiz", route: "quiz.html", group: "learn", fa: "آزمون دانستنی‌ها", en: "Quiz", descFa: "آزمون تعاملی درباره تاریخ و فرهنگ ایران.", descEn: "Interactive quizzes about Iranian history and culture." },
  { id: "poet-quiz", route: "poet-quiz.html", group: "learn", fa: "تو کدام شاعر هستی؟", en: "Which Persian Poet Are You?", descFa: "آزمونی سرگرم‌کننده برای پیدا کردن هم‌نشین شاعرانه.", descEn: "A lighthearted quiz to find your poetic match." },
  { id: "archive", route: "archive.html", group: "more", fa: "آرشیو", en: "Archive", descFa: "همهٔ نوشته‌ها و تغییرهای تاریخ‌دار سایت در یک فهرست جست‌وجوپذیر.", descEn: "Every dated feature and site change in one searchable list." },
  { id: "updates", route: "updates.html", group: "more", fa: "به‌روزرسانی‌ها", en: "Site Updates", descFa: "فهرست تاریخ‌دار تغییرهای دیده‌شدنی سایت.", descEn: "A dated record of visible changes to the site." },
  { id: "account", route: "account.html", group: "more", fa: "ایران نگاشت من", en: "My Iran Negasht", descFa: "نمایهٔ محلی، تنظیم رنگ، عضویت در خبرنامه و آمار بازدید همین دستگاه.", descEn: "A local profile, accent preference, update subscription, and this device's visit statistics." },
  { id: "downloads", route: "downloads.html", group: "more", fa: "مرکز بارگیری", en: "Downloads", descFa: "ویدیوها، دادهٔ نقشه و مجموعه‌های چاپی برای بارگیری.", descEn: "Videos, map data, and printable collections to download." },
  { id: "about", route: "about.html", group: "more", fa: "درباره ما", en: "About Us", descFa: "هدف و مسیر پروژه دانشجویی ایران نگاشت.", descEn: "The goals and direction of the Iran Negasht student project." },
  { id: "contact", route: "contact.html", group: "more", fa: "تماس با ما", en: "Contact", descFa: "اطلاعات مربوط به راه‌های ارتباط با گروه ایران نگاشت.", descEn: "Information about contacting the Iran Negasht team." },
  { id: "faq", route: "faq.html", group: "more", fa: "پرسش‌های متداول", en: "FAQ", descFa: "پاسخ به پرسش‌های رایج درباره محتوای سایت.", descEn: "Answers to common questions about this site." },
  { id: "guide", route: "guide.html", group: "more", fa: "راهنمای سایت", en: "Site Guide", descFa: "راهنمای نقشه، ابزارها و شیوه استفاده از ایران نگاشت.", descEn: "A guide to Iran Negasht pages and interactive tools." },
  { id: "sitemap", route: "sitemap.html", group: "more", fa: "نقشه سایت", en: "Sitemap", descFa: "فهرست صفحه‌ها و مسیرهای وب‌سایت.", descEn: "A directory of the site's pages." },
  { id: "credits", route: "credits.html", group: "more", fa: "منابع و سپاسگزاری", en: "Credits & References", descFa: "منابع متنی، عکس‌ها و ارجاع‌های پروژه.", descEn: "Sources, photographs, and references used by the project." },
  { id: "privacy", route: "privacy.html", group: "more", fa: "حریم خصوصی", en: "Privacy", descFa: "آنچه ایران نگاشت در مرورگر ذخیره می‌کند و شیوهٔ استفاده از داده‌ها.", descEn: "What Iran Negasht stores in your browser and how the site handles data." }
];

export const notFoundPage = {
  id: "not-found",
  fa: "صفحه پیدا نشد",
  en: "Page not found",
  descFa: "نشانی درخواستی در دسترس نیست.",
  descEn: "The requested page is not available."
};

export function pageTitle(page, language) {
  return language === "fa" ? page.fa : page.en;
}

export function pageHref(page, currentPage) {
  return currentPage === "home" || currentPage === "not-found" ? `pages/${page.route}` : `./${page.route}`;
}
