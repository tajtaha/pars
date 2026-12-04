const jalaliMonths = [
  { fa: "فروردین", en: "Farvardin" },
  { fa: "اردیبهشت", en: "Ordibehesht" },
  { fa: "خرداد", en: "Khordad" },
  { fa: "تیر", en: "Tir" },
  { fa: "مرداد", en: "Mordad" },
  { fa: "شهریور", en: "Shahrivar" },
  { fa: "مهر", en: "Mehr" },
  { fa: "آبان", en: "Aban" },
  { fa: "آذر", en: "Azar" },
  { fa: "دی", en: "Dey" },
  { fa: "بهمن", en: "Bahman" },
  { fa: "اسفند", en: "Esfand" }
];

export const todayHistoryEntries = Object.fromEntries(jalaliMonths.map((month, index) => {
  const monthNumber = index + 1;
  const key = `${monthNumber}-1`;
  return [key, {
    month: monthNumber,
    day: 1,
    text: {
      fa: `رویداد تاریخیِ راستی‌آزمایی‌شده برای ${month.fa} ۱ را جایگزین کن.`,
      en: `REPLACE WITH VERIFIED CONTENT for ${month.en} 1.`
    },
    year: {
      fa: "جایگزین با سال یا دورهٔ راستی‌آزمایی‌شده",
      en: "REPLACE WITH VERIFIED YEAR OR ERA"
    },
    category: {
      fa: "جایگزین با دسته‌بندی راستی‌آزمایی‌شده",
      en: "REPLACE WITH VERIFIED CATEGORY"
    },
    source: {
      fa: "جایگزین با منبع معتبر",
      en: "REPLACE WITH VERIFIED SOURCE",
      url: ""
    },
    placeholderText: "REPLACE WITH VERIFIED CONTENT",
    isPlaceholder: true,
    needsVerification: true
  }];
}));

export const todayFallbackFacts = [
  {
    id: "persepolis-unesco",
    fa: "تخت‌جمشید در فهرست میراث جهانی یونسکو ثبت شده است.",
    en: "Persepolis is inscribed on UNESCO's World Heritage List.",
    source: "https://whc.unesco.org/en/list/114/",
    needsVerification: true
  },
  {
    id: "nowruz-unesco",
    fa: "نوروز در فهرست میراث ناملموس یونسکو جای دارد.",
    en: "Nowruz is included on UNESCO's Intangible Cultural Heritage list.",
    source: "https://ich.unesco.org/en/RL/nowruz-00395",
    needsVerification: true
  },
  {
    id: "hafez-ghazals",
    fa: "حافظ از چهره‌های شناخته‌شدهٔ غزل فارسی است.",
    en: "Hafez is widely known for his Persian ghazals.",
    source: "https://iranicaonline.org/articles/hafez/",
    needsVerification: true
  }
];
