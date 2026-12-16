/**
 * Sourced feature articles with citation markers.
 */
export const newsPosts = [
  {
    id: "nowruz-heritage",
    date: "2026-12-04T09:00:00Z",
    category: "traditions",
    title: { fa: "نوروز؛ جشن بهار و نو شدن", en: "Nowruz: a festival of spring and renewal" },
    summary: {
      fa: "نوروز آغاز سال در گاه‌شماری خورشیدی است و در فهرست میراث ناملموس یونسکو جای دارد.",
      en: "Nowruz marks the start of the Solar Hijri year and is inscribed on UNESCO's Intangible Cultural Heritage list."
    },
    body: {
      fa: [
        "نوروز آغاز سال در گاه‌شماری خورشیدی است و با بهار پیوند دارد. یونسکو نوروز را جشنی می‌داند که در چند کشور و میان جوامع گوناگون برگزار می‌شود و آن را در فهرست میراث فرهنگی ناملموس ثبت کرده است.",
        "خانه‌تکانی، چیدن سفرهٔ هفت‌سین، دیدوبازدید خانواده و دوستان و آماده‌کردن خوراک‌های ویژه از آیین‌های رایج نوروزند. جزئیات این آیین‌ها در شهرها و خانواده‌های مختلف یکسان نیست و می‌تواند تغییر کند.",
        "پروندهٔ یونسکو بر انتقال نوروز از نسلی به نسل دیگر و پیوند آن با تنوع فرهنگی تأکید می‌کند. برای مطالعهٔ متن رسمی پرونده، پیوند منبع در پایان همین نوشته آمده است."
      ],
      en: [
        "Nowruz marks the start of the Solar Hijri year and is associated with the beginning of spring. UNESCO describes it as a festivity celebrated in several countries and by diverse communities, and it is inscribed on the Intangible Cultural Heritage list.",
        "Spring cleaning, preparing a Haft-Sin table, visiting family and friends, and cooking seasonal dishes are among common Nowruz practices. The details vary between regions, cities, and households and can change over time.",
        "UNESCO's file highlights the transmission of Nowruz between generations and its connection with cultural diversity. The official file is linked in the sources below."
      ]
    },
    // One-based indexes into `sources`, shown as in-text citation markers.
    citations: [[1], [1], [1]],
    author: { fa: "تحریریهٔ ایران نگاشت", en: "Iran Negasht editorial" },
    image: "festival-haftsin.webp",
    imageAlt: { fa: "سفرهٔ هفت‌سین نوروز", en: "A Haft-Sin table arranged for Nowruz" },
    imageCredit: "Katzenfee50 · CC0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Haft-sin,_Nowruz,_Still-life-3205068.jpg",
    sources: [{ label: "UNESCO · Nowruz", url: "https://ich.unesco.org/en/RL/nowruz-01161" }]
  },
  {
    id: "yalda-night",
    date: "2026-12-05T09:00:00Z",
    category: "traditions",
    title: { fa: "شب یلدا؛ بلندترین شب سال", en: "Yalda: the longest night of the year" },
    summary: {
      fa: "یلدا یا چله در فهرست میراث ناملموس یونسکو ثبت شده و در بسیاری از خانواده‌ها با گردهمایی و شعر همراه است.",
      en: "Yalda, also called Chelleh, is inscribed by UNESCO and is marked in many families with gatherings and poetry."
    },
    body: {
      fa: [
        "شب یلدا یا چله، شب پایان پاییز و آغاز زمستان در گاه‌شماری خورشیدی است. یونسکو این آیین را در فهرست میراث فرهنگی ناملموس ثبت کرده و بر گردهمایی خانواده‌ها، خوراکی‌های فصل و انتقال روایت‌ها تأکید می‌کند.",
        "هندوانه، انار، آجیل و شیرینی از خوراکی‌های رایج این شب‌اند. بسیاری از خانواده‌ها دیوان حافظ یا دیگر متن‌های ادبی می‌خوانند، هرچند شیوهٔ برگزاری در شهرها و خانواده‌های مختلف متفاوت است.",
        "پروندهٔ یونسکو یلدا را بخشی از میراث زندهٔ جوامع می‌داند. متن رسمی پرونده از طریق پیوند منبع در دسترس است."
      ],
      en: [
        "Yalda, also called Chelleh, is the night at the end of autumn and the beginning of winter in the Solar Hijri calendar. UNESCO has inscribed the tradition on its Intangible Cultural Heritage list, emphasizing family gatherings, seasonal foods, and the transmission of stories.",
        "Watermelon, pomegranates, nuts, and sweets are common foods on this night. Many families read from the Divan of Hafez or other literary works, though practices differ between cities and households.",
        "UNESCO's file treats Yalda as part of communities' living heritage. The official entry is available through the source link below."
      ]
    },
    citations: [[1], [1], [1]],
    author: { fa: "تحریریهٔ ایران نگاشت", en: "Iran Negasht editorial" },
    image: "festival-yalda.webp",
    imageAlt: { fa: "سفرهٔ شب یلدا با میوه و خوراکی", en: "A Yalda night table with fruit and refreshments" },
    imageCredit: "PersianDutchNetwork · CC BY-SA 3.0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Yalda_Night_Table_Amsterdam_2011_Photo_by_Pejman_Akbarzadeh_Persian_Dutch_Network.jpg",
    sources: [{ label: "UNESCO · Yalda/Chelleh", url: "https://ich.unesco.org/en/RL/yalda-chelleh-01877" }]
  },
  {
    id: "ferdowsi-shahnameh",
    date: "2026-12-06T09:00:00Z",
    category: "literature",
    title: { fa: "فردوسی و شاهنامه", en: "Ferdowsi and the Shahnameh" },
    summary: {
      fa: "شاهنامه، منظومهٔ حماسی زبان فارسی، با نام فردوسی شناخته می‌شود و از آثار بنیادی ادب فارسی است.",
      en: "The Shahnameh, the great Persian epic, is associated with Ferdowsi and is a foundational work of Persian literature."
    },
    body: {
      fa: [
        "شاهنامه منظومه‌ای حماسی به زبان فارسی است که با نام فردوسی شناخته می‌شود. این اثر روایت‌های اساطیری، تاریخی و پهلوانی را در بر می‌گیرد و در سنت ادبی فارسی جایگاهی محوری دارد.",
        "مدخل دانشنامهٔ ایرانیکا دربارهٔ فردوسی و شاهنامه، اطلاعاتی دربارهٔ زندگی شاعر، ساختار اثر و نسخه‌های آن فراهم می‌کند. مطالعهٔ متن کهن نیازمند توجه به نسخه‌ها و شیوهٔ تصحیح است.",
        "در ایران، ۲۵ اردیبهشت به بزرگداشت فردوسی اختصاص دارد. این مناسبت فرصتی برای خواندن شاهنامه و شناخت سنت‌های روایت و نگارگری مرتبط با آن است."
      ],
      en: [
        "The Shahnameh is an epic poem in Persian associated with Ferdowsi. It brings together mythological, historical, and heroic narratives and holds a central place in the Persian literary tradition.",
        "Encyclopaedia Iranica's entries on Ferdowsi and the Shahnameh provide information about the poet's life, the structure of the work, and its manuscripts. Reading the text carefully involves attention to editions and editorial method.",
        "In Iran, 25 Ordibehesht is observed as Ferdowsi Commemoration Day. The occasion is an opportunity to read the Shahnameh and explore the storytelling and illustration traditions connected with it."
      ]
    },
    citations: [[1], [1, 2], []],
    author: { fa: "تحریریهٔ ایران نگاشت", en: "Iran Negasht editorial" },
    image: "map-ferdowsi.webp",
    imageAlt: { fa: "آرامگاه فردوسی در توس", en: "Tomb of Ferdowsi in Tus" },
    imageCredit: "AR VLD · CC BY-SA 4.0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Tomb_of_Ferdowsi,_Tus,_Mashhad,_Iran_(154).jpg",
    sources: [
      { label: "Encyclopaedia Iranica · Ferdowsi", url: "https://iranicaonline.org/articles/ferdowsi/" },
      { label: "Encyclopaedia Iranica · Shahnameh", url: "https://iranicaonline.org/articles/shahnameh" }
    ]
  },
  {
    id: "hafez-ghazals",
    date: "2026-12-07T09:00:00Z",
    category: "literature",
    title: { fa: "حافظ؛ غزل و دیوان", en: "Hafez: the ghazal and the Divan" },
    summary: {
      fa: "حافظ شیرازی به‌ویژه با غزل‌هایش شناخته می‌شود و دیوان او از متن‌های پرخوانندهٔ شعر فارسی است.",
      en: "Hafez of Shiraz is known above all for his ghazals, and his Divan is one of the most widely read works of Persian poetry."
    },
    body: {
      fa: [
        "حافظ شیرازی از شاعران شناخته‌شدهٔ سدهٔ هشتم هجری است و به‌ویژه با غزل‌هایش شناخته می‌شود. دیوان او در ایران و بیرون از ایران خوانده می‌شود و بر شعر و موسیقی فارسی اثر گذاشته است.",
        "غزل‌های حافظ در نسخه‌های گوناگون و با ترتیب‌های متفاوت منتشر شده‌اند. برای خواندن متن و مقایسهٔ نسخه‌ها، گنجور و پژوهش‌های ادبی منابع مفیدی‌اند.",
        "در ایران، ۲۰ مهر به بزرگداشت حافظ اختصاص دارد. خواندن غزل، شنیدن اجراهای موسیقی و بازدید از آرامگاه او در شیراز از راه‌های آشنایی با این شاعر است."
      ],
      en: [
        "Hafez of Shiraz is a celebrated poet of the eighth century AH, known above all for his ghazals. His Divan is read in Iran and beyond and has influenced Persian poetry and music.",
        "Hafez's ghazals have been published in different editions and orders. Ganjoor and literary scholarship are useful resources for reading the text and comparing editions.",
        "In Iran, 20 Mehr is observed as Hafez Commemoration Day. Reading a ghazal, listening to musical settings, and visiting his tomb in Shiraz are familiar ways to engage with his work."
      ]
    },
    citations: [[1], [2], []],
    author: { fa: "تحریریهٔ ایران نگاشت", en: "Iran Negasht editorial" },
    image: "map-hafez.webp",
    imageAlt: { fa: "آرامگاه حافظ در شیراز", en: "Tomb of Hafez in Shiraz" },
    imageCredit: "Diego Delso · CC BY-SA 4.0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Mausoleo_de_Hafez,_Shiraz,_Ir%C3%A1n,_2016-09-24,_DD_08-10_PAN.jpg",
    sources: [
      { label: "Encyclopaedia Iranica · Hafez", url: "https://iranicaonline.org/articles/hafez/" },
      { label: "Ganjoor · Hafez", url: "https://ganjoor.net/hafez/ghazal" }
    ]
  },
  {
    id: "persepolis-heritage",
    date: "2026-12-08T09:00:00Z",
    category: "heritage",
    title: { fa: "تخت‌جمشید؛ میراث جهانی", en: "Persepolis: a World Heritage site" },
    summary: {
      fa: "تخت‌جمشید از مراکز آیینی و اداری دورهٔ هخامنشی است و از سال ۱۹۷۹ در فهرست میراث جهانی یونسکو قرار دارد.",
      en: "Persepolis was a ceremonial and administrative centre of the Achaemenid Empire and has been a UNESCO World Heritage site since 1979."
    },
    body: {
      fa: [
        "تخت‌جمشید در نزدیکی شیراز، از مراکز آیینی و اداری دورهٔ هخامنشی بود. کاخ‌ها، پلکان‌ها و نقش‌برجسته‌های آن از آثار شناخته‌شدهٔ معماری و هنر هخامنشی‌اند.",
        "یونسکو تخت‌جمشید را در سال ۱۹۷۹ در فهرست میراث جهانی ثبت کرد. پروندهٔ یونسکو بر ارزش معماری، نقش‌برجسته‌ها و جایگاه تاریخی مجموعه تأکید می‌کند.",
        "حفاظت از محوطه‌های سنگی در برابر آسیب محیطی و گردشگری انبوه چالشی پیوسته است. بازدید مسئولانه و تکیه بر منابع رسمی به شناخت بهتر این میراث کمک می‌کند."
      ],
      en: [
        "Persepolis, near Shiraz, was a ceremonial and administrative centre of the Achaemenid Empire. Its palaces, stairways, and reliefs are among the best-known works of Achaemenid architecture and art.",
        "UNESCO inscribed Persepolis on the World Heritage List in 1979. Its file emphasizes the architectural value, reliefs, and historical significance of the complex.",
        "Protecting stone monuments from environmental damage and mass tourism is an ongoing challenge. Responsible visits and reliance on official references support a better understanding of the site."
      ]
    },
    citations: [[1], [1], [1]],
    author: { fa: "تحریریهٔ ایران نگاشت", en: "Iran Negasht editorial" },
    image: "persepolis.webp",
    imageAlt: { fa: "ستون‌ها و کاخ‌های تخت‌جمشید", en: "Columns and palaces at Persepolis" },
    imageCredit: "Laurens R. Krol · CC BY 4.0",
    imageSource: "https://commons.wikimedia.org/wiki/File:2018-09-21_Iran,_Persepolis,_Tachara_(from_the_southeast).jpg",
    sources: [{ label: "UNESCO · Persepolis", url: "https://whc.unesco.org/en/list/114/" }]
  }
];
