/**
 * Instrument records, audio paths, licences, and related-instrument notes.
 */
export const instruments = [
  {
    id: "tar", name: { fa: "تار", en: "Tar" }, family: "string",
    howPlayed: { fa: "با مضراب نواخته می‌شود.", en: "Played with a plectrum." },
    description: { fa: "سازی زهی با کاسه‌ای دوبخشی و دستهٔ بلند؛ شکل و شیوهٔ اجرا در گونه‌های مختلف تغییر می‌کند.", en: "A long-necked string instrument with a double-bowl body; forms and performance practice vary." },
    diagram: "long-neck", audioPath: "tar-kasparov.mp3",
    photo: "music-tar.webp",
    photoAlt: { fa: "نوازندهٔ تار در کنسرت", en: "Tar player in concert" },
    credits: {
      audio: {
        credit: "Semyon Kasparov · Public domain (78 rpm)",
        source: "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B0%D1%80%D0%B8_%D0%B3%D1%8F%D0%BB%D0%B8%D0%BD_(%D0%94%D0%B5%D0%B2%D1%83%D1%88%D0%BA%D0%B0_%D1%81_%D0%B3%D0%BE%D1%80)._%D0%90%D1%80%D0%BC%D1%8F%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B0%D1%8F_%D0%BC%D0%B5%D0%BB%D0%BE%D0%B4%D0%B8%D1%8F._%D0%A1%D0%B5%D0%BC%D1%91%D0%BD_%D0%9A%D0%B0%D1%81%D0%BF%D0%B0%D1%80%D0%BE%D0%B2_(%D1%81%D0%BE%D0%BB%D0%BE_%D0%BD%D0%B0_%D1%82%D0%B0%D1%80%D0%B5).ogg",
        title: { fa: "«ساری گلین»، تارنوازی سیمون کاسپاروف", en: "“Sari Gelin”, tar solo by Semyon Kasparov" },
        excerpt: true
      },
      image: "Ahangarha · CC BY-SA 4.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Amir-sharifi-tar-01.jpg"
    }
  },
  {
    id: "setar", name: { fa: "سه‌تار", en: "Setar" }, family: "string",
    howPlayed: { fa: "با ناخن یا انگشت نواخته می‌شود.", en: "Played with a fingernail or fingertip." },
    description: { fa: "سازی زهی با کاسهٔ کوچک و دستهٔ بلند؛ نام آن به‌تنهایی شمار سیم‌های امروزی را مشخص نمی‌کند.", en: "A string instrument with a small body and long neck; its name alone does not describe every modern string arrangement." },
    diagram: "long-neck", audioPath: "setar-segah.mp3",
    photo: "instrument-setar.webp",
    photoAlt: { fa: "نوازندهٔ سه‌تار، نگارهٔ دورهٔ قاجار", en: "Setar player in a Qajar-era painting" },
    credits: {
      audio: {
        credit: "Leyth · CC BY-SA 3.0",
        source: "https://commons.wikimedia.org/wiki/File:Segah-Setar.ogg",
        title: { fa: "سه‌تار در دستگاه سه‌گاه", en: "Setar in Dastgah-e Segah" },
        excerpt: false
      },
      image: "Public domain · Inalco",
      imageSource: "https://commons.wikimedia.org/wiki/File:Joueur_de_set%C3%A2r,_1830-1840,_Iran.jpg"
    }
  },
  {
    id: "santur", name: { fa: "سنتور", en: "Santur" }, family: "string",
    howPlayed: { fa: "با دو مضراب سبک روی سیم‌ها نواخته می‌شود.", en: "Played by striking the strings with two light beaters." },
    description: { fa: "سازی زهیِ ضربه‌ای با جعبهٔ تشدید ذوزنقه‌ای و چند ردیف سیم.", en: "A struck-string instrument with a trapezoidal sound box and multiple courses of strings." },
    diagram: "trapezoid", audioPath: "santur-azadehfar.mp3",
    photo: "instrument-santur.webp",
    photoAlt: { fa: "نوازندهٔ سنتور", en: "Santur player" },
    credits: {
      audio: {
        credit: "Mohammad R. Azadehfar · CC BY-SA 4.0",
        source: "https://commons.wikimedia.org/wiki/File:Santur_by_Mohammad_R_Azadehfar.wav",
        title: { fa: "سنتور، اجرای محمد آزاده‌فر", en: "Santur performance by Mohammad R. Azadehfar" },
        excerpt: false
      },
      image: "Ahmadsoltani7 · CC BY-SA 4.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Photo_of_Santur_Playing_-_Mehdi_Siadat.jpg"
    }
  },
  {
    id: "kamancheh", name: { fa: "کمانچه", en: "Kamancheh" }, family: "string",
    howPlayed: { fa: "با آرشه نواخته می‌شود و نوازنده ساز را می‌چرخاند تا به سیم‌های گوناگون برسد.", en: "Played with a bow; the player turns the instrument to reach different strings." },
    description: { fa: "سازی زهیِ آرشه‌ای با کاسهٔ کوچک و میلهٔ انتهایی.", en: "A bowed string instrument with a small body and an endpin." },
    diagram: "bowed", audioPath: "kamancheh-quchan.mp3",
    photo: "music-kamancheh.webp",
    photoAlt: { fa: "نوازندهٔ کمانچه", en: "Kamancheh player" },
    credits: {
      audio: {
        credit: "Arya Tabibzadeh · CC0",
        source: "https://commons.wikimedia.org/wiki/File:Dokhtaran-e_Quchan-_%D8%AF%D8%AE%D8%AA%D8%B1%D8%A7%D9%86_%D9%82%D9%88%DA%86%D8%A7%D9%86.ogg",
        title: { fa: "«دختران قوچان»، کمانچه و آواز", en: "“Dokhtaran-e Quchan”, kamancheh and voice" },
        excerpt: true
      },
      image: "NogolDalil · CC BY-SA 4.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Niusha_Barimani_Musician.jpg"
    }
  },
  {
    id: "ney", name: { fa: "نی", en: "Ney" }, family: "wind",
    howPlayed: { fa: "با دمیدن هوا از لبهٔ ساز نواخته می‌شود.", en: "Played by directing air across the instrument's edge." },
    description: { fa: "سازی بادیِ لوله‌ای با سوراخ‌هایی برای تغییر زیرایی.", en: "A tubular wind instrument with holes used to change pitch." },
    diagram: "flute", audioPath: "ney-xserra.mp3",
    photo: "instrument-ney.webp",
    photoAlt: { fa: "نی ایرانی", en: "Persian ney" },
    credits: {
      audio: {
        credit: "Hamza Zeytinoglu, recorded by xserra · CC BY 4.0",
        source: "https://freesound.org/s/115398/",
        title: { fa: "نی، نوازندگی حمزه زیتین‌اوغلو", en: "Ney played by Hamza Zeytinoglu" },
        context: { fa: "نی ترکی، ضبط‌شده در استانبول (۲۰۱۱)", en: "Turkish ney, recorded in Istanbul (2011)" },
        excerpt: false
      },
      image: "Zimbricchio · CC BY-SA 4.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Persian_ney_with_6_holes.jpg"
    }
  },
  {
    id: "daf", name: { fa: "دف", en: "Daf" }, family: "percussion",
    howPlayed: { fa: "با دست و انگشتان روی پوست و کنارهٔ ساز ضربه می‌زنند.", en: "Played by striking the membrane and rim with hands and fingers." },
    description: { fa: "سازی کوبه‌ایِ قاب‌دار با پوست و حلقه‌های فلزی درون قاب.", en: "A frame drum with a membrane and metal rings set inside its frame." },
    diagram: "frame-drum", audioPath: "daf-ajneye.mp3",
    photo: "instrument-daf.webp",
    photoAlt: { fa: "دو دف", en: "Pair of dafs" },
    credits: {
      audio: {
        credit: "ajneye · CC0",
        source: "https://freesound.org/s/17889/",
        title: { fa: "ضرب دف در وزن ۴/۴", en: "Daf rhythm in 4/4" },
        excerpt: false
      },
      image: "Olaf · CC BY-SA 2.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Pair_of_dafs.jpg"
    }
  },
  {
    id: "tombak", name: { fa: "تنبک", en: "Tombak" }, family: "percussion",
    howPlayed: { fa: "با انگشتان و کف دست روی پوست نواخته می‌شود.", en: "Played with fingers and palms on the membrane." },
    description: { fa: "طبل جام‌شکلِ یک‌روپوست که در گروه‌نوازی و تکنوازی به کار می‌رود.", en: "A goblet-shaped, single-headed drum used in ensemble and solo playing." },
    diagram: "goblet-drum", audioPath: "tombak-sons.mp3",
    photo: "instrument-tombak.webp",
    photoAlt: { fa: "تنبک", en: "Tombak" },
    credits: {
      audio: {
        credit: "Iman Hadjar, recorded by Sons de Barcelona · CC BY 3.0",
        source: "https://freesound.org/s/256123/",
        title: { fa: "تنبک‌نوازی ایمان هجر", en: "Tombak improvisation by Iman Hadjar" },
        context: { fa: "ضبط کارگاه «صداهای بارسلون میان‌فرهنگی» (۲۰۱۴)", en: "Recorded at the Sons de Barcelona intercultural workshop (2014)" },
        excerpt: false
      },
      image: "dynamosquito · CC BY-SA 2.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:TOM.BAK.jpg"
    }
  },
  {
    id: "tanbur", name: { fa: "تنبور", en: "Tanbur" }, family: "string",
    howPlayed: { fa: "با مضراب یا انگشتان نواخته می‌شود و دستهٔ بلند آن جایگاه دست را مشخص می‌کند.", en: "Played with a plectrum or fingers; its long neck guides the hand." },
    description: { fa: "سازی زهی با دستهٔ بلند و کاسهٔ کوچک که در کردستان و بخش‌هایی از غرب ایران شناخته می‌شود.", en: "A long-necked string instrument with a small body, known in Kurdistan and parts of western Iran." },
    diagram: "long-neck", audioPath: "tanbur-xserra.mp3",
    photo: "instrument-tanbur.webp",
    photoAlt: { fa: "تنبورها در کارگاه سازندهٔ تنبور در کرمانشاه", en: "Tanburs in a maker's workshop in Kermanshah" },
    credits: {
      audio: {
        credit: "Hamza Zeytinoglu, recorded by xserra · CC BY 4.0",
        source: "https://freesound.org/s/115400/",
        title: { fa: "تنبور، نوازندگی حمزه زیتین‌اوغلو", en: "Tanbur played by Hamza Zeytinoglu" },
        relation: { fa: "تنبور ترکی (استانبول)، نه تنبور کردی", en: "Turkish tanbur (Istanbul), not the Kurdish tanbur" },
        excerpt: false
      },
      image: "DTH-BD-NVT · CC BY-SA 4.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Kurdish_tanbur_maker_from_Kermanshah,_Iran.jpg"
    }
  },
  {
    id: "dotar", name: { fa: "دوتار", en: "Dotar" }, family: "string",
    howPlayed: { fa: "با ناخن یا مضراب روی سیم‌ها نواخته می‌شود.", en: "Played with a fingernail or plectrum across the strings." },
    description: { fa: "سازی زهی با دستهٔ بلند و کاسهٔ گلابی‌شکل که در خراسان و مناطق شمال شرق ایران جایگاه دارد.", en: "A long-necked string instrument with a pear-shaped body, associated with Khorasan and northeastern Iran." },
    audioNote: {
      fa: "برای دوتار هنوز ضبطی با مجوز روشن و نام نوازندهٔ مشخص تأیید نشده است؛ پرونده‌های موجود یا مجوز ندارند یا نام سازی دیگر روی آن‌هاست.",
      en: "No dotar recording with a clear licence and a named player has been verified; available files either lack a licence or are labelled as another instrument."
    },
    diagram: "long-neck", audioPath: null,
    photo: "instrument-dotar.webp",
    photoAlt: { fa: "چهار دوتار در کنار هم", en: "Four dotars standing together" },
    credits: {
      audio: null,
      image: "Yas Irani · CC BY-SA 4.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Dotar_Iran.jpg"
    }
  },
  {
    id: "sorna", name: { fa: "سرنا", en: "Sorna" }, family: "wind",
    howPlayed: { fa: "با دمیدن در دهنی و کنترل سوراخ‌ها نواخته می‌شود.", en: "Played by blowing into the mouthpiece and controlling the finger holes." },
    description: { fa: "سازی بادی با بدنهٔ چوبی و دهانهٔ گشاد که در موسیقی مجالس و نواحی ایران به کار می‌رود.", en: "A wind instrument with a wooden body and flared bell, used in Iranian regional and ceremonial music." },
    diagram: "flute", audioPath: "zurna-emin-efendi.mp3",
    photo: "instrument-sorna.webp",
    photoAlt: { fa: "سرنای ایرانی از همدان", en: "An Iranian sorna from Hamedan" },
    credits: {
      audio: {
        credit: "Emin Efendi · Public domain (Polydor, 1930)",
        source: "https://commons.wikimedia.org/wiki/File:Hale_Makame_(1930).ogg",
        title: { fa: "«حاله مقامه»، سرنای امین افندی", en: "“Hale Makame”, zurna by Emin Efendi" },
        relation: { fa: "سرنای ترکی (زورنا)، نه سرنای ایرانی", en: "Turkish zurna, not the Iranian sorna" },
        excerpt: true
      },
      image: "Hoseynqolipour · Public domain",
      imageSource: "https://commons.wikimedia.org/wiki/File:Surna,_from_Hamedan.jpg"
    }
  },
  {
    id: "dayereh", name: { fa: "دایره", en: "Dayereh" }, family: "percussion",
    howPlayed: { fa: "با انگشتان و کف دست روی پوست و کنارهٔ قاب نواخته می‌شود.", en: "Played with fingers and palms on the membrane and frame." },
    description: { fa: "سازی کوبه‌ای قاب‌دار و سبک که در موسیقی نواحی و مجالس ایران شناخته می‌شود.", en: "A light frame drum known in Iranian regional music and gatherings." },
    diagram: "frame-drum", audioPath: "daf-impro-ajneye.mp3",
    photo: "instrument-dayereh.webp",
    photoAlt: { fa: "دایره با پوست و حلقه‌های فلزی", en: "A dayereh with membrane and metal rings" },
    credits: {
      audio: {
        credit: "ajneye · CC0",
        source: "https://freesound.org/s/17890/",
        title: { fa: "بداهه‌نوازی دف", en: "Daf improvisation" },
        relation: { fa: "دف، سازی قاب‌دار و نزدیک به دایره", en: "Daf, a related Iranian frame drum" },
        excerpt: false
      },
      image: "Bertramz · CC BY-SA 3.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:DairaShahidi1.jpg"
    }
  },
  {
    id: "ney-anban", name: { fa: "نی‌انبان", en: "Ney-anban" }, family: "wind",
    howPlayed: { fa: "با دمیدن در لوله و فشردن کیسهٔ هوا نواخته می‌شود.", en: "Played by blowing into the pipe and squeezing the air bag." },
    description: { fa: "سازی بادی با کیسهٔ هوا و چند لوله که در جنوب ایران، به‌ویژه بوشهر، شناخته می‌شود.", en: "A bagpipe with an air bag and pipes, known in southern Iran, especially Bushehr." },
    diagram: "bagpipe", audioPath: "neyanban-bushehr.mp3",
    photo: "instrument-ney-anban.webp",
    photoAlt: { fa: "نی‌انبان ساخته‌شده در آبپخش", en: "A ney-anban made in Abpakhsh" },
    credits: {
      audio: {
        credit: "neyhamban · CC BY-NC-SA 3.0",
        source: "https://archive.org/details/jamendo-115109",
        title: { fa: "«نی‌انبان»، از آلبوم «بوشهر»", en: "“Ney hamban”, from the album Boushehr" },
        context: { fa: "گزیدهٔ ۲ دقیقه‌ای از یک ضبط ۱۲۸ ثانیه‌ای؛ اثر غیرتجاری", en: "Two-minute excerpt of a 128-second recording; non-commercial licence" },
        excerpt: true
      },
      image: "Rohalamin · CC BY-SA 4.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:%D9%86%DB%8C_%D8%A7%D9%86%D8%A8%D8%A7%D9%86_%D8%B3%D8%A7%D8%AE%D8%AA%D9%87_%D8%B4%D8%AF%D9%87_%D8%AF%D8%B1_%D8%A2%D8%A8%D9%BE%D8%AE%D8%B4.jpg"
    }
  }
];

