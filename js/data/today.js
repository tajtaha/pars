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
      fa: `برای ${month.fa} ۱ هنوز رویداد تاریخیِ مستندی ثبت نشده است.`,
      en: `No verified historical event has been recorded for ${month.en} 1 yet.`
    },
    year: { fa: "—", en: "—" },
    category: { fa: "—", en: "—" },
    source: { fa: "—", en: "—", url: "" },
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
