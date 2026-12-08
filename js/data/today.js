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
  "4-2": entry(
    4, 2,
    "در ۲ تیر ۱۲۸۷، در جریان انقلاب مشروطه، مجلس شورای ملی به توپ بسته شد.",
    "On 2 Tir 1287 (23 June 1908), during the Constitutional Revolution, the National Consultative Assembly was bombarded.",
    "۱۲۸۷", "1908",
    "تاریخ مشروطه", "Constitutional history",
    "دانشنامهٔ بریتانیکا · انقلاب مشروطه", "Encyclopaedia Britannica · Constitutional Revolution",
    "https://www.britannica.com/event/Iranian-Constitutional-Revolution"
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