export const instrumentKnowledge = [
  {
    id: "families",
    title: { fa: "خانواده‌های ساز", en: "Instrument families" },
    paragraphs: {
      fa: [
        "سازهای ایرانی را می‌توان در خانواده‌های زهی، بادی و کوبه‌ای دسته‌بندی کرد. تار، سه‌تار، سنتور، کمانچه، تنبور و دوتار در خانوادهٔ زهی جای می‌گیرند؛ نی، سرنا و نی‌انبان سازهای بادی‌اند؛ و تنبک، دف و دایره سازهای کوبه‌ای شناخته‌شده‌اند.",
        "این دسته‌بندی فقط یک راه برای مقایسه است. یک ساز می‌تواند در منطقه‌های مختلف با نام، اندازه، کوک یا شیوهٔ نوازندگی متفاوت شناخته شود و در عمل مرزهای خانواده‌ها همیشه قطعی نیستند."
      ],
      en: [
        "Iranian instruments can be grouped into string, wind, and percussion families. Tar, setar, santur, kamancheh, tanbur, and dotar belong to the string family; ney, sorna, and ney-anban are winds; tombak, daf, and dayereh are well-known percussion instruments.",
        "This grouping is only a way to compare instruments. One instrument may be known by different names, sizes, tunings, or playing methods in different regions, and the boundaries between families are not always fixed."
      ]
    },
    source: { label: "Encyclopaedia Iranica · Instruments", url: "https://iranicaonline.org/articles/instruments" }
  },
  {
    id: "radif",
    title: { fa: "ردیف و دستگاه", en: "Radif and dastgah" },
    paragraphs: {
      fa: [
        "ردیف مجموعه‌ای از گوشه‌ها و الگوهای موسیقایی است که در آموزش و اجرای موسیقی ایرانی به کار می‌رود. ردیف موسیقی ایرانی در سال ۲۰۰۹ در فهرست میراث فرهنگی ناملموس یونسکو ثبت شد و روایت‌های آن میان استادان تفاوت دارد.",
        "دستگاه‌ها و آوازها چارچوبی برای بداهه‌نوازی و اجرای قطعات ساخته‌شده فراهم می‌کنند. هر دستگاه مجموعه‌ای از گوشه‌ها، مسیرهای ملودیک و حال‌وهوا دارد و اجرای کامل آن می‌تواند از بخش‌های گوناگون تشکیل شود."
      ],
      en: [
        "The radif is a body of gushehs and musical models used in learning and performing Iranian music. The Radif of Iranian music was inscribed by UNESCO as intangible cultural heritage in 2009, and its versions differ among masters.",
        "Dastgahs and avazes provide a framework for improvisation and composed pieces. Each has a set of gushehs, melodic paths, and moods, and a full performance can include several sections."
      ]
    },
    source: { label: "UNESCO · Radif of Iranian music", url: "https://ich.unesco.org/en/RL/radif-of-iranian-music-00253" }
  },
  {
    id: "regional",
    title: { fa: "موسیقی نواحی", en: "Regional music" },
    paragraphs: {
      fa: [
        "موسیقی نواحی ایران در کردستان، آذربایجان، خراسان، گیلان، مازندران، بلوچستان و دیگر مناطق شکل‌های محلی دارد. سازها، زبان‌ها و مناسبت‌های اجرا در هر منطقه متفاوت‌اند و نباید آن‌ها را با موسیقی دستگاهی یکی گرفت.",
        "در بسیاری از مناطق، ساز و آواز با کار کشاورزی، دامداری، آیین‌های خانوادگی یا گردهمایی‌های محلی پیوند دارد. برای شناخت درست، باید به زمینهٔ اجرا و صدای خود نوازندگان و برگزارکنندگان توجه کرد."
      ],
      en: [
        "Regional music in Kurdistan, Azerbaijan, Khorasan, Gilan, Mazandaran, Baluchistan, and elsewhere has local forms. Instruments, languages, and performance occasions differ by region and should not be conflated with dastgah music.",
        "In many regions, music is linked to farming, herding, family ceremonies, or local gatherings. Understanding it well means paying attention to performance context and to the voices of musicians and participants themselves."
      ]
    },
    source: { label: "Encyclopaedia Iranica · Music of Iran", url: "https://iranicaonline.org/articles/music-of-iran" }
  },
  {
    id: "craft",
    title: { fa: "ساخت و نگهداری ساز", en: "Making and caring for instruments" },
    paragraphs: {
      fa: [
        "ساخت سازهای ایرانی به دانش چوب، پوست، فلز، سیم و آکوستیک وابسته است. سازندهٔ ساز فقط قطعه‌ها را کنار هم نمی‌گذارد؛ اندازه، ضخامت، کوک و تعادل صدا را با تجربه و شنیدن تنظیم می‌کند.",
        "نگهداری ساز نیز بخشی از این دانش است: دوری از رطوبت و گرمای شدید، محافظت از پوست و سیم‌ها و کوک‌کردن تدریجی می‌تواند عمر ساز را بیشتر کند. در متن‌های کهن، اشاره‌هایی به ساخت و کاربرد سازها دیده می‌شود، اما جزئیات کارگاه‌های امروز را باید از خود سازندگان آموخت."
      ],
      en: [
        "Making Iranian instruments depends on knowledge of wood, skin, metal, strings, and acoustics. A maker does not simply assemble parts; size, thickness, tuning, and tonal balance are adjusted through experience and listening.",
        "Caring for an instrument is part of this knowledge too: avoiding extreme humidity and heat, protecting membranes and strings, and tuning gradually can extend its life. Older texts mention instrument making and use, but today's workshop details are best learned from makers themselves."
      ]
    },
    source: { label: "Encyclopaedia Iranica · Instruments", url: "https://iranicaonline.org/articles/instruments" }
  }
];
