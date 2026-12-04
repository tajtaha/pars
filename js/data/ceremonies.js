export const ceremonies = [
  {
    id: "nowruz", name: { fa: "نوروز", en: "Nowruz" },
    description: { fa: "جشن آغاز سال در گاه‌شماری خورشیدی و پیوندخورده با بهار.", en: "The new-year celebration in the Solar Hijri calendar, associated with spring." },
    traditions: { fa: ["دیدوبازدید", "آماده‌کردن سفرهٔ هفت‌سین", "هدیه‌دادن در برخی خانواده‌ها"], en: ["Visiting friends and family", "Preparing a Haft-Sin table", "Gift-giving in some families"] },
    dateRule: { type: "jalali", month: 1, day: 1 },
    source: "https://ich.unesco.org/en/RL/nowruz-01161",
    needsVerification: true
  },
  {
    id: "chaharshanbe-suri", name: { fa: "چهارشنبه‌سوری", en: "Chaharshanbe Suri" },
    description: { fa: "جشنی پیش از نوروز که با آیین‌های گوناگون در شهرها و خانواده‌ها برگزار می‌شود.", en: "A celebration before Nowruz, observed with varied local and family traditions." },
    traditions: { fa: ["گردهمایی", "آیین‌های آتش در برخی مناطق"], en: ["Gathering together", "Fire customs in some areas"] },
    dateRule: { type: "last-tuesday-of-jalali-year" },
    source: "https://www.iranicaonline.org/articles/cahar-samba-suri",
    needsVerification: true
  },
  {
    id: "sizdah-bedar", name: { fa: "سیزده‌به‌در", en: "Sizdah Bedar" },
    description: { fa: "روز سیزدهم فروردین که بسیاری از خانواده‌ها آن را در فضای باز می‌گذرانند.", en: "The thirteenth day of Farvardin, often spent outdoors by families." },
    traditions: { fa: ["گذراندن روز در طبیعت", "گردهمایی و خوراک‌خوردن"], en: ["Spending time outdoors", "Gathering and sharing food"] },
    dateRule: { type: "jalali", month: 1, day: 13 },
    source: "https://www.iranicaonline.org/articles/sizdah-bedaar",
    needsVerification: true
  },
  {
    id: "yalda", name: { fa: "شب یلدا", en: "Yalda Night" },
    description: { fa: "گردهمایی شبانه در پایان پاییز که در برخی خانواده‌ها با خوراکی، گفت‌وگو و شعر همراه است.", en: "A gathering at the end of autumn, marked in some families with food, conversation, and poetry." },
    traditions: { fa: ["دورهم‌نشینی", "خواندن شعر یا روایت"], en: ["Gathering together", "Reading poetry or stories"] },
    dateRule: { type: "jalali", month: 9, day: 30 },
    source: "https://ich.unesco.org/en/RL/yalda-chelleh-01877",
    needsVerification: true
  },
  {
    id: "mehregan", name: { fa: "مهرگان", en: "Mehregan" },
    description: { fa: "جشنی در گاه‌شمار ایرانی که نام آن با مهر پیوند دارد و در روایت‌های منطقه‌ای شکل‌های گوناگون دارد.", en: "An Iranian-calendar festival associated by name with Mehr, observed in different ways across regions." },
    traditions: { fa: ["گردهمایی", "چیدن سفره در برخی روایت‌ها"], en: ["Gathering", "Setting a ceremonial spread in some accounts"] },
    dateRule: { type: "jalali", month: 7, day: 16 },
    source: "https://www.iranicaonline.org/articles/mehragan",
    needsVerification: true
  },
  {
    id: "tirgan", name: { fa: "تیرگان", en: "Tirgan" },
    description: { fa: "جشنی ایرانی در تیرماه که در روایت‌های محلی با آب و باران پیوند داده می‌شود.", en: "An Iranian festival in Tir, linked with water and rain in local accounts." },
    traditions: { fa: ["آیین‌های مرتبط با آب در برخی مناطق", "گردهمایی"], en: ["Water-related customs in some areas", "Gathering"] },
    dateRule: { type: "jalali", month: 4, day: 13 },
    source: "https://www.iranicaonline.org/articles/tirgan",
    needsVerification: true
  },
  {
    id: "sadeh", name: { fa: "سده", en: "Sadeh" },
    description: { fa: "جشنی زمستانی که در برخی روایت‌ها با روشن‌کردن آتش همراه است.", en: "A winter festival associated with lighting a fire in some accounts." },
    traditions: { fa: ["گردهمایی", "آتش‌افروزی در برخی جوامع"], en: ["Gathering", "Lighting a fire in some communities"] },
    dateRule: { type: "jalali", month: 11, day: 10 },
    source: "https://www.iranicaonline.org/articles/sada",
    needsVerification: true
  }
];

// Add a verified UTC timestamp here when publishing an astronomical moment.
// Without one, the countdown uses the event's Jalali calendar date, not a claimed exact moment.
export const astronomicalMomentOverrides = {
  nowruz: {},
  yalda: {}
};
