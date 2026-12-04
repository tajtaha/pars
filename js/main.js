/* Pars shared navigation, preferences, search, and home-page timeline. */
(() => {
  const pages = [
    { id: "map", fa: "نقشه ایران", en: "Map of Iran", group: "تاریخ ایران", href: "pages/map.html", desc: "نگاهی به جغرافیا، شهرها و مسیرهای تاریخی ایران.", descEn: "An introduction to Iran's geography, cities, and historic routes." },
    { id: "culture", fa: "فرهنگ و هنر", en: "Culture & Arts", group: "فرهنگ و هنر", href: "pages/culture.html", desc: "آشنایی با هنرها، آیین‌ها و زندگی فرهنگی ایران.", descEn: "Discover Iranian arts, traditions, and cultural life." },
    { id: "hafez", fa: "حافظ", en: "Hafez", group: "فرهنگ و هنر", href: "pages/hafez.html", desc: "درنگی بر جهان شعر و غزل حافظ.", descEn: "An introduction to the poetry and world of Hafez." },
    { id: "name", fa: "نامت به فارسی", en: "Write Your Name in Persian", group: "فرهنگ و هنر", href: "pages/name.html", desc: "نامت را به خط فارسی بنویس و سبک‌های گوناگون را امتحان کن.", descEn: "Write your name in Persian and explore different calligraphic styles." },
    { id: "pattern-studio", fa: "استودیو نقش", en: "Pattern Studio", group: "فرهنگ و هنر", href: "pages/pattern-studio.html", desc: "کشف هندسه و نقش‌مایه‌های هنر ایرانی.", descEn: "Explore geometry and motifs in Iranian art." },
    { id: "haft-sin", fa: "هفت‌سین", en: "Haft-sin", group: "فرهنگ و هنر", href: "pages/haft-sin.html", desc: "روایت نمادها و رسم‌های سفره نوروز.", descEn: "Explore the symbols and traditions of the Nowruz table." },
    { id: "quiz", fa: "آزمون دانستنی‌ها", en: "Quiz", group: "یاد بگیر و بیازما", href: "pages/quiz.html", desc: "بخش معرفی آزمون‌های دانستنی‌های ایران.", descEn: "An introduction to future quizzes about Iran." },
    { id: "news", fa: "تازه‌ها", en: "News", group: "یاد بگیر و بیازما", href: "pages/news.html", desc: "خبرها و روایت‌های تازه از دنیای فرهنگ.", descEn: "Updates and stories from the world of culture." },
    { id: "about", fa: "درباره ما", en: "About Us", group: "بیشتر", href: "pages/about.html", desc: "درباره هدف و مسیر پروژه پارس.", descEn: "Learn about the goals and direction of the Pars project." },
    { id: "contact", fa: "تماس با ما", en: "Contact", group: "بیشتر", href: "pages/contact.html", desc: "راه‌های ارتباط با گروه پارس.", descEn: "Ways to contact the Pars team." },
    { id: "faq", fa: "پرسش‌های متداول", en: "FAQ", group: "بیشتر", href: "pages/faq.html", desc: "پاسخ به پرسش‌های رایج درباره این وب‌سایت.", descEn: "Answers to common questions about this website." },
    { id: "guide", fa: "راهنمای سایت", en: "Site Guide", group: "بیشتر", href: "pages/guide.html", desc: "راهنمای بخش‌ها و شیوه استفاده از سایت.", descEn: "A guide to the website and its sections." },
    { id: "sitemap", fa: "نقشه سایت", en: "Sitemap", group: "بیشتر", href: "pages/sitemap.html", desc: "فهرست صفحه‌ها و مسیرهای وب‌سایت.", descEn: "A directory of pages and destinations on this site." },
    { id: "credits", fa: "منابع و سپاسگزاری", en: "Credits & References", group: "بیشتر", href: "pages/credits.html", desc: "فضای ثبت منابع، ارجاع‌ها و سپاسگزاری‌ها.", descEn: "A place for sources, references, and acknowledgements." }
  ];

  const imageCredits = [
    { fa: "کاخ تَچَرَه، تخت‌جمشید", en: "Tachara Palace, Persepolis", credit: "Laurens R. Krol · CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:2018-09-21_Iran,_Persepolis,_Tachara_(from_the_southeast).jpg" },
    { fa: "پیکره مرد پارتی", en: "Parthian Man statue", credit: "Arashk rp2 · CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Parthian_Man_Statue.jpg" },
    { fa: "طاق کسری", en: "Taq Kasra", credit: "Safa Daneshvar · CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:001125-TaqKasra-Iraq-IMG_7914-2.jpg" },
    { fa: "مسجد جامع اصفهان", en: "Jameh Mosque of Isfahan", credit: "Amir Pashaei · CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Vault_of_the_Jameh_Mosque_of_Isfahan.jpg" },
    { fa: "میدان نقش جهان", en: "Naqsh-e Jahan Square", credit: "Ahmad Jamali Moghaddam · CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Naqsh-i_Jahan_Square,_Jan._2018.jpg" },
    { fa: "کاخ گلستان", en: "Golestan Palace", credit: "Diego Delso · CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Palacio_de_Golest%C3%A1n,_Teher%C3%A1n,_Ir%C3%A1n,_2016-09-17,_DD_24-26_HDR.jpg" },
    { fa: "برج آزادی", en: "Azadi Tower", credit: "Bahador Hayzadeh · CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Azadi_Tower_in_the_spring.jpg" }
  ];

  const eras = [
    { fa: "هخامنشیان", en: "Achaemenid Empire", dateFa: "دوره هخامنشی", dateEn: "Achaemenid era", textFa: "تخت‌جمشید و پاسارگاد از محوطه‌های برجسته این دوره‌اند. نقش‌برجسته‌ها و معماری این مکان‌ها ردپایی دیدنی از تاریخ ایران به‌جا گذاشته‌اند.", textEn: "Persepolis and Pasargadae are among the era's notable sites. Their architecture and reliefs offer a tangible link to Iran's past.", highlightFa: "تخت‌جمشید و پاسارگاد", highlightEn: "Persepolis & Pasargadae", captionFa: "کاخ تَچَرَه، تخت‌جمشید", captionEn: "Tachara Palace, Persepolis", image: "img/persepolis.jpg", altFa: "کاخ تَچَرَه در تخت‌جمشید", altEn: "Tachara Palace at Persepolis", credit: "Laurens R. Krol · CC BY 4.0", imageSource: "https://commons.wikimedia.org/wiki/File:2018-09-21_Iran,_Persepolis,_Tachara_(from_the_southeast).jpg", color: "#0e4544", accent: "#e5bd70" },
    { fa: "اشکانیان", en: "Parthian Empire", dateFa: "دوره اشکانی", dateEn: "Parthian era", textFa: "دوره اشکانی بخشی مهم از تاریخ ایران باستان است. این پیکره با عنوان «مرد پارتی» در مجموعه موزه ملی ایران نگهداری می‌شود.", textEn: "The Parthian period is an important chapter of ancient Iranian history. This statue, known as the Parthian Man, is held by the National Museum of Iran.", highlightFa: "پیکره مرد پارتی", highlightEn: "Parthian Man statue", captionFa: "پیکره مرد پارتی، موزه ملی ایران", captionEn: "Parthian Man statue, National Museum of Iran", image: "img/parthian-statue.jpg", altFa: "پیکره مرد پارتی", altEn: "Statue of a Parthian man", credit: "Arashk rp2 · CC BY-SA 4.0", imageSource: "https://commons.wikimedia.org/wiki/File:Parthian_Man_Statue.jpg", color: "#593b32", accent: "#e6b96b" },
    { fa: "ساسانیان", en: "Sasanian Empire", dateFa: "دوره ساسانی", dateEn: "Sasanian era", textFa: "طاق کسری، ایوانی بزرگ در تیسفون، از بناهای شناخته‌شده دوره ساسانی است. این اثر تاریخی در عراق امروزی قرار دارد.", textEn: "Taq Kasra, a monumental iwan at Ctesiphon, is a well-known Sasanian structure. The historic site is in present-day Iraq.", highlightFa: "طاق کسری در تیسفون", highlightEn: "Taq Kasra at Ctesiphon", captionFa: "طاق کسری، تیسفون", captionEn: "Taq Kasra, Ctesiphon", image: "img/taq-kasra.jpg", altFa: "طاق کسری در تیسفون", altEn: "Taq Kasra at Ctesiphon", credit: "Safa Daneshvar · CC BY-SA 4.0", imageSource: "https://commons.wikimedia.org/wiki/File:001125-TaqKasra-Iraq-IMG_7914-2.jpg", color: "#543b52", accent: "#e6b8c2" },
    { fa: "عصر طلایی اسلام", en: "Islamic Golden Age", dateFa: "سده‌های میانه", dateEn: "Medieval centuries", textFa: "مسجد جامع اصفهان لایه‌های گوناگون معماری ایرانی و اسلامی را در خود جای داده است. ایوان شرقی این بنا در تصویر دیده می‌شود.", textEn: "The Jameh Mosque of Isfahan reflects multiple layers of Iranian and Islamic architecture. The image shows its eastern iwan.", highlightFa: "مسجد جامع اصفهان", highlightEn: "Jameh Mosque of Isfahan", captionFa: "ایوان شرقی مسجد جامع اصفهان", captionEn: "Eastern iwan, Jameh Mosque of Isfahan", image: "img/jameh-mosque.jpg", altFa: "ایوان شرقی مسجد جامع اصفهان", altEn: "Eastern iwan of Isfahan's Jameh Mosque", credit: "Amir Pashaei · CC BY-SA 4.0", imageSource: "https://commons.wikimedia.org/wiki/File:Vault_of_the_Jameh_Mosque_of_Isfahan.jpg", color: "#28554c", accent: "#d5c77d" },
    { fa: "صفویان", en: "Safavid Era", dateFa: "دوره صفوی", dateEn: "Safavid era", textFa: "میدان نقش جهان در مرکز تاریخی اصفهان قرار دارد. بناهای پیرامون میدان، معماری شهری دوره صفوی را به نمایش می‌گذارند.", textEn: "Naqsh-e Jahan Square lies in the historic center of Isfahan. Its surrounding buildings showcase Safavid-era urban architecture.", highlightFa: "میدان نقش جهان", highlightEn: "Naqsh-e Jahan Square", captionFa: "میدان نقش جهان، اصفهان", captionEn: "Naqsh-e Jahan Square, Isfahan", image: "img/naqsh-e-jahan.jpg", altFa: "نمای میدان نقش جهان اصفهان", altEn: "View across Naqsh-e Jahan Square in Isfahan", credit: "Ahmad Jamali Moghaddam · CC BY-SA 4.0", imageSource: "https://commons.wikimedia.org/wiki/File:Naqsh-i_Jahan_Square,_Jan._2018.jpg", color: "#174f66", accent: "#edc66d" },
    { fa: "قاجار", en: "Qajar Era", dateFa: "دوره قاجار", dateEn: "Qajar era", textFa: "کاخ گلستان در تهران، مجموعه‌ای تاریخی پیوندخورده با دوره قاجار است. تالار آینه و کاشی‌کاری‌ها از جلوه‌های شناخته‌شده این مجموعه‌اند.", textEn: "Golestan Palace in Tehran is a historic complex associated with the Qajar era. Its Mirror Hall and tilework are among the complex's best-known features.", highlightFa: "کاخ گلستان تهران", highlightEn: "Golestan Palace, Tehran", captionFa: "تالار آینه، کاخ گلستان", captionEn: "Mirror Hall, Golestan Palace", image: "img/golestan-palace.jpg", altFa: "تالار آینه در کاخ گلستان", altEn: "Mirror Hall inside Golestan Palace", credit: "Diego Delso · CC BY-SA 4.0", imageSource: "https://commons.wikimedia.org/wiki/File:Palacio_de_Golest%C3%A1n,_Teher%C3%A1n,_Ir%C3%A1n,_2016-09-17,_DD_24-26_HDR.jpg", color: "#68434b", accent: "#e3b18d" },
    { fa: "ایران معاصر", en: "Modern Iran", dateFa: "دوره معاصر", dateEn: "Modern era", textFa: "برج آزادی از نمادهای شناخته‌شده شهر تهران است. معماری آن ترکیبی از فرم‌های مدرن و ارجاع‌هایی به معماری ایرانی دارد.", textEn: "Azadi Tower is a well-known landmark in Tehran. Its design combines modern forms with references to Iranian architecture.", highlightFa: "برج آزادی تهران", highlightEn: "Azadi Tower, Tehran", captionFa: "برج آزادی در تهران", captionEn: "Azadi Tower in Tehran", image: "img/azadi-tower.jpg", altFa: "برج آزادی در تهران", altEn: "Azadi Tower in Tehran", credit: "Bahador Hayzadeh · CC BY-SA 4.0", imageSource: "https://commons.wikimedia.org/wiki/File:Azadi_Tower_in_the_spring.jpg", color: "#174b4d", accent: "#e5bd70" }
  ];

  const ui = {
    fa: { home: "خانه", history: "تاریخ ایران", culture: "فرهنگ و هنر", learn: "یاد بگیر و بیازما", more: "بیشتر", search: "در تاریخ و فرهنگ ایران جستجو کن...", date: "امروز", intro: "پارس، پنجره‌ای به ایران", introTitle: "روایت‌هایی که زنده‌اند", introText: "اینجا گذشته فقط در کتاب‌ها نیست؛ در نقش یک کاشی، در نغمه‌ای آشنا و در رسم‌هایی که نسل به نسل مانده‌اند، جاری است.", journey: "سفر در ۲۵۰۰ سال", journeyLink: "بیشتر درباره این دوره", sample: "متن نمونه — برای نسخه نهایی با محتوای مستند جایگزین شود.", sampleHeading: "روایت این بخش", sampleText: "این صفحه بخشی از چارچوب اولیه پارس است. متن‌های این بخش نمونه‌اند و باید با محتوای مستند، ارجاع‌پذیر و بازبینی‌شده جایگزین شوند.", homeLink: "خانه", footerAbout: "روایتی از ایران، پلی به جهان.", footerExplore: "کاوش", footerProject: "پارس", footerNote: "پروژه دانشجویی طراحی وب • محتوای نمونه نیازمند منبع‌سنجی است", top: "بازگشت به بالا", menu: "فهرست", results: "نتایج جستجو", empty: "نتیجه‌ای پیدا نشد", language: "EN", timeline: "خط زمان پارس", progress: "سفر در زمان", contactText: "اطلاعات تماس نهایی پس از تأیید تیم پروژه در این بخش قرار می‌گیرد.", aboutText: "پارس یک پروژه دانشجویی برای روایت دسترس‌پذیر و دیداری فرهنگ و تاریخ ایران است." },
    en: { home: "Home", history: "Iranian History", culture: "Culture & Arts", learn: "Learn & Explore", more: "More", search: "Search Iranian history and culture...", date: "Today", intro: "Pars, a window to Iran", introTitle: "Stories that live on", introText: "The past lives beyond books: in a tile's pattern, a familiar melody, and traditions carried across generations.", journey: "A journey through 2,500 years", journeyLink: "Explore this era", sample: "Sample copy — replace with sourced content before launch.", sampleHeading: "About this section", sampleText: "This page is part of the initial Pars foundation. All copy here is sample text and should be replaced with sourced, verifiable, reviewed content.", homeLink: "Home", footerAbout: "Stories of Iran, a bridge to the world.", footerExplore: "Explore", footerProject: "Pars", footerNote: "Student web design project • Sample content requires sourcing", top: "Back to top", menu: "Menu", results: "Search results", empty: "No matching pages found", language: "فا", timeline: "Pars timeline", progress: "Journey through time", contactText: "Final contact information will be added here after confirmation by the project team.", aboutText: "Pars is a student project sharing Iranian culture and history through accessible visual storytelling." }
  };

  const body = document.body;
  const pageId = body.dataset.page || "home";
  const isHome = pageId === "home";
  const root = isHome ? "" : "../";
  let language = "fa";
  let menuOpen = false;
  let utilitiesBound = false;
  let searchDismissBound = false;
  let menuDismissBound = false;
  let activeEraIndex = 0;
  const savedLanguage = readPreference("pars-language");
  if (savedLanguage === "en" || savedLanguage === "fa") language = savedLanguage;
  const savedTheme = readPreference("pars-theme");
  if (savedTheme === "dark") body.classList.add("dark-mode");

  function readPreference(key) {
    try { return localStorage.getItem(key); }
    catch (error) { console.warn("Could not read saved preference:", error); return null; }
  }

  function savePreference(key, value) {
    try { localStorage.setItem(key, value); }
    catch (error) { console.warn("Could not save preference:", error); }
  }

  function linkFor(path) { return root + path; }
  function pageName(item) { return language === "fa" ? item.fa : item.en; }

  function renderHeader() {
    const text = ui[language];
    const selected = (id) => id === pageId ? ' aria-current="page"' : "";
    const itemLink = (item) => `<a href="${linkFor(item.href)}"${selected(item.id)}>${pageName(item)}</a>`;
    const groups = [
      { title: text.history, items: pages.filter((item) => item.group === "تاریخ ایران") },
      { title: text.culture, items: pages.filter((item) => item.group === "فرهنگ و هنر") },
      { title: text.learn, items: pages.filter((item) => item.group === "یاد بگیر و بیازما") },
      { title: text.more, items: pages.filter((item) => item.group === "بیشتر") }
    ];
    const navItems = groups.map((group) => `<details class="nav-menu"><summary>${group.title}</summary><div class="mega-menu">${group.items.map((item) => `<div class="mega-column">${itemLink(item)}</div>`).join("")}</div></details>`).join("");
    const homeHref = isHome ? "#main-content" : "../index.html";
    document.getElementById("site-header").innerHTML = `
      <header class="site-header">
        <div class="header-top">
          <a class="brand" href="${homeHref}" aria-label="${language === "fa" ? "پارس" : "Pars"} — ${text.home}">
            <span class="brand-copy"><span class="brand-name">${language === "fa" ? "پارس" : "Pars"}</span><span class="brand-tagline">${language === "fa" ? "روایتی از ایران، پلی به جهان" : "Stories of Iran, a bridge to the world"}</span></span>
            <span class="brand-mark" aria-hidden="true">✺</span>
          </a>
          <form class="search-wrap" role="search" autocomplete="off">
            <input id="site-search" type="search" aria-label="${text.search}" placeholder="${text.search}">
            <button class="search-button" type="submit" aria-label="${text.results}">⌕</button>
            <div class="search-results" id="search-results" role="listbox" aria-label="${text.results}"></div>
          </form>
          <div class="header-tools" aria-label="${language === "fa" ? "تنظیمات نمایش" : "Display settings"}">
            <button class="tool-button" type="button" data-action="font-down" aria-label="${language === "fa" ? "کوچک کردن نوشته" : "Decrease text size"}">A−</button>
            <button class="tool-button" type="button" data-action="font-up" aria-label="${language === "fa" ? "بزرگ کردن نوشته" : "Increase text size"}">A+</button>
            <button class="tool-button" type="button" data-action="theme" aria-label="${language === "fa" ? "تغییر پوسته روشن یا تیره" : "Toggle light or dark theme"}">${body.classList.contains("dark-mode") ? "☾" : "☼"}</button>
            <span class="tool-divider" aria-hidden="true"></span>
            <button class="tool-button" type="button" data-action="language" aria-label="${language === "fa" ? "Switch to English" : "تغییر زبان به فارسی"}">${text.language}</button>
          </div>
        </div>
        <div class="nav-bar">
          <button class="mobile-toggle" type="button" aria-expanded="${menuOpen}" aria-controls="primary-nav"><span aria-hidden="true">☰</span><span>${text.menu}</span></button>
          <nav class="primary-nav${menuOpen ? " is-open" : ""}" id="primary-nav" aria-label="${language === "fa" ? "پیمایش اصلی" : "Main navigation"}">
            <a class="nav-link" href="${homeHref}"${selected("home")}>${text.home}</a>${navItems}
          </nav>
          <time class="nav-date" id="today-date"></time>
        </div>
      </header>`;

    const dateNode = document.getElementById("today-date");
    const now = new Date();
    dateNode.dateTime = now.toISOString().slice(0, 10);
    dateNode.textContent = new Intl.DateTimeFormat(language === "fa" ? "fa-IR-u-ca-persian" : "en-US", { year: "numeric", month: "short", day: "numeric" }).format(now);
    setupSearch();
    document.querySelector(".mobile-toggle").addEventListener("click", () => {
      menuOpen = !menuOpen;
      renderHeader();
    });
    document.querySelector('[data-action="theme"]').addEventListener("click", () => {
      body.classList.toggle("dark-mode");
      savePreference("pars-theme", body.classList.contains("dark-mode") ? "dark" : "light");
      renderHeader();
    });
    document.querySelector('[data-action="language"]').addEventListener("click", () => {
      language = language === "fa" ? "en" : "fa";
      savePreference("pars-language", language);
      document.documentElement.lang = language;
      document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
      body.lang = language;
      body.dir = language === "fa" ? "rtl" : "ltr";
      renderPage();
      renderHeader();
      setupFooterAndUtilities();
      window.dispatchEvent(new CustomEvent("pars:languagechange", { detail: { language } }));
    });
    document.querySelector('[data-action="font-down"]').addEventListener("click", () => changeFontSize(-0.05));
    document.querySelector('[data-action="font-up"]').addEventListener("click", () => changeFontSize(0.05));
    document.querySelectorAll(".nav-menu").forEach((details) => {
      const summary = details.querySelector("summary");
      const canHover = window.matchMedia("(hover: hover) and (min-width: 761px)");
      let keyboardPinned = false;
      details.addEventListener("pointerenter", () => {
        if (canHover.matches) {
          keyboardPinned = false;
          details.open = true;
        }
      });
      details.addEventListener("pointerleave", () => {
        if (canHover.matches && !keyboardPinned) details.open = false;
      });
      summary.addEventListener("click", (event) => {
        if (canHover.matches && event.detail > 0) {
          event.preventDefault();
          details.open = true;
        }
      });
      summary.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") keyboardPinned = true;
      });
      details.addEventListener("toggle", () => {
        if (details.open) document.querySelectorAll(".nav-menu").forEach((other) => { if (other !== details) other.open = false; });
        else keyboardPinned = false;
      });
    });
    if (!menuDismissBound) {
      document.addEventListener("click", (event) => {
        const nav = document.querySelector(".primary-nav");
        if (!nav || event.target.closest(".mobile-toggle")) return;
        if (!event.target.closest(".nav-menu")) {
          const opened = nav.querySelector(".nav-menu[open]");
          if (opened) opened.open = false;
        }
        if (!nav.contains(event.target) && menuOpen) {
          menuOpen = false;
          renderHeader();
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        const opened = document.querySelector(".nav-menu[open]");
        if (opened) {
          opened.open = false;
          opened.querySelector("summary").focus();
        }
        if (menuOpen) {
          menuOpen = false;
          renderHeader();
        }
      });
      menuDismissBound = true;
    }
  }

  function changeFontSize(change) {
    const current = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--font-scale")) || 1;
    document.documentElement.style.setProperty("--font-scale", Math.min(1.2, Math.max(.9, current + change)).toFixed(2));
  }

  function setupSearch() {
    const form = document.querySelector(".search-wrap");
    const input = document.getElementById("site-search");
    const results = document.getElementById("search-results");
    const update = () => {
      const query = input.value.trim().toLocaleLowerCase(language === "fa" ? "fa" : "en");
      if (!query) { results.classList.remove("is-open"); results.innerHTML = ""; return; }
      const matching = pages.filter((item) => `${item.fa} ${item.en} ${item.desc}`.toLocaleLowerCase(language === "fa" ? "fa" : "en").includes(query));
      results.innerHTML = matching.length
        ? matching.map((item) => `<a class="search-result" role="option" href="${linkFor(item.href)}">${pageName(item)}</a>`).join("")
        : `<div class="search-empty">${ui[language].empty}</div>`;
      results.classList.add("is-open");
    };
    input.addEventListener("input", update);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      update();
      const first = results.querySelector("a");
      if (first) window.location.href = first.href;
    });
    if (!searchDismissBound) {
      document.addEventListener("click", (event) => {
        const currentForm = document.querySelector(".search-wrap");
        const currentResults = document.querySelector(".search-results");
        if (currentForm && !currentForm.contains(event.target) && currentResults) currentResults.classList.remove("is-open");
      });
      searchDismissBound = true;
    }
  }

  function renderPage() {
    const text = ui[language];
    if (pageId === "map") {
      document.title = language === "fa" ? "نقشه ایران | پارس" : "Map of Iran | Pars";
      document.querySelector('meta[name="description"]').content = language === "fa" ? pages[0].desc : pages[0].descEn;
      return;
    }
    if (pageId === "hafez" || pageId === "name") {
      const item = pages.find((candidate) => candidate.id === pageId);
      document.title = `${pageName(item)} | Pars`;
      document.querySelector('meta[name="description"]').content = language === "fa" ? item.desc : item.descEn;
      return;
    }
    const item = pages.find((candidate) => candidate.id === pageId);
    if (isHome) {
      const heroTitle = document.getElementById("hero-title");
      const description = document.querySelector('meta[name="description"]');
      if (language === "en") {
        description.content = "Stories of Iran, a bridge to the world; explore Iranian culture and history with Pars.";
        heroTitle.innerHTML = "Iran, a land of<br><span>a thousand stories</span>";
        document.querySelector(".eyebrow").innerHTML = '<span class="eyebrow-star">✧</span> A journey to our roots, a view to tomorrow';
        document.querySelector(".hero-copy").textContent = "From the grandeur of Persepolis to the voice of Hafez, from Isfahan's tiles to living traditions — discover Iran with Pars.";
        document.querySelector(".hero-actions .button-gold").innerHTML = 'Begin the journey <span aria-hidden="true">→</span>';
        document.querySelector(".hero-actions .button-glass").innerHTML = '<span aria-hidden="true">▷</span> A window into Iranian culture';
        document.querySelector(".hero-caption").innerHTML = '<span class="caption-pin" aria-hidden="true">⌖</span> Art and architecture, a legacy beyond borders <a class="photo-credit" href="https://commons.wikimedia.org/wiki/File:2018-09-21_Iran,_Persepolis,_Tachara_(from_the_southeast).jpg" target="_blank" rel="noreferrer">Photo: Laurens R. Krol / Wikimedia Commons · CC BY 4.0</a>';
        document.querySelector(".hero-scroll").setAttribute("aria-label", "Scroll to the journey through history");
        document.querySelector(".intro .section-kicker").textContent = text.intro;
        document.querySelector(".intro h2").innerHTML = 'Stories that <em>live on</em>';
        document.querySelector(".intro > p:not(.section-kicker)").textContent = text.introText;
        document.querySelector(".home-sample-note").textContent = "Historical copy in this foundation is sample text and needs review against reliable sources.";
        document.querySelectorAll(".feature-links a").forEach((anchor, index) => {
          const parts = [
            ["Explore Iran on the map", "Geography, cities, and routes"],
            ["Discover the patterns", "Pattern and geometry studio"],
            ["Pause with poetry", "Hafez and the world of ghazal"]
          ][index];
          anchor.querySelector("strong").textContent = parts[0];
          anchor.querySelector("span:last-child").textContent = parts[1];
        });
        document.querySelector(".closing .section-kicker").textContent = "The story continues";
        document.querySelector(".closing h2").innerHTML = 'Which path will <em>you choose?</em>';
        document.querySelectorAll(".closing-links a").forEach((anchor, index) => { anchor.firstChild.textContent = ["Nowruz traditions ", "Culture & arts ", "Pars updates "][index]; });
      } else {
        description.content = "روایتی از ایران، پلی به جهان؛ سفری در فرهنگ و تاریخ ایران.";
        heroTitle.innerHTML = "ایران، سرزمین<br><span>هزار و یک روایت</span>";
        document.querySelector(".eyebrow").innerHTML = '<span class="eyebrow-star">✧</span> سفری به ریشه‌ها، نگاهی به فردا';
        document.querySelector(".hero-copy").textContent = "از شکوه تخت جمشید تا طنین شعر حافظ، از رنگ کاشی‌های اصفهان تا گرمای آیین‌ها؛ با پارس، ایران را دوباره کشف کن.";
        document.querySelector(".hero-actions .button-gold").innerHTML = 'سفر را آغاز کن <span aria-hidden="true">←</span>';
        document.querySelector(".hero-actions .button-glass").innerHTML = '<span aria-hidden="true">▷</span> دریچه‌ای به فرهنگ ایران';
        document.querySelector(".hero-caption").innerHTML = '<span class="caption-pin" aria-hidden="true">⌖</span> هنر و معماری، میراثی فراتر از مرزها <a class="photo-credit" href="https://commons.wikimedia.org/wiki/File:2018-09-21_Iran,_Persepolis,_Tachara_(from_the_southeast).jpg" target="_blank" rel="noreferrer">عکس: Laurens R. Krol / Wikimedia Commons · CC BY 4.0</a>';
        document.querySelector(".hero-scroll").setAttribute("aria-label", "پیمایش به بخش سفر در تاریخ");
        document.querySelector(".intro .section-kicker").textContent = text.intro;
        document.querySelector(".intro h2").innerHTML = 'روایت‌هایی که <em>زنده‌اند</em>';
        document.querySelector(".intro > p:not(.section-kicker)").textContent = text.introText;
        document.querySelector(".home-sample-note").textContent = "متن‌های تاریخی این نسخه نمونه‌اند و باید با منابع معتبر بازبینی شوند.";
        document.querySelectorAll(".feature-links a").forEach((anchor, index) => {
          const parts = [
            ["ایران را روی نقشه ببین", "جغرافیا، شهرها و مسیرها"],
            ["با نقش‌ها آشنا شو", "استودیو نقش و هندسه"],
            ["در شعر مکث کن", "حافظ و جهان غزل"]
          ][index];
          anchor.querySelector("strong").textContent = parts[0];
          anchor.querySelector("span:last-child").textContent = parts[1];
        });
        document.querySelector(".closing .section-kicker").textContent = "روایت ادامه دارد";
        document.querySelector(".closing h2").innerHTML = 'کدام مسیر را <em>انتخاب می‌کنی؟</em>';
        document.querySelectorAll(".closing-links a").forEach((anchor, index) => { anchor.firstChild.textContent = ["آیین‌های نوروز ", "فرهنگ و هنر ", "تازه‌های پارس "][index]; });
      }
      document.title = language === "fa" ? "پارس | ایران، سرزمین هزار و یک روایت" : "Pars | Iran, a land of a thousand stories";
      updateEra(activeEraIndex);
      return;
    }
    if (!item) return;
    const title = pageName(item);
    const description = language === "fa" ? item.desc : item.descEn;
    document.title = `${title} | Pars`;
    document.querySelector('meta[name="description"]').content = description;
    const container = document.getElementById("page-content");
    if (!container) return;
    const mapImageCredits = (window.parsSites || []).flatMap((site) => site.images.map((image) => ({
      fa: `${site.name.fa} · ${image.alt.fa}`, en: `${site.name.en} · ${image.alt.en}`, credit: image.credit, url: image.source
    })));
    const allImageCredits = [...imageCredits, ...mapImageCredits.filter((image) => !imageCredits.some((existing) => existing.url === image.url))];
    const photoCredits = pageId === "credits" ? `
      <section class="page-card photo-credits">
        <h2>${language === "fa" ? "اعتبار تصاویر واقعی" : "Photo credits"}</h2>
        <p>${language === "fa" ? "تصاویر از ویکی‌مدیا کامنز دریافت و برای نمایش اندازه‌گذاری یا برش داده شده‌اند. برای جزئیات و شرایط هر مجوز، صفحه منبع را ببینید." : "Photographs are from Wikimedia Commons and have been resized or cropped for display. See each source page for full license terms."}</p>
        <ul>${allImageCredits.map((image) => `<li><a href="${image.url}" target="_blank" rel="noreferrer">${language === "fa" ? image.fa : image.en}</a><span>${image.credit}</span></li>`).join("")}</ul>
      </section>` : "";
    container.innerHTML = `
      <section class="page-hero">
        <div class="page-hero-inner">
          <nav class="breadcrumbs" aria-label="${language === "fa" ? "مسیر صفحه" : "Breadcrumb"}">
            <a href="../index.html">${text.homeLink}</a><span aria-hidden="true">/</span><span aria-current="page">${title}</span>
          </nav>
          <h1>${title}</h1>
          <p>${description}</p>
        </div>
      </section>
      <section class="page-main">
        <div class="sample-notice"><span aria-hidden="true">✧</span>${text.sample}</div>
        <h2>${text.sampleHeading}</h2>
        <p>${pageId === "about" ? text.aboutText : pageId === "contact" ? text.contactText : text.sampleText}</p>
        <div class="page-card">
          <h2>${language === "fa" ? "بخش‌های مرتبط" : "Explore more"}</h2>
          <p>${language === "fa" ? "برای گسترش این صفحه، محتوای مستند و منابع معتبر به این بخش افزوده خواهد شد." : "Sourced content and references will be added here as this page is developed."}</p>
          <div class="page-link-grid">${(pageId === "sitemap" ? pages : pages.filter((candidate) => candidate.id !== pageId).slice(0, 6)).map((candidate) => `<a href="../${candidate.href}">${pageName(candidate)} ↗</a>`).join("")}</div>
        </div>
        ${photoCredits}
      </section>`;
  }

  function updateEra(index) {
    const era = eras[index];
    if (!era || !document.getElementById("era-title")) return;
    activeEraIndex = index;
    const text = ui[language];
    const stage = document.getElementById("journey-stage");
    stage.style.setProperty("--era-color", era.color);
    stage.style.setProperty("--era-accent", era.accent);
    stage.style.setProperty("--era-image", `url("../${era.image}")`);
    document.getElementById("era-date").textContent = language === "fa" ? era.dateFa : era.dateEn;
    document.getElementById("journey-title").textContent = text.journey;
    document.getElementById("era-title").textContent = language === "fa" ? era.fa : era.en;
    document.getElementById("era-description").textContent = language === "fa" ? era.textFa : era.textEn;
    document.getElementById("era-highlight-label").textContent = language === "fa" ? "ردپایی برای کشف" : "A place to explore";
    document.getElementById("era-highlight").textContent = language === "fa" ? era.highlightFa : era.highlightEn;
    const eraImage = document.getElementById("era-image");
    eraImage.src = era.image;
    eraImage.alt = language === "fa" ? era.altFa : era.altEn;
    document.getElementById("era-image-caption").textContent = language === "fa" ? era.captionFa : era.captionEn;
    const photoCredit = document.getElementById("era-credit");
    photoCredit.textContent = era.credit;
    photoCredit.href = era.imageSource;
    document.getElementById("era-link").textContent = `${text.journeyLink} ←`;
    document.getElementById("era-link").href = "pages/map.html";
    document.getElementById("era-current").textContent = language === "fa" ? new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 }).format(index + 1) : String(index + 1).padStart(2, "0");
    document.getElementById("journey-progress").style.width = `${((index + 1) / eras.length) * 100}%`;
    document.getElementById("progress-value").textContent = `${Math.round(((index + 1) / eras.length) * 100)}%`;
    document.querySelector(".journey-count span:last-child").textContent = language === "fa" ? "۰۷" : "07";
    document.querySelector(".journey-meta .section-kicker").textContent = text.timeline;
    document.querySelector(".era-progress .progress-label").textContent = text.progress;
    document.querySelector(".era-progress").setAttribute("aria-label", text.progress);
  }

  function setupTimeline() {
    const steps = [...document.querySelectorAll(".era-step")];
    if (!steps.length || !("IntersectionObserver" in window)) return;
    steps.forEach((step, index) => {
      step.style.top = `${index * 100}vh`;
      step.style.height = "100vh";
      step.setAttribute("aria-hidden", "true");
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Number(entry.target.dataset.era);
          updateEra(index);
          steps.forEach((step) => step.classList.toggle("is-active", step === entry.target));
        }
      });
    }, { rootMargin: "-35% 0px -35% 0px", threshold: 0 });
    steps.forEach((step) => observer.observe(step));
  }

  function setupFooterAndUtilities() {
    const text = ui[language];
    const popular = pages.slice(0, 6);
    document.getElementById("site-footer").innerHTML = `
      <footer class="site-footer">
        <div class="footer-main">
          <div><a class="footer-brand" href="${isHome ? "#main-content" : "../index.html"}">${language === "fa" ? "پارس" : "Pars"} <span aria-hidden="true">✺</span></a><p>${text.footerAbout}</p></div>
          <div class="footer-column"><strong>${text.footerExplore}</strong>${popular.map((item) => `<a href="${linkFor(item.href)}">${pageName(item)}</a>`).join("")}</div>
          <div class="footer-column"><strong>${text.footerProject}</strong>${pages.slice(7).map((item) => `<a href="${linkFor(item.href)}">${pageName(item)}</a>`).join("")}</div>
        </div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} Pars</span><span>${text.footerNote}</span></div>
      </footer>
      <button class="back-to-top" type="button" aria-label="${text.top}" title="${text.top}">⌃</button>`;
    const updateTop = () => {
      const topButton = document.querySelector(".back-to-top");
      if (!topButton) return;
      const timeline = document.getElementById("journey");
      const insideTimeline = timeline && window.scrollY >= timeline.offsetTop && window.scrollY < timeline.offsetTop + timeline.offsetHeight;
      topButton.classList.toggle("is-visible", window.scrollY > 420 && !insideTimeline);
    };
    if (!utilitiesBound) {
      window.addEventListener("scroll", updateTop, { passive: true });
      document.addEventListener("click", (event) => {
        if (event.target.closest(".back-to-top")) window.scrollTo({ top: 0, behavior: "smooth" });
      });
      utilitiesBound = true;
    }
    updateTop();
  }

  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  body.lang = language;
  body.dir = language === "fa" ? "rtl" : "ltr";
  renderPage();
  renderHeader();
  setupFooterAndUtilities();
  setupTimeline();
})();
