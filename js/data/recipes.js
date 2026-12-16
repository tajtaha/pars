/**
 * Recipe content, ingredients, steps, and regional metadata.
 */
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
    tips: [
      { fa: "خیساندن حبوبات از شب پیش، زمان پخت را کوتاه می‌کند.", en: "Soaking the legumes overnight shortens the cooking time." },
      { fa: "نمک را نزدیک پایان اضافه کن تا گوشت نرم بماند.", en: "Add salt near the end so the meat stays tender." }
    ]
  },
  {
    id: "khoresh-bademjan", name: { fa: "خورش بادمجان", en: "Khoresh Bademjan" },
    region: { id: "iran", fa: "سراسر ایران", en: "Across Iran" }, coordinates: [32, 53],
    historyNote: { fa: "خورش بادمجان در بسیاری از شهرهای ایران پخته می‌شود و ترکیب آن با گوشت، گوجه، لیموعمانی یا آلو تفاوت دارد.", en: "Khoresh bademjan is cooked in many Iranian cities, with variations using meat, tomato, dried lime, or plum." },
    prepMinutes: 30, cookMinutes: 60, tags: ["main"],
    ingredients: [
      ingredient("beef", "گوشت خورشتی", "stewing beef", 500, "گرم", "g"),
      ingredient("eggplant", "بادمجان", "eggplant", 700, "گرم", "g"),
      ingredient("onion", "پیاز", "onion", 2, "عدد", "items"),
      ingredient("tomatoes", "گوجه‌فرنگی", "tomatoes", 3, "عدد", "items"),
      ingredient("paste", "رب گوجه‌فرنگی", "tomato paste", 2, "قاشق غذاخوری", "tbsp"),
      ingredient("dried-lime", "لیموعمانی", "dried lime", 2, "عدد", "items"),
      ingredient("turmeric", "زردچوبه", "turmeric", 1, "قاشق چای‌خوری", "tsp")
    ],
    steps: [
      { fa: "بادمجان‌ها را پوست بگیر، نمک بزن و کنار بگذار تا آب اضافی‌شان گرفته شود.", en: "Peel the eggplants, salt them, and set aside to release excess water." },
      { fa: "پیاز را تفت بده، گوشت و زردچوبه را اضافه کن و تا تغییر رنگ بپز.", en: "Soften the onion, add the meat and turmeric, and cook until the meat changes color." },
      { fa: "رب گوجه، گوجه‌های خردشده و کمی آب را اضافه کن و آرام بپز.", en: "Add the tomato paste, chopped tomatoes, and a little water; simmer gently." },
      { fa: "بادمجان‌ها را سرخ کن، به خورش اضافه کن و لیموعمانی را بیفزا.", en: "Fry the eggplants, add them to the stew, and tuck in the dried limes." },
      { fa: "با حرارت کم بپز تا گوشت و بادمجان نرم شوند و خورش جا بیفتد.", en: "Cook on low heat until the meat and eggplant are tender and the stew thickens." }
    ],
    tips: [
      { fa: "بادمجان را نزدیک پایان اضافه کن تا شکل خود را از دست ندهد.", en: "Add the eggplant near the end so it keeps its shape." },
      { fa: "اگر خورش ترش دوست داری، آب لیمو یا آلو را کم‌کم اضافه کن.", en: "For a sharper stew, add lemon juice or plum gradually." }
    ]
  },
  {
    id: "zereshk-polo", name: { fa: "زرشک‌پلو", en: "Zereshk Polo" },
    region: { id: "tehran", fa: "تهران", en: "Tehran" }, coordinates: [35.69, 51.39],
    historyNote: { fa: "زرشک‌پلو از پلوهای مناسبتی است و معمولاً با مرغ، زعفران و زرشک تفت‌داده سرو می‌شود.", en: "Zereshk polo is a festive rice dish, usually served with chicken, saffron, and sautéed barberries." },
    prepMinutes: 25, cookMinutes: 70, tags: ["main", "festive"],
    ingredients: [
      ingredient("rice", "برنج", "rice", 400, "گرم", "g"),
      ingredient("chicken", "مرغ", "chicken", 700, "گرم", "g"),
      ingredient("barberries", "زرشک", "barberries", 100, "گرم", "g"),
      ingredient("sugar", "شکر", "sugar", 2, "قاشق غذاخوری", "tbsp"),
      ingredient("saffron", "زعفران دم‌کرده", "brewed saffron", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("butter", "کره", "butter", 40, "گرم", "g"),
      ingredient("onion", "پیاز", "onion", 1, "عدد", "item")
    ],
    steps: [
      { fa: "مرغ را با پیاز، زعفران و کمی آب بپز تا نرم شود.", en: "Cook the chicken with onion, saffron, and a little water until tender." },
      { fa: "برنج را بشوی، در آب نمک نیم‌پز کن و آبکش کن.", en: "Rinse the rice, par-cook it in salted water, and drain." },
      { fa: "زرشک را بشوی و با کره و شکر چند دقیقه آرام تفت بده.", en: "Rinse the barberries and sauté them briefly with butter and sugar." },
      { fa: "برنج را لایه‌لایه با زعفران و کمی کره دم کن.", en: "Layer the rice with saffron and a little butter, then steam." },
      { fa: "پلو را با مرغ و زرشک سرو کن.", en: "Serve the rice with the chicken and barberries." }
    ],
    tips: [
      { fa: "زرشک را زیاد تفت نده؛ سریع می‌سوزد.", en: "Do not overcook the barberries; they burn quickly." },
      { fa: "برای ته‌دیگ، کف قابلمه را با نان یا برنج زعفرانی بپوشان.", en: "For tahdig, line the pot with bread or saffron rice." }
    ]
  },
  {
    id: "baghali-polo", name: { fa: "باقالی‌پلو", en: "Baghali Polo" },
    region: { id: "gilan", fa: "گیلان", en: "Gilan" }, coordinates: [37.28, 49.58],
    historyNote: { fa: "باقالی‌پلو با باقالی، شوید و برنج تهیه می‌شود و در نواحی شمالی و سفره‌های مناسبتی جایگاه دارد.", en: "Baghali polo combines fava beans, dill, and rice and is associated with northern Iran and festive tables." },
    prepMinutes: 30, cookMinutes: 80, tags: ["main"],
    ingredients: [
      ingredient("rice", "برنج", "rice", 400, "گرم", "g"),
      ingredient("fava", "باقالی", "fava beans", 300, "گرم", "g"),
      ingredient("dill", "شوید خشک", "dried dill", 60, "گرم", "g"),
      ingredient("lamb", "گوشت گوسفند", "lamb", 500, "گرم", "g"),
      ingredient("onion", "پیاز", "onion", 1, "عدد", "item"),
      ingredient("saffron", "زعفران دم‌کرده", "brewed saffron", 2, "قاشق غذاخوری", "tbsp"),
      ingredient("butter", "کره", "butter", 40, "گرم", "g")
    ],
    steps: [
      { fa: "گوشت را با پیاز و زعفران بپز تا نرم شود.", en: "Cook the lamb with onion and saffron until tender." },
      { fa: "باقالی را جدا بپز و شوید را کمی تفت بده.", en: "Cook the fava beans separately and briefly sauté the dill." },
      { fa: "برنج را نیم‌پز و آبکش کن.", en: "Par-cook and drain the rice." },
      { fa: "برنج، باقالی و شوید را لایه کن و با کره دم بگذار.", en: "Layer the rice, favas, and dill, then steam with butter." },
      { fa: "با گوشت و کمی زعفران سرو کن.", en: "Serve with the lamb and a little saffron rice." }
    ],
    tips: [
      { fa: "باقالی‌های پوست‌گرفته بافت نرم‌تری به پلو می‌دهند.", en: "Peeled fava beans give the rice a softer texture." },
      { fa: "شوید را زیاد تفت نده تا عطرش بماند.", en: "Sauté the dill only briefly to keep its aroma." }
    ]
  },
  {
    id: "kashk-bademjan", name: { fa: "کشک بادمجان", en: "Kashk Bademjan" },
    region: { id: "isfahan", fa: "اصفهان", en: "Isfahan" }, coordinates: [32.65, 51.67],
    historyNote: { fa: "کشک بادمجان پیش‌غذایی با بادمجان، کشک، نعناع داغ و گردوست و در بسیاری از شهرها پخته می‌شود.", en: "Kashk bademjan is a starter of aubergine, kashk, fried mint, and walnuts, made in many Iranian cities." },
    prepMinutes: 25, cookMinutes: 45, tags: ["vegetarian", "side"],
    ingredients: [
      ingredient("eggplant", "بادمجان", "eggplant", 800, "گرم", "g"),
      ingredient("kashk", "کشک", "kashk", 150, "گرم", "g"),
      ingredient("onion", "پیاز", "onion", 2, "عدد", "items"),
      ingredient("garlic", "سیر", "garlic", 3, "حبه", "cloves"),
      ingredient("mint", "نعناع خشک", "dried mint", 15, "گرم", "g"),
      ingredient("walnuts", "گردوی خردشده", "chopped walnuts", 50, "گرم", "g"),
      ingredient("turmeric", "زردچوبه", "turmeric", 1, "قاشق چای‌خوری", "tsp")
    ],
    steps: [
      { fa: "بادمجان‌ها را پوست بگیر، نمک بزن و پس از گرفتن آب، سرخ کن.", en: "Peel and salt the eggplants, drain them, then fry until golden." },
      { fa: "پیاز و سیر را تفت بده و زردچوبه را اضافه کن.", en: "Sauté the onion and garlic, then add turmeric." },
      { fa: "بادمجان را با پیاز مخلوط کن و با کمی آب بپز تا نرم شود.", en: "Mix the eggplant with the onion and cook with a little water until soft." },
      { fa: "کشک را کم‌کم اضافه کن و هم بزن.", en: "Stir in the kashk gradually." },
      { fa: "نعناع را در روغن داغ تفت بده و همراه گردو روی کشک بادمجان بریز.", en: "Fry the mint in hot oil and pour it over the dish with the walnuts." }
    ],
    tips: [
      { fa: "کشک شور است؛ نمک را با احتیاط اضافه کن.", en: "Kashk is salty, so season carefully." },
      { fa: "نعناع داغ را درست پیش از سرو آماده کن.", en: "Prepare the fried mint just before serving." }
    ]
  },
  {
    id: "kuku-sabzi", name: { fa: "کوکو سبزی", en: "Kuku Sabzi" },
    region: { id: "iran", fa: "سراسر ایران", en: "Across Iran" }, coordinates: [32, 53],
    historyNote: { fa: "کوکو سبزی خوراکی از تخم‌مرغ و سبزی‌های معطر است و در نوروز و سفر‌های خانوادگی بسیار پخته می‌شود.", en: "Kuku sabzi is an herbed egg dish commonly made for Nowruz and family trips." },
    prepMinutes: 20, cookMinutes: 30, tags: ["vegetarian", "side", "festive"],
    ingredients: [
      ingredient("eggs", "تخم‌مرغ", "eggs", 6, "عدد", "items"),
      ingredient("herbs", "سبزی خردشده", "chopped herbs", 400, "گرم", "g"),
      ingredient("flour", "آرد", "flour", 2, "قاشق غذاخوری", "tbsp"),
      ingredient("turmeric", "زردچوبه", "turmeric", 1, "قاشق چای‌خوری", "tsp"),
      ingredient("oil", "روغن", "oil", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("walnuts", "گردو", "walnuts", 40, "گرم", "g")
    ],
    steps: [
      { fa: "سبزی‌ها را خوب بشوی، خشک کن و ریز خرد کن.", en: "Wash and dry the herbs, then chop them finely." },
      { fa: "تخم‌مرغ‌ها را با آرد، زردچوبه و نمک مخلوط کن.", en: "Whisk the eggs with flour, turmeric, and salt." },
      { fa: "سبزی و گردو را اضافه کن و مخلوط کن.", en: "Fold in the herbs and walnuts." },
      { fa: "مخلوط را در تابهٔ روغن‌داغ بریز و با حرارت کم بپز.", en: "Pour the mixture into a hot oiled pan and cook on low heat." },
      { fa: "پس از گرفتن زیر، کوکو را برگردان تا طرف دیگر هم بپزد.", en: "Once the base sets, flip the kuku to cook the other side." }
    ],
    tips: [
      { fa: "سبزی را کاملاً خشک کن تا کوکو خمیری نشود.", en: "Dry the herbs well so the kuku does not become soggy." },
      { fa: "برای برش تمیز، کوکو را چند دقیقه کنار بگذار تا کمی خنک شود.", en: "Let the kuku rest briefly for cleaner slices." }
    ]
  },
  {
    id: "kotlet", name: { fa: "کتلت", en: "Kotlet" },
    region: { id: "tehran", fa: "تهران", en: "Tehran" }, coordinates: [35.69, 51.39],
    historyNote: { fa: "کتلت گوشت و سیب‌زمینی از خوراک‌های خانگی شناخته‌شده است و در شکل و ادویهٔ آن میان خانواده‌ها تفاوت وجود دارد.", en: "Meat and potato kotlet is a well-known home dish, with family variations in shape and seasoning." },
    prepMinutes: 30, cookMinutes: 25, tags: ["main"],
    ingredients: [
      ingredient("beef", "گوشت چرخ‌کرده", "ground beef", 500, "گرم", "g"),
      ingredient("potato", "سیب‌زمینی پخته", "cooked potato", 3, "عدد", "items"),
      ingredient("eggs", "تخم‌مرغ", "eggs", 2, "عدد", "items"),
      ingredient("onion", "پیاز", "onion", 1, "عدد", "item"),
      ingredient("flour", "آرد سوخاری", "breadcrumbs", 60, "گرم", "g"),
      ingredient("turmeric", "زردچوبه", "turmeric", 1, "قاشق چای‌خوری", "tsp")
    ],
    steps: [
      { fa: "سیب‌زمینی را بپز و رنده کن.", en: "Cook and grate the potatoes." },
      { fa: "گوشت، سیب‌زمینی، پیاز رنده‌شده، تخم‌مرغ و ادویه را مخلوط کن.", en: "Mix the meat, potato, grated onion, egg, and spices." },
      { fa: "از مخلوط گلوله‌هایی بساز، پهن کن و در آرد سوخاری بغلطان.", en: "Shape the mixture into patties and coat them with breadcrumbs." },
      { fa: "در روغن با حرارت متوسط سرخ کن تا دو طرف طلایی شود.", en: "Fry over medium heat until golden on both sides." }
    ],
    tips: [
      { fa: "اگر مخلوط شل است، کمی آرد سوخاری اضافه کن.", en: "If the mixture is loose, add a little more breadcrumb." },
      { fa: "کتلت را همراه نان، سبزی و گوجه سرو کن.", en: "Serve with bread, herbs, and tomato." }
    ]
  },
  {
    id: "tahchin", name: { fa: "ته‌چین", en: "Tahchin" },
    region: { id: "isfahan", fa: "اصفهان", en: "Isfahan" }, coordinates: [32.65, 51.67],
    historyNote: { fa: "ته‌چین پلوی قالبی با ماست، زعفران و مرغ است و در سفره‌های مهمانی جایگاه دارد.", en: "Tahchin is a molded rice cake with yogurt, saffron, and chicken, often served at gatherings." },
    prepMinutes: 35, cookMinutes: 80, tags: ["main", "festive"],
    ingredients: [
      ingredient("rice", "برنج", "rice", 400, "گرم", "g"),
      ingredient("yogurt", "ماست", "plain yogurt", 250, "گرم", "g"),
      ingredient("eggs", "زردهٔ تخم‌مرغ", "egg yolks", 2, "عدد", "items"),
      ingredient("saffron", "زعفران دم‌کرده", "brewed saffron", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("chicken", "مرغ پخته", "cooked chicken", 500, "گرم", "g"),
      ingredient("butter", "کره", "butter", 50, "گرم", "g"),
      ingredient("barberries", "زرشک", "barberries", 50, "گرم", "g")
    ],
    steps: [
      { fa: "برنج را نیم‌پز و آبکش کن.", en: "Par-cook and drain the rice." },
      { fa: "ماست، زرده‌ها، زعفران و کمی نمک را مخلوط کن.", en: "Mix the yogurt, yolks, saffron, and a little salt." },
      { fa: "نیمی از برنج را با مخلوط ماست ترکیب کن.", en: "Fold half the rice into the yogurt mixture." },
      { fa: "کف قابلمه را چرب کن، مخلوط را بریز، مرغ را لایه کن و بقیهٔ برنج را روی آن بگذار.", en: "Grease the pot, spread the mixture, layer the chicken, and top with the remaining rice." },
      { fa: "با حرارت کم و پارچه‌ای روی در قابلمه دم بگذار تا ته‌چین قالبی شود.", en: "Steam on low heat with a cloth under the lid until the tahchin sets." }
    ],
    tips: [
      { fa: "برای ته‌چین بلندتر، قابلمهٔ باریک‌تر انتخاب کن.", en: "Use a narrower pot for a taller tahchin." },
      { fa: "پس از پخت، چند دقیقه صبر کن و سپس قابلمه را برگردان.", en: "After cooking, wait a few minutes before unmolding." }
    ]
  },
  {
    id: "halva", name: { fa: "حلوا", en: "Halva" },
    region: { id: "fars", fa: "فارس", en: "Fars" }, coordinates: [29.6, 52.5],
    historyNote: { fa: "حلوا با آرد، روغن و شربت زعفران تهیه می‌شود و در مناسبت‌های خانوادگی و آیین‌های سوگواری سرو می‌شود.", en: "Halva is made with flour, fat, and saffron syrup and is served at family occasions and memorial gatherings." },
    prepMinutes: 15, cookMinutes: 40, tags: ["vegetarian", "dessert", "festive"],
    ingredients: [
      ingredient("flour", "آرد", "flour", 250, "گرم", "g"),
      ingredient("butter", "کره یا روغن", "butter or oil", 150, "گرم", "g"),
      ingredient("sugar", "شکر", "sugar", 250, "گرم", "g"),
      ingredient("water", "آب", "water", 300, "میلی‌لیتر", "ml"),
      ingredient("saffron", "زعفران دم‌کرده", "brewed saffron", 2, "قاشق غذاخوری", "tbsp"),
      ingredient("rosewater", "گلاب", "rose water", 2, "قاشق غذاخوری", "tbsp"),
      ingredient("pistachios", "پسته", "pistachios", 40, "گرم", "g")
    ],
    steps: [
      { fa: "شکر، آب، زعفران و گلاب را بجوشان تا شربت شود.", en: "Boil the sugar, water, saffron, and rose water into a syrup." },
      { fa: "آرد را با کره یا روغن آرام تفت بده تا بوی خامی برود.", en: "Cook the flour gently in butter or oil until the raw smell disappears." },
      { fa: "شربت را کم‌کم به آرد اضافه کن و مرتب هم بزن.", en: "Add the syrup gradually to the flour, stirring constantly." },
      { fa: "هم بزن تا حلوا جمع شود و از دیوارهٔ قابلمه جدا شود.", en: "Stir until the halva comes together and pulls away from the pot." },
      { fa: "در ظرف بریز، صاف کن و با پسته تزیین کن.", en: "Transfer to a dish, smooth the top, and decorate with pistachios." }
    ],
    tips: [
      { fa: "شربت را گرم و آرد را داغ ترکیب کن تا حلوا یکدست شود.", en: "Combine hot syrup with hot flour for a smooth halva." },
      { fa: "حرارت را کم نگه دار تا آرد نسوزد.", en: "Keep the heat low so the flour does not burn." }
    ]
  },
  {
    id: "bastani", name: { fa: "بستنی سنتی", en: "Bastani Sonnati" },
    region: { id: "tehran", fa: "تهران", en: "Tehran" }, coordinates: [35.69, 51.39],
    historyNote: { fa: "بستنی سنتی ایرانی با زعفران، گلاب و خلال پسته تهیه می‌شود و در تهران با نام بستنی اکبر مشتی نیز شناخته می‌شود.", en: "Iranian bastani is flavoured with saffron, rose water, and pistachio and is known in Tehran as Akbar Mashti ice cream." },
    prepMinutes: 20, cookMinutes: 20, tags: ["vegetarian", "dessert", "festive"],
    ingredients: [
      ingredient("milk", "شیر", "milk", 1000, "میلی‌لیتر", "ml"),
      ingredient("cream", "خامه", "cream", 300, "میلی‌لیتر", "ml"),
      ingredient("sugar", "شکر", "sugar", 200, "گرم", "g"),
      ingredient("saffron", "زعفران دم‌کرده", "brewed saffron", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("rosewater", "گلاب", "rose water", 2, "قاشق غذاخوری", "tbsp"),
      ingredient("salep", "پودر ثعلب", "salep powder", 1, "قاشق غذاخوری", "tbsp"),
      ingredient("pistachios", "پستهٔ خردشده", "chopped pistachios", 50, "گرم", "g")
    ],
    steps: [
      { fa: "شیر، شکر و ثعلب را مخلوط کن و آرام گرم کن.", en: "Mix the milk, sugar, and salep and warm gently." },
      { fa: "زعفران و گلاب را اضافه کن و هم بزن تا غلیظ شود.", en: "Add the saffron and rose water, stirring until thickened." },
      { fa: "خامه را اضافه کن و مخلوط را خنک کن.", en: "Stir in the cream and cool the mixture." },
      { fa: "در ظرف بریز و در فریزر بگذار؛ هر نیم ساعت هم بزن تا بستنی یکدست شود.", en: "Freeze in a container, stirring every half hour for a smooth texture." },
      { fa: "پیش از سرو، پسته بپاش.", en: "Sprinkle with pistachios before serving." }
    ],
    tips: [
      { fa: "ثعلب به بافت کشسانی بستنی کمک می‌کند؛ مقدار زیاد آن بافت را سفت می‌کند.", en: "Salep gives the ice cream its elastic texture; too much makes it stiff." },
      { fa: "برای سرو، بستنی را چند دقیقه از فریزر بیرون بگذار.", en: "Let the ice cream sit outside the freezer for a few minutes before serving." }
    ]
  },
  {
    id: "faloodeh", name: { fa: "فالوده", en: "Faloodeh" },
    region: { id: "fars", fa: "فارس", en: "Fars" }, coordinates: [29.6, 52.5],
    historyNote: { fa: "فالوده دسری سرد با رشته‌های نشاسته، شربت و گلاب است و به شیراز پیوند دارد.", en: "Faloodeh is a cold dessert of starch noodles, syrup, and rose water associated with Shiraz." },
    prepMinutes: 25, cookMinutes: 15, tags: ["vegetarian", "dessert"],
    ingredients: [
      ingredient("noodles", "رشتهٔ فالوده", "faloodeh noodles", 150, "گرم", "g"),
      ingredient("sugar", "شکر", "sugar", 250, "گرم", "g"),
      ingredient("water", "آب", "water", 600, "میلی‌لیتر", "ml"),
      ingredient("rosewater", "گلاب", "rose water", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("lime", "آب لیمو", "lime juice", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("ice", "یخ خردشده", "crushed ice", 300, "گرم", "g")
    ],
    steps: [
      { fa: "رشته‌ها را در آب جوش نرم کن و آبکش کن.", en: "Soften the noodles in boiling water and drain." },
      { fa: "شکر و آب را بجوشان و پس از خنک‌شدن گلاب و آب لیمو را اضافه کن.", en: "Boil the sugar and water, then cool and add rose water and lime juice." },
      { fa: "رشته‌ها را در شربت بریز و در یخچال خنک کن.", en: "Add the noodles to the syrup and chill." },
      { fa: "پیش از سرو، یخ خردشده و کمی آب لیمو اضافه کن.", en: "Before serving, add crushed ice and a little lime juice." }
    ],
    tips: [
      { fa: "شربت را زیاد شیرین نکن؛ یخ طعم را رقیق می‌کند.", en: "Do not over-sweeten the syrup; the ice dilutes it." },
      { fa: "فالوده را در ظرف سرد و تا زمان سرو در یخچال نگه دار.", en: "Keep faloodeh in a cold container in the fridge until serving." }
    ]
  },
  {
    id: "sangak", name: { fa: "نان سنگک", en: "Sangak" },
    region: { id: "tehran", fa: "تهران", en: "Tehran" }, coordinates: [35.69, 51.39],
    historyNote: { fa: "سنگک نانی تخت است که به‌طور سنتی روی بستر سنگریزه‌های داغ پخته می‌شود؛ دستور زیر نسخهٔ خانگی با سطح داغ است، نه پخت سنتی.", en: "Sangak is a flatbread traditionally baked on hot pebbles; the recipe below is a home adaptation on a hot surface, not the traditional method." },
    prepMinutes: 20, cookMinutes: 15, tags: ["vegetarian", "bread"],
    ingredients: [
      ingredient("flour", "آرد گندم", "wheat flour", 500, "گرم", "g"),
      ingredient("water", "آب", "water", 330, "میلی‌لیتر", "ml"),
      ingredient("yeast", "مایهٔ خمیر", "yeast", 7, "گرم", "g"),
      ingredient("salt", "نمک", "salt", 10, "گرم", "g"),
      ingredient("sesame", "کنجد", "sesame", 20, "گرم", "g")
    ],
    steps: [
      { fa: "مایه را در آب ولرم حل کن، آرد و نمک را اضافه کن و خمیر نرم بساز.", en: "Dissolve the yeast in warm water, add flour and salt, and make a soft dough." },
      { fa: "خمیر را بپوشان و بگذار ور بیاید.", en: "Cover the dough and let it rise." },
      { fa: "خمیر را پهن کن و کنجد بپاش.", en: "Stretch the dough and sprinkle with sesame." },
      { fa: "سطح داغ (سنگ پیتزا یا تابهٔ چدنی) را آماده کن و نان را روی آن بپز.", en: "Heat a baking stone or cast-iron pan and bake the bread on it." }
    ],
    tips: [
      { fa: "سطح پخت باید کاملاً داغ باشد تا نان پف کند.", en: "The baking surface must be very hot for the bread to puff." },
      { fa: "این نسخهٔ خانگی جای پخت سنتی روی سنگریزه را نمی‌گیرد.", en: "This home version does not replace traditional pebble baking." }
    ]
  },
  {
    id: "barbari", name: { fa: "نان بربری", en: "Barbari" },
    region: { id: "iran", fa: "سراسر ایران", en: "Across Iran" }, coordinates: [32, 53],
    historyNote: { fa: "بربری نانی پهن با روکش آردی و کنجد است و در نانوایی‌های ایران پخته می‌شود.", en: "Barbari is a flatbread with a flour glaze and sesame, baked in Iranian bakeries." },
    prepMinutes: 25, cookMinutes: 20, tags: ["vegetarian", "bread"],
    ingredients: [
      ingredient("flour", "آرد", "flour", 500, "گرم", "g"),
      ingredient("water", "آب", "water", 320, "میلی‌لیتر", "ml"),
      ingredient("yeast", "مایهٔ خمیر", "yeast", 5, "گرم", "g"),
      ingredient("sugar", "شکر", "sugar", 5, "گرم", "g"),
      ingredient("salt", "نمک", "salt", 8, "گرم", "g"),
      ingredient("sesame", "کنجد", "sesame", 20, "گرم", "g")
    ],
    steps: [
      { fa: "مایه و شکر را در آب ولرم حل کن و کمی صبر کن.", en: "Dissolve the yeast and sugar in warm water and let it activate." },
      { fa: "آرد و نمک را اضافه کن و خمیر نسبتاً نرم بساز.", en: "Add the flour and salt and make a fairly soft dough." },
      { fa: "خمیر را ور بیاور، سپس پهن کن و رویش شیار بینداز.", en: "Let the dough rise, then stretch it and score the top." },
      { fa: "روکش آرد و آب را روی نان بکش، کنجد بپاش و در فر داغ بپز.", en: "Brush with a flour-and-water glaze, sprinkle with sesame, and bake in a hot oven." }
    ],
    tips: [
      { fa: "فر و سطح پخت را از پیش خوب داغ کن.", en: "Preheat the oven and baking surface thoroughly." },
      { fa: "شیارها را یکنواخت بزن تا نان یکسان پهن شود.", en: "Score evenly so the bread expands uniformly." }
    ]
  },
  {
    id: "koloocheh", name: { fa: "کلوچه", en: "Koloocheh" },
    region: { id: "gilan", fa: "گیلان", en: "Gilan" }, coordinates: [37.22, 49.31],
    historyNote: { fa: "کلوچه در شهرهایی مانند فومن و لاهیجان پخته می‌شود و با مغز گردو، خرما یا مربا تهیه می‌شود.", en: "Koloocheh is made in cities such as Fuman and Lahijan, filled with walnut, date, or jam." },
    prepMinutes: 35, cookMinutes: 20, tags: ["vegetarian", "dessert", "festive"],
    ingredients: [
      ingredient("flour", "آرد", "flour", 500, "گرم", "g"),
      ingredient("butter", "کره", "butter", 200, "گرم", "g"),
      ingredient("sugar", "شکر", "sugar", 150, "گرم", "g"),
      ingredient("eggs", "تخم‌مرغ", "eggs", 2, "عدد", "items"),
      ingredient("milk", "شیر", "milk", 80, "میلی‌لیتر", "ml"),
      ingredient("cardamom", "هل", "cardamom", 1, "قاشق چای‌خوری", "tsp"),
      ingredient("walnuts", "مغز گردو", "walnut filling", 150, "گرم", "g")
    ],
    steps: [
      { fa: "کره و شکر را بزن تا نرم شود، تخم‌مرغ و شیر را اضافه کن.", en: "Cream the butter and sugar, then add the eggs and milk." },
      { fa: "آرد و هل را کم‌کم اضافه کن تا خمیر نرمی بسازی.", en: "Add the flour and cardamom gradually to make a soft dough." },
      { fa: "گردو را با کمی شکر مخلوط کن و به‌عنوان مغز استفاده کن.", en: "Mix the walnuts with a little sugar for the filling." },
      { fa: "از خمیر گلوله بساز، مغز بگذار، گرد کن و با قالب نقش بزن.", en: "Form dough balls, add the filling, round them, and stamp a pattern." },
      { fa: "در فر با حرارت متوسط بپز تا زیر آن طلایی شود.", en: "Bake at medium heat until the bases are golden." }
    ],
    tips: [
      { fa: "خمیر را زیاد ورز نده تا کلوچه سفت نشود.", en: "Do not overwork the dough or the cookies will be tough." },
      { fa: "قالب نقش‌دار را کمی آرد بزن تا خمیر نچسبد.", en: "Flour the patterned stamp so the dough does not stick." }
    ]
  },
  {
    id: "kabab-koobideh", name: { fa: "کباب کوبیده", en: "Kabab Koobideh" },
    region: { id: "iran", fa: "سراسر ایران", en: "Across Iran" }, coordinates: [32, 53],
    historyNote: { fa: "کباب کوبیده از گوشت چرخ‌کرده و پیاز تهیه می‌شود و در کبابی‌های ایران به‌صورت سیخ‌کشیده روی آتش پخته می‌شود.", en: "Kabab koobideh is made from ground meat and onion, skewered and grilled over fire in Iranian kebab shops." },
    prepMinutes: 30, cookMinutes: 15, tags: ["main"],
    ingredients: [
      ingredient("lamb", "گوشت چرخ‌کرده", "ground lamb or beef", 700, "گرم", "g"),
      ingredient("onion", "پیاز", "onion", 2, "عدد", "items"),
      ingredient("turmeric", "زردچوبه", "turmeric", 1, "قاشق چای‌خوری", "tsp"),
      ingredient("sumac", "سماق", "sumac", 1, "قاشق غذاخوری", "tbsp"),
      ingredient("salt", "نمک", "salt", 1, "قاشق چای‌خوری", "tsp"),
      ingredient("pepper", "فلفل", "pepper", 1, "قاشق چای‌خوری", "tsp")
    ],
    steps: [
      { fa: "پیازها را رنده کن و آبشان را بگیر.", en: "Grate the onions and squeeze out their juice." },
      { fa: "گوشت، پیاز، ادویه و نمک را خوب ورز بده.", en: "Knead the meat, onion, spices, and salt thoroughly." },
      { fa: "مخلوط را در یخچال بگذار تا خودش را بگیرد.", en: "Rest the mixture in the fridge so it binds." },
      { fa: "گوشت را به سیخ بکش و روی حرارت مستقیم بپز.", en: "Thread the meat onto skewers and grill over direct heat." },
      { fa: "با برنج، گوجهٔ کبابی و سماق سرو کن.", en: "Serve with rice, grilled tomato, and sumac." }
    ],
    tips: [
      { fa: "گوشت را زیاد چرخ نکن تا بافت کباب حفظ شود.", en: "Do not over-grind the meat; keep some texture." },
      { fa: "سیخ‌ها را پیش از گوشت کمی چرب کن.", en: "Oil the skewers lightly before adding the meat." }
    ]
  },
  {
    id: "jujeh-kabab", name: { fa: "جوجه‌کباب", en: "Jujeh Kabab" },
    region: { id: "iran", fa: "سراسر ایران", en: "Across Iran" }, coordinates: [32, 53],
    historyNote: { fa: "جوجه‌کباب از تکه‌های مرغ مرین‌شده در ماست، زعفران و آبلیمو تهیه می‌شود و همراه برنج سرو می‌شود.", en: "Jujeh kabab is made from chicken pieces marinated in yogurt, saffron, and lemon juice, served with rice." },
    prepMinutes: 25, cookMinutes: 25, tags: ["main"],
    ingredients: [
      ingredient("chicken", "مرغ", "chicken", 800, "گرم", "g"),
      ingredient("yogurt", "ماست", "plain yogurt", 200, "گرم", "g"),
      ingredient("lemon", "آب لیمو", "lemon juice", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("saffron", "زعفران دم‌کرده", "brewed saffron", 2, "قاشق غذاخوری", "tbsp"),
      ingredient("onion", "پیاز", "onion", 1, "عدد", "item"),
      ingredient("butter", "کره", "butter", 40, "گرم", "g")
    ],
    steps: [
      { fa: "مرغ را به تکه‌های یک‌اندازه خرد کن.", en: "Cut the chicken into even pieces." },
      { fa: "ماست، آبلیمو، زعفران و پیاز رنده‌شده را مخلوط کن و مرغ را در آن بخوابان.", en: "Mix the yogurt, lemon juice, saffron, and grated onion, then marinate the chicken." },
      { fa: "حداقل چند ساعت در یخچال بگذار.", en: "Marinate for at least a few hours in the fridge." },
      { fa: "مرغ را به سیخ بکش و روی آتش بپز.", en: "Skewer the chicken and grill over fire." },
      { fa: "در پایان کمی کرهٔ آب‌شده روی جوجه‌ها بزن.", en: "Brush the pieces with melted butter at the end." }
    ],
    tips: [
      { fa: "تکه‌های مرغ را یک‌اندازه ببر تا هم‌زمان بپزند.", en: "Cut the chicken evenly so the pieces cook together." },
      { fa: "مرغ را زیاد روی آتش نگه ندار تا خشک نشود.", en: "Do not leave the chicken too long over the fire or it will dry out." }
    ]
  },
  {
    id: "salad-shirazi", name: { fa: "سالاد شیرازی", en: "Salad Shirazi" },
    region: { id: "fars", fa: "فارس", en: "Fars" }, coordinates: [29.6, 52.5],
    historyNote: { fa: "سالاد شیرازی با خیار، گوجه، پیاز و آبلیمو تهیه می‌شود و به شیراز پیوند دارد.", en: "Shirazi salad is made with cucumber, tomato, onion, and lime juice and is associated with Shiraz." },
    prepMinutes: 15, cookMinutes: 0, tags: ["vegetarian", "side"],
    ingredients: [
      ingredient("cucumber", "خیار", "cucumber", 3, "عدد", "items"),
      ingredient("tomatoes", "گوجه‌فرنگی", "tomatoes", 3, "عدد", "items"),
      ingredient("onion", "پیاز", "onion", 1, "عدد", "item"),
      ingredient("lime", "آب لیمو", "lime juice", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("oil", "روغن زیتون", "olive oil", 2, "قاشق غذاخوری", "tbsp"),
      ingredient("mint", "نعناع خشک", "dried mint", 1, "قاشق چای‌خوری", "tsp")
    ],
    steps: [
      { fa: "خیار، گوجه و پیاز را ریز خرد کن.", en: "Dice the cucumber, tomato, and onion finely." },
      { fa: "آبلیمو، روغن زیتون، نعناع و نمک را مخلوط کن.", en: "Mix the lime juice, olive oil, mint, and salt." },
      { fa: "سبزی‌ها را با سس مخلوط کن و خنک سرو کن.", en: "Toss the vegetables with the dressing and serve chilled." }
    ],
    tips: [
      { fa: "برای جلوگیری از آب‌افتادن، سالاد را نزدیک سرو مخلوط کن.", en: "Toss the salad close to serving to keep it crisp." },
      { fa: "خیار را با پوست یا بی‌پوست، به دلخواه آماده کن.", en: "Use the cucumber peeled or unpeeled, as you prefer." }
    ]
  },
  {
    id: "doogh", name: { fa: "دوغ", en: "Doogh" },
    region: { id: "iran", fa: "سراسر ایران", en: "Across Iran" }, coordinates: [32, 53],
    historyNote: { fa: "دوغ نوشیدنی خنک بر پایهٔ ماست و آب است و در خانه‌ها با نعناع، نمک یا گاز تهیه می‌شود.", en: "Doogh is a cool yogurt-and-water drink, made at home with mint, salt, or sparkling water." },
    prepMinutes: 10, cookMinutes: 0, tags: ["vegetarian", "drink"],
    ingredients: [
      ingredient("yogurt", "ماست", "plain yogurt", 500, "گرم", "g"),
      ingredient("water", "آب سرد", "cold water", 500, "میلی‌لیتر", "ml"),
      ingredient("salt", "نمک", "salt", 0.5, "قاشق چای‌خوری", "tsp"),
      ingredient("mint", "نعناع خشک", "dried mint", 1, "قاشق چای‌خوری", "tsp"),
      ingredient("sparkling", "آب گازدار (اختیاری)", "sparkling water (optional)", 250, "میلی‌لیتر", "ml")
    ],
    steps: [
      { fa: "ماست و آب سرد را با همزن مخلوط کن تا یکدست شود.", en: "Whisk the yogurt and cold water until smooth." },
      { fa: "نمک و نعناع را اضافه کن.", en: "Add the salt and mint." },
      { fa: "در یخچال خنک کن و پیش از سرو، در صورت دلخواه آب گازدار اضافه کن.", en: "Chill, then add sparkling water before serving if you like." }
    ],
    tips: [
      { fa: "ماست پرچرب دوغ غلیظ‌تری می‌دهد.", en: "Full-fat yogurt gives a creamier doogh." },
      { fa: "نمک را کم‌کم اضافه کن و بچش.", en: "Add salt gradually and taste as you go." }
    ]
  },
  {
    id: "lubia-polo", name: { fa: "لوبیاپلو", en: "Lubia Polo" },
    region: { id: "tehran", fa: "تهران", en: "Tehran" }, coordinates: [35.69, 51.39],
    historyNote: { fa: "لوبیاپلو با برنج، لوبیای سبز، گوشت و رب گوجه تهیه می‌شود و از پلوهای خانگی رایج است.", en: "Lubia polo is a home-style rice dish with green beans, meat, and tomato paste." },
    prepMinutes: 30, cookMinutes: 60, tags: ["main"],
    ingredients: [
      ingredient("rice", "برنج", "rice", 400, "گرم", "g"),
      ingredient("beans", "لوبیای سبز", "green beans", 400, "گرم", "g"),
      ingredient("beef", "گوشت خورشتی", "stewing beef", 400, "گرم", "g"),
      ingredient("paste", "رب گوجه‌فرنگی", "tomato paste", 2, "قاشق غذاخوری", "tbsp"),
      ingredient("onion", "پیاز", "onion", 1, "عدد", "item"),
      ingredient("turmeric", "زردچوبه", "turmeric", 1, "قاشق چای‌خوری", "tsp"),
      ingredient("butter", "کره", "butter", 30, "گرم", "g")
    ],
    steps: [
      { fa: "پیاز و گوشت را با زردچوبه تفت بده.", en: "Sauté the onion and beef with turmeric." },
      { fa: "لوبیا را اضافه کن و کمی بپز.", en: "Add the green beans and cook briefly." },
      { fa: "رب گوجه و کمی آب را اضافه کن و بگذار مواد جا بیفتند.", en: "Add the tomato paste and a little water and let the mixture thicken." },
      { fa: "برنج را نیم‌پز و آبکش کن.", en: "Par-cook and drain the rice." },
      { fa: "مواد و برنج را لایه کن و با کره دم بگذار.", en: "Layer the mixture and rice, then steam with butter." }
    ],
    tips: [
      { fa: "لوبیا را زیاد نپز تا در پلو له نشود.", en: "Do not overcook the beans or they will fall apart in the rice." },
      { fa: "کمی دارچین به مواد اضافه کن اگر طعم گرم‌تر می‌خواهی.", en: "Add a little cinnamon if you want a warmer flavour." }
    ]
  },
  {
    id: "morgh-polo", name: { fa: "مرغ‌پلو", en: "Morgh Polo" },
    region: { id: "iran", fa: "سراسر ایران", en: "Across Iran" }, coordinates: [32, 53],
    historyNote: { fa: "مرغ‌پلو پلویی با مرغ زعفرانی است و در خانه‌ها با زرشک، خلال پرتقال یا خلال بادام تزیین می‌شود.", en: "Morgh polo is saffron chicken rice, often garnished at home with barberries, orange peel, or almond slivers." },
    prepMinutes: 30, cookMinutes: 70, tags: ["main", "festive"],
    ingredients: [
      ingredient("rice", "برنج", "rice", 400, "گرم", "g"),
      ingredient("chicken", "مرغ", "chicken", 700, "گرم", "g"),
      ingredient("onion", "پیاز", "onion", 1, "عدد", "item"),
      ingredient("saffron", "زعفران دم‌کرده", "brewed saffron", 3, "قاشق غذاخوری", "tbsp"),
      ingredient("yogurt", "ماست", "plain yogurt", 100, "گرم", "g"),
      ingredient("butter", "کره", "butter", 40, "گرم", "g"),
      ingredient("barberries", "زرشک", "barberries", 50, "گرم", "g")
    ],
    steps: [
      { fa: "مرغ را با پیاز، زعفران و کمی آب بپز.", en: "Cook the chicken with onion, saffron, and a little water." },
      { fa: "برنج را نیم‌پز و آبکش کن.", en: "Par-cook and drain the rice." },
      { fa: "کمی برنج را با ماست و زعفران مخلوط کن.", en: "Mix a little rice with yogurt and saffron." },
      { fa: "لایه‌های برنج و مرغ را در قابلمه بچین و با کره دم کن.", en: "Layer the rice and chicken in a pot and steam with butter." },
      { fa: "زرشک را تفت بده و روی پلو بپاش.", en: "Sauté the barberries and scatter them over the rice." }
    ],
    tips: [
      { fa: "مرغ را از استخوان جدا کن تا سرو آسان‌تر شود.", en: "Remove the chicken from the bone for easier serving." },
      { fa: "زرشک را در آخر اضافه کن تا رنگ و طعمش بماند.", en: "Add the barberries at the end to keep their colour and flavour." }
    ]
  }
];
