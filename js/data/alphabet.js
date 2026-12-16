/**
 * Persian alphabet content: letters, names, and examples.
 */
const entries = [
  {
    id: "alef", letter: "ا", name: { fa: "الف", en: "Alef" },
    forms: { isolated: "ا", initial: "ا", medial: "ـا", final: "ـا" },
    nonJoining: true, persianOnly: false,
    sound: { fa: "آوای بلند «آ»؛ در برخی واژه‌ها واکهٔ «اُ» یا «اِ» را نشان می‌دهد.", en: "Long a as in father; it can also help write other vowels." },
    examples: [
      { word: "آب", transliteration: "âb", meaning: { fa: "آب", en: "water" } },
      { word: "امید", transliteration: "omid", meaning: { fa: "امید", en: "hope" } }
    ]
  },
  {
    id: "be", letter: "ب", name: { fa: "بِ", en: "Be" },
    forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند b در واژهٔ انگلیسی book.", en: "b as in book." },
    examples: [
      { word: "باران", transliteration: "bârân", meaning: { fa: "باران", en: "rain" } },
      { word: "کتاب", transliteration: "ketâb", meaning: { fa: "کتاب", en: "book" } }
    ]
  },
  {
    id: "pe", letter: "پ", name: { fa: "پِ", en: "Pe" },
    forms: { isolated: "پ", initial: "پـ", medial: "ـپـ", final: "ـپ" },
    nonJoining: false, persianOnly: true,
    sound: { fa: "مانند p در واژهٔ انگلیسی pen.", en: "p as in pen." },
    examples: [
      { word: "پل", transliteration: "pol", meaning: { fa: "پل", en: "bridge" } },
      { word: "پرنده", transliteration: "parande", meaning: { fa: "پرنده", en: "bird" } }
    ]
  },
  {
    id: "te", letter: "ت", name: { fa: "تِ", en: "Te" },
    forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند t در واژهٔ انگلیسی top.", en: "t as in top." },
    examples: [
      { word: "تاریخ", transliteration: "târikh", meaning: { fa: "تاریخ", en: "history" } },
      { word: "توت", transliteration: "tut", meaning: { fa: "توت", en: "mulberry" } }
    ]
  },
  {
    id: "se", letter: "ث", name: { fa: "ثِ", en: "Se" },
    forms: { isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "در فارسی امروز معمولاً مانند s در واژهٔ sun خوانده می‌شود.", en: "Usually s as in sun in modern Persian." },
    examples: [
      { word: "ثروت", transliteration: "servat", meaning: { fa: "ثروت", en: "wealth" } },
      { word: "مثلث", transliteration: "mosallas", meaning: { fa: "مثلث", en: "triangle" } }
    ]
  },
  {
    id: "jim", letter: "ج", name: { fa: "جیم", en: "Jim" },
    forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند j در واژهٔ انگلیسی jam.", en: "j as in jam." },
    examples: [
      { word: "جهان", transliteration: "jahân", meaning: { fa: "جهان", en: "world" } },
      { word: "جوان", transliteration: "javân", meaning: { fa: "جوان", en: "young" } }
    ]
  },
  {
    id: "che", letter: "چ", name: { fa: "چِ", en: "Che" },
    forms: { isolated: "چ", initial: "چـ", medial: "ـچـ", final: "ـچ" },
    nonJoining: false, persianOnly: true,
    sound: { fa: "مانند ch در واژهٔ انگلیسی chair.", en: "ch as in chair." },
    examples: [
      { word: "چای", transliteration: "chây", meaning: { fa: "چای", en: "tea" } },
      { word: "چشم", transliteration: "cheshm", meaning: { fa: "چشم", en: "eye" } }
    ]
  },
  {
    id: "he", letter: "ح", name: { fa: "حِ", en: "He" },
    forms: { isolated: "ح", initial: "حـ", medial: "ـحـ", final: "ـح" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند h در واژهٔ انگلیسی home.", en: "h as in home." },
    examples: [
      { word: "حیات", transliteration: "hayât", meaning: { fa: "حیات", en: "life" } },
      { word: "حاضر", transliteration: "hâzer", meaning: { fa: "حاضر", en: "present" } }
    ]
  },
  {
    id: "khe", letter: "خ", name: { fa: "خِ", en: "Khe" },
    forms: { isolated: "خ", initial: "خـ", medial: "ـخـ", final: "ـخ" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "آوای خ؛ نزدیک به ch در واژهٔ اسکاتلندی loch.", en: "A rough kh, like ch in Scottish loch." },
    examples: [
      { word: "خانه", transliteration: "khâne", meaning: { fa: "خانه", en: "house" } },
      { word: "خرگوش", transliteration: "khargush", meaning: { fa: "خرگوش", en: "rabbit" } }
    ]
  },
  {
    id: "dal", letter: "د", name: { fa: "دال", en: "Dâl" },
    forms: { isolated: "د", initial: "د", medial: "ـد", final: "ـد" },
    nonJoining: true, persianOnly: false,
    sound: { fa: "مانند d در واژهٔ انگلیسی dog.", en: "d as in dog; it does not join to the next letter." },
    examples: [
      { word: "در", transliteration: "dar", meaning: { fa: "در", en: "door" } },
      { word: "دوست", transliteration: "dust", meaning: { fa: "دوست", en: "friend" } }
    ]
  },
  {
    id: "zal", letter: "ذ", name: { fa: "ذال", en: "Zâl" },
    forms: { isolated: "ذ", initial: "ذ", medial: "ـذ", final: "ـذ" },
    nonJoining: true, persianOnly: false,
    sound: { fa: "در فارسی امروز معمولاً مانند z در واژهٔ zoo خوانده می‌شود.", en: "Usually z as in zoo in modern Persian; it does not join forward." },
    examples: [
      { word: "ذرت", transliteration: "zorrat", meaning: { fa: "ذرت", en: "corn" } },
      { word: "لذت", transliteration: "lezzat", meaning: { fa: "لذت", en: "pleasure" } }
    ]
  },
  {
    id: "re", letter: "ر", name: { fa: "رِ", en: "Re" },
    forms: { isolated: "ر", initial: "ر", medial: "ـر", final: "ـر" },
    nonJoining: true, persianOnly: false,
    sound: { fa: "رِ کوتاه و لرزانی است؛ به r در بسیاری از زبان‌ها نزدیک است.", en: "A light tapped or rolled r; it does not join to the next letter." },
    examples: [
      { word: "راه", transliteration: "râh", meaning: { fa: "راه", en: "way" } },
      { word: "روز", transliteration: "ruz", meaning: { fa: "روز", en: "day" } }
    ]
  },
  {
    id: "ze", letter: "ز", name: { fa: "زِ", en: "Ze" },
    forms: { isolated: "ز", initial: "ز", medial: "ـز", final: "ـز" },
    nonJoining: true, persianOnly: false,
    sound: { fa: "مانند z در واژهٔ انگلیسی zoo؛ به حرف بعدی نمی‌پیوندد.", en: "z as in zoo; it does not join to the next letter." },
    examples: [
      { word: "زندگی", transliteration: "zendegi", meaning: { fa: "زندگی", en: "life" } },
      { word: "زرد", transliteration: "zard", meaning: { fa: "زرد", en: "yellow" } }
    ]
  },
  {
    id: "zhe", letter: "ژ", name: { fa: "ژِ", en: "Zhe" },
    forms: { isolated: "ژ", initial: "ژ", medial: "ـژ", final: "ـژ" },
    nonJoining: true, persianOnly: true,
    sound: { fa: "مانند s در واژهٔ انگلیسی measure؛ به حرف بعدی نمی‌پیوندد.", en: "zh as in the middle sound of measure; it does not join forward." },
    examples: [
      { word: "مژه", transliteration: "mozhe", meaning: { fa: "مژه", en: "eyelash" } },
      { word: "ژاله", transliteration: "zhâle", meaning: { fa: "ژاله", en: "dew" } }
    ]
  },
  {
    id: "sin", letter: "س", name: { fa: "سین", en: "Sin" },
    forms: { isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند s در واژهٔ انگلیسی sun.", en: "s as in sun." },
    examples: [
      { word: "سلام", transliteration: "salâm", meaning: { fa: "سلام", en: "hello" } },
      { word: "ستاره", transliteration: "setâre", meaning: { fa: "ستاره", en: "star" } }
    ]
  },
  {
    id: "shin", letter: "ش", name: { fa: "شین", en: "Shin" },
    forms: { isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند sh در واژهٔ انگلیسی shoe.", en: "sh as in shoe." },
    examples: [
      { word: "شب", transliteration: "shab", meaning: { fa: "شب", en: "night" } },
      { word: "شهر", transliteration: "shahr", meaning: { fa: "شهر", en: "city" } }
    ]
  },
  {
    id: "sad", letter: "ص", name: { fa: "صاد", en: "Sâd" },
    forms: { isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "در فارسی امروز معمولاً مانند s در واژهٔ sun خوانده می‌شود.", en: "Usually s as in sun in modern Persian." },
    examples: [
      { word: "صبح", transliteration: "sobh", meaning: { fa: "صبح", en: "morning" } },
      { word: "صبر", transliteration: "sabr", meaning: { fa: "صبر", en: "patience" } }
    ]
  },
  {
    id: "zad", letter: "ض", name: { fa: "ضاد", en: "Zâd" },
    forms: { isolated: "ض", initial: "ضـ", medial: "ـضـ", final: "ـض" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "در فارسی امروز معمولاً مانند z در واژهٔ zoo خوانده می‌شود.", en: "Usually z as in zoo in modern Persian." },
    examples: [
      { word: "ضرورت", transliteration: "zarurat", meaning: { fa: "ضرورت", en: "necessity" } },
      { word: "مریض", transliteration: "mariz", meaning: { fa: "مریض", en: "ill" } }
    ]
  },
  {
    id: "ta", letter: "ط", name: { fa: "طا", en: "Tâ" },
    forms: { isolated: "ط", initial: "طـ", medial: "ـطـ", final: "ـط" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "در فارسی امروز مانند t در واژهٔ انگلیسی top خوانده می‌شود.", en: "Usually t as in top in modern Persian." },
    examples: [
      { word: "طلا", transliteration: "talâ", meaning: { fa: "طلا", en: "gold" } },
      { word: "طوفان", transliteration: "tufân", meaning: { fa: "طوفان", en: "storm" } }
    ]
  },
  {
    id: "za", letter: "ظ", name: { fa: "ظا", en: "Zâ" },
    forms: { isolated: "ظ", initial: "ظـ", medial: "ـظـ", final: "ـظ" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "در فارسی امروز معمولاً مانند z در واژهٔ zoo خوانده می‌شود.", en: "Usually z as in zoo in modern Persian." },
    examples: [
      { word: "ظاهر", transliteration: "zâher", meaning: { fa: "ظاهر", en: "appearance" } },
      { word: "ظلم", transliteration: "zolm", meaning: { fa: "ظلم", en: "injustice" } }
    ]
  },
  {
    id: "ayn", letter: "ع", name: { fa: "عین", en: "Ayn" },
    forms: { isolated: "ع", initial: "عـ", medial: "ـعـ", final: "ـع" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "در فارسی معمولاً آوای حلقیِ مستقلی ندارد و بیشتر همراه واکه شنیده می‌شود.", en: "Often has no separate consonant sound in Persian; it is usually heard with a vowel." },
    examples: [
      { word: "عسل", transliteration: "asal", meaning: { fa: "عسل", en: "honey" } },
      { word: "عین", transliteration: "eyn", meaning: { fa: "عین", en: "eye" } }
    ]
  },
  {
    id: "gheyn", letter: "غ", name: { fa: "غین", en: "Gheyn" },
    forms: { isolated: "غ", initial: "غـ", medial: "ـغـ", final: "ـغ" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "آوای سایشیِ عقب دهان؛ در بسیاری از گویش‌ها به ق نزدیک است.", en: "A voiced sound made at the back of the mouth, often close to q in Persian." },
    examples: [
      { word: "غروب", transliteration: "ghorub", meaning: { fa: "غروب", en: "sunset" } },
      { word: "باغ", transliteration: "bâgh", meaning: { fa: "باغ", en: "garden" } }
    ]
  },
  {
    id: "fe", letter: "ف", name: { fa: "فِ", en: "Fe" },
    forms: { isolated: "ف", initial: "فـ", medial: "ـفـ", final: "ـف" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند f در واژهٔ انگلیسی fish.", en: "f as in fish." },
    examples: [
      { word: "فردا", transliteration: "fardâ", meaning: { fa: "فردا", en: "tomorrow" } },
      { word: "فیل", transliteration: "fil", meaning: { fa: "فیل", en: "elephant" } }
    ]
  },
  {
    id: "qaf", letter: "ق", name: { fa: "قاف", en: "Qâf" },
    forms: { isolated: "ق", initial: "قـ", medial: "ـقـ", final: "ـق" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "آوایی در عقب دهان؛ در فارسی امروز اغلب به غ نزدیک یا با آن یکسان است.", en: "A deep back-of-the-mouth sound, often merged with gh in modern Persian." },
    examples: [
      { word: "قند", transliteration: "qand", meaning: { fa: "قند", en: "sugar" } },
      { word: "قهوه", transliteration: "qahve", meaning: { fa: "قهوه", en: "coffee" } }
    ]
  },
  {
    id: "kaf", letter: "ک", name: { fa: "کاف", en: "Kâf" },
    forms: { isolated: "ک", initial: "کـ", medial: "ـکـ", final: "ـک" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند k در واژهٔ انگلیسی kite.", en: "k as in kite." },
    examples: [
      { word: "کتاب", transliteration: "ketâb", meaning: { fa: "کتاب", en: "book" } },
      { word: "کودک", transliteration: "kudak", meaning: { fa: "کودک", en: "child" } }
    ]
  },
  {
    id: "gaf", letter: "گ", name: { fa: "گاف", en: "Gâf" },
    forms: { isolated: "گ", initial: "گـ", medial: "ـگـ", final: "ـگ" },
    nonJoining: false, persianOnly: true,
    sound: { fa: "مانند g در واژهٔ انگلیسی go.", en: "g as in go." },
    examples: [
      { word: "گل", transliteration: "gol", meaning: { fa: "گل", en: "flower" } },
      { word: "بزرگ", transliteration: "bozorg", meaning: { fa: "بزرگ", en: "big" } }
    ]
  },
  {
    id: "lam", letter: "ل", name: { fa: "لام", en: "Lâm" },
    forms: { isolated: "ل", initial: "لـ", medial: "ـلـ", final: "ـل" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند l در واژهٔ انگلیسی leaf.", en: "l as in leaf." },
    examples: [
      { word: "لاله", transliteration: "lâle", meaning: { fa: "لاله", en: "tulip" } },
      { word: "لب", transliteration: "lab", meaning: { fa: "لب", en: "lip" } }
    ]
  },
  {
    id: "mim", letter: "م", name: { fa: "میم", en: "Mim" },
    forms: { isolated: "م", initial: "مـ", medial: "ـمـ", final: "ـم" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند m در واژهٔ انگلیسی moon.", en: "m as in moon." },
    examples: [
      { word: "مادر", transliteration: "mâdar", meaning: { fa: "مادر", en: "mother" } },
      { word: "ماه", transliteration: "mâh", meaning: { fa: "ماه", en: "moon" } }
    ]
  },
  {
    id: "nun", letter: "ن", name: { fa: "نون", en: "Nun" },
    forms: { isolated: "ن", initial: "نـ", medial: "ـنـ", final: "ـن" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند n در واژهٔ انگلیسی no.", en: "n as in no." },
    examples: [
      { word: "نام", transliteration: "nâm", meaning: { fa: "نام", en: "name" } },
      { word: "نان", transliteration: "nân", meaning: { fa: "نان", en: "bread" } }
    ]
  },
  {
    id: "vav", letter: "و", name: { fa: "واو", en: "Vâv" },
    forms: { isolated: "و", initial: "و", medial: "ـو", final: "ـو" },
    nonJoining: true, persianOnly: false,
    sound: { fa: "همخوانی مانند v است و در برخی واژه‌ها واکه‌های o یا u را نشان می‌دهد.", en: "v as in van; it can also represent the vowels o or u." },
    examples: [
      { word: "ورزش", transliteration: "varzesh", meaning: { fa: "ورزش", en: "exercise" } },
      { word: "وطن", transliteration: "vatan", meaning: { fa: "وطن", en: "homeland" } }
    ]
  },
  {
    id: "heh", letter: "ه", name: { fa: "هِ", en: "He" },
    forms: { isolated: "ه", initial: "هـ", medial: "ـهـ", final: "ـه" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "مانند h در واژهٔ انگلیسی home.", en: "h as in home." },
    examples: [
      { word: "هوا", transliteration: "havâ", meaning: { fa: "هوا", en: "air" } },
      { word: "هلو", transliteration: "holu", meaning: { fa: "هلو", en: "peach" } }
    ]
  },
  {
    id: "ye", letter: "ی", name: { fa: "یِ", en: "Ye" },
    forms: { isolated: "ی", initial: "یـ", medial: "ـیـ", final: "ـی" },
    nonJoining: false, persianOnly: false,
    sound: { fa: "همخوانی مانند y در yes است و گاهی واکهٔ بلند «ای» را نشان می‌دهد.", en: "y as in yes; it can also represent the long ee vowel." },
    examples: [
      { word: "یخ", transliteration: "yakh", meaning: { fa: "یخ", en: "ice" } },
      { word: "یک", transliteration: "yek", meaning: { fa: "یک", en: "one" } }
    ]
  }
];

const dotCounts = {
  alef: 0, be: 1, pe: 3, te: 2, se: 3, jim: 1, che: 3, he: 0,
  khe: 1, dal: 0, zal: 1, re: 0, ze: 1, zhe: 3, sin: 0, shin: 3,
  sad: 0, zad: 1, ta: 0, za: 1, ayn: 0, gheyn: 1, fe: 1, qaf: 2,
  kaf: 0, gaf: 0, lam: 0, mim: 0, nun: 1, vav: 0, heh: 0, ye: 2
};

export const persianAlphabet = entries.map((entry) => ({
  ...entry,
  dotCount: dotCounts[entry.id],

}));
