/**
 * Curated "collections": short editorial experiences that tie existing pages together.
 */
export const collections = [
  {
    id: "isfahan-day",
    title: { fa: "یک روز در اصفهان", en: "One day in Isfahan" },
    intro: {
      fa: "از میدان نقش جهان تا پل خواجو و باغ دولت‌آباد؛ مسیری برای شناختن اصفهان در یک روز.",
      en: "From Naqsh-e Jahan Square to Khaju Bridge and Dowlatabad Garden — a route for meeting Isfahan in a day."
    },
    stops: [
      { image: "map-naqsh-e-jahan.webp", title: { fa: "میدان نقش جهان", en: "Naqsh-e Jahan Square" }, text: { fa: "صبح را از میدان آغاز کن؛ مسجد شاه، مسجد شیخ لطف‌الله و بازار در کنار هم‌اند.", en: "Start the morning in the square, where the Shah Mosque, Sheikh Lotfollah Mosque, and bazaar sit together." }, href: "map.html?site=naqsh-e-jahan", link: { fa: "روی نقشه ببین", en: "See on the map" } },
      { image: "architecture-dolatabad.webp", title: { fa: "باغ دولت‌آباد", en: "Dowlatabad Garden" }, text: { fa: "درختان بلند، حوض و بادگیر بلند؛ نمونه‌ای زنده از باغ ایرانی.", en: "Tall trees, a long pool, and a towering windcatcher: a living Persian garden." }, href: "architecture.html", link: { fa: "بیشتر دربارهٔ معماری", en: "More on architecture" } },
      { image: "cuisine-fesenjan.webp", title: { fa: "ناهار ایرانی", en: "An Iranian lunch" }, text: { fa: "یک خورش خانگی با برنج زعفرانی؛ دستورها را در بخش خوراک ببین.", en: "A home-style stew with saffron rice; find recipes in the cuisine section." }, href: "cuisine.html", link: { fa: "خوراک‌ها را ببین", en: "Explore cuisine" } },
      { image: "khaju-bridge.webp", title: { fa: "پل خواجو در غروب", en: "Khaju Bridge at sunset" }, text: { fa: "پلی که هم گذرگاه است و هم سازه‌ای برای مهار آب.", en: "A bridge that is both a crossing and a structure for managing water." }, href: "architecture.html", link: { fa: "معماری پل‌ها", en: "Bridge architecture" } }
    ]
  },
  {
    id: "shahnameh-seven",
    title: { fa: "شاهنامه در هفت نگاره", en: "Shahnameh in seven paintings" },
    intro: {
      fa: "هفت صحنهٔ ماندگار از داستان‌های شاهنامه با نگاره‌های تاریخی؛ از رستم و سهراب تا خان هفتم.",
      en: "Seven enduring Shahnameh scenes through historic illustrations, from Rostam and Sohrab to the seventh labour."
    },
    stops: [
      { image: "shahnameh/jamshid.jpg", title: { fa: "بارگاه جمشید", en: "The Court of Jamshid" }, text: { fa: "شاهنامهٔ شاه تهماسب، صحنهٔ بارگاه و شکوه جمشید.", en: "The Shahnameh of Shah Tahmasp, courtly splendour under Jamshid." }, href: "shahnameh.html", link: { fa: "داستان را بخوان", en: "Read the story" } },
      { image: "shahnameh/rostam-sohrab.jpg", title: { fa: "رستم و سهراب", en: "Rostam and Sohrab" }, text: { fa: "نگارهٔ شاهنامهٔ ویندزور از دیدار پدر و پسر.", en: "A Windsor Shahnameh illustration of father and son meeting." }, href: "shahnameh.html", link: { fa: "داستان را بخوان", en: "Read the story" } },
      { image: "shahnameh/zahhak.jpg", title: { fa: "ضحاک", en: "Zahhak" }, text: { fa: "صحنهٔ تخت ضحاک و آغاز قیام کاوه.", en: "Zahhak enthroned and the beginning of Kaveh's revolt." }, href: "shahnameh.html", link: { fa: "داستان را بخوان", en: "Read the story" } },
      { image: "shahnameh/haft-khan.jpg", title: { fa: "خان هفتم", en: "The seventh labour" }, text: { fa: "رستم و دیو سپید در شاهنامهٔ بایسنغری.", en: "Rostam and the White Demon in the Baysunghur Shahnameh." }, href: "shahnameh.html", link: { fa: "داستان را بخوان", en: "Read the story" } },
      { image: "shahnameh/siyavash.png", title: { fa: "سیاوش", en: "Siyavash" }, text: { fa: "چهرهٔ سیاوش در شاهنامهٔ شاه تهماسب.", en: "Siyavash in the Shahnameh of Shah Tahmasp." }, href: "shahnameh.html", link: { fa: "داستان را بخوان", en: "Read the story" } },
      { image: "shahnameh/rostam-shaghad.jpg", title: { fa: "رستم و شغاد", en: "Rostam and Shaghad" }, text: { fa: "صحنهٔ مرگ رستم و شغاد.", en: "The death of Rostam and Shaghad." }, href: "shahnameh.html", link: { fa: "داستان را بخوان", en: "Read the story" } },
      { image: "shahnameh/extra-zal-rudabeh.webp", title: { fa: "زال و رودابه", en: "Zal and Rudabeh" }, text: { fa: "تصویری از عشق آغازین شاهنامه.", en: "An image of the Shahnameh's early love story." }, href: "shahnameh.html", link: { fa: "داستان را بخوان", en: "Read the story" } }
    ]
  },
  {
    id: "nowruz-seven",
    title: { fa: "نوروز در هفت قاب", en: "Nowruz in seven frames" },
    intro: {
      fa: "از هفت‌سین تا چهارشنبه‌سوری و سیزده‌بدر؛ نوروز را در هفت قاب کوتاه ببین.",
      en: "From the Haft-Sin to Chaharshanbe Suri and Sizdah Bedar — Nowruz in seven short frames."
    },
    stops: [
      { image: "festival-haftsin.webp", title: { fa: "سفرهٔ هفت‌سین", en: "The Haft-Sin table" }, text: { fa: "نمادها و اقلام سفره را بشناس و سفرهٔ خودت را بساز.", en: "Learn the symbols and items, then build your own table." }, href: "haftsin.html", link: { fa: "هفت‌سین را بچین", en: "Build a Haft-Sin" } },
      { image: "festival-chaharshanbeh.webp", title: { fa: "چهارشنبه‌سوری", en: "Chaharshanbe Suri" }, text: { fa: "آخرین جشن زمستان پیش از نوروز.", en: "The last winter festival before Nowruz." }, href: "festivals.html", link: { fa: "جشن‌ها را ببین", en: "Explore festivals" } },
      { image: "festival-sizdah-bedar.webp", title: { fa: "سیزده‌بدر", en: "Sizdah Bedar" }, text: { fa: "روز سیزدهم فروردین در دامان طبیعت.", en: "The thirteenth of Farvardin, spent outdoors." }, href: "festivals.html", link: { fa: "جشن‌ها را ببین", en: "Explore festivals" } },
      { image: "festival-yalda.webp", title: { fa: "یلدا", en: "Yalda" }, text: { fa: "بلندترین شب سال و همراهی میوه و شعر.", en: "The longest night of the year with fruit and poetry." }, href: "ceremonies.html", link: { fa: "روزهای آیین‌ها", en: "Ceremony countdown" } }
    ]
  }
];
