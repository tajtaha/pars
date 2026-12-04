export const shahnamehStories = [
  {
    id: "rostam-sohrab",
    title: { fa: "رستم و سهراب", en: "Rostam and Sohrab" },
    intro: {
      fa: "روایتی کوتاه و بازنویسی‌شده از داستان پدر و پسری که در میدان نبرد یکدیگر را نمی‌شناسند.",
      en: "A short, original retelling of a father and son who meet without recognizing one another in battle."
    },
    startSceneId: "meeting",
    lesson: {
      fa: "پایان این روایت یادآور آن است که دیرشناختن و خشونت می‌توانند راه بازگشت را ببندند.",
      en: "The ending reflects on how delayed recognition and violence can close the way back."
    },
    needsVerification: true,
    sources: [
      { title: { fa: "گنجور · شاهنامه، داستان سهراب", en: "Ganjoor · Shahnameh, Sohrab story" }, url: "https://ganjoor.net/ferdousi/shahname/sohrab", needsVerification: true }
    ],
    scenes: [
      {
        id: "meeting", title: { fa: "دیدار در سمنگان", en: "A meeting in Samangan" },
        text: {
          fa: "رستم در پی رخش به سمنگان می‌رسد. تهمینه، دختر شاه آن سرزمین، با او دیدار می‌کند و داستان به پیوند آن دو می‌رسد.",
          en: "Searching for Rakhsh, Rostam reaches Samangan. Tahmineh, the ruler's daughter, meets him, and their story becomes joined."
        },
        originalNote: {
          fa: "در روایت شاهنامه، دیدار رستم و تهمینه سرآغاز زاده‌شدن سهراب است.",
          en: "In the Shahnameh account, Rostam's meeting with Tahmineh leads to Sohrab's birth."
        },
        illustration: { fa: "جای‌نگهدار تصویر: کاروان‌سرا و دروازهٔ سمنگان", en: "Illustration placeholder: Samangan's gate and an inn" },
        needsVerification: true,
        choices: [
          { label: { fa: "راه روایت اصلی را دنبال کن", en: "Follow the traditional account" }, targetId: "token", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر رستم بی‌درنگ می‌رفت؟", en: "What if Rostam had left at once?" }, targetId: "what-if-departure", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "token", title: { fa: "نشانی برای آینده", en: "A token for the future" },
        text: {
          fa: "رستم پس از بازگشت، نشانی به تهمینه می‌سپارد تا اگر فرزندی داشتند، روزی هویت او روشن شود.",
          en: "Before returning home, Rostam leaves Tahmineh a token meant to reveal their child's identity one day."
        },
        originalNote: {
          fa: "نشانی که رستم می‌سپارد، در پایان داستان برای شناسایی سهراب اهمیت پیدا می‌کند.",
          en: "The token Rostam leaves becomes important to Sohrab's identity later in the story."
        },
        illustration: { fa: "جای‌نگهدار تصویر: دستبند و صندوقچه", en: "Illustration placeholder: an armlet and a small chest" },
        needsVerification: true,
        choices: [
          { label: { fa: "بزرگ‌شدن سهراب را دنبال کن", en: "Follow Sohrab's childhood" }, targetId: "growing", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر نشانی زودتر آشکار می‌شد؟", en: "What if the token were shown sooner?" }, targetId: "what-if-token", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "growing", title: { fa: "پرسش‌های سهراب", en: "Sohrab's questions" },
        text: {
          fa: "سهراب در توران بزرگ می‌شود و دربارهٔ پدرش می‌پرسد. او می‌خواهد رستم را پیدا کند و نام پدر را بشناسد.",
          en: "Sohrab grows up in Turan and asks about his father. He sets out hoping to find Rostam and learn his name."
        },
        originalNote: {
          fa: "جست‌وجوی سهراب برای یافتن رستم، بخش اصلی حرکت داستان به سوی نبرد است.",
          en: "Sohrab's search for Rostam drives the story toward the coming battle."
        },
        illustration: { fa: "جای‌نگهدار تصویر: جوانی در کنار نقشهٔ سفر", en: "Illustration placeholder: a young traveler beside a route map" },
        needsVerification: true,
        choices: [
          { label: { fa: "به سوی میدان نبرد برو", en: "Continue toward the battlefield" }, targetId: "march", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر سهراب پیش از سفر پاسخ می‌گرفت؟", en: "What if Sohrab learned the truth before leaving?" }, targetId: "what-if-token", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "march", title: { fa: "دو سپاه روبه‌رو", en: "Two armies face each other" },
        text: {
          fa: "سهراب با سپاه توران به سوی ایران می‌آید. رستم نیز برای رویارویی با سپاه دشمن راهی میدان می‌شود.",
          en: "Sohrab advances with the Turanian army. Rostam also rides out to face the opposing force."
        },
        originalNote: {
          fa: "در داستان، هیچ‌یک از دو پهلوان در آغاز نمی‌دانند که با خویشاوند نزدیک خود روبه‌رو خواهند شد.",
          en: "In the story, neither warrior initially knows he is about to face a close relative."
        },
        illustration: { fa: "جای‌نگهدار تصویر: دو سپاه در دو سوی دشت", en: "Illustration placeholder: two armies on opposite sides of a plain" },
        needsVerification: true,
        choices: [
          { label: { fa: "رویارویی را دنبال کن", en: "Follow the encounter" }, targetId: "duel", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر نام‌ها پیش از نبرد گفته می‌شد؟", en: "What if they exchanged names before fighting?" }, targetId: "what-if-names", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "duel", title: { fa: "نبرد پدر و پسر", en: "Father and son in battle" },
        text: {
          fa: "رستم و سهراب در میدان با یکدیگر می‌جنگند، بی‌آنکه در آغاز پیوند خود را بشناسند. سهراب در نبرد سخت زخمی می‌شود.",
          en: "Rostam and Sohrab fight without recognizing their kinship. Sohrab is gravely wounded in the struggle."
        },
        originalNote: {
          fa: "پنهان‌ماندن هویت دو پهلوان، گرهٔ تراژیک روایت را می‌سازد.",
          en: "The warriors' hidden identities form the tragedy's central turning point."
        },
        illustration: { fa: "جای‌نگهدار تصویر: دو سپر در میدان", en: "Illustration placeholder: two shields on a battlefield" },
        needsVerification: true,
        choices: [
          { label: { fa: "نشانی را به یاد بیاور", en: "Remember the token" }, targetId: "recognition", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر نبرد متوقف می‌شد؟", en: "What if the fight had been stopped?" }, targetId: "what-if-truce", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "recognition", title: { fa: "شناختن دیرهنگام", en: "Recognition comes too late" },
        text: {
          fa: "سهراب از پدرش می‌گوید و رستم نشانی را می‌بیند. رستم درمی‌یابد که جنگجوی زخمی پسر اوست، اما دیگر برای جبران دیر شده است.",
          en: "Sohrab speaks of his father, and Rostam sees the token. He realizes the wounded warrior is his son, but the recognition comes too late."
        },
        originalNote: {
          fa: "در پایان روایت، نشانیِ سپرده‌شده به تهمینه هویت سهراب را برای رستم آشکار می‌کند.",
          en: "In the traditional ending, the token entrusted to Tahmineh reveals Sohrab's identity to Rostam."
        },
        illustration: { fa: "جای‌نگهدار تصویر: دستبند در میان گرد میدان", en: "Illustration placeholder: an armlet in the dust of the field" },
        needsVerification: true,
        ending: true,
        choices: [
          { label: { fa: "داستان را از آغاز دوباره بخوان", en: "Read the story again from the beginning" }, targetId: "meeting", type: "traditional", needsVerification: true },
          { label: { fa: "به صحنهٔ نبرد بازگرد", en: "Return to the battlefield" }, targetId: "duel", type: "traditional", needsVerification: true }
        ]
      },
      {
        id: "what-if-departure", title: { fa: "چه می‌شد اگر دیدار رخ نمی‌داد؟", en: "What if they had never met?" },
        text: {
          fa: "در این مسیر خیالی، رستم بی‌آنکه با تهمینه دیدار کند از سمنگان می‌گذرد. این شاخه فقط پرسشی داستانی است و جای روایت شاهنامه را نمی‌گیرد.",
          en: "In this imagined branch, Rostam passes through Samangan without meeting Tahmineh. This is only a speculative path, not the Shahnameh account."
        },
        originalNote: {
          fa: "این رویداد در داستان اصلی رخ نمی‌دهد؛ مسیر اصلی از دیدار رستم و تهمینه می‌گذرد.",
          en: "This event is not part of the traditional story; its main path includes Rostam and Tahmineh's meeting."
        },
        illustration: { fa: "جای‌نگهدار تصویر: جاده‌ای که از شهر می‌گذرد", en: "Illustration placeholder: a road passing beyond the city" },
        needsVerification: true,
        whatIf: true,
        choices: [
          { label: { fa: "به روایت اصلی برگرد", en: "Return to the traditional account" }, targetId: "token", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر نشانی هم پنهان می‌ماند؟", en: "What if the token stayed hidden?" }, targetId: "what-if-token", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "what-if-token", title: { fa: "چه می‌شد اگر نشانی زودتر دیده می‌شد؟", en: "What if the token had been seen sooner?" },
        text: {
          fa: "این بار در خیال، نشانی پیش از نبرد دیده می‌شود و پرسش دربارهٔ پدر سهراب زودتر پاسخ می‌گیرد. چنین تغییری، شاخه‌ای «چه می‌شد اگر» است.",
          en: "In this imagined version, the token is noticed before the battle and Sohrab's question about his father is answered sooner. This is a what-if branch."
        },
        originalNote: {
          fa: "در روایت اصلی، شناخت رستم پس از زخمی‌شدن سهراب رخ می‌دهد، نه پیش از نبرد.",
          en: "In the traditional account, Rostam recognizes Sohrab after he is wounded, not before the battle."
        },
        illustration: { fa: "جای‌نگهدار تصویر: نشانی که پیش از نبرد آشکار شده", en: "Illustration placeholder: a token revealed before battle" },
        needsVerification: true,
        whatIf: true,
        choices: [
          { label: { fa: "به جست‌وجوی سهراب برگرد", en: "Return to Sohrab's search" }, targetId: "growing", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر دو سپاه آشتی می‌کردند؟", en: "What if the armies made peace?" }, targetId: "what-if-truce", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "what-if-names", title: { fa: "چه می‌شد اگر نام‌ها گفته می‌شد؟", en: "What if they had exchanged names?" },
        text: {
          fa: "در این شاخهٔ خیالی، دو پهلوان پیش از نبرد نام و تبار خود را می‌گویند. این گفت‌وگو در بازنویسی ساخته شده و به متن اصلی نسبت داده نمی‌شود.",
          en: "In this imagined branch, the two warriors share their names and lineage before fighting. This dialogue is invented for the exercise and is not attributed to the source."
        },
        originalNote: {
          fa: "این انتخابِ داستان‌پردازی است؛ روایت سنتی، نبرد را پیش از شناخت هویت‌ها پیش می‌برد.",
          en: "This is a storytelling choice; the traditional account proceeds to battle before their identities are known."
        },
        illustration: { fa: "جای‌نگهدار تصویر: دو جنگجو پیش از رویارویی", en: "Illustration placeholder: two warriors before an encounter" },
        needsVerification: true,
        whatIf: true,
        choices: [
          { label: { fa: "به رویارویی اصلی بازگرد", en: "Return to the traditional encounter" }, targetId: "duel", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر پیمان آشتی می‌بستند؟", en: "What if they made a truce?" }, targetId: "what-if-truce", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "what-if-truce", title: { fa: "چه می‌شد اگر نبرد پایان می‌یافت؟", en: "What if the battle stopped?" },
        text: {
          fa: "در این پایانِ خیالی، نبرد متوقف می‌شود و رستم و سهراب یکدیگر را می‌شناسند. این مسیر جای پایان تراژیک شاهنامه را نمی‌گیرد.",
          en: "In this imagined ending, the battle stops and Rostam and Sohrab recognize each other. This path does not replace the Shahnameh's tragic ending."
        },
        originalNote: {
          fa: "در روایت اصلی، نبرد با زخمی‌شدن سهراب پایان می‌گیرد و شناخت پس از آن رخ می‌دهد.",
          en: "In the traditional account, Sohrab is wounded in battle and recognition follows afterward."
        },
        illustration: { fa: "جای‌نگهدار تصویر: سپرهای فروگذاشته‌شده", en: "Illustration placeholder: shields set aside" },
        needsVerification: true,
        whatIf: true,
        choices: [
          { label: { fa: "به میدان نبرد بازگرد", en: "Return to the battlefield" }, targetId: "duel", type: "traditional", needsVerification: true },
          { label: { fa: "پایان اصلی را ببین", en: "See the traditional ending" }, targetId: "recognition", type: "traditional", needsVerification: true }
        ]
      }
    ]
  },
  {
    id: "zahhak-kaveh",
    title: { fa: "ضحاک و کاوه", en: "Zahhak and Kaveh" },
    intro: {
      fa: "بازگویی کوتاه داستان فرمانروایی ستمگر و آهنگری که مردم را به ایستادگی فرامی‌خواند.",
      en: "A short, original retelling of a tyrannical ruler and a blacksmith who calls people to resist."
    },
    startSceneId: "rise",
    lesson: {
      fa: "این داستان، دادخواهی و همراهی مردم را در برابر فرمانروایی ستمگر برجسته می‌کند.",
      en: "The story foregrounds the search for justice and people acting together against tyranny."
    },
    needsVerification: true,
    sources: [
      { title: { fa: "گنجور · شاهنامه، داستان ضحاک", en: "Ganjoor · Shahnameh, Zahhak story" }, url: "https://ganjoor.net/ferdousi/shahname/zahak", needsVerification: true }
    ],
    scenes: [
      {
        id: "rise", title: { fa: "برآمدن ضحاک", en: "Zahhak's rise" },
        text: {
          fa: "ضحاک بر تخت می‌نشیند و فرمانروایی او با ترس و ستم شناخته می‌شود. در روایت، مردم روزگار دشواری می‌گذرانند.",
          en: "Zahhak takes the throne, and his rule is marked by fear and oppression. In the story, people endure a harsh time."
        },
        originalNote: {
          fa: "ضحاک در شاهنامه پادشاهی ستمگر است که داستان در برابرش به ایستادگی می‌رسد.",
          en: "In the Shahnameh, Zahhak is a tyrant whose rule sets the stage for resistance."
        },
        illustration: { fa: "جای‌نگهدار تصویر: کاخی در سایه", en: "Illustration placeholder: a palace in shadow" },
        needsVerification: true,
        choices: [
          { label: { fa: "پیامدهای فرمانروایی را دنبال کن", en: "Follow the consequences of his rule" }, targetId: "hardship", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر مردم زودتر گرد هم می‌آمدند؟", en: "What if people gathered sooner?" }, targetId: "what-if-gathering", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "hardship", title: { fa: "روزگار سخت مردم", en: "A hard time for the people" },
        text: {
          fa: "خبر ستم به خانه‌های مردم می‌رسد. کاوه، آهنگری که خانواده‌اش آسیب دیده، برای دادخواهی به دربار می‌رود.",
          en: "The ruler's oppression reaches ordinary homes. Kaveh, a blacksmith whose family has suffered, goes to court to seek justice."
        },
        originalNote: {
          fa: "کاوه در این روایت پیشه‌وری است که رنج شخصی‌اش او را به اعتراض در برابر ضحاک می‌کشاند.",
          en: "In this account, Kaveh is a craftsman whose personal loss leads him to challenge Zahhak."
        },
        illustration: { fa: "جای‌نگهدار تصویر: آهنگری با چکش", en: "Illustration placeholder: a blacksmith at an anvil" },
        needsVerification: true,
        choices: [
          { label: { fa: "اعتراض کاوه را دنبال کن", en: "Follow Kaveh's protest" }, targetId: "protest", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر کاوه تنها می‌ماند؟", en: "What if Kaveh stood alone?" }, targetId: "what-if-alone", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "protest", title: { fa: "دادخواهی در دربار", en: "A demand for justice" },
        text: {
          fa: "کاوه در برابر ضحاک می‌ایستد و از ستم سخن می‌گوید. او حاضر نمی‌شود خواستهٔ پادشاه را بپذیرد.",
          en: "Kaveh confronts Zahhak and speaks against the injustice. He refuses to endorse the ruler's demand."
        },
        originalNote: {
          fa: "روایت، اعتراض کاوه را لحظه‌ای می‌داند که صدای دادخواهی از دربار به میان مردم می‌رود.",
          en: "The story turns Kaveh's protest into a call for justice beyond the palace."
        },
        illustration: { fa: "جای‌نگهدار تصویر: پیش‌بند آهنگر در دست کاوه", en: "Illustration placeholder: Kaveh holding a blacksmith's apron" },
        needsVerification: true,
        choices: [
          { label: { fa: "مردم را دنبال کاوه بیاور", en: "Follow Kaveh as people join him" }, targetId: "banner", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر اعتراض در شهر می‌ماند؟", en: "What if the protest stayed in the city?" }, targetId: "what-if-alone", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "banner", title: { fa: "درفش کاویانی", en: "Kaveh's banner" },
        text: {
          fa: "کاوه پیش‌بند چرمی خود را بر سر نیزه می‌کند و آن را نشانی برای همراهی مردم می‌سازد. گروهی از مردم به او می‌پیوندند.",
          en: "Kaveh raises his leather apron on a spear as a sign for people to rally around. A group joins him."
        },
        originalNote: {
          fa: "درفش کاویانی در این روایت از پیش‌بند آهنگر پدید می‌آید و به نشانی برای خیزش بدل می‌شود.",
          en: "In the story, Kaveh's banner begins as a blacksmith's apron and becomes a rallying sign."
        },
        illustration: { fa: "جای‌نگهدار تصویر: درفش در باد", en: "Illustration placeholder: a banner in the wind" },
        needsVerification: true,
        choices: [
          { label: { fa: "به سوی فریدون برو", en: "Continue toward Fereydun" }, targetId: "alliance", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر مردم منتظر می‌ماندند؟", en: "What if the people had waited?" }, targetId: "what-if-wait", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "alliance", title: { fa: "همراهی فریدون", en: "Fereydun joins" },
        text: {
          fa: "کاوه و مردم به فریدون می‌پیوندند. فریدون برای رویارویی با ضحاک پیش می‌رود و گروه‌های بیشتری همراه می‌شوند.",
          en: "Kaveh and the people join Fereydun. Fereydun moves against Zahhak, with more people rallying to the cause."
        },
        originalNote: {
          fa: "در شاهنامه، خیزش کاوه و پادشاهی فریدون در یک مسیر روایی به هم می‌رسند.",
          en: "In the Shahnameh, Kaveh's uprising converges with Fereydun's rise."
        },
        illustration: { fa: "جای‌نگهدار تصویر: همراهان در راه", en: "Illustration placeholder: companions on the road" },
        needsVerification: true,
        choices: [
          { label: { fa: "پایان روایت را ببین", en: "See the traditional ending" }, targetId: "ending", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر فریدون درنگ می‌کرد؟", en: "What if Fereydun delayed?" }, targetId: "what-if-wait", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "ending", title: { fa: "پایان فرمانروایی ضحاک", en: "The end of Zahhak's rule" },
        text: {
          fa: "فریدون بر ضحاک پیروز می‌شود و او را در دماوند به بند می‌کشد. داستان با پایان فرمانروایی او به فرجام می‌رسد.",
          en: "Fereydun overcomes Zahhak and binds him in Damavand. The story reaches its close with Zahhak's rule ended."
        },
        originalNote: {
          fa: "پایان سنتی داستان، ضحاک را به جای کشتن در دماوند در بند می‌گذارد.",
          en: "In the traditional ending, Zahhak is imprisoned in Damavand rather than killed."
        },
        illustration: { fa: "جای‌نگهدار تصویر: کوه دماوند در سپیده‌دم", en: "Illustration placeholder: Mount Damavand at dawn" },
        needsVerification: true,
        ending: true,
        choices: [
          { label: { fa: "داستان را از آغاز دوباره بخوان", en: "Read the story again from the beginning" }, targetId: "rise", type: "traditional", needsVerification: true },
          { label: { fa: "به درفش کاویانی بازگرد", en: "Return to Kaveh's banner" }, targetId: "banner", type: "traditional", needsVerification: true }
        ]
      },
      {
        id: "what-if-gathering", title: { fa: "چه می‌شد اگر مردم زودتر می‌آمدند؟", en: "What if people gathered sooner?" },
        text: {
          fa: "در این شاخهٔ خیالی، مردم پیش از اعتراض کاوه گرد هم می‌آیند. این رخداد در روایت اصلی نیست و فقط پرسشی برای بازی است.",
          en: "In this imagined branch, people gather before Kaveh protests. This event is not in the traditional account; it is a what-if prompt."
        },
        originalNote: {
          fa: "در مسیر اصلی، اعتراض کاوه به گردآمدن مردم می‌انجامد.",
          en: "In the traditional path, Kaveh's protest is what draws people together."
        },
        illustration: { fa: "جای‌نگهدار تصویر: میدان شهر و مردم", en: "Illustration placeholder: a town square and its people" },
        needsVerification: true,
        whatIf: true,
        choices: [
          { label: { fa: "به آغاز روایت برگرد", en: "Return to the traditional beginning" }, targetId: "rise", type: "traditional", needsVerification: true },
          { label: { fa: "اعتراض کاوه را دنبال کن", en: "Follow Kaveh's protest" }, targetId: "protest", type: "traditional", needsVerification: true }
        ]
      },
      {
        id: "what-if-alone", title: { fa: "چه می‌شد اگر کاوه تنها می‌ماند؟", en: "What if Kaveh remained alone?" },
        text: {
          fa: "در این مسیر خیالی، مردم هنوز به کاوه نپیوسته‌اند. بازنویسی، پیامدِ ادامهٔ اعتراض او را می‌پرسد، بی‌آنکه این شاخه را رویداد واقعی شاهنامه بداند.",
          en: "In this imagined branch, the people have not yet joined Kaveh. The retelling asks what his protest might lead to without presenting it as a Shahnameh event."
        },
        originalNote: {
          fa: "این شاخه ساختهٔ بازی است؛ در مسیر اصلی مردم به کاوه می‌پیوندند.",
          en: "This branch is created for the game; in the traditional path, people join Kaveh."
        },
        illustration: { fa: "جای‌نگهدار تصویر: پیش‌بند و چکش در کارگاه", en: "Illustration placeholder: an apron and hammer in a workshop" },
        needsVerification: true,
        whatIf: true,
        choices: [
          { label: { fa: "به اعتراض در دربار بازگرد", en: "Return to the court protest" }, targetId: "protest", type: "traditional", needsVerification: true },
          { label: { fa: "چه می‌شد اگر مردم زودتر می‌آمدند؟", en: "What if people gathered earlier?" }, targetId: "what-if-gathering", type: "what-if", needsVerification: true }
        ]
      },
      {
        id: "what-if-wait", title: { fa: "چه می‌شد اگر مردم درنگ می‌کردند؟", en: "What if the people had waited?" },
        text: {
          fa: "این شاخهٔ خیالی، همراهی مردم را به تأخیر می‌اندازد و مسیر را دشوارتر می‌کند. چنین مکثی در روایت اصلی گزارش نشده است.",
          en: "This imagined branch delays the people's support and makes the path harder. The traditional account does not describe this delay."
        },
        originalNote: {
          fa: "در مسیر اصلی، همراهی مردم به پیشروی فریدون و پایان کار ضحاک می‌انجامد.",
          en: "In the traditional path, people's support helps Fereydun move against Zahhak."
        },
        illustration: { fa: "جای‌نگهدار تصویر: راهی خلوت به سوی کوه", en: "Illustration placeholder: an empty road toward the mountain" },
        needsVerification: true,
        whatIf: true,
        choices: [
          { label: { fa: "به همراهی فریدون بازگرد", en: "Return to Fereydun's alliance" }, targetId: "alliance", type: "traditional", needsVerification: true },
          { label: { fa: "به درفش کاویانی برگرد", en: "Return to Kaveh's banner" }, targetId: "banner", type: "traditional", needsVerification: true }
        ]
      }
    ]
  }
];
