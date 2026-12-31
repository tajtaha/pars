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
  },
{
    id: "persian-gardens",
    date: "2026-12-12T09:00:00Z",
    category: "heritage",
    title: { fa: "باغ ایرانی؛ میراث جهانی", en: "The Persian garden: a World Heritage legacy" },
    summary: {
      fa: "باغ ایرانی با آب، دیوار، سایه و کوشک شناخته می‌شود و یونسکو آن را در فهرست میراث جهانی ثبت کرده است.",
      en: "The Persian garden is defined by water, walls, shade, and pavilions, and is inscribed on UNESCO's World Heritage List."
    },
    body: {
      fa: [
        "باغ ایرانی در دوره‌های گوناگون و در اقلیم‌های متفاوت شکل گرفته است. آب از راه جوی‌ها و حوض‌ها در محور باغ جریان می‌یابد، دیوار پیرامون آن فضا را جدا می‌کند و کوشک و درختان سایه‌ساز بخش‌های اصلی را می‌سازند [1].",
        "یونسکو مجموعه‌ای از باغ‌های تاریخی ایران را زیر عنوان «باغ ایرانی» در فهرست میراث جهانی جای داده است. تنوع این باغ‌ها نشان می‌دهد که الگوی واحد، با توجه به اقلیم و آب محل تغییر می‌کرده است [1].",
        "از جمله نمونه‌های شناخته‌شده، باغ دولت‌آباد یزد با بادگیر بلند آن است. باغ‌ها امروز نیز بخشی از زندگی شهری‌اند و حفاظت از آب و پوشش گیاهی آن‌ها اهمیت دارد [1]."
      ],
      en: [
        "The Persian garden developed across different periods and climates. Water runs through channels and pools along the garden's axis, enclosing walls separate the space, and pavilions and shade-giving trees form its main elements [1].",
        "UNESCO has inscribed a group of historic Iranian gardens as the Persian Garden World Heritage site. Their variety shows how a shared idea was adapted to local climate and water availability [1].",
        "Among well-known examples is Dowlatabad Garden in Yazd, with its tall windcatcher. These gardens remain part of urban life, and conserving their water and vegetation is an ongoing concern [1]."
      ]
    },
    citations: [[1], [1], [1]],
    author: { fa: "تحریریهٔ ایران نگاشت", en: "Iran Negasht editorial" },
    image: "architecture-dolatabad.webp",
    imageAlt: { fa: "کوشک باغ دولت‌آباد یزد", en: "The pavilion of Dowlatabad Garden in Yazd" },
    imageCredit: "Bernard Gagnon · CC BY-SA 4.0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Dolat_Abad_Garden_-_Pavilion_01.jpg",
    sources: [{ label: "UNESCO · The Persian Garden", url: "https://whc.unesco.org/en/list/1372/" }]
  },
  {
    id: "romi-masnavi",
    date: "2026-12-14T09:00:00Z",
    category: "literature",
    title: { fa: "مولانا و مثنوی معنوی", en: "Rumi and the Masnavi" },
    summary: {
      fa: "مثنوی معنوی، اثر شناخته‌شدهٔ مولانا جلال‌الدین رومی، از مهم‌ترین منظومه‌های تعلیمی زبان فارسی است.",
      en: "The Masnavi of Jalal al-Din Rumi is one of the most influential didactic poems in Persian literature."
    },
    body: {
      fa: [
        "مثنوی معنوی منظومه‌ای بلند در قالب مثنوی است که هر بیت آن قافیه‌ای مستقل دارد. مولانا جلال‌الدین رومی این اثر را در قرن هفتم هجری سرود و در آن از حکایت‌ها، تمثیل‌ها و آیات برای بیان آموزه‌های اخلاقی و عرفانی بهره گرفت [1].",
        "این منظومه در سنت تصوف و ادب فارسی جایگاه مهمی دارد و نسخه‌ها و شرح‌های فراوانی بر آن نوشته شده است. پژوهشگران آن را از جنبه‌های زبانی، روایی و تاریخی بررسی می‌کنند [1].",
        "خواندن متن کهن نیازمند توجه به نسخه و تصحیح است؛ متن کامل و نسخه‌های معتبر از راه کتابخانه‌ها و پایگاه‌های ادبی در دسترس است [1]."
      ],
      en: [
        "The Masnavi is a long poem in the masnavi form, in which each couplet has its own rhyme. Jalal al-Din Rumi composed it in the seventh century AH, using stories, parables, and Quranic references to convey ethical and mystical teachings [1].",
        "The work holds an important place in Sufi tradition and Persian literature, and numerous manuscripts and commentaries have been written on it. Scholars study it from linguistic, narrative, and historical angles [1].",
        "Reading a classical text requires attention to its edition and recension; complete texts and reliable editions are available through libraries and literary databases [1]."
      ]
    },
    citations: [[1], [1], [1]],
    author: { fa: "تحریریهٔ ایران نگاشت", en: "Iran Negasht editorial" },
    image: "poet-rumi.webp",
    imageAlt: { fa: "نگارهٔ مولانا", en: "A portrait of Rumi" },
    imageCredit: "Public domain · Hossein Behzad",
    imageSource: "https://commons.wikimedia.org/wiki/File:%D9%85%D9%88%D9%84%D8%A7%D9%86%D8%A7_%D8%A7%D8%AB%D8%B1_%D8%AD%D8%B3%DB%8C%D9%86_%D8%A8%D9%87%D8%B2%D8%A7%D8%AF_(cropped).jpg",
    sources: [{ label: "Encyclopaedia Iranica · Rumi", url: "https://iranicaonline.org/articles/rumi-jalal-al-din" }]
  },
  {
    id: "khatam-shiraz",
    date: "2026-12-16T09:00:00Z",
    category: "heritage",
    title: { fa: "خاتم‌کاری؛ هنر قطعات کوچک", en: "Khatam: the art of tiny pieces" },
    summary: {
      fa: "خاتم‌کاری با کنار هم نشاندن قطعات ریز چوب، استخوان و فلز نقش‌های هندسی می‌سازد و به شیراز و اصفهان پیوند دارد.",
      en: "Khatam marquetry assembles tiny pieces of wood, bone, and metal into geometric patterns and is associated with Shiraz and Isfahan."
    },
    body: {
      fa: [
        "خاتم‌کاری هنری است که در آن نوارهای نازک چوب، استخوان و فلز به شکل مثلث و چندضلعی بریده و در کنار هم چیده می‌شوند تا نقش‌های هندسی ساخته شود [1].",
        "این قطعات پس از چسباندن و صاف‌کردن، روی سطح اشیایی مانند جعبه، صفحهٔ شطرنج، قلمدان و ظروف تزئینی به کار می‌روند. دقت در اندازه و چیدمان، بخش اصلی کار هنرمند است [1].",
        "اصفهان و شیراز از مراکز شناختهٔ این هنرند و کارگاه‌ها آن را نسل به نسل منتقل می‌کنند. امروز نیز خاتم در محصولات تزئینی و کاربردی ادامه دارد [1]."
      ],
      en: [
        "Khatam is the craft of cutting thin strips of wood, bone, and metal into triangles and polygons and fitting them together into geometric patterns [1].",
        "Once glued and smoothed, the assembled pieces are applied to objects such as boxes, chessboards, pen cases, and decorative vessels. Precision in measurement and arrangement is central to the craft [1].",
        "Isfahan and Shiraz are well-known centres, and workshops pass the skill down through generations. Today khatam continues in both decorative and functional objects [1]."
      ]
    },
    citations: [[1], [1], [1]],
    author: { fa: "تحریریهٔ ایران نگاشت", en: "Iran Negasht editorial" },
    image: "craft-khatam.webp",
    imageAlt: { fa: "نمونهٔ خاتم‌کاری", en: "A piece of khatam marquetry" },
    imageCredit: "MRG90 · CC BY-SA 4.0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Khatam_Kari.JPG",
    sources: [{ label: "Encyclopaedia Iranica · Khatam", url: "https://iranicaonline.org/articles/khatam-kari" }]
  }
];
