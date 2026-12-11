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

    sources: [
      { title: { fa: "گنجور · شاهنامه، داستان سهراب", en: "Ganjoor · Shahnameh, Sohrab story" }, url: "https://ganjoor.net/ferdousi/shahname/sohrab" }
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
        illustration: { fa: "نقش نمادین: کاروان‌سرا و دروازهٔ سمنگان", en: "Symbolic motif: Samangan's gate and an inn" },

        choices: [
          { label: { fa: "راه روایت اصلی را دنبال کن", en: "Follow the traditional account" }, targetId: "token", type: "traditional" },
          { label: { fa: "چه می‌شد اگر رستم بی‌درنگ می‌رفت؟", en: "What if Rostam had left at once?" }, targetId: "what-if-departure", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: دستبند و صندوقچه", en: "Symbolic motif: an armlet and a small chest" },

        choices: [
          { label: { fa: "بزرگ‌شدن سهراب را دنبال کن", en: "Follow Sohrab's childhood" }, targetId: "growing", type: "traditional" },
          { label: { fa: "چه می‌شد اگر نشانی زودتر آشکار می‌شد؟", en: "What if the token were shown sooner?" }, targetId: "what-if-token", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: جوانی در کنار نقشهٔ سفر", en: "Symbolic motif: a young traveler beside a route map" },

        choices: [
          { label: { fa: "به سوی میدان نبرد برو", en: "Continue toward the battlefield" }, targetId: "march", type: "traditional" },
          { label: { fa: "چه می‌شد اگر سهراب پیش از سفر پاسخ می‌گرفت؟", en: "What if Sohrab learned the truth before leaving?" }, targetId: "what-if-token", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: دو سپاه در دو سوی دشت", en: "Symbolic motif: two armies on opposite sides of a plain" },

        choices: [
          { label: { fa: "رویارویی را دنبال کن", en: "Follow the encounter" }, targetId: "duel", type: "traditional" },
          { label: { fa: "چه می‌شد اگر نام‌ها پیش از نبرد گفته می‌شد؟", en: "What if they exchanged names before fighting?" }, targetId: "what-if-names", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: دو سپر در میدان", en: "Symbolic motif: two shields on a battlefield" },

        choices: [
          { label: { fa: "نشانی را به یاد بیاور", en: "Remember the token" }, targetId: "recognition", type: "traditional" },
          { label: { fa: "چه می‌شد اگر نبرد متوقف می‌شد؟", en: "What if the fight had been stopped?" }, targetId: "what-if-truce", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: دستبند در میان گرد میدان", en: "Symbolic motif: an armlet in the dust of the field" },

        ending: true,
        choices: [
          { label: { fa: "داستان را از آغاز دوباره بخوان", en: "Read the story again from the beginning" }, targetId: "meeting", type: "traditional" },
          { label: { fa: "به صحنهٔ نبرد بازگرد", en: "Return to the battlefield" }, targetId: "duel", type: "traditional" }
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
        illustration: { fa: "نقش نمادین: جاده‌ای که از شهر می‌گذرد", en: "Symbolic motif: a road passing beyond the city" },

        whatIf: true,
        choices: [
          { label: { fa: "به روایت اصلی برگرد", en: "Return to the traditional account" }, targetId: "token", type: "traditional" },
          { label: { fa: "چه می‌شد اگر نشانی هم پنهان می‌ماند؟", en: "What if the token stayed hidden?" }, targetId: "what-if-token", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: نشانی که پیش از نبرد آشکار شده", en: "Symbolic motif: a token revealed before battle" },

        whatIf: true,
        choices: [
          { label: { fa: "به جست‌وجوی سهراب برگرد", en: "Return to Sohrab's search" }, targetId: "growing", type: "traditional" },
          { label: { fa: "چه می‌شد اگر دو سپاه آشتی می‌کردند؟", en: "What if the armies made peace?" }, targetId: "what-if-truce", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: دو جنگجو پیش از رویارویی", en: "Symbolic motif: two warriors before an encounter" },

        whatIf: true,
        choices: [
          { label: { fa: "به رویارویی اصلی بازگرد", en: "Return to the traditional encounter" }, targetId: "duel", type: "traditional" },
          { label: { fa: "چه می‌شد اگر پیمان آشتی می‌بستند؟", en: "What if they made a truce?" }, targetId: "what-if-truce", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: سپرهای فروگذاشته‌شده", en: "Symbolic motif: shields set aside" },

        whatIf: true,
        choices: [
          { label: { fa: "به میدان نبرد بازگرد", en: "Return to the battlefield" }, targetId: "duel", type: "traditional" },
          { label: { fa: "پایان اصلی را ببین", en: "See the traditional ending" }, targetId: "recognition", type: "traditional" }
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

    sources: [
      { title: { fa: "گنجور · شاهنامه، داستان ضحاک", en: "Ganjoor · Shahnameh, Zahhak story" }, url: "https://ganjoor.net/ferdousi/shahname/zahak" }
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
        illustration: { fa: "نقش نمادین: کاخی در سایه", en: "Symbolic motif: a palace in shadow" },

        choices: [
          { label: { fa: "پیامدهای فرمانروایی را دنبال کن", en: "Follow the consequences of his rule" }, targetId: "hardship", type: "traditional" },
          { label: { fa: "چه می‌شد اگر مردم زودتر گرد هم می‌آمدند؟", en: "What if people gathered sooner?" }, targetId: "what-if-gathering", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: آهنگری با چکش", en: "Symbolic motif: a blacksmith at an anvil" },

        choices: [
          { label: { fa: "اعتراض کاوه را دنبال کن", en: "Follow Kaveh's protest" }, targetId: "protest", type: "traditional" },
          { label: { fa: "چه می‌شد اگر کاوه تنها می‌ماند؟", en: "What if Kaveh stood alone?" }, targetId: "what-if-alone", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: پیش‌بند آهنگر در دست کاوه", en: "Symbolic motif: Kaveh holding a blacksmith's apron" },

        choices: [
          { label: { fa: "مردم را دنبال کاوه بیاور", en: "Follow Kaveh as people join him" }, targetId: "banner", type: "traditional" },
          { label: { fa: "چه می‌شد اگر اعتراض در شهر می‌ماند؟", en: "What if the protest stayed in the city?" }, targetId: "what-if-alone", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: درفش در باد", en: "Symbolic motif: a banner in the wind" },

        choices: [
          { label: { fa: "به سوی فریدون برو", en: "Continue toward Fereydun" }, targetId: "alliance", type: "traditional" },
          { label: { fa: "چه می‌شد اگر مردم منتظر می‌ماندند؟", en: "What if the people had waited?" }, targetId: "what-if-wait", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: همراهان در راه", en: "Symbolic motif: companions on the road" },

        choices: [
          { label: { fa: "پایان روایت را ببین", en: "See the traditional ending" }, targetId: "ending", type: "traditional" },
          { label: { fa: "چه می‌شد اگر فریدون درنگ می‌کرد؟", en: "What if Fereydun delayed?" }, targetId: "what-if-wait", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: کوه دماوند در سپیده‌دم", en: "Symbolic motif: Mount Damavand at dawn" },

        ending: true,
        choices: [
          { label: { fa: "داستان را از آغاز دوباره بخوان", en: "Read the story again from the beginning" }, targetId: "rise", type: "traditional" },
          { label: { fa: "به درفش کاویانی بازگرد", en: "Return to Kaveh's banner" }, targetId: "banner", type: "traditional" }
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
        illustration: { fa: "نقش نمادین: میدان شهر و مردم", en: "Symbolic motif: a town square and its people" },

        whatIf: true,
        choices: [
          { label: { fa: "به آغاز روایت برگرد", en: "Return to the traditional beginning" }, targetId: "rise", type: "traditional" },
          { label: { fa: "اعتراض کاوه را دنبال کن", en: "Follow Kaveh's protest" }, targetId: "protest", type: "traditional" }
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
        illustration: { fa: "نقش نمادین: پیش‌بند و چکش در کارگاه", en: "Symbolic motif: an apron and hammer in a workshop" },

        whatIf: true,
        choices: [
          { label: { fa: "به اعتراض در دربار بازگرد", en: "Return to the court protest" }, targetId: "protest", type: "traditional" },
          { label: { fa: "چه می‌شد اگر مردم زودتر می‌آمدند؟", en: "What if people gathered earlier?" }, targetId: "what-if-gathering", type: "what-if" }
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
        illustration: { fa: "نقش نمادین: راهی خلوت به سوی کوه", en: "Symbolic motif: an empty road toward the mountain" },

        whatIf: true,
        choices: [
          { label: { fa: "به همراهی فریدون بازگرد", en: "Return to Fereydun's alliance" }, targetId: "alliance", type: "traditional" },
          { label: { fa: "به درفش کاویانی برگرد", en: "Return to Kaveh's banner" }, targetId: "banner", type: "traditional" }
        ]
      }
    ]
  },
  {
    id: "haft-khan",
    title: { fa: "هفت‌خان رستم", en: "Rostam's Seven Trials" },
    intro: {
      fa: "رستم برای آزادکردن کیکاوس از بند دیوان مازندران، هفت خان دشوار را می‌گذراند. این روایت بازنویسی کوتاهی از چرخهٔ پهلوانی شاهنامه است.",
      en: "Rostam crosses seven difficult trials to free Kay Kavus from the demons of Mazandaran. This is a short retelling of the Shahnameh's heroic cycle."
    },
    startSceneId: "setting-out",
    lesson: {
      fa: "هفت‌خان تنها زنجیرهٔ نبرد نیست؛ روایتی از پایداری، هوشیاری و یاریِ همراهان در راهی است که پهلوان تنها نمی‌پیماید.",
      en: "The Seven Trials are more than a chain of battles: they tell of endurance, vigilance, and the companions who share a hero's road."
    },
    sources: [
      { title: { fa: "گنجور · شاهنامه، داستان کیکاوس", en: "Ganjoor · Shahnameh, Kay Kavus" }, url: "https://ganjoor.net/ferdousi/shahname/kkavoos" }
    ],
    scenes: [
      {
        id: "setting-out", motif: "traveler", title: { fa: "راه مازندران", en: "The road to Mazandaran" },
        text: {
          fa: "کیکاوس در مازندران گرفتار می‌شود. رستم با رخش راهی می‌شود تا راهی برای آزادی او بیابد و در مسیر، خان‌های دشوار یکی پس از دیگری پیش می‌آیند.",
          en: "Kay Kavus is trapped in Mazandaran. Rostam sets out with Rakhsh to find a way to free him, and the difficult trials come one after another."
        },
        originalNote: {
          fa: "در شاهنامه، هفت‌خان بخشی از داستان کیکاوس و مازندران است و رخش در چند خان همراه رستم است.",
          en: "In the Shahnameh, the Seven Trials belong to the Kay Kavus and Mazandaran cycle, and Rakhsh accompanies Rostam in several of them."
        },
        illustration: { fa: "نقش نمادین: پهلوان و اسب در راه کوهستان", en: "Symbolic motif: a hero and horse on a mountain road" },
        choices: [
          { label: { fa: "به نخستین خان برو", en: "Go to the first trial" }, targetId: "lion", type: "traditional" },
          { label: { fa: "چه می‌شد اگر رستم یاری می‌پذیرفت؟", en: "What if Rostam had accepted help?" }, targetId: "what-if-help", type: "what-if" }
        ]
      },
      {
        id: "lion", motif: "duel", title: { fa: "خان نخست: شیر", en: "First trial: the lion" },
        text: {
          fa: "در نخستین خان، شیری به خوابگاه رستم نزدیک می‌شود. رخش پیش از بیدارشدن رستم با شیر می‌جنگد و او را از خطر دور می‌کند.",
          en: "In the first trial, a lion approaches while Rostam sleeps. Rakhsh fights the lion before Rostam wakes and keeps him from danger."
        },
        originalNote: {
          fa: "در روایت، رخش در این خان نقشی فعال دارد و رستم پس از بیدارشدن از ماجرا آگاه می‌شود.",
          en: "In the account, Rakhsh plays an active role in this trial, and Rostam learns of it after waking."
        },
        illustration: { fa: "نقش نمادین: اسب و شیر در شب", en: "Symbolic motif: a horse and lion at night" },
        choices: [
          { label: { fa: "راه را ادامه بده", en: "Continue the road" }, targetId: "dragon", type: "traditional" },
          { label: { fa: "به آغاز هفت‌خان برگرد", en: "Return to the start" }, targetId: "setting-out", type: "traditional" }
        ]
      },
      {
        id: "dragon", motif: "duel", title: { fa: "خان سوم: اژدها", en: "Third trial: the dragon" },
        text: {
          fa: "اژدهایی در مسیر ظاهر می‌شود. رستم با رخش هماهنگ می‌کند تا اژدها را از پناهگاهش بیرون بکشد و در نبردی سخت آن را از میان بردارد.",
          en: "A dragon appears on the road. Rostam works with Rakhsh to draw it from cover and defeats it in a hard struggle."
        },
        originalNote: {
          fa: "نبرد با اژدها از خان‌های شناخته‌شدهٔ هفت‌خان است و در نگاره‌های شاهنامه بارها تصویر شده است.",
          en: "The dragon fight is one of the well-known trials and has often been illustrated in Shahnameh manuscripts."
        },
        illustration: { fa: "نقش نمادین: نیزه و اژدها", en: "Symbolic motif: a spear and a dragon" },
        choices: [
          { label: { fa: "به سوی خان جادوگر برو", en: "Continue toward the enchantress" }, targetId: "witch", type: "traditional" },
          { label: { fa: "چه می‌شد اگر رستم بازمی‌گشت؟", en: "What if Rostam had turned back?" }, targetId: "what-if-return", type: "what-if" }
        ]
      },
      {
        id: "witch", motif: "town", title: { fa: "خان جادوگر", en: "The enchantress" },
        text: {
          fa: "در راه، زنی جادوگر با چهره‌ای آرام رستم را می‌فریبد. رستم با یادآوری نام خدا و هوشیاری، نیرنگ او را می‌شناسد و از دام می‌رهد.",
          en: "On the road, an enchantress with a peaceful face tries to deceive Rostam. Remembering God's name and staying alert, he sees through the trick and escapes the trap."
        },
        originalNote: {
          fa: "این خان نشان می‌دهد که خطر هفت‌خان تنها جسمانی نیست؛ فریب و جادو هم بخشی از آزمون‌اند.",
          en: "This trial shows that the dangers are not only physical; deception and magic are part of the test too."
        },
        illustration: { fa: "نقش نمادین: جام و سایه", en: "Symbolic motif: a cup and a shadow" },
        choices: [
          { label: { fa: "به سوی دیو سپید برو", en: "Continue toward the White Demon" }, targetId: "white-div", type: "traditional" },
          { label: { fa: "به خان اژدها برگرد", en: "Return to the dragon trial" }, targetId: "dragon", type: "traditional" }
        ]
      },
      {
        id: "white-div", motif: "duel", title: { fa: "نبرد با دیو سپید", en: "The White Demon" },
        text: {
          fa: "رستم به غار دیو سپید می‌رسد. نبرد سنگین است، اما پهلوان با نیروی خود و یاری رخش بر دیو چیره می‌شود و راه آزادی کیکاوس را می‌گشاید.",
          en: "Rostam reaches the White Demon's cave. The fight is severe, but the hero prevails with his strength and Rakhsh's help, opening the way to free Kay Kavus."
        },
        originalNote: {
          fa: "کشتن دیو سپید از مشهورترین صحنه‌های شاهنامه است و در سنت نگارگری بارها بازنمایی شده است.",
          en: "Slaying the White Demon is one of the Shahnameh's most famous scenes and has often been represented in painting."
        },
        illustration: { fa: "نقش نمادین: غار و گرز", en: "Symbolic motif: a cave and a mace" },
        choices: [
          { label: { fa: "کیکاوس را آزاد کن", en: "Free Kay Kavus" }, targetId: "rescue", type: "traditional" },
          { label: { fa: "چه می‌شد اگر رستم یاری می‌پذیرفت؟", en: "What if Rostam had accepted help?" }, targetId: "what-if-help", type: "what-if" }
        ]
      },
      {
        id: "rescue", motif: "palace", title: { fa: "آزادی کیکاوس", en: "Kay Kavus is freed" },
        text: {
          fa: "رستم کیکاوس را از بند آزاد می‌کند و همراهان به سوی ایران بازمی‌گردند. هفت‌خان با پیروزی به پایان می‌رسد و نام رستم در کنار رخش در حافظهٔ حماسه می‌ماند.",
          en: "Rostam frees Kay Kavus, and the company returns toward Iran. The Seven Trials end in victory, and Rostam's name, together with Rakhsh, remains in the epic's memory."
        },
        originalNote: {
          fa: "پایان این چرخه در شاهنامه به آزادی کیکاوس و بازگشت سپاه مربوط است، نه به یک نبرد پایانی مستقل.",
          en: "In the Shahnameh, this cycle closes with Kay Kavus's release and the army's return rather than a separate final battle."
        },
        illustration: { fa: "نقش نمادین: دروازهٔ شهر و سپیده‌دم", en: "Symbolic motif: a city gate at dawn" },
        ending: true,
        choices: [
          { label: { fa: "هفت‌خان را از آغاز بخوان", en: "Read the trials again" }, targetId: "setting-out", type: "traditional" },
          { label: { fa: "به نبرد دیو سپید برگرد", en: "Return to the White Demon" }, targetId: "white-div", type: "traditional" }
        ]
      },
      {
        id: "what-if-help", motif: "companions", title: { fa: "چه می‌شد اگر رستم یاری می‌پذیرفت؟", en: "What if Rostam had accepted help?" },
        text: {
          fa: "در این شاخهٔ خیالی، رستم پیش از رفتن از یاران و سپاه بیشتری کمک می‌گیرد. این پرسش فقط برای گفت‌وگو دربارهٔ تنهایی پهلوان است و رویداد اصلی شاهنامه نیست.",
          en: "In this imagined branch, Rostam asks companions and more troops for help before setting out. This prompt is for discussing the hero's solitude; it is not an event in the Shahnameh."
        },
        originalNote: {
          fa: "در روایت اصلی، رستم بیشتر خان‌ها را با رخش و نیروی خود می‌گذراند.",
          en: "In the traditional account, Rostam passes most trials with Rakhsh and his own strength."
        },
        illustration: { fa: "نقش نمادین: یاران در راه", en: "Symbolic motif: companions on the road" },
        whatIf: true,
        choices: [
          { label: { fa: "به روایت اصلی برگرد", en: "Return to the traditional account" }, targetId: "setting-out", type: "traditional" },
          { label: { fa: "به نبرد دیو سپید برو", en: "Go to the White Demon" }, targetId: "white-div", type: "traditional" }
        ]
      },
      {
        id: "what-if-return", motif: "road", title: { fa: "چه می‌شد اگر رستم بازمی‌گشت؟", en: "What if Rostam had turned back?" },
        text: {
          fa: "در این مسیر خیالی، رستم پس از خان اژدها به ایران بازمی‌گردد و کیکاوس در بند می‌ماند. این پایان جای روایت پیروزمندانهٔ شاهنامه را نمی‌گیرد.",
          en: "In this imagined path, Rostam returns to Iran after the dragon trial and Kay Kavus remains captive. This ending does not replace the Shahnameh's victorious account."
        },
        originalNote: {
          fa: "در روایت اصلی، رستم راه را ادامه می‌دهد و به آزادی کیکاوس می‌رسد.",
          en: "In the traditional account, Rostam continues and reaches Kay Kavus's liberation."
        },
        illustration: { fa: "نقش نمادین: راه بازگشت", en: "Symbolic motif: the road home" },
        whatIf: true,
        choices: [
          { label: { fa: "به خان اژدها بازگرد", en: "Return to the dragon trial" }, targetId: "dragon", type: "traditional" },
          { label: { fa: "پایان اصلی را ببین", en: "See the traditional ending" }, targetId: "rescue", type: "traditional" }
        ]
      }
    ]
  },
  {
    id: "jamshid",
    title: { fa: "جمشید و فروغ فرّه", en: "Jamshid and the Loss of Farr" },
    intro: {
      fa: "جمشید در روایت شاهنامه پادشاهی آبادان‌گر است که در اوج قدرت، فرّه ایزدی را از دست می‌دهد و زمینهٔ برآمدن ضحاک فراهم می‌شود.",
      en: "In the Shahnameh, Jamshid is a king who builds and civilizes, but at the height of his power he loses the divine farr, opening the way for Zahhak."
    },
    startSceneId: "golden-age",
    lesson: {
      fa: "این روایت یادآور می‌شود که توانایی و سازندگی با فروتنی پیوند دارد؛ غرور می‌تواند دستاوردهای بزرگ را نیز به خطر بیندازد.",
      en: "The story suggests that skill and building go with humility; pride can endanger even great achievements."
    },
    sources: [
      { title: { fa: "گنجور · شاهنامه، داستان جمشید", en: "Ganjoor · Shahnameh, Jamshid" }, url: "https://ganjoor.net/ferdousi/shahname/jamshid" }
    ],
    scenes: [
      {
        id: "golden-age", motif: "palace", title: { fa: "روزگار آبادانی", en: "A time of building" },
        text: {
          fa: "جمشید در روایت شاهنامه به ساختن ابزار، بافتن جامه، تقسیم جامعه و آبادانی شهرها نسبت داده می‌شود. در روزگار او مردم زندگی بهتری می‌یابند.",
          en: "In the Shahnameh, Jamshid is associated with making tools, weaving cloth, organizing society, and building cities. In his time, people find a better life."
        },
        originalNote: {
          fa: "روایت شاهنامه جمشید را با فرهنگ، پیشه و آبادانی پیوند می‌دهد و او را یکی از پادشاهان اساطیری می‌داند.",
          en: "The Shahnameh links Jamshid with culture, crafts, and settlement and presents him as one of the mythological kings."
        },
        illustration: { fa: "نقش نمادین: کارگاه و شهر", en: "Symbolic motif: a workshop and a city" },
        choices: [
          { label: { fa: "به اوج قدرت او برو", en: "Go to the height of his power" }, targetId: "pride", type: "traditional" },
          { label: { fa: "چه می‌شد اگر فروتن می‌ماند؟", en: "What if he had remained humble?" }, targetId: "what-if-humble", type: "what-if" }
        ]
      },
      {
        id: "pride", motif: "palace", title: { fa: "غرور و رفتن فرّه", en: "Pride and the departure of farr" },
        text: {
          fa: "جمشید در اوج قدرت به خود می‌بالد و خود را یگانه می‌داند. در روایت، فرّه ایزدی از او دور می‌شود و شکوه پادشاهی‌اش رنگ می‌بازد.",
          en: "At the height of power, Jamshid boasts and sees himself as unique. In the account, the divine farr leaves him and the glory of his rule fades."
        },
        originalNote: {
          fa: "در شاهنامه، از دست رفتن فرّه با ادعای برتری جمشید پیوند دارد و زمینهٔ سقوط او را می‌سازد.",
          en: "In the Shahnameh, the loss of farr is tied to Jamshid's claim of supremacy and sets up his fall."
        },
        illustration: { fa: "نقش نمادین: تخت و سایهٔ دور", en: "Symbolic motif: a throne and a receding shadow" },
        choices: [
          { label: { fa: "برآمدن ضحاک را دنبال کن", en: "Follow Zahhak's rise" }, targetId: "zahhak-arrives", type: "traditional" },
          { label: { fa: "چه می‌شد اگر فرّه بازمی‌گشت؟", en: "What if farr returned?" }, targetId: "what-if-humble", type: "what-if" }
        ]
      },
      {
        id: "zahhak-arrives", motif: "armies", title: { fa: "برآمدن ضحاک", en: "Zahhak advances" },
        text: {
          fa: "با ضعیف‌شدن پادشاهی جمشید، ضحاک قدرت می‌گیرد و بر ایران چیره می‌شود. جمشید گریزان می‌شود، اما سرانجام به بند می‌افتد.",
          en: "As Jamshid's rule weakens, Zahhak gains power and prevails over Iran. Jamshid flees but is eventually captured."
        },
        originalNote: {
          fa: "داستان ضحاک در شاهنامه دنبالهٔ سقوط جمشید است؛ این دو روایت در یک چرخه خوانده می‌شوند.",
          en: "Zahhak's story follows Jamshid's fall in the Shahnameh; the two narratives belong to one cycle."
        },
        illustration: { fa: "نقش نمادین: سپاه در افق", en: "Symbolic motif: an army on the horizon" },
        choices: [
          { label: { fa: "پایان جمشید را ببین", en: "See Jamshid's end" }, targetId: "fall", type: "traditional" },
          { label: { fa: "چه می‌شد اگر جمشید می‌ماند؟", en: "What if Jamshid had stayed?" }, targetId: "what-if-humble", type: "what-if" }
        ]
      },
      {
        id: "fall", motif: "mountain", title: { fa: "پایان پادشاهی", en: "The end of a reign" },
        text: {
          fa: "ضحاک جمشید را درمی‌یابد و به فرجام می‌رساند. با این پایان، چرخهٔ ضحاک و کاوه و فریدون آغاز می‌شود.",
          en: "Zahhak catches Jamshid and brings him to his end. With this close, the cycle of Zahhak, Kaveh, and Fereydun begins."
        },
        originalNote: {
          fa: "در سنت شاهنامه، سرنوشت جمشید به دست ضحاک رقم می‌خورد و پس از آن داستان کاوه و فریدون می‌آید.",
          en: "In the Shahnameh tradition, Jamshid's fate is sealed by Zahhak, and the story of Kaveh and Fereydun follows."
        },
        illustration: { fa: "نقش نمادین: کوه و تاج افتاده", en: "Symbolic motif: a mountain and a fallen crown" },
        ending: true,
        choices: [
          { label: { fa: "داستان را از آغاز بخوان", en: "Read from the beginning" }, targetId: "golden-age", type: "traditional" },
          { label: { fa: "به داستان ضحاک و کاوه برو", en: "Go to Zahhak and Kaveh" }, targetId: "zahhak-arrives", type: "traditional" }
        ]
      },
      {
        id: "what-if-humble", motif: "town", title: { fa: "چه می‌شد اگر جمشید فروتن می‌ماند؟", en: "What if Jamshid had stayed humble?" },
        text: {
          fa: "در این شاخهٔ خیالی، جمشید قدرت را با فروتنی به کار می‌برد و فرّه را نگه می‌دارد. این پرسش اخلاقی است و رویداد اصلی شاهنامه را تغییر نمی‌دهد.",
          en: "In this imagined branch, Jamshid uses power with humility and keeps the farr. This is an ethical prompt and does not change the Shahnameh's main account."
        },
        originalNote: {
          fa: "روایت اصلی، از دست رفتن فرّه و برآمدن ضحاک را در پی دارد.",
          en: "The traditional account leads to the loss of farr and Zahhak's rise."
        },
        illustration: { fa: "نقش نمادین: تخت و مردم", en: "Symbolic motif: a throne and the people" },
        whatIf: true,
        choices: [
          { label: { fa: "به روایت اصلی برگرد", en: "Return to the traditional account" }, targetId: "pride", type: "traditional" },
          { label: { fa: "پایان اصلی را ببین", en: "See the traditional ending" }, targetId: "fall", type: "traditional" }
        ]
      }
    ]
  },
  {
    id: "siyavash",
    title: { fa: "سیاوش و آتش", en: "Siyavash and the Fire" },
    intro: {
      fa: "سیاوش، شاهزادهٔ پاک‌دامن، در دربار کیکاوس به اتهام ناروا آزموده می‌شود. روایت او از آتش می‌گذرد و به توران و تراژدی می‌رسد.",
      en: "Siyavash, a prince of integrity, is falsely accused at Kay Kavus's court. His story passes through fire and ends in Turan in tragedy."
    },
    startSceneId: "accusation",
    lesson: {
      fa: "این روایت از پاکی، بی‌گناهی و بهای راست‌گویی در فضای قدرت می‌گوید و یادآور می‌شود که دادخواهی همیشه آسان نیست.",
      en: "The story speaks of purity, innocence, and the cost of honesty around power, reminding us that seeking justice is not always easy."
    },
    sources: [
      { title: { fa: "گنجور · شاهنامه، داستان سیاوش", en: "Ganjoor · Shahnameh, Siyavash" }, url: "https://ganjoor.net/ferdousi/shahname/siavosh" }
    ],
    scenes: [
      {
        id: "accusation", motif: "palace", title: { fa: "اتهام در دربار", en: "An accusation at court" },
        text: {
          fa: "سودابه، همسر کیکاوس، به سیاوش اتهامی ناروا می‌زند. سیاوش خود را بی‌گناه می‌داند و برای اثبات پاکی‌اش پذیرای آزمون می‌شود.",
          en: "Sudabeh, Kay Kavus's wife, makes a false accusation against Siyavash. He declares his innocence and accepts an ordeal to prove it."
        },
        originalNote: {
          fa: "در شاهنامه، اتهام سودابه و آزمون آتش از صحنه‌های محوری داستان سیاوش است.",
          en: "In the Shahnameh, Sudabeh's accusation and the fire ordeal are central scenes in Siyavash's story."
        },
        illustration: { fa: "نقش نمادین: بارگاه و پرده", en: "Symbolic motif: a court and a curtain" },
        choices: [
          { label: { fa: "آزمون آتش را دنبال کن", en: "Follow the fire ordeal" }, targetId: "ordeal", type: "traditional" },
          { label: { fa: "چه می‌شد اگر سیاوش می‌ماند؟", en: "What if Siyavash had stayed?" }, targetId: "what-if-stay", type: "what-if" }
        ]
      },
      {
        id: "ordeal", motif: "duel", title: { fa: "گذر از آتش", en: "Through the fire" },
        text: {
          fa: "سیاوش سوار بر اسب از میان آتش می‌گذرد و سالم بیرون می‌آید. بی‌گناهی او آشکار می‌شود، اما زخم اتهام از میان نمی‌رود.",
          en: "Siyavash rides through the fire and emerges unharmed. His innocence is revealed, but the wound of the accusation remains."
        },
        originalNote: {
          fa: "در روایت، گذر سیاوش از آتش بی‌گناهی او را نشان می‌دهد و جایگاهش را در دربار دشوار می‌کند.",
          en: "In the account, Siyavash's passage through fire demonstrates his innocence and complicates his place at court."
        },
        illustration: { fa: "نقش نمادین: اسب و شعله", en: "Symbolic motif: a horse and flames" },
        choices: [
          { label: { fa: "به سوی توران برو", en: "Continue toward Turan" }, targetId: "exile", type: "traditional" },
          { label: { fa: "به دربار برگرد", en: "Return to the court" }, targetId: "accusation", type: "traditional" }
        ]
      },
      {
        id: "exile", motif: "traveler", title: { fa: "رفتن به توران", en: "Departure for Turan" },
        text: {
          fa: "سیاوش از ایران دور می‌شود و به توران می‌رسد. افراسیاب در آغاز او را گرامی می‌دارد و پذیرای او می‌شود.",
          en: "Siyavash leaves Iran and reaches Turan. Afrasiyab initially receives him with honour."
        },
        originalNote: {
          fa: "در شاهنامه، سفر سیاوش به توران و پیوند او با فرنگیس بخش تازه‌ای از روایت را می‌سازد.",
          en: "In the Shahnameh, Siyavash's journey to Turan and his bond with Farangis open a new part of the story."
        },
        illustration: { fa: "نقش نمادین: کاروان در دشت", en: "Symbolic motif: a caravan on a plain" },
        choices: [
          { label: { fa: "پیوند با فرنگیس را ببین", en: "See the bond with Farangis" }, targetId: "farangis", type: "traditional" },
          { label: { fa: "چه می‌شد اگر در ایران می‌ماند؟", en: "What if he had stayed in Iran?" }, targetId: "what-if-stay", type: "what-if" }
        ]
      },
      {
        id: "farangis", motif: "town", title: { fa: "فرنگیس", en: "Farangis" },
        text: {
          fa: "سیاوش با فرنگیس، دختر افراسیاب، پیوند می‌بندد. این پیوند در آغاز امید به آشتی می‌آورد، اما بدگویی و بدگمانی در دربار توران ادامه دارد.",
          en: "Siyavash marries Farangis, Afrasiyab's daughter. The union initially brings hope of peace, but slander and suspicion continue at the Turanian court."
        },
        originalNote: {
          fa: "فرنگیس در ادامهٔ روایت مادر کیخسرو می‌شود و سرنوشت او با چرخهٔ کیخسرو پیوند می‌یابد.",
          en: "Farangis later becomes Kay Khosrow's mother, linking her fate to the Kay Khosrow cycle."
        },
        illustration: { fa: "نقش نمادین: باغ و دو چهره", en: "Symbolic motif: a garden and two figures" },
        choices: [
          { label: { fa: "بدگمانی دربار را دنبال کن", en: "Follow the court's suspicion" }, targetId: "betrayal", type: "traditional" },
          { label: { fa: "به سفر سیاوش برگرد", en: "Return to Siyavash's journey" }, targetId: "exile", type: "traditional" }
        ]
      },
      {
        id: "betrayal", motif: "armies", title: { fa: "فرمان افراسیاب", en: "Afrasiyab's order" },
        text: {
          fa: "بدگویان، افراسیاب را نسبت به سیاوش بدگمان می‌کنند. سرانجام فرمان کشتن سیاوش صادر می‌شود و تراژدی روایت کامل می‌شود.",
          en: "Slanderers make Afrasiyab suspicious of Siyavash. Eventually the order is given to kill him, completing the tragedy."
        },
        originalNote: {
          fa: "کشته‌شدن سیاوش در توران یکی از تلخ‌ترین رخدادهای شاهنامه است و زمینهٔ کین‌خواهی کیخسرو را می‌سازد.",
          en: "Siyavash's killing in Turan is one of the Shahnameh's bitterest events and sets up Kay Khosrow's quest for justice."
        },
        illustration: { fa: "نقش نمادین: شمشیر و آسمان تیره", en: "Symbolic motif: a sword and a dark sky" },
        choices: [
          { label: { fa: "سوگ سیاوش را ببین", en: "See the mourning for Siyavash" }, targetId: "mourning", type: "traditional" },
          { label: { fa: "چه می‌شد اگر دربار آگاه می‌شد؟", en: "What if the court had known the truth?" }, targetId: "what-if-stay", type: "what-if" }
        ]
      },
      {
        id: "mourning", motif: "mountain", title: { fa: "سوگ و کین‌خواهی", en: "Mourning and the call for justice" },
        text: {
          fa: "مرگ سیاوش به سوگ بزرگی بدل می‌شود. در ادامهٔ چرخه، کیخسرو برای دادخواهی و بازگرداندن حق پدرش بزرگ می‌شود.",
          en: "Siyavash's death becomes a great mourning. In the following cycle, Kay Khosrow grows up to seek justice for his father."
        },
        originalNote: {
          fa: "روایت شاهنامه مرگ سیاوش را به زنجیرهٔ کیخسرو و نبردهای او با توران پیوند می‌دهد.",
          en: "The Shahnameh links Siyavash's death to the Kay Khosrow cycle and his wars with Turan."
        },
        illustration: { fa: "نقش نمادین: آتش سوگ و کوه", en: "Symbolic motif: a mourning fire and a mountain" },
        ending: true,
        choices: [
          { label: { fa: "داستان را از آغاز بخوان", en: "Read from the beginning" }, targetId: "accusation", type: "traditional" },
          { label: { fa: "به آزمون آتش برگرد", en: "Return to the fire ordeal" }, targetId: "ordeal", type: "traditional" }
        ]
      },
      {
        id: "what-if-stay", motif: "road", title: { fa: "چه می‌شد اگر سیاوش می‌ماند؟", en: "What if Siyavash had stayed?" },
        text: {
          fa: "در این شاخهٔ خیالی، سیاوش در ایران می‌ماند و اتهام با گفت‌وگو حل می‌شود. این مسیر برای اندیشیدن به جایگزین‌های روایت است و رخداد شاهنامه نیست.",
          en: "In this imagined branch, Siyavash stays in Iran and the accusation is resolved through dialogue. This path is for reflecting on alternatives, not a Shahnameh event."
        },
        originalNote: {
          fa: "در روایت اصلی، سیاوش به توران می‌رود و سرنوشت او در آن سرزمین رقم می‌خورد.",
          en: "In the traditional account, Siyavash goes to Turan and his fate is decided there."
        },
        illustration: { fa: "نقش نمادین: دو راه در دشت", en: "Symbolic motif: two roads on a plain" },
        whatIf: true,
        choices: [
          { label: { fa: "به روایت اصلی برگرد", en: "Return to the traditional account" }, targetId: "exile", type: "traditional" },
          { label: { fa: "پایان اصلی را ببین", en: "See the traditional ending" }, targetId: "mourning", type: "traditional" }
        ]
      }
    ]
  },
  {
    id: "bijan-manijeh",
    title: { fa: "بیژن و منیژه", en: "Bizhan and Manizheh" },
    intro: {
      fa: "بیژن، پهلوان ایرانی، در مأموریتی به توران می‌رود و در آنجا با منیژه آشنا می‌شود. داستان به زندان و سپس رهایی او می‌رسد.",
      en: "Bizhan, an Iranian hero, goes on a mission to Turan, where he meets Manizheh. The story leads to imprisonment and then rescue."
    },
    startSceneId: "mission",
    lesson: {
      fa: "این روایت از دل‌بستگی، وفاداری و یاریِ دوستان می‌گوید؛ رهایی بیژن بدون همدلی منیژه و کوشش رستم ممکن نمی‌شود.",
      en: "The story speaks of attachment, loyalty, and help from friends; Bizhan's rescue depends on Manizheh's compassion and Rostam's effort."
    },
    sources: [
      { title: { fa: "گنجور · شاهنامه، داستان بیژن", en: "Ganjoor · Shahnameh, Bizhan" }, url: "https://ganjoor.net/ferdousi/shahname/bizhan" }
    ],
    scenes: [
      {
        id: "mission", motif: "traveler", title: { fa: "مأموریت در توران", en: "A mission in Turan" },
        text: {
          fa: "بیژن برای نبرد با گرازان وحشی به سرزمین توران فرستاده می‌شود. او مأموریتش را انجام می‌دهد، اما در بازگشت مسیرش به باغی پر از زیبایی می‌رسد.",
          en: "Bizhan is sent to Turan to deal with wild boars. He completes the mission, but on the way back his road leads to a beautiful garden."
        },
        originalNote: {
          fa: "در شاهنامه، مأموریت بیژن و ورود او به باغ منیژه آغاز داستان است.",
          en: "In the Shahnameh, Bizhan's mission and his entry into Manizheh's garden begin the story."
        },
        illustration: { fa: "نقش نمادین: پهلوان و دشت", en: "Symbolic motif: a hero and a plain" },
        choices: [
          { label: { fa: "به باغ منیژه برو", en: "Enter Manizheh's garden" }, targetId: "garden", type: "traditional" },
          { label: { fa: "چه می‌شد اگر بیژن بازمی‌گشت؟", en: "What if Bizhan had returned?" }, targetId: "what-if-trust", type: "what-if" }
        ]
      },
      {
        id: "garden", motif: "town", title: { fa: "باغ منیژه", en: "Manizheh's garden" },
        text: {
          fa: "بیژن و منیژه در باغ با یکدیگر آشنا می‌شوند و دل‌بستگی میانشان شکل می‌گیرد. منیژه او را به مهمانی می‌خواند، بی‌آنکه پایان دشوار راه را بدانند.",
          en: "Bizhan and Manizheh meet in the garden and grow attached. She invites him to a gathering, neither knowing how difficult the road will become."
        },
        originalNote: {
          fa: "در روایت، دیدار در باغ و مهمانی منیژه زمینهٔ گرفتارشدن بیژن را فراهم می‌کند.",
          en: "In the account, the garden meeting and Manizheh's gathering set up Bizhan's capture."
        },
        illustration: { fa: "نقش نمادین: باغ و جام", en: "Symbolic motif: a garden and a cup" },
        choices: [
          { label: { fa: "گرفتارشدن بیژن را دنبال کن", en: "Follow Bizhan's capture" }, targetId: "capture", type: "traditional" },
          { label: { fa: "به مأموریت برگرد", en: "Return to the mission" }, targetId: "mission", type: "traditional" }
        ]
      },
      {
        id: "capture", motif: "palace", title: { fa: "گرفتار در توران", en: "Captured in Turan" },
        text: {
          fa: "خبر حضور بیژن به افراسیاب می‌رسد و او دستور بازداشت پهلوان را می‌دهد. بیژن اسیر می‌شود و منیژه در اندوه او می‌ماند.",
          en: "News of Bizhan reaches Afrasiyab, who orders the hero's arrest. Bizhan is captured, and Manizheh is left in sorrow."
        },
        originalNote: {
          fa: "در شاهنامه، خشم افراسیاب و گرفتاری بیژن، داستان را به سوی رهایی و کین‌خواهی می‌برد.",
          en: "In the Shahnameh, Afrasiyab's anger and Bizhan's captivity move the story toward rescue and retribution."
        },
        illustration: { fa: "نقش نمادین: زندان و پرده", en: "Symbolic motif: a prison and a curtain" },
        choices: [
          { label: { fa: "چاه بیژن را ببین", en: "See Bizhan's pit" }, targetId: "pit", type: "traditional" },
          { label: { fa: "به باغ برگرد", en: "Return to the garden" }, targetId: "garden", type: "traditional" }
        ]
      },
      {
        id: "pit", motif: "mountain", title: { fa: "چاه و وفاداری", en: "The pit and loyalty" },
        text: {
          fa: "بیژن در چاهی زندانی می‌شود و منیژه برای او غذا و خبر می‌برد. وفاداری منیژه در روزهای دشوار ادامه می‌یابد.",
          en: "Bizhan is imprisoned in a pit, and Manizheh brings him food and news. Her loyalty continues through the hard days."
        },
        originalNote: {
          fa: "در روایت، منیژه در نگهداری و یاری بیژن نقش مهمی دارد و زمینهٔ رسیدن رستم را فراهم می‌کند.",
          en: "In the account, Manizheh plays an important role in supporting Bizhan and preparing Rostam's arrival."
        },
        illustration: { fa: "نقش نمادین: چاه و ستاره", en: "Symbolic motif: a pit and a star" },
        choices: [
          { label: { fa: "آمدن رستم را دنبال کن", en: "Follow Rostam's arrival" }, targetId: "rescue", type: "traditional" },
          { label: { fa: "به گرفتارشدن برگرد", en: "Return to the capture" }, targetId: "capture", type: "traditional" }
        ]
      },
      {
        id: "rescue", motif: "companions", title: { fa: "رهایی بیژن", en: "Bizhan is rescued" },
        text: {
          fa: "رستم برای یافتن بیژن به توران می‌رود و با نیرنگ و دلیری او را از چاه بیرون می‌آورد. منیژه نیز در این رهایی همراه است.",
          en: "Rostam travels to Turan to find Bizhan and, with courage and strategy, brings him out of the pit. Manizheh is part of the rescue too."
        },
        originalNote: {
          fa: "در شاهنامه، رستم در لباس بازرگان به توران می‌رود و بیژن را آزاد می‌کند.",
          en: "In the Shahnameh, Rostam travels to Turan in merchant's disguise and frees Bizhan."
        },
        illustration: { fa: "نقش نمادین: طناب و چاه", en: "Symbolic motif: a rope and a pit" },
        choices: [
          { label: { fa: "بازگشت به ایران را ببین", en: "See the return to Iran" }, targetId: "return", type: "traditional" },
          { label: { fa: "به چاه بیژن برگرد", en: "Return to the pit" }, targetId: "pit", type: "traditional" }
        ]
      },
      {
        id: "return", motif: "road", title: { fa: "بازگشت", en: "The return" },
        text: {
          fa: "بیژن و منیژه راهی ایران می‌شوند و داستان با بازگشت آن‌ها به خانه به پایان می‌رسد. یاد وفاداری منیژه در روایت باقی می‌ماند.",
          en: "Bizhan and Manizheh set out for Iran, and the story closes with their return home. The memory of Manizheh's loyalty remains."
        },
        originalNote: {
          fa: "پایان روایت در شاهنامه به بازگشت بیژن و پیوند او با منیژه مربوط است.",
          en: "The Shahnameh's ending concerns Bizhan's return and his bond with Manizheh."
        },
        illustration: { fa: "نقش نمادین: کاروان در سپیده‌دم", en: "Symbolic motif: a caravan at dawn" },
        ending: true,
        choices: [
          { label: { fa: "داستان را از آغاز بخوان", en: "Read from the beginning" }, targetId: "mission", type: "traditional" },
          { label: { fa: "به رهایی بیژن برگرد", en: "Return to the rescue" }, targetId: "rescue", type: "traditional" }
        ]
      },
      {
        id: "what-if-trust", motif: "road", title: { fa: "چه می‌شد اگر بیژن بازمی‌گشت؟", en: "What if Bizhan had returned?" },
        text: {
          fa: "در این شاخهٔ خیالی، بیژن پس از مأموریت بی‌درنگ به ایران بازمی‌گردد و از باغ منیژه می‌گذرد. این پرسش برای اندیشیدن به انتخاب‌های داستان است.",
          en: "In this imagined branch, Bizhan returns to Iran immediately after his mission and passes by Manizheh's garden. This prompt invites reflection on the story's choices."
        },
        originalNote: {
          fa: "در روایت اصلی، ورود او به باغ و دیدار با منیژه داستان را پیش می‌برد.",
          en: "In the traditional account, his entry into the garden and meeting with Manizheh drive the story."
        },
        illustration: { fa: "نقش نمادین: دو راه و باغ", en: "Symbolic motif: two roads and a garden" },
        whatIf: true,
        choices: [
          { label: { fa: "به روایت اصلی برگرد", en: "Return to the traditional account" }, targetId: "garden", type: "traditional" },
          { label: { fa: "پایان اصلی را ببین", en: "See the traditional ending" }, targetId: "return", type: "traditional" }
        ]
      }
    ]
  },
  {
    id: "esfandiyar",
    title: { fa: "رستم و اسفندیار", en: "Rostam and Esfandiyar" },
    intro: {
      fa: "اسفندیار، پهلوان رویین‌تن، برای آوردن رستم به دربار گشتاسپ می‌آید. رویارویی این دو پهلوان به یکی از تلخ‌ترین داستان‌های شاهنامه بدل می‌شود.",
      en: "Esfandiyar, the invulnerable hero, comes to bring Rostam to Goshtasp's court. Their confrontation becomes one of the Shahnameh's bitterest stories."
    },
    startSceneId: "summons",
    lesson: {
      fa: "این داستان از تقابل وظیفه و آزادی، و از بهای نبرد میان دو پهلوان بزرگ می‌گوید؛ هیچ‌کدام به‌سادگی بر حق نیستند.",
      en: "The story tells of duty against freedom and the cost of battle between two great heroes; neither side is simply in the right."
    },
    sources: [
      { title: { fa: "گنجور · شاهنامه، داستان اسفندیار", en: "Ganjoor · Shahnameh, Esfandiyar" }, url: "https://ganjoor.net/ferdousi/shahname/esfandyar" }
    ],
    scenes: [
      {
        id: "summons", motif: "palace", title: { fa: "فرمان گشتاسپ", en: "Goshtasp's command" },
        text: {
          fa: "گشتاسپ، اسفندیار را مأمور می‌کند رستم را به دربار بیاورد. اسفندیار با سپاه راهی سیستان می‌شود، در حالی که از سرانجام این مأموریت آگاه نیست.",
          en: "Goshtasp orders Esfandiyar to bring Rostam to court. Esfandiyar sets out for Sistan with an army, unaware of how the mission will end."
        },
        originalNote: {
          fa: "در شاهنامه، مأموریت اسفندیار و امتناع رستم از آمدن، زمینهٔ رویارویی را می‌سازد.",
          en: "In the Shahnameh, Esfandiyar's mission and Rostam's refusal to come set up the confrontation."
        },
        illustration: { fa: "نقش نمادین: سپاه و درفش", en: "Symbolic motif: an army and a banner" },
        choices: [
          { label: { fa: "گفت‌وگوی دو پهلوان را ببین", en: "See the heroes' dialogue" }, targetId: "demand", type: "traditional" },
          { label: { fa: "چه می‌شد اگر آشتی می‌کردند؟", en: "What if they had reconciled?" }, targetId: "what-if-reconcile", type: "what-if" }
        ]
      },
      {
        id: "demand", motif: "town", title: { fa: "خواست اسفندیار", en: "Esfandiyar's demand" },
        text: {
          fa: "اسفندیار از رستم می‌خواهد همراه او به دربار برود. رستم می‌گوید آزاد است و تن به بند نمی‌دهد. گفت‌وگو به تندی می‌گراید.",
          en: "Esfandiyar asks Rostam to accompany him to court. Rostam says he is free and will not be bound. The exchange grows tense."
        },
        originalNote: {
          fa: "در روایت، اختلاف بر سر آزادی رستم و اقتدار پادشاه، هستهٔ کشمکش است.",
          en: "In the account, the dispute over Rostam's freedom and the king's authority is the core of the conflict."
        },
        illustration: { fa: "نقش نمادین: دو پهلوان و درفش", en: "Symbolic motif: two heroes and a banner" },
        choices: [
          { label: { fa: "نبرد آغاز شود", en: "Let the battle begin" }, targetId: "first-battle", type: "traditional" },
          { label: { fa: "به فرمان گشتاسپ برگرد", en: "Return to Goshtasp's command" }, targetId: "summons", type: "traditional" }
        ]
      },
      {
        id: "first-battle", motif: "duel", title: { fa: "نبرد نخست", en: "The first battle" },
        text: {
          fa: "دو پهلوان با یکدیگر می‌جنگند. اسفندیار رویین‌تن است و زخم بر او کارگر نیست؛ رستم درمی‌یابد که این نبرد با زور بازو پایان نمی‌یابد.",
          en: "The two heroes fight. Esfandiyar's body is invulnerable and wounds do not affect him; Rostam realizes the battle will not end by strength alone."
        },
        originalNote: {
          fa: "رویین‌تنی اسفندیار در شاهنامه، نبرد را به مسئله‌ای فراتر از زور بدل می‌کند.",
          en: "Esfandiyar's invulnerability in the Shahnameh turns the battle into more than a contest of strength."
        },
        illustration: { fa: "نقش نمادین: دو سپر و نیزه", en: "Symbolic motif: two shields and spears" },
        choices: [
          { label: { fa: "به سیمرغ پناه ببر", en: "Seek the Simorgh's counsel" }, targetId: "simorgh", type: "traditional" },
          { label: { fa: "چه می‌شد اگر آشتی می‌کردند؟", en: "What if they had reconciled?" }, targetId: "what-if-reconcile", type: "what-if" }
        ]
      },
      {
        id: "simorgh", motif: "mountain", title: { fa: "راز رویین‌تنی", en: "The secret of invulnerability" },
        text: {
          fa: "رستم از سیمرغ یاری می‌خواهد. سیمرغ به او می‌گوید که تنها نقطهٔ آسیب‌پذیر اسفندیار چشمان اوست و راهی برای ساختن تیری ویژه نشان می‌دهد.",
          en: "Rostam asks the Simorgh for help. The Simorgh tells him that Esfandiyar's only vulnerable point is his eyes and shows him how to make a special arrow."
        },
        originalNote: {
          fa: "در شاهنامه، یاری سیمرغ و تیر ویژه، راه پایان‌دادن به نبرد را نشان می‌دهد.",
          en: "In the Shahnameh, the Simorgh's help and the special arrow show how the battle can be ended."
        },
        illustration: { fa: "نقش نمادین: پر سیمرغ و کوه", en: "Symbolic motif: a Simorgh feather and a mountain" },
        choices: [
          { label: { fa: "تیر آخر را ببین", en: "See the final arrow" }, targetId: "final-arrow", type: "traditional" },
          { label: { fa: "به نبرد نخست برگرد", en: "Return to the first battle" }, targetId: "first-battle", type: "traditional" }
        ]
      },
      {
        id: "final-arrow", motif: "duel", title: { fa: "تیر و پایان", en: "The arrow and the end" },
        text: {
          fa: "رستم تیر را رها می‌کند و اسفندیار از پای درمی‌آید. پیروزی برای رستم تلخ است، زیرا پهلوانی بزرگ و پاک‌دامن را از دست داده است.",
          en: "Rostam releases the arrow and Esfandiyar falls. The victory is bitter for Rostam, who has lost a great and honourable hero."
        },
        originalNote: {
          fa: "در روایت، مرگ اسفندیار با اندوه و پشیمانی همراه است و پیروزی رستم را به سوگ نزدیک می‌کند.",
          en: "In the account, Esfandiyar's death is accompanied by grief and regret, bringing Rostam's victory close to mourning."
        },
        illustration: { fa: "نقش نمادین: کمان و درخت", en: "Symbolic motif: a bow and a tree" },
        choices: [
          { label: { fa: "اندوه پایان را ببین", en: "See the sorrow of the ending" }, targetId: "grief", type: "traditional" },
          { label: { fa: "به راز سیمرغ برگرد", en: "Return to the Simorgh's secret" }, targetId: "simorgh", type: "traditional" }
        ]
      },
      {
        id: "grief", motif: "mountain", title: { fa: "پایان تلخ", en: "A bitter close" },
        text: {
          fa: "مرگ اسفندیار به سوگ بدل می‌شود و پیوندهای خانوادگی و سیاسی را دشوارتر می‌کند. داستان با یاد پهلوان ازدست‌رفته به پایان می‌رسد.",
          en: "Esfandiyar's death becomes a mourning and complicates family and political ties. The story closes with the memory of the lost hero."
        },
        originalNote: {
          fa: "در سنت شاهنامه، داستان رستم و اسفندیار از تراژیک‌ترین چرخه‌های پهلوانی است.",
          en: "In the Shahnameh tradition, Rostam and Esfandiyar is one of the most tragic heroic cycles."
        },
        illustration: { fa: "نقش نمادین: کوه و پرچم افتاده", en: "Symbolic motif: a mountain and a fallen banner" },
        ending: true,
        choices: [
          { label: { fa: "داستان را از آغاز بخوان", en: "Read from the beginning" }, targetId: "summons", type: "traditional" },
          { label: { fa: "به نبرد نخست برگرد", en: "Return to the first battle" }, targetId: "first-battle", type: "traditional" }
        ]
      },
      {
        id: "what-if-reconcile", motif: "companions", title: { fa: "چه می‌شد اگر آشتی می‌کردند؟", en: "What if they had reconciled?" },
        text: {
          fa: "در این شاخهٔ خیالی، دو پهلوان پیش از نبرد گفت‌وگو می‌کنند و به جای رویارویی، راهی برای حل اختلاف می‌یابند. این پایان در شاهنامه رخ نمی‌دهد.",
          en: "In this imagined branch, the two heroes talk before battle and find a way to settle their dispute instead of fighting. This ending does not occur in the Shahnameh."
        },
        originalNote: {
          fa: "روایت اصلی به نبرد و مرگ اسفندیار می‌رسد و پایان آشتی در آن نیست.",
          en: "The traditional account leads to battle and Esfandiyar's death; it does not contain a reconciliation ending."
        },
        illustration: { fa: "نقش نمادین: دو دست و پیمان", en: "Symbolic motif: two hands and an agreement" },
        whatIf: true,
        choices: [
          { label: { fa: "به گفت‌وگوی پهلوانان برگرد", en: "Return to the heroes' dialogue" }, targetId: "demand", type: "traditional" },
          { label: { fa: "پایان اصلی را ببین", en: "See the traditional ending" }, targetId: "grief", type: "traditional" }
        ]
      }
    ]
  },
  {
    id: "rostam-shaghad",
    title: { fa: "مرگ رستم", en: "The Death of Rostam" },
    intro: {
      fa: "شغاد، برادر ناتنی رستم، برای کشتن او نیرنگ می‌چیند. این روایت پایانی تلخ برای چرخهٔ پهلوانی رستم است.",
      en: "Shaghad, Rostam's half-brother, plots to kill him. This narrative is a bitter close to Rostam's heroic cycle."
    },
    startSceneId: "hunt",
    lesson: {
      fa: "این پایان از نیرنگ و حسد می‌گوید و یادآور می‌شود که پهلوانی نیز در برابر خیانت آسیب‌پذیر است.",
      en: "The ending speaks of deceit and envy and reminds us that even heroism is vulnerable to betrayal."
    },
    sources: [
      { title: { fa: "گنجور · شاهنامه، داستان شغاد", en: "Ganjoor · Shahnameh, Shaghad" }, url: "https://ganjoor.net/ferdousi/shahname/shqad" }
    ],
    scenes: [
      {
        id: "hunt", motif: "traveler", title: { fa: "شکار در دشت", en: "A hunt on the plain" },
        text: {
          fa: "رستم و شغاد برای شکار به دشت می‌روند. شغاد در ظاهر همراه است، اما در دل نقشه‌ای برای کشتن برادر دارد.",
          en: "Rostam and Shaghad go hunting on the plain. Shaghad appears to be a companion, but he is planning to kill his brother."
        },
        originalNote: {
          fa: "در شاهنامه، حسد شغاد و نیرنگ او زمینهٔ مرگ رستم را فراهم می‌کند.",
          en: "In the Shahnameh, Shaghad's envy and deceit set up Rostam's death."
        },
        illustration: { fa: "نقش نمادین: دشت و اسب", en: "Symbolic motif: a plain and a horse" },
        choices: [
          { label: { fa: "نقشهٔ شغاد را دنبال کن", en: "Follow Shaghad's plan" }, targetId: "pit", type: "traditional" },
          { label: { fa: "چه می‌شد اگر رستم هشدار می‌گرفت؟", en: "What if Rostam had been warned?" }, targetId: "what-if-warned", type: "what-if" }
        ]
      },
      {
        id: "pit", motif: "mountain", title: { fa: "چاه‌های پنهان", en: "The hidden pits" },
        text: {
          fa: "شغاد در مسیر، چاه‌هایی پر از نیزه و شمشیر می‌کند و روی آن‌ها را می‌پوشاند. رستم و رخش به سوی دام می‌روند.",
          en: "Shaghad digs pits filled with spears and swords and covers them. Rostam and Rakhsh move toward the trap."
        },
        originalNote: {
          fa: "در روایت، چاه‌های شغاد ابزار اصلی نیرنگ او هستند.",
          en: "In the account, Shaghad's pits are the main instrument of his plot."
        },
        illustration: { fa: "نقش نمادین: چاه و نیزه", en: "Symbolic motif: a pit and spears" },
        choices: [
          { label: { fa: "افتادن رخش را ببین", en: "See Rakhsh fall" }, targetId: "fall", type: "traditional" },
          { label: { fa: "به شکار برگرد", en: "Return to the hunt" }, targetId: "hunt", type: "traditional" }
        ]
      },
      {
        id: "fall", motif: "duel", title: { fa: "افتادن رخش", en: "Rakhsh falls" },
        text: {
          fa: "رخش در چاه می‌افتد و رستم نیز از پا درمی‌آید. پهلوان زخمی می‌شود و درمی‌یابد که برادرش دام گسترده است.",
          en: "Rakhsh falls into the pit, and Rostam is brought down. The hero is wounded and realizes his brother has set the trap."
        },
        originalNote: {
          fa: "مرگ رخش و زخمی‌شدن رستم در این داستان، پایان چرخهٔ پهلوانی او را رقم می‌زند.",
          en: "Rakhsh's death and Rostam's wounding in this story mark the end of his heroic cycle."
        },
        illustration: { fa: "نقش نمادین: اسب و چاه", en: "Symbolic motif: a horse and a pit" },
        choices: [
          { label: { fa: "تیر آخر رستم را ببین", en: "See Rostam's last arrow" }, targetId: "last-shot", type: "traditional" },
          { label: { fa: "به چاه‌ها برگرد", en: "Return to the pits" }, targetId: "pit", type: "traditional" }
        ]
      },
      {
        id: "last-shot", motif: "duel", title: { fa: "تیر آخر", en: "The last arrow" },
        text: {
          fa: "رستم با آخرین نیروی خود کمان را می‌کشد و شغاد را در پناه درخت هدف می‌گیرد. انتقام گرفته می‌شود، اما زندگی پهلوان نیز به پایان می‌رسد.",
          en: "With his last strength, Rostam draws his bow and strikes Shaghad, who is hiding behind a tree. Vengeance is taken, but the hero's life also ends."
        },
        originalNote: {
          fa: "در روایت، رستم پیش از مرگ شغاد را می‌کشد و سپس جان می‌سپارد.",
          en: "In the account, Rostam kills Shaghad before dying."
        },
        illustration: { fa: "نقش نمادین: کمان و درخت", en: "Symbolic motif: a bow and a tree" },
        choices: [
          { label: { fa: "پایان رستم را ببین", en: "See Rostam's end" }, targetId: "death", type: "traditional" },
          { label: { fa: "به افتادن رخش برگرد", en: "Return to Rakhsh's fall" }, targetId: "fall", type: "traditional" }
        ]
      },
      {
        id: "death", motif: "mountain", title: { fa: "پایان پهلوان", en: "The hero's end" },
        text: {
          fa: "رستم و رخش در دشت می‌مانند و چرخهٔ پهلوانی سیستان به سوگ می‌نشیند. داستان با یاد رستم و وفاداری رخش به پایان می‌رسد.",
          en: "Rostam and Rakhsh remain on the plain, and the heroic cycle of Sistan enters mourning. The story closes with the memory of Rostam and Rakhsh's loyalty."
        },
        originalNote: {
          fa: "مرگ رستم در شاهنامه پایان یکی از بزرگ‌ترین چرخه‌های پهلوانی است.",
          en: "Rostam's death in the Shahnameh closes one of its greatest heroic cycles."
        },
        illustration: { fa: "نقش نمادین: کوه و اسب", en: "Symbolic motif: a mountain and a horse" },
        ending: true,
        choices: [
          { label: { fa: "داستان را از آغاز بخوان", en: "Read from the beginning" }, targetId: "hunt", type: "traditional" },
          { label: { fa: "به تیر آخر برگرد", en: "Return to the last arrow" }, targetId: "last-shot", type: "traditional" }
        ]
      },
      {
        id: "what-if-warned", motif: "road", title: { fa: "چه می‌شد اگر رستم هشدار می‌گرفت؟", en: "What if Rostam had been warned?" },
        text: {
          fa: "در این شاخهٔ خیالی، رستم پیش از رسیدن به چاه‌ها از نیرنگ شغاد آگاه می‌شود و راه دیگری برمی‌گزیند. این پایان در روایت اصلی نیست.",
          en: "In this imagined branch, Rostam learns of Shaghad's plot before reaching the pits and chooses another road. This ending is not in the traditional account."
        },
        originalNote: {
          fa: "روایت اصلی به مرگ رستم و رخش در دام شغاد می‌رسد.",
          en: "The traditional account leads to the deaths of Rostam and Rakhsh in Shaghad's trap."
        },
        illustration: { fa: "نقش نمادین: راهی دیگر", en: "Symbolic motif: another road" },
        whatIf: true,
        choices: [
          { label: { fa: "به شکار برگرد", en: "Return to the hunt" }, targetId: "hunt", type: "traditional" },
          { label: { fa: "پایان اصلی را ببین", en: "See the traditional ending" }, targetId: "death", type: "traditional" }
        ]
      }
    ]
  },
  {
    id: "kay-khosrow",
    title: { fa: "کیخسرو و دادخواهی", en: "Kay Khosrow and the Quest for Justice" },
    intro: {
      fa: "کیخسرو، پسر سیاوش، در توران بزرگ می‌شود و سپس به ایران بازمی‌گردد تا هم تاج پادشاهی و هم دادخواهی خون پدر را به دست گیرد.",
      en: "Kay Khosrow, Siyavash's son, grows up in Turan and later returns to Iran to claim the throne and seek justice for his father."
    },
    startSceneId: "hidden-prince",
    lesson: {
      fa: "روایت کیخسرو از دادخواهی و دادگری می‌گوید و در پایان یادآور می‌شود که حتی پادشاه توانمند نیز باید از غرور و وابستگی به قدرت بگذرد.",
      en: "Kay Khosrow's story speaks of justice and good rule, and its ending reminds us that even a powerful king must let go of pride and attachment to power."
    },
    sources: [
      { title: { fa: "گنجور · شاهنامه، داستان کیخسرو", en: "Ganjoor · Shahnameh, Kay Khosrow" }, url: "https://ganjoor.net/ferdousi/shahname/kkhosro" },
      { title: { fa: "گنجور · شاهنامه، دوازده رخ", en: "Ganjoor · Shahnameh, Davazdah Rokh" }, url: "https://ganjoor.net/ferdousi/shahname/12rokh" }
    ],
    scenes: [
      {
        id: "hidden-prince", motif: "town", title: { fa: "شاهزادهٔ دور از ایران", en: "A prince far from Iran" },
        text: {
          fa: "پس از کشته‌شدن سیاوش، فرنگیس در توران می‌ماند و کیخسرو در آن سرزمین بزرگ می‌شود. افراسیاب و دربارش از سرنوشت این شاهزاده نگران‌اند و می‌کوشند او را از چشم‌ها دور نگه دارند.",
          en: "After Siyavash is killed, Farangis remains in Turan and Kay Khosrow grows up there. Afrasiyab and his court are uneasy about the prince's future and try to keep him out of sight."
        },
        originalNote: {
          fa: "در شاهنامه، کیخسرو در توران زاده و بزرگ می‌شود و تبارش به سیاوش و فرنگیس می‌رسد.",
          en: "In the Shahnameh, Kay Khosrow is born and raised in Turan; his line goes back to Siyavash and Farangis."
        },
        illustration: { fa: "نقش نمادین: باغ و کاروان", en: "Symbolic motif: a garden and a caravan" },
        choices: [
          { label: { fa: "بازگشت به ایران را دنبال کن", en: "Follow the return to Iran" }, targetId: "return-iran", type: "traditional" },
          { label: { fa: "چه می‌شد اگر در توران می‌ماند؟", en: "What if he had stayed in Turan?" }, targetId: "what-if-stay", type: "what-if" }
        ]
      },
      {
        id: "return-iran", motif: "traveler", title: { fa: "بازگشت به ایران", en: "The return to Iran" },
        text: {
          fa: "گیو برای یافتن کیخسرو به توران می‌رود. او مادر و فرزند را پیدا می‌کند و آنان را از راه جیحون به ایران می‌رساند. کیکاوس از دیدن نوه‌اش شادمان می‌شود.",
          en: "Giv travels to Turan to find Kay Khosrow. He finds mother and son and brings them back to Iran across the Jihun. Kay Kavus is overjoyed to see his grandson."
        },
        originalNote: {
          fa: "در روایت، گیو نقش اصلی را در بازگرداندن کیخسرو و فرنگیس به ایران دارد.",
          en: "In the account, Giv plays the main role in bringing Kay Khosrow and Farangis back to Iran."
        },
        illustration: { fa: "نقش نمادین: گذر از رود", en: "Symbolic motif: crossing a river" },
        choices: [
          { label: { fa: "تاج‌گذاری را ببین", en: "See the coronation" }, targetId: "kingship", type: "traditional" },
          { label: { fa: "به آغاز داستان برگرد", en: "Return to the beginning" }, targetId: "hidden-prince", type: "traditional" }
        ]
      },
      {
        id: "kingship", motif: "palace", title: { fa: "پادشاهی کیخسرو", en: "Kay Khosrow's reign" },
        text: {
          fa: "کیکاوس کیخسرو را جانشین خود می‌کند و پس از او پادشاهی به کیخسرو می‌رسد. در روایت شاهنامه، دوران او با کوشش برای دادگری و سامان‌دادن کارها شناخته می‌شود.",
          en: "Kay Kavus names Kay Khosrow his successor, and the kingship passes to him. In the Shahnameh, his reign is associated with efforts at justice and good order."
        },
        originalNote: {
          fa: "تاج‌گذاری کیخسرو پس از بازگشت او به ایران، آغاز چرخهٔ پادشاهی او در شاهنامه است.",
          en: "Kay Khosrow's coronation after his return to Iran begins his royal cycle in the Shahnameh."
        },
        illustration: { fa: "نقش نمادین: تخت و درفش", en: "Symbolic motif: a throne and a banner" },
        choices: [
          { label: { fa: "جنگ با توران را دنبال کن", en: "Follow the war with Turan" }, targetId: "war-turan", type: "traditional" },
          { label: { fa: "چه می‌شد اگر راه آشتی برمی‌گزید؟", en: "What if he had chosen peace?" }, targetId: "what-if-peace", type: "what-if" }
        ]
      },
      {
        id: "war-turan", motif: "armies", title: { fa: "دادخواهی و جنگ", en: "Justice and war" },
        text: {
          fa: "دشمنی ایران و توران ادامه می‌یابد و کیخسرو برای دادخواهی خون سیاوش با افراسیاب می‌جنگد. در این چرخه، نبردهای بزرگ و رویارویی برگزیدگان دو سپاه جای دارد.",
          en: "The hostility between Iran and Turan continues, and Kay Khosrow fights Afrasiyab to seek justice for Siyavash. This cycle includes great battles and confrontations between chosen champions."
        },
        originalNote: {
          fa: "نبردهای کیخسرو با توران در بخش‌های پایانی شاهنامه گسترده‌اند و چند نبرد مشهور را دربر می‌گیرند.",
          en: "Kay Khosrow's wars with Turan fill the later parts of the Shahnameh and include several famous battles."
        },
        illustration: { fa: "نقش نمادین: سپاه و کوه", en: "Symbolic motif: an army and a mountain" },
        choices: [
          { label: { fa: "نبرد دوازده رخ را ببین", en: "See the battle of Davazdah Rokh" }, targetId: "twelve-rokh", type: "traditional" },
          { label: { fa: "به پادشاهی برگرد", en: "Return to the reign" }, targetId: "kingship", type: "traditional" }
        ]
      },
      {
        id: "twelve-rokh", motif: "duel", title: { fa: "نبرد دوازده رخ", en: "The battle of Davazdah Rokh" },
        text: {
          fa: "در نبرد دوازده رخ، برگزیدگان دو سپاه با یکدیگر روبرو می‌شوند. این نبرد در روایت شاهنامه به پیروزی ایران و تضعیف توران می‌انجامد.",
          en: "At Davazdah Rokh, chosen champions from both armies face one another. In the Shahnameh, the battle leads to an Iranian victory and weakens Turan."
        },
        originalNote: {
          fa: "دوازده رخ از نبردهای مشهور چرخهٔ کیخسرو است و در آن پهلوانان برگزیدهٔ دو طرف با هم می‌جنگند.",
          en: "Davazdah Rokh is one of the famous battles of the Kay Khosrow cycle, fought by chosen champions on both sides."
        },
        illustration: { fa: "نقش نمادین: دوازده سپر", en: "Symbolic motif: twelve shields" },
        choices: [
          { label: { fa: "پایان افراسیاب را ببین", en: "See Afrasiyab's end" }, targetId: "fall-afrasiyab", type: "traditional" },
          { label: { fa: "به جنگ با توران برگرد", en: "Return to the war with Turan" }, targetId: "war-turan", type: "traditional" }
        ]
      },
      {
        id: "fall-afrasiyab", motif: "mountain", title: { fa: "پایان افراسیاب", en: "The end of Afrasiyab" },
        text: {
          fa: "سرانجام افراسیاب در جنگ‌های پایانی شکست می‌خورد و به دست کیخسرو کشته می‌شود. با این پایان، کین سیاوش در روایت حماسی گرفته می‌شود.",
          en: "In the final wars Afrasiyab is defeated and killed by Kay Khosrow. With this ending, the epic account takes vengeance for Siyavash."
        },
        originalNote: {
          fa: "در شاهنامه، کشته‌شدن افراسیاب نقطهٔ پایانی چرخهٔ دادخواهی کیخسرو است.",
          en: "In the Shahnameh, Afrasiyab's death is the closing point of Kay Khosrow's quest for justice."
        },
        illustration: { fa: "نقش نمادین: کوه و تاج افتاده", en: "Symbolic motif: a mountain and a fallen crown" },
        choices: [
          { label: { fa: "کناره‌گیری کیخسرو را ببین", en: "See Kay Khosrow's departure" }, targetId: "departure", type: "traditional" },
          { label: { fa: "به نبرد دوازده رخ برگرد", en: "Return to Davazdah Rokh" }, targetId: "twelve-rokh", type: "traditional" }
        ]
      },
      {
        id: "departure", motif: "traveler", title: { fa: "کناره‌گیری و ناپدیدی", en: "Abdication and disappearance" },
        text: {
          fa: "کیخسرو پس از پیروزی، از قدرت و غرور دوری می‌جوید. در روایت، تاج و تخت را به لهراسب می‌سپارد و با یارانش به کوهستان می‌رود و در برف ناپدید می‌شود.",
          en: "After victory, Kay Khosrow turns away from power and pride. In the account, he hands the throne to Lohrasp, goes to the mountains with companions, and disappears in the snow."
        },
        originalNote: {
          fa: "پایان کیخسرو در شاهنامه به کناره‌گیری او از پادشاهی و ناپدیدشدنش در کوهستان مربوط است.",
          en: "Kay Khosrow's ending in the Shahnameh concerns his abdication and disappearance in the mountains."
        },
        illustration: { fa: "نقش نمادین: کوه و برف", en: "Symbolic motif: a mountain and snow" },
        ending: true,
        choices: [
          { label: { fa: "داستان را از آغاز بخوان", en: "Read from the beginning" }, targetId: "hidden-prince", type: "traditional" },
          { label: { fa: "به پایان افراسیاب برگرد", en: "Return to Afrasiyab's end" }, targetId: "fall-afrasiyab", type: "traditional" }
        ]
      },
      {
        id: "what-if-stay", motif: "road", title: { fa: "چه می‌شد اگر کیخسرو در توران می‌ماند؟", en: "What if Kay Khosrow had stayed in Turan?" },
        text: {
          fa: "در این شاخهٔ خیالی، کیخسرو در توران می‌ماند و راه بازگشت به ایران را برنمی‌گزیند. این پرسش برای اندیشیدن به سرنوشت اوست و رخداد روایت اصلی نیست.",
          en: "In this imagined branch, Kay Khosrow stays in Turan and does not take the road back to Iran. This prompt invites reflection on his fate; it is not an event in the traditional account."
        },
        originalNote: {
          fa: "در روایت اصلی، گیو کیخسرو را به ایران می‌آورد و او پادشاه می‌شود.",
          en: "In the traditional account, Giv brings Kay Khosrow to Iran and he becomes king."
        },
        illustration: { fa: "نقش نمادین: دو راه", en: "Symbolic motif: two roads" },
        whatIf: true,
        choices: [
          { label: { fa: "به روایت اصلی برگرد", en: "Return to the traditional account" }, targetId: "return-iran", type: "traditional" },
          { label: { fa: "پایان اصلی را ببین", en: "See the traditional ending" }, targetId: "departure", type: "traditional" }
        ]
      },
      {
        id: "what-if-peace", motif: "companions", title: { fa: "چه می‌شد اگر راه آشتی برگزیده می‌شد؟", en: "What if peace had been chosen?" },
        text: {
          fa: "در این شاخهٔ خیالی، کیخسرو پیش از جنگ راهی برای آشتی با توران می‌جوید. این پرسش اخلاقی است و جای نبردهای روایت اصلی را نمی‌گیرد.",
          en: "In this imagined branch, Kay Khosrow looks for a way to make peace with Turan before going to war. This is an ethical prompt and does not replace the battles of the traditional account."
        },
        originalNote: {
          fa: "روایت اصلی به جنگ‌های طولانی با توران و کشته‌شدن افراسیاب می‌رسد.",
          en: "The traditional account leads to long wars with Turan and Afrasiyab's death."
        },
        illustration: { fa: "نقش نمادین: دو دست و پیمان", en: "Symbolic motif: two hands and an agreement" },
        whatIf: true,
        choices: [
          { label: { fa: "به پادشاهی برگرد", en: "Return to the reign" }, targetId: "kingship", type: "traditional" },
          { label: { fa: "پایان اصلی را ببین", en: "See the traditional ending" }, targetId: "departure", type: "traditional" }
        ]
      }
    ]
  }
];

export const shahnamehCatalog = [
  {
    id: "mythic",
    title: { fa: "چرخهٔ اساطیری", en: "The mythological cycle" },
    items: [
      { title: { fa: "کیومرث", en: "Keyumars" }, note: { fa: "نخستین پادشاه در روایت شاهنامه و آغاز کشمکش با اهریمن.", en: "The first king in the Shahnameh and the start of the struggle with Ahriman." } },
      { title: { fa: "هوشنگ", en: "Hushang" }, note: { fa: "کشف آتش و بنیان‌گذاری جشن سده به او نسبت داده می‌شود.", en: "The discovery of fire and the founding of Sadeh are attributed to him." } },
      { title: { fa: "طهمورث", en: "Tahmuras" }, note: { fa: "پادشاهی که دیوان را به بند می‌کشد و نوشتن را می‌آموزد.", en: "A king who subdues the demons and is associated with writing." } },
      { title: { fa: "جمشید", en: "Jamshid" }, note: { fa: "پادشاه آبادان‌گر که با غرور فرّه را از دست می‌دهد.", en: "The builder-king who loses the farr through pride." }, storyId: "jamshid" },
      { title: { fa: "ضحاک", en: "Zahhak" }, note: { fa: "فرمانروای ستمگر که با خیزش کاوه و فریدون فرو می‌افتد.", en: "The tyrant whose rule ends with Kaveh's uprising and Fereydun." } },
      { title: { fa: "فریدون", en: "Fereydun" }, note: { fa: "پادشاهی که ضحاک را در دماوند به بند می‌کشد.", en: "The king who binds Zahhak in Damavand." } },
      { title: { fa: "ایرج، سلم و تور", en: "Iraj, Salm, and Tur" }, note: { fa: "داستان تقسیم جهان میان سه برادر و آغاز کین‌خواهی.", en: "The division of the world among three brothers and the beginning of vendetta." } },
      { title: { fa: "منوچهر", en: "Manuchehr" }, note: { fa: "پادشاه کیانی‌پیش از دورهٔ کیانیان در روایت حماسی.", en: "A king before the Kayanid period in the epic narrative." } }
    ]
  },
  {
    id: "heroic",
    title: { fa: "چرخهٔ پهلوانی", en: "The heroic cycle" },
    items: [
      { title: { fa: "کاوه و درفش کاویانی", en: "Kaveh and the Kavian banner" }, note: { fa: "خیزش آهنگر در برابر ضحاک و برافراشتن درفش.", en: "The blacksmith's uprising against Zahhak and the raising of the banner." }, storyId: "zahhak-kaveh" },
      { title: { fa: "هفت‌خان رستم", en: "Rostam's Seven Trials" }, note: { fa: "هفت آزمون دشوار برای آزادی کیکاوس در مازندران.", en: "Seven difficult trials to free Kay Kavus in Mazandaran." }, storyId: "haft-khan" },
      { title: { fa: "رستم و سهراب", en: "Rostam and Sohrab" }, note: { fa: "نبرد پدر و پسر بی‌آنکه یکدیگر را بشناسند.", en: "A father and son fight without recognizing one another." }, storyId: "rostam-sohrab" },
      { title: { fa: "سیاوش", en: "Siyavash" }, note: { fa: "آزمون آتش، تبعید به توران و تراژدی پاک‌دامنی.", en: "The fire ordeal, exile in Turan, and the tragedy of integrity." }, storyId: "siyavash" },
      { title: { fa: "کیخسرو", en: "Kay Khosrow" }, note: { fa: "پسر سیاوش و کین‌خواه او در نبرد با توران.", en: "Siyavash's son and his quest for justice against Turan." }, storyId: "kay-khosrow" },
      { title: { fa: "بیژن و منیژه", en: "Bizhan and Manizheh" }, note: { fa: "دل‌بستگی، زندان در چاه و رهایی به دست رستم.", en: "Attachment, imprisonment in a pit, and rescue by Rostam." }, storyId: "bijan-manijeh" },
      { title: { fa: "رستم و اسفندیار", en: "Rostam and Esfandiyar" }, note: { fa: "رویارویی دو پهلوان بزرگ و پایان تلخ آن.", en: "The confrontation of two great heroes and its bitter end." }, storyId: "esfandiyar" },
      { title: { fa: "مرگ رستم", en: "The death of Rostam" }, note: { fa: "نیرنگ شغاد و پایان چرخهٔ پهلوانی سیستان.", en: "Shaghad's plot and the end of Sistan's heroic cycle." }, storyId: "rostam-shaghad" }
    ]
  },
  {
    id: "battles",
    title: { fa: "نبردها و رویارویی‌ها", en: "Battles and confrontations" },
    items: [
      { title: { fa: "نبرد مازندران", en: "The Mazandaran campaign" }, note: { fa: "کیکاوس و دیوان مازندران؛ زمینهٔ هفت‌خان رستم.", en: "Kay Kavus and the demons of Mazandaran; the setting of Rostam's trials." }, storyId: "haft-khan" },
      { title: { fa: "نبرد رستم و سهراب", en: "Rostam and Sohrab" }, note: { fa: "رویارویی پدر و پسر در دشت، بی‌آنکه یکدیگر را بشناسند.", en: "A father and son meet on the plain without recognizing one another." }, storyId: "rostam-sohrab" },
      { title: { fa: "نبرد گردآفرید", en: "Rostam and Gordafarid" }, note: { fa: "رویارویی رستم با گردآفرید در چرخهٔ داستان سهراب.", en: "Rostam's encounter with Gordafarid in the Sohrab cycle." }, storyId: "rostam-sohrab" },
      { title: { fa: "نبرد پشنگ", en: "The battle of Pashan" }, note: { fa: "رویارویی ایران و توران در چرخهٔ کیخسرو.", en: "An Iran–Turan confrontation in the Kay Khosrow cycle." } },
      { title: { fa: "نبرد دوازده رخ", en: "The battle of Davazdah Rokh" }, note: { fa: "رویارویی برگزیدگان دو سپاه در چرخهٔ کیخسرو.", en: "A battle of chosen champions from both armies in the Kay Khosrow cycle." } },
      { title: { fa: "نبرد هماون", en: "The battle of Hamavaran" }, note: { fa: "کیکاوس در هماون گرفتار می‌شود و رستم به یاری می‌آید.", en: "Kay Kavus is trapped in Hamavaran and Rostam comes to help." } },
      { title: { fa: "نبرد رستم و اکوان دیو", en: "Rostam and Akvan Div" }, note: { fa: "نیرنگ دیو و ماجرای پرتاب‌شدن رستم به دریا.", en: "The demon's trick and Rostam being thrown into the sea." } },
      { title: { fa: "نبرد رستم و دیو سپید", en: "Rostam and the White Demon" }, note: { fa: "خان هفتم هفت‌خان و یکی از مشهورترین نبردهای شاهنامه.", en: "The seventh trial and one of the Shahnameh's most famous battles." }, storyId: "haft-khan" },
      { title: { fa: "نبرد رستم و اشکبوس", en: "Rostam and Ashkbus" }, note: { fa: "رویارویی رستم با اشکبوس در چرخهٔ نبردهای کیخسرو.", en: "Rostam's encounter with Ashkbus in the Kay Khosrow war cycle." } },
      { title: { fa: "نبرد کاموس کشانی", en: "The battle of Kamus" }, note: { fa: "یکی از نبردهای چرخهٔ کیخسرو میان ایران و توران.", en: "One of the Iran–Turan battles in the Kay Khosrow cycle." } },
      { title: { fa: "نبرد رستم و اسفندیار", en: "Rostam and Esfandiyar" }, note: { fa: "رویارویی پهلوان رویین‌تن با رستم.", en: "The invulnerable hero's confrontation with Rostam." }, storyId: "esfandiyar" },
      { title: { fa: "نبرد شغاد", en: "The trap of Shaghad" }, note: { fa: "چاه‌های پنهان و پایان رستم و رخش.", en: "The hidden pits and the end of Rostam and Rakhsh." }, storyId: "rostam-shaghad" }
    ]
  }
];
