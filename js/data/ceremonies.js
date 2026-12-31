/**
 * Ceremony records and their sourced descriptions.
 */
export const ceremonies = [
  {
    id: "nowruz", name: { fa: "نوروز", en: "Nowruz" },
    description: { fa: "جشن آغاز سال در گاه‌شماری خورشیدی و پیوندخورده با بهار.", en: "The new-year celebration in the Solar Hijri calendar, associated with spring." },
    traditions: { fa: ["دیدوبازدید", "آماده‌کردن سفرهٔ هفت‌سین", "هدیه‌دادن در برخی خانواده‌ها"], en: ["Visiting friends and family", "Preparing a Haft-Sin table", "Gift-giving in some families"] },
    notes: {
      fa: [
        "نوروز آغاز سال در گاه‌شماری خورشیدی است و در ایران و بسیاری از کشورها و جوامع منطقه گرامی داشته می‌شود. پروندهٔ یونسکو برای نوروز چندین کشور و جامعه را دربر می‌گیرد و یک سنت واحد و بی‌تغییر نیست.",
        "سفرهٔ هفت‌سین، دیدوبازدید، هدیه و خوراک‌های ویژه از عناصر رایج‌اند، اما اقلام سفره و شکل برگزاری در خانواده‌ها و شهرها تفاوت دارد."
      ],
      en: [
        "Nowruz is the new year in the Solar Hijri calendar and is observed in Iran and in many countries and communities across the region. UNESCO's Nowruz file includes several countries and communities; it is not one fixed, uniform tradition.",
        "The Haft-Sin table, visits, gifts, and special foods are common elements, but the table's items and the way the celebration is held differ among families and cities."
      ]
    },
    dateRule: { type: "jalali", month: 1, day: 1 },
    source: "https://ich.unesco.org/en/RL/nowruz-01161"
  },
  {
    id: "chaharshanbe-suri", name: { fa: "چهارشنبه‌سوری", en: "Chaharshanbe Suri" },
    description: { fa: "جشنی پیش از نوروز که با آیین‌های گوناگون در شهرها و خانواده‌ها برگزار می‌شود.", en: "A celebration before Nowruz, observed with varied local and family traditions." },
    traditions: { fa: ["گردهمایی", "آیین‌های آتش در برخی مناطق"], en: ["Gathering together", "Fire customs in some areas"] },
    notes: {
      fa: [
        "چهارشنبه‌سوری در پایان سال و پیش از نوروز برگزار می‌شود. آتش، پریدن از روی آن و گردهمایی در روایت‌های مختلف دیده می‌شود.",
        "شکل و گسترهٔ آیین در شهرها و خانواده‌ها یکسان نیست؛ برخی آن را بیشتر خانوادگی و برخی به‌صورت گردهمایی محلی برگزار می‌کنند."
      ],
      en: [
        "Chaharshanbe Suri is held at the end of the year, before Nowruz. Fire, jumping over flames, and gathering appear in different accounts.",
        "The form and scale of the observance vary among cities and families; some mark it more privately, while others join larger local gatherings."
      ]
    },
    dateRule: { type: "last-tuesday-of-jalali-year" },
    source: "https://www.iranicaonline.org/articles/cahar-samba-suri"
  },
  {
    id: "sizdah-bedar", name: { fa: "سیزده‌به‌در", en: "Sizdah Bedar" },
    description: { fa: "روز سیزدهم فروردین که بسیاری از خانواده‌ها آن را در فضای باز می‌گذرانند.", en: "The thirteenth day of Farvardin, often spent outdoors by families." },
    traditions: { fa: ["گذراندن روز در طبیعت", "گردهمایی و خوراک‌خوردن"], en: ["Spending time outdoors", "Gathering and sharing food"] },
    notes: {
      fa: [
        "سیزده‌بدر روز سیزدهم فروردین است و بسیاری از خانواده‌ها آن را در طبیعت می‌گذرانند. این روز پایان تعطیلات نوروزی و فرصتی برای گردهمایی و خوراک مشترک است.",
        "جزئیات این روز، از جمله سبزی‌ها و خوراک‌هایی که همراه برده می‌شود، در خانواده‌ها و مناطق مختلف تغییر می‌کند."
      ],
      en: [
        "Sizdah Bedar falls on the thirteenth day of Farvardin, and many families spend it outdoors. It marks the end of the Nowruz holidays and is an occasion for gathering and sharing food.",
        "Details of the day, including the herbs and foods brought along, vary among families and regions."
      ]
    },
    dateRule: { type: "jalali", month: 1, day: 13 },
    source: "https://www.iranicaonline.org/articles/sizdah-bedaar"
  },
  {
    id: "yalda", name: { fa: "شب یلدا", en: "Yalda Night" },
    description: { fa: "گردهمایی شبانه در پایان پاییز که در برخی خانواده‌ها با خوراکی، گفت‌وگو و شعر همراه است.", en: "A gathering at the end of autumn, marked in some families with food, conversation, and poetry." },
    traditions: { fa: ["دورهم‌نشینی", "خواندن شعر یا روایت"], en: ["Gathering together", "Reading poetry or stories"] },
    notes: {
      fa: [
        "یلدا یا چله در پایان پاییز و نزدیک به انقلاب زمستانی برگزار می‌شود و به بلندترین شب سال پیوند دارد. خانواده‌ها با میوه، آجیل، شعر و گفت‌وگو دور هم جمع می‌شوند.",
        "این آیین در فهرست میراث ناملموس یونسکو ثبت شده است. با این حال، شکل برگزاری آن در خانواده‌ها و شهرهای مختلف یکسان نیست."
      ],
      en: [
        "Yalda, or Chelleh, is celebrated at the end of autumn near the winter solstice and is associated with the longest night of the year. Families gather with fruit, nuts, poetry, and conversation.",
        "The tradition is inscribed by UNESCO as intangible heritage. Even so, the way it is observed differs among families and cities."
      ]
    },
    dateRule: { type: "jalali", month: 9, day: 30 },
    source: "https://ich.unesco.org/en/RL/yalda-chelleh-01877"
  },
  {
    id: "mehregan", name: { fa: "مهرگان", en: "Mehregan" },
    description: { fa: "جشنی در گاه‌شمار ایرانی که نام آن با مهر پیوند دارد و در روایت‌های منطقه‌ای شکل‌های گوناگون دارد.", en: "An Iranian-calendar festival associated by name with Mehr, observed in different ways across regions." },
    traditions: { fa: ["گردهمایی", "چیدن سفره در برخی روایت‌ها"], en: ["Gathering", "Setting a ceremonial spread in some accounts"] },
    notes: {
      fa: [
        "مهرگان جشنی در گاه‌شمار ایرانی است که نام آن با مهر پیوند دارد. در روایت‌های تاریخی و منطقه‌ای، زمان و شیوهٔ برگزاری آن متفاوت گزارش شده است.",
        "امروز نیز این جشن در برخی مناطق گرامی داشته می‌شود، اما نمی‌توان یک شکل واحد را به همهٔ شهرها و خانواده‌ها نسبت داد."
      ],
      en: [
        "Mehregan is an Iranian-calendar festival associated by name with Mehr. Historical and regional accounts differ on its timing and observance.",
        "It is still marked in some areas today, but no single form can be attributed to all cities and families."
      ]
    },
    dateRule: { type: "jalali", month: 7, day: 16 },
    source: "https://www.iranicaonline.org/articles/mehragan"
  },
  {
    id: "tirgan", name: { fa: "تیرگان", en: "Tirgan" },
    description: { fa: "جشنی ایرانی در تیرماه که در روایت‌های محلی با آب و باران پیوند داده می‌شود.", en: "An Iranian festival in Tir, linked with water and rain in local accounts." },
    traditions: { fa: ["آیین‌های مرتبط با آب در برخی مناطق", "گردهمایی"], en: ["Water-related customs in some areas", "Gathering"] },
    notes: {
      fa: [
        "تیرگان در ماه تیر برگزار می‌شود و در روایت‌های محلی با آب، باران و آیین‌های مرتبط با آن پیوند دارد.",
        "داستان آرش کمانگیر نیز در برخی روایت‌ها با این جشن همراه شده است. این پیوندها در منابع گوناگون یکسان گزارش نشده‌اند."
      ],
      en: [
        "Tirgan is held in the month of Tir and is linked in local accounts with water, rain, and related customs.",
        "The story of Arash the Archer is also associated with the festival in some accounts. These links are not reported identically in all sources."
      ]
    },
    dateRule: { type: "jalali", month: 4, day: 13 },
    source: "https://www.iranicaonline.org/articles/tirgan"
  },
  {
    id: "sadeh", name: { fa: "سده", en: "Sadeh" },
    description: { fa: "جشنی زمستانی که در برخی روایت‌ها با روشن‌کردن آتش همراه است.", en: "A winter festival associated with lighting a fire in some accounts." },
    traditions: { fa: ["گردهمایی", "آتش‌افروزی در برخی جوامع"], en: ["Gathering", "Lighting a fire in some communities"] },
    notes: {
      fa: [
        "سده جشنی زمستانی است که در برخی روایت‌ها با روشن‌کردن آتش همراه است. این جشن در تقویم ایرانی جای دارد و در منابع و مناطق مختلف بازتاب یافته است.",
        "شکل برگزاری آن در گذر زمان و از منطقه‌ای به منطقهٔ دیگر تفاوت دارد و نباید آن را با یک آیین ثابت و همیشگی یکی گرفت."
      ],
      en: [
        "Sadeh is a winter festival associated in some accounts with lighting a fire. It has a place in the Iranian calendar and is reflected in various sources and regions.",
        "Its observance has changed over time and differs from region to region; it should not be treated as one fixed, unchanging ritual."
      ]
    },
    dateRule: { type: "jalali", month: 11, day: 10 },
    source: "https://www.iranicaonline.org/articles/sada"
  },
  {
    id: "sepandarmazgan", name: { fa: "سپندارمذگان", en: "Sepandarmazgan" },
    description: { fa: "روزی در تقویم ایرانی که در سال‌های اخیر به‌عنوان فرصتی برای بزرگداشت زمین، زنان و مهر خانواده یاد می‌شود.", en: "A day in the Iranian calendar marked in recent years as an occasion to honour the earth, women, and family affection." },
    traditions: { fa: ["بزرگداشت زمین و زنان در خوانش‌های امروزی", "گردهمایی خانوادگی"], en: ["Honouring the earth and women in modern readings", "Family gathering"] },
    notes: {
      fa: [
        "سپندارمذگان به نام سپندارمذ، از امشاسپندان در سنت زردشتی، پیوند دارد و در تقویم ایرانی روزی به این نام شناخته می‌شود.",
        "در سال‌های اخیر این مناسبت به‌عنوان فرصتی برای بزرگداشت زمین، زنان و مهر خانواده یاد می‌شود. در بازسازی آن باید میان روایت‌های تاریخی و خوانش‌های امروزی تفاوت گذاشت."
      ],
      en: [
        "Sepandarmazgan is linked to Spandarmad, one of the amesha spentas in the Zoroastrian tradition, and a day in the Iranian calendar is known by this name.",
        "In recent years the occasion has been marked as a time to honour the earth, women, and family affection. In reviving it, historical accounts and modern readings should be distinguished."
      ]
    },
    dateRule: { type: "jalali", month: 12, day: 5 },
    source: "https://www.iranicaonline.org/articles/spandarmadgan"
  }
];

