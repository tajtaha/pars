/**
 * Heritage-quiz question bank.
 */
const question = (id, fa, en, optionsFa, optionsEn, correct, explanationFa, explanationEn) => ({
  id, question: { fa, en }, options: { fa: optionsFa, en: optionsEn }, correct,
  explanation: { fa: explanationFa, en: explanationEn }
});

export const quizTopics = [
  {
    id: "history",
    title: { fa: "دوره‌های تاریخی", en: "History eras" },
    questions: [
      question("hist-1", "تخت‌جمشید با کدام شاهنشاهی پیوند دارد؟", "Persepolis is associated with which empire?", ["هخامنشی", "صفوی", "قاجار", "اشکانی"], ["Achaemenid", "Safavid", "Qajar", "Parthian"], 0, "تخت‌جمشید از محوطه‌های شناخته‌شده دوره هخامنشی است.", "Persepolis is a well-known site from the Achaemenid period."),
      question("hist-2", "کدام نام به دوره اشکانی اشاره دارد؟", "Which name refers to the Parthian period?", ["ساسانی", "اشکانی", "صفوی", "ایلخانی"], ["Sasanian", "Parthian", "Safavid", "Ilkhanid"], 1, "اشکانیان یکی از دودمان‌های مهم ایران باستان بودند.", "The Parthians were an important dynasty in ancient Iranian history."),
      question("hist-3", "طاق کسری معمولاً با کدام دوره تاریخی مرتبط است؟", "Taq Kasra is commonly associated with which historical period?", ["هخامنشی", "ساسانی", "قاجار", "صفوی"], ["Achaemenid", "Sasanian", "Qajar", "Safavid"], 1, "طاق کسری در تیسفون از بناهای شناخته‌شده دوره ساسانی است.", "Taq Kasra at Ctesiphon is a well-known Sasanian structure."),
      question("hist-4", "پاسارگاد در کدام استان امروزی ایران قرار دارد؟", "In which present-day Iranian province is Pasargadae?", ["فارس", "یزد", "گیلان", "خوزستان"], ["Fars", "Yazd", "Gilan", "Khuzestan"], 0, "پاسارگاد در استان فارس قرار دارد.", "Pasargadae is in Fars Province."),
      question("hist-5", "کدام دوره با میدان نقش جهان اصفهان پیوند دارد؟", "Which period is associated with Naqsh-e Jahan Square in Isfahan?", ["صفوی", "اشکانی", "ماد", "قاجار"], ["Safavid", "Parthian", "Median", "Qajar"], 0, "میدان نقش جهان از بناهای شاخص اصفهان در دوره صفوی است.", "Naqsh-e Jahan is a major Isfahan landmark associated with the Safavid period.")
    ]
  },
  {
    id: "poetry",
    title: { fa: "شاعران و ادبیات", en: "Poets and literature" },
    questions: [
      question("poet-1", "فردوسی بیشتر با کدام اثر شناخته می‌شود؟", "Which work is Ferdowsi best known for?", ["شاهنامه", "گلستان", "مثنوی معنوی", "بوستان"], ["Shahnameh", "Golestan", "Mathnawi", "Bustan"], 0, "فردوسی شاعر شاهنامه است.", "Ferdowsi is the poet of the Shahnameh."),
      question("poet-2", "غزل‌های دیوان حافظ در کدام وب‌سایت در دسترس‌اند؟", "Which website provides the text of Hafez's ghazals?", ["گنجور", "یونسکو", "ویکی‌نقشه", "ایرانیکا"], ["Ganjoor", "UNESCO", "Wikimapia", "Encyclopaedia Iranica"], 0, "گنجور متن بسیاری از غزل‌های حافظ را گردآوری کرده است.", "Ganjoor hosts the text of many ghazals by Hafez."),
      question("poet-3", "سعدی با کدام شهر پیوند دارد؟", "Which city is associated with Saadi?", ["شیراز", "تبریز", "رشت", "کرمان"], ["Shiraz", "Tabriz", "Rasht", "Kerman"], 0, "سعدی از شاعران نامدار شیراز است.", "Saadi is a celebrated poet associated with Shiraz."),
      question("poet-4", "مثنوی معنوی از آثار کدام شاعر است؟", "Who wrote the Mathnawi?", ["مولانا", "فردوسی", "حافظ", "خیام"], ["Rumi", "Ferdowsi", "Hafez", "Khayyam"], 0, "مثنوی معنوی از آثار مولانا جلال‌الدین محمد بلخی است.", "The Mathnawi is a work by Jalal al-Din Muhammad Balkhi, known as Rumi."),
      question("poet-5", "منطق‌الطیر با نام کدام شاعر پیوند دارد؟", "Which poet is associated with The Conference of the Birds?", ["عطار نیشابوری", "سعدی", "باباطاهر", "نظامی"], ["Attar of Nishapur", "Saadi", "Baba Taher", "Nezami"], 0, "منطق‌الطیر از آثار شناخته‌شده عطار نیشابوری است.", "The Conference of the Birds is a well-known work by Attar of Nishapur.")
    ]
  },
  {
    id: "heritage",
    title: { fa: "مکان‌های میراثی", en: "Heritage sites" },
    questions: [
      question("site-1", "تخت‌جمشید در کدام استان ایران قرار دارد؟", "In which Iranian province is Persepolis?", ["فارس", "کرمانشاه", "تهران", "آذربایجان غربی"], ["Fars", "Kermanshah", "Tehran", "West Azerbaijan"], 0, "تخت‌جمشید در استان فارس و نزدیک مرودشت قرار دارد.", "Persepolis is in Fars Province, near Marvdasht."),
      question("site-2", "کدام اثر با کتیبه داریوش شناخته می‌شود؟", "Which site is known for the inscription of Darius?", ["بیستون", "ارگ بم", "کاخ گلستان", "یزد"], ["Bisotun", "Arg-e Bam", "Golestan Palace", "Yazd"], 0, "کتیبه بیستون از آثار شناخته‌شده محوطه بیستون است.", "The Behistun Inscription is a well-known feature of the Bisotun site."),
      question("site-3", "میدان نقش جهان در کدام شهر است؟", "In which city is Naqsh-e Jahan Square?", ["اصفهان", "شیراز", "یزد", "مشهد"], ["Isfahan", "Shiraz", "Yazd", "Mashhad"], 0, "میدان نقش جهان در مرکز تاریخی اصفهان قرار دارد.", "Naqsh-e Jahan Square is in the historic center of Isfahan."),
      question("site-4", "تخت سلیمان در کدام استان امروزی قرار دارد؟", "In which present-day province is Takht-e Soleyman?", ["آذربایجان غربی", "فارس", "کرمان", "خراسان رضوی"], ["West Azerbaijan", "Fars", "Kerman", "Razavi Khorasan"], 0, "تخت سلیمان در استان آذربایجان غربی است.", "Takht-e Soleyman is in West Azerbaijan Province."),
      question("site-5", "کاخ گلستان در کدام شهر قرار دارد؟", "In which city is Golestan Palace?", ["تهران", "اصفهان", "تبریز", "کرمانشاه"], ["Tehran", "Isfahan", "Tabriz", "Kermanshah"], 0, "کاخ گلستان مجموعه‌ای تاریخی در تهران است.", "Golestan Palace is a historic complex in Tehran.")
    ]
  },
  {
    id: "nowruz",
    title: { fa: "نوروز و آیین‌ها", en: "Nowruz and traditions" },
    questions: [
      question("nowruz-1", "نوروز با کدام فصل پیوند دارد؟", "Which season is associated with Nowruz?", ["بهار", "تابستان", "پاییز", "زمستان"], ["Spring", "Summer", "Autumn", "Winter"], 0, "نوروز در پیوند با آغاز بهار جشن گرفته می‌شود.", "Nowruz is associated with the beginning of spring."),
      question("nowruz-2", "نام سفره نوروزی با هفت‌سین چه نام دارد؟", "What is the traditional Nowruz arrangement called?", ["هفت‌سین", "چهارشنبه‌سوری", "یلدا", "سده"], ["Haft-Sin", "Chaharshanbe Suri", "Yalda", "Sadeh"], 0, "هفت‌سین چیدمانی نوروزی است که هفت قلم با حرف «س» در آن جای دارند.", "Haft-Sin is a Nowruz arrangement featuring seven items whose names begin with the Persian letter Sin."),
      question("nowruz-3", "سبزه سفره هفت‌سین معمولاً از چه چیزی تهیه می‌شود؟", "What is sabzeh on the Haft-Sin table commonly grown from?", ["دانه‌های جوانه‌زده", "سنگ‌های رنگی", "کاغذ", "چوب"], ["Sprouted grains", "Colored stones", "Paper", "Wood"], 0, "سبزه را از دانه‌هایی مانند گندم یا جو می‌رویانند.", "Sabzeh is grown from grains such as wheat or barley."),
      question("nowruz-4", "شب یلدا در نیم‌کره شمالی با کدام فصل پیوند دارد؟", "In the Northern Hemisphere, which season is Yalda associated with?", ["زمستان", "بهار", "تابستان", "پاییز"], ["Winter", "Spring", "Summer", "Autumn"], 0, "یلدا یا چله با شبِ انقلاب زمستانی پیوند دارد.", "Yalda/Chelleh is associated with the winter solstice night."),
      question("nowruz-5", "چهارشنبه‌سوری معمولاً در آستانه کدام مناسبت برگزار می‌شود؟", "Which occasion is Chaharshanbe Suri commonly held before?", ["نوروز", "یلدا", "مهرگان", "سده"], ["Nowruz", "Yalda", "Mehrgan", "Sadeh"], 0, "چهارشنبه‌سوری از آیین‌های پیش از نوروز است.", "Chaharshanbe Suri is a tradition observed before Nowruz.")
    ]
  }
];
