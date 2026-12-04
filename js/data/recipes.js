const ingredient = (id, nameFa, nameEn, amount, unitFa, unitEn) => ({
  id, name: { fa: nameFa, en: nameEn }, amount, unit: { fa: unitFa, en: unitEn }
});

export const recipes = [
  {
    id: "fesenjan", name: { fa: "فسنجان", en: "Fesenjan" },
    region: { id: "gilan", fa: "گیلان", en: "Gilan" }, coordinates: [37.28, 49.58],
    historyNote: { fa: "خورش فسنجان با گردو و انار شناخته می‌شود و در روایت‌های گوناگونِ آشپزی ایرانی با مواد و مزه‌های متفاوت پخته می‌شود.", en: "Fesenjan is known for walnuts and pomegranate; Iranian home-cooking versions vary in ingredients and flavor." },
    prepMinutes: 25, cookMinutes: 90, tags: ["festive", "main"],
    ingredients: [
      ingredient("chicken", "مرغ", "chicken", 600, "گرم", "g"),
      ingredient("walnuts", "گردوی آسیاب‌شده", "ground walnuts", 250, "گرم", "g"),
      ingredient("pomegranate", "رب انار", "pomegranate paste", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("onion", "پیاز", "onion", 1, "عدد", "item"),
      ingredient("water", "آب", "water", 500, "میلی‌لیتر", "ml")
    ],
    steps: [
      { fa: "پیاز خردشده را با کمی روغن نرم کن.", en: "Soften the chopped onion in a little oil." },
      { fa: "گردو را اضافه کن و چند دقیقه آرام تفت بده.", en: "Add the walnuts and cook gently for a few minutes." },
      { fa: "آب، رب انار و مرغ را اضافه کن و با حرارت کم بپز تا خورش جا بیفتد.", en: "Add water, pomegranate paste, and chicken; simmer until the stew thickens." }
    ],
    needsVerification: true
  },
  {
    id: "ghormeh-sabzi", name: { fa: "قورمه‌سبزی", en: "Ghormeh Sabzi" },
    region: { id: "tehran", fa: "تهران", en: "Tehran" }, coordinates: [35.69, 51.39],
    historyNote: { fa: "قورمه‌سبزی خورشی با سبزی‌های معطر است؛ ترکیب سبزی و حبوبات در خانواده‌ها و منطقه‌های مختلف فرق می‌کند.", en: "Ghormeh sabzi is a herb-based stew; herb and bean combinations vary between families and regions." },
    prepMinutes: 35, cookMinutes: 150, tags: ["main"],
    ingredients: [
      ingredient("beef", "گوشت خورشتی", "stewing beef", 500, "گرم", "g"),
      ingredient("herbs", "سبزی قورمهٔ خردشده", "chopped stew herbs", 350, "گرم", "g"),
      ingredient("beans", "لوبیا قرمز پخته", "cooked kidney beans", 250, "گرم", "g"),
      ingredient("onion", "پیاز", "onion", 1, "عدد", "item"),
      ingredient("dried-lime", "لیموعمانی", "dried lime", 3, "عدد", "items")
    ],
    steps: [
      { fa: "پیاز و گوشت را در قابلمه تفت بده تا رنگ گوشت عوض شود.", en: "Cook the onion and beef in a pot until the meat changes color." },
      { fa: "سبزی خردشده را جداگانه تفت بده و به قابلمه اضافه کن.", en: "Cook the chopped herbs separately, then add them to the pot." },
      { fa: "لوبیا، لیموعمانی و آب را اضافه کن و با حرارت کم بپز تا مواد نرم شوند.", en: "Add beans, dried lime, and water; simmer until tender." }
    ],
    needsVerification: true
  },
  {
    id: "tahdig", name: { fa: "ته‌دیگ", en: "Tahdig" },
    region: { id: "central", fa: "ایران مرکزی", en: "Central Iran" }, coordinates: [33.3, 52.1],
    historyNote: { fa: "ته‌دیگ لایهٔ برشتهٔ تهِ قابلمهٔ برنج است و شکل و مواد آن می‌تواند از نان تا برنج و سیب‌زمینی تغییر کند.", en: "Tahdig is the crisp layer at the bottom of a rice pot; it can be made with rice, bread, or potato." },
    prepMinutes: 25, cookMinutes: 55, tags: ["vegetarian", "side"],
    ingredients: [
      ingredient("rice", "برنج", "rice", 400, "گرم", "g"),
      ingredient("yogurt", "ماست", "plain yogurt", 120, "گرم", "g"),
      ingredient("saffron", "زعفران دم‌کرده", "brewed saffron", 2, "قاشق غذاخوری", "tbsp"),
      ingredient("oil", "روغن", "oil", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("salt", "نمک", "salt", 1, "قاشق چای‌خوری", "tsp")
    ],
    steps: [
      { fa: "برنج را بشوی و در آب نمک نیم‌پز کن، سپس آبکش کن.", en: "Rinse the rice, par-cook it in salted water, and drain." },
      { fa: "کمی برنج را با ماست و زعفران مخلوط کن.", en: "Mix some of the rice with yogurt and saffron." },
      { fa: "روغن را گرم کن، مخلوط برنج را کف قابلمه پخش کن و بقیهٔ برنج را روی آن بریز؛ دم بگذار تا زیر آن برشته شود.", en: "Warm the oil, spread the saffron mixture on the pot bottom, add the remaining rice, and steam until crisp underneath." }
    ],
    needsVerification: true
  },
  {
    id: "ash-reshteh", name: { fa: "آش رشته", en: "Ash Reshteh" },
    region: { id: "iran", fa: "سراسر ایران", en: "Across Iran" }, coordinates: [32, 53],
    historyNote: { fa: "آش رشته از حبوبات، سبزی و رشته تهیه می‌شود؛ چاشنی و تزیین آن در خانه‌ها یکسان نیست.", en: "Ash reshteh combines legumes, herbs, and noodles; its toppings and seasonings vary by household." },
    prepMinutes: 35, cookMinutes: 100, tags: ["vegetarian", "soup"],
    ingredients: [
      ingredient("chickpeas", "نخود پخته", "cooked chickpeas", 180, "گرم", "g"),
      ingredient("beans", "لوبیا پخته", "cooked beans", 180, "گرم", "g"),
      ingredient("lentils", "عدس", "lentils", 150, "گرم", "g"),
      ingredient("herbs", "سبزی آش", "soup herbs", 400, "گرم", "g"),
      ingredient("noodles", "رشتهٔ آش", "Persian soup noodles", 180, "گرم", "g")
    ],
    steps: [
      { fa: "حبوبات پخته و عدس را با آب در قابلمه بجوشان.", en: "Bring the cooked legumes and lentils to a simmer with water." },
      { fa: "سبزی خردشده را اضافه کن و تا نرم‌شدن بپز.", en: "Add chopped herbs and cook until tender." },
      { fa: "رشته را اضافه کن و مرتب هم بزن تا آش غلیظ شود.", en: "Add the noodles and stir regularly until the soup thickens." }
    ],
    needsVerification: true
  },
  {
    id: "mirza-ghasemi", name: { fa: "میرزاقاسمی", en: "Mirza Ghasemi" },
    region: { id: "gilan", fa: "گیلان", en: "Gilan" }, coordinates: [37.28, 49.58],
    historyNote: { fa: "میرزاقاسمی خوراکی با بادمجان و گوجه است که در آشپزی گیلان شناخته می‌شود؛ دستورهای خانگی آن متفاوت‌اند.", en: "Mirza ghasemi is an eggplant and tomato dish associated with Gilan; home recipes differ." },
    prepMinutes: 20, cookMinutes: 40, tags: ["vegetarian", "main"],
    ingredients: [
      ingredient("eggplant", "بادمجان", "eggplant", 700, "گرم", "g"),
      ingredient("tomatoes", "گوجه‌فرنگی", "tomatoes", 400, "گرم", "g"),
      ingredient("eggs", "تخم‌مرغ", "eggs", 3, "عدد", "items"),
      ingredient("garlic", "سیر", "garlic", 4, "حبه", "cloves"),
      ingredient("oil", "روغن", "oil", 2, "قاشق غذاخوری", "tbsp")
    ],
    steps: [
      { fa: "بادمجان‌ها را کبابی کن، پوست بگیر و خرد کن.", en: "Roast the eggplants, peel them, and chop the flesh." },
      { fa: "سیر و گوجه را در تابه بپز تا گوجه نرم شود، سپس بادمجان را اضافه کن.", en: "Cook the garlic and tomatoes until soft, then add the eggplant." },
      { fa: "تخم‌مرغ‌ها را اضافه کن و هم بزن تا کاملاً بپزند.", en: "Add the eggs and stir until fully cooked." }
    ],
    needsVerification: true
  },
  {
    id: "sholeh-zard", name: { fa: "شله‌زرد", en: "Sholeh Zard" },
    region: { id: "khorasan", fa: "خراسان", en: "Khorasan" }, coordinates: [36.30, 59.60],
    historyNote: { fa: "شله‌زرد دسر برنجیِ زعفرانی است و معمولاً با دارچین یا مغزها تزیین می‌شود.", en: "Sholeh zard is a saffron rice pudding, often decorated with cinnamon or nuts." },
    prepMinutes: 20, cookMinutes: 100, tags: ["vegetarian", "dessert", "festive"],
    ingredients: [
      ingredient("rice", "برنج نیم‌دانه", "short-grain rice", 250, "گرم", "g"),
      ingredient("sugar", "شکر", "sugar", 350, "گرم", "g"),
      ingredient("water", "آب", "water", 1800, "میلی‌لیتر", "ml"),
      ingredient("saffron", "زعفران دم‌کرده", "brewed saffron", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("rosewater", "گلاب", "rose water", 80, "میلی‌لیتر", "ml")
    ],
    steps: [
      { fa: "برنج شسته‌شده را با آب بپز تا دانه‌ها باز و نرم شوند.", en: "Cook the rinsed rice with water until the grains open and soften." },
      { fa: "شکر و زعفران را اضافه کن و آرام هم بزن.", en: "Add sugar and saffron, stirring gently." },
      { fa: "گلاب را نزدیک پایان پخت بیفزا و پس از غلیظ‌شدن در ظرف بریز.", en: "Add rose water near the end, then serve once thickened." }
    ],
    needsVerification: true
  },
  {
    id: "gaz", name: { fa: "گز", en: "Gaz" },
    region: { id: "isfahan", fa: "اصفهان", en: "Isfahan" }, coordinates: [32.65, 51.67],
    historyNote: { fa: "گز شیرینی‌ای است که به اصفهان پیوند خورده و در گونه‌های مختلف با مغزها تهیه می‌شود.", en: "Gaz is a sweet associated with Isfahan and is made in different versions with nuts." },
    prepMinutes: 35, cookMinutes: 25, tags: ["vegetarian", "dessert", "festive"],
    ingredients: [
      ingredient("sugar", "شکر", "sugar", 250, "گرم", "g"),
      ingredient("honey", "عسل", "honey", 100, "گرم", "g"),
      ingredient("egg-whites", "سفیدهٔ تخم‌مرغ", "egg whites", 2, "عدد", "items"),
      ingredient("pistachios", "پستهٔ خردشده", "chopped pistachios", 120, "گرم", "g"),
      ingredient("water", "آب", "water", 80, "میلی‌لیتر", "ml")
    ],
    steps: [
      { fa: "شکر، عسل و آب را در قابلمه گرم کن تا به شربتی غلیظ تبدیل شود.", en: "Warm the sugar, honey, and water until they form a thick syrup." },
      { fa: "سفیده‌ها را بزن و شربت گرم را کم‌کم اضافه کن.", en: "Whisk the egg whites and gradually add the warm syrup." },
      { fa: "پسته را مخلوط کن و پس از خنک‌شدن به قطعات کوچک برش بزن.", en: "Fold in the pistachios; once cool, cut into small pieces." }
    ],
    needsVerification: true
  },
  {
    id: "dizi", name: { fa: "دیزی", en: "Dizi" },
    region: { id: "tabriz", fa: "تبریز", en: "Tabriz" }, coordinates: [38.08, 46.29],
    historyNote: { fa: "دیزی نامی برای خوراک گوشت و حبوباتِ آرام‌پز است؛ مواد و روش سرو در نسخه‌های محلی تفاوت دارد.", en: "Dizi refers to a slow-cooked meat and legume dish; ingredients and serving styles vary." },
    prepMinutes: 25, cookMinutes: 180, tags: ["main"],
    ingredients: [
      ingredient("lamb", "گوشت گوسفند", "lamb", 500, "گرم", "g"),
      ingredient("chickpeas", "نخود", "chickpeas", 180, "گرم", "g"),
      ingredient("beans", "لوبیا سفید", "white beans", 120, "گرم", "g"),
      ingredient("potato", "سیب‌زمینی", "potato", 2, "عدد", "items"),
      ingredient("tomatoes", "گوجه‌فرنگی", "tomatoes", 2, "عدد", "items")
    ],
    steps: [
      { fa: "حبوبات خیس‌خورده، گوشت و آب را در قابلمه بریز و آرام بپز.", en: "Put soaked legumes, meat, and water in a pot and simmer slowly." },
      { fa: "پس از نرم‌شدن گوشت، سیب‌زمینی و گوجه را اضافه کن.", en: "Once the meat softens, add the potato and tomatoes." },
      { fa: "پس از پخت کامل، آب خوراک را جدا سرو کن و مواد جامد را بکوب یا یک‌جا نگه دار.", en: "When fully cooked, serve the broth separately and mash or keep the solids whole." }
    ],
    needsVerification: true
  }
];
