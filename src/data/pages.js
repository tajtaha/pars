export const pages = [
  { id: "map", route: "map.html", group: "history", fa: "نقشه ایران", en: "Map of Iran", descFa: "کاوش مکان‌های تاریخی ایران روی نقشه.", descEn: "Explore historic places in Iran on an interactive map." },
  { id: "culture", route: "culture.html", group: "culture", fa: "فرهنگ و هنر", en: "Culture & Arts", descFa: "آشنایی با هنرها، آیین‌ها و زندگی فرهنگی ایران.", descEn: "Discover Iranian arts, traditions, and cultural life." },
  { id: "hafez", route: "hafez.html", group: "culture", fa: "حافظ", en: "Fal-e Hafez", descFa: "فال حافظ با بیت‌های واقعی و ارجاع به گنجور.", descEn: "A Fal-e Hafez experience with real couplets and Ganjoor references." },
  { id: "name", route: "name.html", group: "culture", fa: "نامت به فارسی", en: "Write Your Name in Persian", descFa: "نامت را با صفحه‌کلید فارسی و چند سبک خوش‌نویسی بیازما.", descEn: "Try your name with a Persian on-screen keyboard and calligraphic styles." },
  { id: "pattern", route: "pattern.html", group: "culture", fa: "استودیو نقش", en: "Pattern Studio", descFa: "نقش‌های هندسی را بساز، تغییر بده و بارگیری کن.", descEn: "Create, customize, and download geometric patterns." },
  { id: "haftsin", route: "haftsin.html", group: "culture", fa: "سفره هفت‌سین", en: "Haft-Sin Builder", descFa: "سفره نوروزی خود را بچین و با اقلام آن آشنا شو.", descEn: "Arrange a Nowruz table and explore its traditional items." },
  { id: "quiz", route: "quiz.html", group: "learn", fa: "آزمون دانستنی‌ها", en: "Quiz", descFa: "معرفی بخش آزمون دانستنی‌های ایران.", descEn: "An introduction to future quizzes about Iran." },
  { id: "news", route: "news.html", group: "learn", fa: "تازه‌ها", en: "News & Updates", descFa: "نگاهی به ابزارها و به‌روزرسانی‌های پروژه پارس.", descEn: "A guide to Pars features and project updates." },
  { id: "about", route: "about.html", group: "more", fa: "درباره ما", en: "About Us", descFa: "هدف و مسیر پروژه دانشجویی پارس.", descEn: "The goals and direction of the Pars student project." },
  { id: "contact", route: "contact.html", group: "more", fa: "تماس با ما", en: "Contact", descFa: "اطلاعات مربوط به راه‌های ارتباط با گروه پارس.", descEn: "Information about contacting the Pars team." },
  { id: "faq", route: "faq.html", group: "more", fa: "پرسش‌های متداول", en: "FAQ", descFa: "پاسخ به پرسش‌های رایج درباره محتوای سایت.", descEn: "Answers to common questions about this site." },
  { id: "guide", route: "guide.html", group: "more", fa: "راهنمای سایت", en: "Site Guide", descFa: "راهنمای نقشه، ابزارها و شیوه استفاده از پارس.", descEn: "A guide to Pars pages and interactive tools." },
  { id: "sitemap", route: "sitemap.html", group: "more", fa: "نقشه سایت", en: "Sitemap", descFa: "فهرست صفحه‌ها و مسیرهای وب‌سایت.", descEn: "A directory of the site's pages." },
  { id: "credits", route: "credits.html", group: "more", fa: "منابع و سپاسگزاری", en: "Credits & References", descFa: "منابع متنی، عکس‌ها و ارجاع‌های پروژه.", descEn: "Sources, photographs, and references used by the project." }
];

export function pageTitle(page, language) {
  return language === "fa" ? page.fa : page.en;
}

export function pageHref(page, currentPage) {
  return currentPage === "home" ? `pages/${page.route}` : `./${page.route}`;
}