export const ceremonyKnowledge = [
  {
    id: "calendar",
    title: { fa: "تقویم و زمان‌بندی", en: "Calendar and timing" },
    paragraphs: {
      fa: [
        "شمارش این صفحه بر پایهٔ روز تقویمی است. نوروز و یلدا لحظهٔ نجومی دارند و زمان دقیق آن‌ها هر سال کمی تغییر می‌کند؛ بنابراین شمارش روزشمار جای زمان دقیق نجومی را نمی‌گیرد.",
        "برخی جشن‌ها در گاه‌شماری خورشیدی روز ثابتی دارند و برخی دیگر به پدیده‌های فصلی یا نجومی وابسته‌اند. برای برنامه‌ریزی دقیق، تقویم همان سال و منبع معتبر را بررسی کنید."
      ],
      en: [
        "The countdown on this page uses calendar days. Nowruz and Yalda have astronomical moments, and their exact timing shifts a little each year; the day count therefore does not replace precise astronomical timing.",
        "Some festivals have a fixed day in the Solar Hijri calendar, while others depend on seasonal or astronomical events. For exact planning, check the calendar for that year and a reliable source."
      ]
    },
    source: { label: "UNESCO · Nowruz", url: "https://ich.unesco.org/en/RL/nowruz-01161" }
  },
  {
    id: "regional",
    title: { fa: "تنوع منطقه‌ای", en: "Regional variation" },
    paragraphs: {
      fa: [
        "یک جشن می‌تواند در شهرها و خانواده‌ها شکل‌های متفاوت داشته باشد. اقلام سفره، خوراک‌ها، آوازها و آیین‌های همراه در هر منطقه به اقلیم، زبان و حافظهٔ محلی وابسته‌اند.",
        "به همین دلیل، توصیف یک رسم در یک شهر را نباید به همهٔ ایران تعمیم داد. روایت دقیق‌تر وقتی به دست می‌آید که چند منطقه و چند صدا را کنار هم بگذاریم."
      ],
      en: [
        "A festival can take different forms in different cities and families. Table items, foods, songs, and accompanying customs depend on climate, language, and local memory.",
        "For this reason, one city's description of a custom should not be generalized to all of Iran. A more accurate account emerges when several regions and voices are placed side by side."
      ]
    },
    source: { label: "Encyclopaedia Iranica · Chaharshanbe Suri", url: "https://www.iranicaonline.org/articles/cahar-samba-suri" }
  },
  {
    id: "table",
    title: { fa: "سفره و خوراک آیین‌ها", en: "Tables and festival foods" },
    paragraphs: {
      fa: [
        "خوراک در آیین‌های ایرانی جایگاه مهمی دارد: سفرهٔ هفت‌سین در نوروز، آجیل و میوه در شب یلدا و آش و شیرینی در گردهمایی‌های خانوادگی. اقلام هر سفره می‌تواند در شهرها و خانواده‌ها متفاوت باشد.",
        "ثبت یک آیین به معنای یکسان‌بودن دستور همهٔ خوراک‌ها نیست. خانواده‌ها دستورهای خود را با ذائقه و مواد محلی تغییر می‌دهند."
      ],
      en: [
        "Food has an important place in Iranian traditions: the Haft-Sin table at Nowruz, nuts and fruit on Yalda night, and ash soups and sweets at family gatherings. The items on each table can differ among cities and households.",
        "Inscribing a tradition does not mean all its recipes are identical. Families adapt their recipes to taste and local ingredients."
      ]
    },
    source: { label: "Encyclopaedia Iranica · Haft-Sin", url: "https://www.iranicaonline.org/articles/haft-sin/" }
  },
  {
    id: "living",
    title: { fa: "آیین‌های زنده", en: "Living traditions" },
    paragraphs: {
      fa: [
        "آیین‌ها در بستر جوامع زنده‌اند و در طول زمان تغییر می‌کنند. ثبت یک آیین در فهرست‌های میراث فرهنگی به معنای ثابت‌ماندن همهٔ جزئیات آن نیست.",
        "برای روایت مسئولانه، صدای برگزارکنندگان و منابع معتبر را کنار هم بیاورید و از تعمیم یک تجربه به همهٔ مردم پرهیز کنید."
      ],
      en: [
        "Traditions live within communities and change over time. Inscribing a tradition on a heritage list does not mean that every detail remains fixed.",
        "For a responsible account, combine the voices of participants with reliable references and avoid generalizing one experience to everyone."
      ]
    },
    source: { label: "UNESCO · Yalda/Chelleh", url: "https://ich.unesco.org/en/RL/yalda-chelleh-01877" }
  }
];

// Add a verified UTC timestamp here when publishing an astronomical moment.
// Without one, the countdown uses the event's Jalali calendar date, not a claimed exact moment.
export const astronomicalMomentOverrides = {
  nowruz: {},
  yalda: {}
};
