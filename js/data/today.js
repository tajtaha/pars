/**
 * Dated history entries for the Persian year.
 */
const entry = (month, day, textFa, textEn, yearFa, yearEn, categoryFa, categoryEn, sourceFa, sourceEn, url) => ({
  month,
  day,
  text: { fa: textFa, en: textEn },
  year: { fa: yearFa, en: yearEn },
  category: { fa: categoryFa, en: categoryEn },
  source: { fa: sourceFa, en: sourceEn, url }
});

export const todayHistoryEntries = {
  "1-1": entry(
    1, 1,
    "نوروز آغاز سال در گاه‌شماری خورشیدی است و در فهرست میراث فرهنگی ناملموس یونسکو ثبت شده است.",
    "Nowruz marks the start of the Solar Hijri year and is inscribed on UNESCO's Intangible Cultural Heritage list.",
    "جشن باستانی · ثبت یونسکو ۲۰۱۶", "Ancient festival · UNESCO 2016",
    "جشن و آیین", "Festival",
    "یونسکو · نوروز", "UNESCO · Nowruz",
    "https://ich.unesco.org/en/RL/nowruz-01161"
  ),
  "1-10": entry(
    1, 10,
    "در ۱۰ فروردین ۱۳۵۸، همه‌پرسی تغییر نظام سیاسی ایران آغاز شد و رأی‌دهندگان به جمهوری اسلامی رأی دادند.",
    "On 10 Farvardin 1358 (30 March 1979), a referendum on Iran's political system began; voters approved an Islamic republic.",
    "۱۳۵۸", "1979",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · انقلاب ایران", "Encyclopaedia Britannica · Iranian Revolution",
    "https://www.britannica.com/event/Iranian-Revolution"
  ),
  "1-12": entry(
    1, 12,
    "۱۲ فروردین، روز جمهوری اسلامی، یادآور اعلام نتیجهٔ همه‌پرسی فروردین ۱۳۵۸ است.",
    "12 Farvardin, Islamic Republic Day, marks the announcement of the 1979 referendum result.",
    "۱۳۵۸", "1979",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · انقلاب ایران", "Encyclopaedia Britannica · Iranian Revolution",
    "https://www.britannica.com/event/Iranian-Revolution"
  ),
  "1-13": entry(
    1, 13,
    "سیزده‌بدر، سیزدهمین روز نوروز، با رفتن به طبیعت و گذراندن روز در فضای باز گرامی داشته می‌شود.",
    "Sizdah Bedar, the thirteenth day of Nowruz, is marked by going outdoors and spending the day in nature.",
    "نوروز", "Nowruz",
    "جشن و آیین", "Festival",
    "یونسکو · نوروز", "UNESCO · Nowruz",
    "https://ich.unesco.org/en/RL/nowruz-01161"
  ),
  "1-25": entry(
    1, 25,
    "۲۵ فروردین در ایران روز بزرگداشت عطار نیشابوری، شاعر و عارف قرن ششم و هفتم هجری، است.",
    "25 Farvardin is observed in Iran as the commemoration day of Attar of Nishapur, the 12th–13th-century poet and mystic.",
    "مناسبت ملی", "National observance",
    "ادبیات و عرفان", "Literature and mysticism",
    "دانشنامهٔ ایرانیکا · عطار", "Encyclopaedia Iranica · Attar",
    "https://www.iranicaonline.org/articles/attar-farid-al-din-poet"
  ),
  "2-1": entry(
    2, 1,
    "۱ اردیبهشت در ایران روز بزرگداشت سعدی شیرازی، شاعر گلستان و بوستان، است.",
    "1 Ordibehesht is observed in Iran as the commemoration day of Saadi of Shiraz, author of the Golestan and Bustan.",
    "مناسبت ملی", "National observance",
    "ادبیات", "Literature",
    "دانشنامهٔ ایرانیکا · سعدی", "Encyclopaedia Iranica · Saadi",
    "https://www.iranicaonline.org/articles/saadi"
  ),
  "2-7": entry(
    2, 7,
    "محمد مصدق در ۷ اردیبهشت ۱۳۳۰ به نخست‌وزیری ایران رسید.",
    "Mohammad Mosaddegh became prime minister of Iran on 7 Ordibehesht 1330 (28 April 1951).",
    "۱۳۳۰", "1951",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · محمد مصدق", "Encyclopaedia Britannica · Mohammad Mosaddegh",
    "https://www.britannica.com/biography/Mohammad-Mosaddegh"
  ),
  "2-25": entry(
    2, 25,
    "۲۵ اردیبهشت در ایران به بزرگداشت فردوسی، شاعر شاهنامه، اختصاص دارد.",
    "25 Ordibehesht is observed in Iran as the commemoration day of Ferdowsi, the poet of the Shahnameh.",
    "مناسبت ملی", "National observance",
    "ادبیات", "Literature",
    "دانشنامهٔ ایرانیکا · فردوسی", "Encyclopaedia Iranica · Ferdowsi",
    "https://iranicaonline.org/articles/ferdowsi/"
  ),
  "2-28": entry(
    2, 28,
    "۲۸ اردیبهشت در ایران روز بزرگداشت عمر خیام، شاعر و دانشمند دورهٔ سلجوقی، است.",
    "28 Ordibehesht is observed in Iran as the commemoration day of Omar Khayyam, the Seljuk-era poet and scholar.",
    "مناسبت ملی", "National observance",
    "ادبیات و علم", "Literature and science",
    "دانشنامهٔ بریتانیکا · عمر خیام", "Encyclopaedia Britannica · Omar Khayyam",
    "https://www.britannica.com/biography/Omar-Khayyam-Persian-poet-and-astronomer"
  ),
  "3-14": entry(
    3, 14,
    "آیت‌الله روح‌الله خمینی، رهبر انقلاب ۱۳۵۷، در ۱۴ خرداد ۱۳۶۸ درگذشت.",
    "Ayatollah Ruhollah Khomeini, leader of the 1979 revolution, died on 14 Khordad 1368 (4 June 1989).",
    "۱۳۶۸", "1989",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · خمینی", "Encyclopaedia Britannica · Khomeini",
    "https://www.britannica.com/biography/Ruhollah-Khomeini"
  ),
  "3-15": entry(
    3, 15,
    "در ۱۵ خرداد ۱۳۴۲، آیت‌الله خمینی بازداشت شد و اعتراض‌های گسترده‌ای در ایران شکل گرفت.",
    "On 15 Khordad 1342 (5 June 1963), Ayatollah Khomeini was arrested, triggering widespread protests in Iran.",
    "۱۳۴۲", "1963",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · خمینی", "Encyclopaedia Britannica · Khomeini",
    "https://www.britannica.com/biography/Ruhollah-Khomeini"
  ),
  "4-2": entry(
    4, 2,
    "در ۲ تیر ۱۲۸۷، در جریان انقلاب مشروطه، مجلس شورای ملی به توپ بسته شد.",
    "On 2 Tir 1287 (23 June 1908), during the Constitutional Revolution, the National Consultative Assembly was bombarded.",
    "۱۲۸۷", "1908",
    "تاریخ مشروطه", "Constitutional history",
    "دانشنامهٔ بریتانیکا · انقلاب مشروطه", "Encyclopaedia Britannica · Constitutional Revolution",
    "https://www.britannica.com/event/Iranian-Constitutional-Revolution"
  ),
  "4-11": entry(
    4, 11,
    "پاسارگاد، پایتخت کوروش بزرگ، در ۱۱ تیر ۱۳۸۳ در فهرست میراث جهانی یونسکو ثبت شد.",
    "Pasargadae, the capital of Cyrus the Great, was inscribed on UNESCO's World Heritage List on 11 Tir 1383 (1 July 2004).",
    "۱۳۸۳", "2004",
    "میراث جهانی", "World heritage",
    "مرکز میراث جهانی یونسکو · پاسارگاد", "UNESCO World Heritage Centre · Pasargadae",
    "https://whc.unesco.org/en/list/1106/"
  ),
  "4-16": entry(
    4, 16,
    "جنگل‌های هیرکانی در ۱۶ تیر ۱۳۹۸ در فهرست میراث جهانی یونسکو ثبت شد.",
    "The Hyrcanian forests were inscribed on UNESCO's World Heritage List on 16 Tir 1398 (7 July 2019).",
    "۱۳۹۸", "2019",
    "میراث طبیعی", "Natural heritage",
    "مرکز میراث جهانی یونسکو · جنگل‌های هیرکانی", "UNESCO World Heritage Centre · Hyrcanian forests",
    "https://whc.unesco.org/en/list/1584/"
  ),
  "4-18": entry(
    4, 18,
    "شهر تاریخی یزد در ۱۸ تیر ۱۳۹۶ در فهرست میراث جهانی یونسکو ثبت شد.",
    "The historic city of Yazd was inscribed on UNESCO's World Heritage List on 18 Tir 1396 (9 July 2017).",
    "۱۳۹۶", "2017",
    "میراث جهانی", "World heritage",
    "مرکز میراث جهانی یونسکو · یزد", "UNESCO World Heritage Centre · Yazd",
    "https://whc.unesco.org/en/list/1544/"
  ),
  "5-14": entry(
    5, 14,
    "مظفرالدین‌شاه در ۱۴ مرداد ۱۲۸۵ فرمان تأسیس مجلس شورای ملی را امضا کرد.",
    "Mozaffar al-Din Shah signed the decree establishing the National Consultative Assembly on 14 Mordad 1285 (5 August 1906).",
    "۱۲۸۵", "1906",
    "تاریخ مشروطه", "Constitutional history",
    "دانشنامهٔ بریتانیکا · انقلاب مشروطه", "Encyclopaedia Britannica · Constitutional Revolution",
    "https://www.britannica.com/event/Iranian-Constitutional-Revolution"
  ),
  "5-28": entry(
    5, 28,
    "دولت محمد مصدق در ۲۸ مرداد ۱۳۳۲ در یک کودتای نظامی سرنگون شد.",
    "The government of Mohammad Mosaddegh was overthrown in a military coup on 28 Mordad 1332 (19 August 1953).",
    "۱۳۳۲", "1953",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · محمد مصدق", "Encyclopaedia Britannica · Mohammad Mosaddegh",
    "https://www.britannica.com/biography/Mohammad-Mosaddegh"
  ),
  "5-29": entry(
    5, 29,
    "در ۲۹ مرداد ۱۳۶۷، ایران قطعنامهٔ ۵۹۸ شورای امنیت را پذیرفت و جنگ ایران و عراق به پایان رسید.",
    "On 29 Mordad 1367 (20 August 1988), Iran accepted UN Security Council Resolution 598, ending the Iran-Iraq War.",
    "۱۳۶۷", "1988",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · جنگ ایران و عراق", "Encyclopaedia Britannica · Iran-Iraq War",
    "https://www.britannica.com/event/Iran-Iraq-War"
  ),
  "6-17": entry(
    6, 17,
    "در ۱۷ شهریور ۱۳۵۷، که به «جمعهٔ سیاه» شناخته می‌شود، نیروهای امنیتی در تهران به تظاهرات‌کنندگان شلیک کردند.",
    "On 17 Shahrivar 1357 (8 September 1978), known as Black Friday, security forces fired on protesters in Tehran.",
    "۱۳۵۷", "1978",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · انقلاب ایران", "Encyclopaedia Britannica · Iranian Revolution",
    "https://www.britannica.com/event/Iranian-Revolution"
  ),
  "6-31": entry(
    6, 31,
    "در ۳۱ شهریور ۱۳۵۹، عراق به ایران حمله کرد و جنگ هشت‌سالهٔ ایران و عراق آغاز شد.",
    "On 31 Shahrivar 1359 (22 September 1980), Iraq invaded Iran, beginning the eight-year Iran-Iraq War.",
    "۱۳۵۹", "1980",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · جنگ ایران و عراق", "Encyclopaedia Britannica · Iran-Iraq War",
    "https://www.britannica.com/event/Iran-Iraq-War"
  ),
  "7-8": entry(
    7, 8,
    "۸ مهر در ایران به بزرگداشت مولانا جلال‌الدین محمد بلخی، شاعر مثنوی، اختصاص دارد.",
    "8 Mehr is observed in Iran as the commemoration day of Jalal al-Din Muhammad Rumi, poet of the Masnavi.",
    "مناسبت ملی", "National observance",
    "ادبیات", "Literature",
    "دانشنامهٔ بریتانیکا · مولانا", "Encyclopaedia Britannica · Rumi",
    "https://www.britannica.com/biography/Rumi"
  ),
  "7-20": entry(
    7, 20,
    "۲۰ مهر در ایران روز بزرگداشت حافظ شیرازی، شاعر غزل‌سرای فارسی، است.",
    "20 Mehr is observed in Iran as the commemoration day of Hafez of Shiraz, the Persian ghazal poet.",
    "مناسبت ملی", "National observance",
    "ادبیات", "Literature",
    "دانشنامهٔ ایرانیکا · حافظ", "Encyclopaedia Iranica · Hafez",
    "https://iranicaonline.org/articles/hafez/"
  ),
  "8-4": entry(
    8, 4,
    "تخت‌جمشید، میدان نقش جهان اصفهان و چغازنبیل در ۴ آبان ۱۳۵۸ در فهرست نخستین میراث جهانی ایران ثبت شدند.",
    "Persepolis, Naqsh-e Jahan Square in Isfahan, and Chogha Zanbil were inscribed among Iran's first World Heritage sites on 4 Aban 1358 (26 October 1979).",
    "۱۳۵۸", "1979",
    "میراث جهانی", "World heritage",
    "مرکز میراث جهانی یونسکو · تخت‌جمشید", "UNESCO World Heritage Centre · Persepolis",
    "https://whc.unesco.org/en/list/114/"
  ),
  "8-13": entry(
    8, 13,
    "در ۱۳ آبان ۱۳۵۸، سفارت آمریکا در تهران اشغال شد و بحران گروگان‌گیری آغاز شد.",
    "On 13 Aban 1358 (4 November 1979), the U.S. embassy in Tehran was seized, beginning the hostage crisis.",
    "۱۳۵۸", "1979",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · بحران گروگان‌گیری", "Encyclopaedia Britannica · Iran hostage crisis",
    "https://www.britannica.com/event/Iran-hostage-crisis"
  ),
  "8-25": entry(
    8, 25,
    "کنفرانس عمومی یونسکو در ۲۵ آبان ۱۳۵۱ کنوانسیون میراث جهانی را تصویب کرد.",
    "UNESCO's General Conference adopted the World Heritage Convention on 25 Aban 1351 (16 November 1972).",
    "۱۳۵۱", "1972",
    "میراث جهانی", "World heritage",
    "مرکز میراث جهانی یونسکو · کنوانسیون ۱۹۷۲", "UNESCO World Heritage Centre · 1972 Convention",
    "https://whc.unesco.org/en/convention/"
  ),
  "9-30": entry(
    9, 30,
    "شب یلدا یا چله، آخرین شب پاییز، در فهرست میراث فرهنگی ناملموس یونسکو ثبت شده است.",
    "Yalda or Chelleh, the last night of autumn, is inscribed on UNESCO's Intangible Cultural Heritage list.",
    "جشن باستانی · ثبت یونسکو ۲۰۲۲", "Ancient festival · UNESCO 2022",
    "جشن و آیین", "Festival",
    "یونسکو · یلدا/چله", "UNESCO · Yalda/Chelleh",
    "https://ich.unesco.org/en/RL/yalda-chelleh-01877"
  ),
  "10-5": entry(
    10, 5,
    "زمین‌لرزهٔ ۵ دی ۱۳۸۲ شهر بم و ارگ تاریخی آن را به‌شدت آسیب زد.",
    "The earthquake of 5 Dey 1382 (26 December 2003) caused severe damage to the city of Bam and its historic citadel.",
    "۱۳۸۲", "2003",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · زمین‌لرزهٔ بم", "Encyclopaedia Britannica · Bam earthquake",
    "https://www.britannica.com/event/Bam-earthquake-of-2003"
  ),
  "10-13": entry(
    10, 13,
    "قاسم سلیمانی، فرماندهٔ نیروی قدس سپاه پاسداران، در ۱۳ دی ۱۳۹۸ در بغداد کشته شد.",
    "Qasem Soleimani, commander of the Islamic Revolutionary Guard Corps' Quds Force, was killed in Baghdad on 13 Dey 1398 (3 January 2020).",
    "۱۳۹۸", "2020",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · قاسم سلیمانی", "Encyclopaedia Britannica · Qasem Soleimani",
    "https://www.britannica.com/biography/Qasem-Soleimani"
  ),
  "10-26": entry(
    10, 26,
    "محمدرضا شاه پهلوی در ۲۶ دی ۱۳۵۷ ایران را ترک کرد.",
    "Mohammad Reza Shah Pahlavi left Iran on 26 Dey 1357 (16 January 1979).",
    "۱۳۵۷", "1979",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · محمدرضا شاه", "Encyclopaedia Britannica · Mohammad Reza Shah",
    "https://www.britannica.com/biography/Mohammad-Reza-Shah-Pahlavi"
  ),
  "11-6": entry(
    11, 6,
    "در ۶ بهمن ۱۳۴۱، شاه اصلاحات موسوم به «انقلاب سفید» را به همه‌پرسی گذاشت.",
    "On 6 Bahman 1341 (26 January 1963), the Shah put his White Revolution reforms to a referendum.",
    "۱۳۴۱", "1963",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · انقلاب سفید", "Encyclopaedia Britannica · White Revolution",
    "https://www.britannica.com/event/White-Revolution"
  ),
  "11-12": entry(
    11, 12,
    "آیت‌الله خمینی در ۱۲ بهمن ۱۳۵۷ پس از سال‌ها تبعید به ایران بازگشت.",
    "Ayatollah Khomeini returned to Iran on 12 Bahman 1357 (1 February 1979) after years of exile.",
    "۱۳۵۷", "1979",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · خمینی", "Encyclopaedia Britannica · Khomeini",
    "https://www.britannica.com/biography/Ruhollah-Khomeini"
  ),
  "11-22": entry(
    11, 22,
    "انقلاب ایران در ۲۲ بهمن ۱۳۵۷ به پیروزی رسید و سلطنت پهلوی پایان یافت.",
    "The Iranian Revolution reached its victory on 22 Bahman 1357 (11 February 1979), ending the Pahlavi monarchy.",
    "۱۳۵۷", "1979",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · انقلاب ایران", "Encyclopaedia Britannica · Iranian Revolution",
    "https://www.britannica.com/event/Iranian-Revolution"
  ),
  "12-7": entry(
    12, 7,
    "اصغر فرهادی در ۷ اسفند ۱۳۹۰ برای فیلم «جدایی نادر از سیمین» جایزهٔ اسکار بهترین فیلم غیرانگلیسی‌زبان را دریافت کرد.",
    "On 7 Esfand 1390 (26 February 2012), Asghar Farhadi won the Academy Award for Best Foreign Language Film for A Separation.",
    "۱۳۹۰", "2012",
    "سینما", "Cinema",
    "دانشنامهٔ بریتانیکا · اصغر فرهادی", "Encyclopaedia Britannica · Asghar Farhadi",
    "https://www.britannica.com/biography/Asghar-Farhadi"
  ),
  "12-29": entry(
    12, 29,
    "در ۲۹ اسفند ۱۳۲۹، صنعت نفت ایران ملی شد.",
    "On 29 Esfand 1329 (20 March 1951), Iran's oil industry was nationalized.",
    "۱۳۲۹", "1951",
    "تاریخ معاصر", "Modern history",
    "دانشنامهٔ بریتانیکا · محمد مصدق", "Encyclopaedia Britannica · Mohammad Mosaddegh",
    "https://www.britannica.com/biography/Mohammad-Mosaddegh"
  )
};

export const todayFallbackFacts = [
  {
    id: "persepolis-unesco",
    fa: "تخت‌جمشید در فهرست میراث جهانی یونسکو ثبت شده است.",
    en: "Persepolis is inscribed on UNESCO's World Heritage List.",
    source: "https://whc.unesco.org/en/list/114/"
  },
  {
    id: "nowruz-unesco",
    fa: "نوروز در فهرست میراث ناملموس یونسکو جای دارد.",
    en: "Nowruz is included on UNESCO's Intangible Cultural Heritage list.",
    source: "https://ich.unesco.org/en/RL/nowruz-01161"
  },
  {
    id: "hafez-ghazals",
    fa: "حافظ از چهره‌های شناخته‌شدهٔ غزل فارسی است.",
    en: "Hafez is widely known for his Persian ghazals.",
    source: "https://iranicaonline.org/articles/hafez/"
  }
];
