// Short, source-linked learning journeys. Each step points at an existing
// page so teachers and families can move from a tool to its context.
export const learningPaths = [
  {
    id: "persian-letters",
    title: { fa: "از الفبا تا نوشتن نام", en: "From the alphabet to writing a name" },
    audience: { fa: "دانش‌آموزان ۷ سال به بالا و خانواده‌ها", en: "Learners aged 7+ and families" },
    time: { fa: "۲۰ تا ۳۰ دقیقه", en: "20–30 minutes" },
    goal: {
      fa: "شناخت ۳۲ حرف فارسی، دیدن شکل پیوستهٔ حروف و نوشتن نام خود با صفحه‌کلید فارسی.",
      en: "Recognise the 32 Persian letters, see connected forms, and write your own name with a Persian keyboard."
    },
    steps: ["alphabet", "name"],
    check: {
      fa: "در پایان، نام خود را بنویس و شکل آغازین، میانی و پایانی دو حرف را نام ببر.",
      en: "Finish by writing your name and naming the initial, medial, and final forms of two letters."
    }
  },
  {
    id: "shahnameh-story",
    title: { fa: "یک داستان شاهنامه را روایت کن", en: "Retell a Shahnameh story" },
    audience: { fa: "دانش‌آموزان ۱۰ سال به بالا", en: "Learners aged 10+" },
    time: { fa: "۳۰ تا ۴۵ دقیقه", en: "30–45 minutes" },
    goal: {
      fa: "خواندن یک روایت تعاملی، جدا کردن مسیر سنتی از مسیر «چه می‌شد اگر» و تعریف دوبارهٔ داستان با کلمات خود.",
      en: "Read an interactive retelling, separate the traditional path from the what-if path, and retell the story in your own words."
    },
    steps: ["shahnameh", "quiz"],
    check: {
      fa: "سه شخصیت اصلی را نام ببر و بگو کدام بخش داستان در منابع سنتی آمده است.",
      en: "Name three main characters and say which part of the story comes from the traditional account."
    }
  },
  {
    id: "nowruz-table",
    title: { fa: "سفرهٔ نوروز را بشناس", en: "Understand the Nowruz table" },
    audience: { fa: "کودکان، خانواده‌ها و کلاس‌های نوروزی", en: "Children, families, and Nowruz classrooms" },
    time: { fa: "۲۰ دقیقه", en: "20 minutes" },
    goal: {
      fa: "چیدن هفت‌سین، شناخت معنای اقلام و پیوند دادن آن با آیین‌های بهاری دارای منبع.",
      en: "Arrange a Haft-Sin, learn what the items represent, and connect it with sourced spring traditions."
    },
    steps: ["haftsin", "ceremonies", "festivals", "news"],
    check: {
      fa: "هفت قلم اصلی را بچین و برای یکی از آن‌ها یک جملهٔ مستند بگو.",
      en: "Place the seven essential items and give one sourced sentence about one of them."
    }
  },
  {
    id: "heritage-detective",
    title: { fa: "کارآگاه میراث", en: "Heritage detective" },
    audience: { fa: "دانش‌آموزان ۱۱ سال به بالا و پژوهشگران تازه‌کار", en: "Learners aged 11+ and new researchers" },
    time: { fa: "۴۵ دقیقه", en: "45 minutes" },
    goal: {
      fa: "پیدا کردن یک مکان روی نقشه، جای دادن آن در دورهٔ تاریخی و بررسی یک ادعا با پیوند منبع.",
      en: "Find a place on the map, place it in a historical era, and check one claim through its source link."
    },
    steps: ["map", "today", "news"],
    check: {
      fa: "یک مکان را روی نقشه پیدا کن، دورهٔ آن را بگو و منبع صفحهٔ مربوط را باز کن.",
      en: "Locate a place on the map, name its era, and open the source linked from its page."
    }
  },
  {
    id: "listen-identify",
    title: { fa: "گوش کن و ساز را بشناس", en: "Listen and identify" },
    audience: { fa: "شنوندگان تازه‌کار، ۹ سال به بالا", en: "New listeners, aged 9+" },
    time: { fa: "۲۵ دقیقه", en: "25 minutes" },
    goal: {
      fa: "جدا کردن خانواده‌های زهی، بادی و کوبه‌ای، شنیدن یک ضبط دارای مجوز و شناسایی ساز از روی توصیف.",
      en: "Tell string, wind, and percussion families apart, hear one licensed recording, and identify an instrument from a description."
    },
    steps: ["music", "instruments", "crafts"],
    check: {
      fa: "سه ساز را نام ببر، خانوادهٔ هر کدام را بگو و یکی را با پخش صدا از دو ساز دیگر جدا کن.",
      en: "Name three instruments, give each one's family, and use the audio player to tell one apart from two others."
    }
  },
  {
    id: "hafez-voice",
    title: { fa: "صدای حافظ را بشنو", en: "Hear Hafez's voice" },
    audience: { fa: "دانش‌آموزان ۱۲ سال به بالا", en: "Learners aged 12+" },
    time: { fa: "۳۰ دقیقه", en: "30 minutes" },
    goal: {
      fa: "خواندن یک بیت با ارجاع به گنجور، درک ساختار غزل و پیوند دادن آن با یک شاعر دیگر.",
      en: "Read a couplet with its Ganjoor reference, understand the shape of a ghazal, and connect it with another poet."
    },
    steps: ["poetry", "hafez", "poet-quiz"],
    check: {
      fa: "یک بیت را با شمارهٔ غزل پیدا کن، معنی دو واژه را بگو و بگو چرا فال حافظ با غزل خواندن تفاوت دارد.",
      en: "Find one couplet with its ghazal number, explain two words, and say how a Fal reading differs from reading a ghazal."
    }
  }
];
