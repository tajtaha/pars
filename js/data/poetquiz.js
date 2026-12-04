const option = (fa, en, poet, whyFa, whyEn, weight = 1) => ({
  text: { fa, en },
  weights: { [poet]: weight },
  reasons: { [poet]: { fa: whyFa, en: whyEn } }
});

export const poetProfiles = [
  {
    id: "hafez",
    name: { fa: "حافظ", en: "Hafez" },
    work: { fa: "دیوان حافظ", en: "Divan of Hafez" },
    description: {
      fa: "در این بازی، حافظ برای کسی است که از چندلایه‌بودن معنا و تفسیرهای گوناگون لذت می‌برد. انتخاب‌هایت نشان می‌دهد دوست داری میان شور، شوخ‌طبعی و پرسش‌گری رفت‌وآمد کنی. این نتیجه فقط یک بازی سبک‌دلانه است، نه ارزیابی شخصیت.",
      en: "In this quiz, Hafez suits someone who enjoys layered meanings and more than one interpretation. Your choices suggest you like moving between passion, playfulness, and curiosity. This is a lighthearted match, not a personality assessment."
    },
    needsVerification: true
  },
  {
    id: "rumi",
    name: { fa: "مولانا", en: "Rumi" },
    work: { fa: "مثنوی معنوی", en: "Masnavi" },
    description: {
      fa: "در این بازی، مولانا برای کسی است که به تجربه، حرکت و پیوند میان آدم‌ها علاقه دارد. پاسخ‌هایت به انتخاب مسیرهای باز و یادگیری از راه تجربه نزدیک بود. این نتیجه تنها برای سرگرمی است و چیزی را دربارهٔ شخصیت یا باورهای تو تشخیص نمی‌دهد.",
      en: "In this quiz, Rumi suits someone drawn to experience, movement, and human connection. Your answers leaned toward open paths and learning by trying. This result is for fun only and does not assess your personality or beliefs."
    },
    needsVerification: true
  },
  {
    id: "ferdowsi",
    name: { fa: "فردوسی", en: "Ferdowsi" },
    work: { fa: "شاهنامه", en: "Shahnameh" },
    description: {
      fa: "در این بازی، فردوسی برای کسی است که از داستان‌های بلند، تصمیم‌های دشوار و پیوند با گذشته لذت می‌برد. انتخاب‌هایت بیشتر به پایداری و روایت‌های پرماجرا نزدیک بود. این فقط یک نتیجهٔ سرگرم‌کننده است و آزمون روان‌شناختی نیست.",
      en: "In this quiz, Ferdowsi suits someone who enjoys long stories, difficult choices, and links to the past. Your answers leaned toward resilience and adventurous storytelling. This is an entertaining result, not a psychological test."
    },
    needsVerification: true
  },
  {
    id: "saadi",
    name: { fa: "سعدی", en: "Saadi" },
    work: { fa: "گلستان", en: "Golestan" },
    description: {
      fa: "در این بازی، سعدی برای کسی است که به مشاهدهٔ آدم‌ها و گفت‌وگوی روشن علاقه دارد. پاسخ‌هایت نشان می‌دهد مثال‌های ملموس و نگاه اجتماعی برایت جذاب‌اند. این نتیجه برای سرگرمی ساخته شده و ارزیابی علمی نیست.",
      en: "In this quiz, Saadi suits someone who enjoys observing people and clear conversation. Your answers suggest you value concrete examples and a social point of view. This result is for entertainment and is not a scientific assessment."
    },
    needsVerification: true
  },
  {
    id: "khayyam",
    name: { fa: "خیام", en: "Khayyam" },
    work: { fa: "رباعیات خیام", en: "Rubaiyat of Khayyam" },
    description: {
      fa: "در این بازی، خیام برای کسی است که از مکث، پرسش‌های بی‌پاسخ و لحظه‌های کوچک لذت می‌برد. انتخاب‌هایت بیشتر به کنجکاوی و تأمل نزدیک بود تا پاسخ‌های قطعی. این نتیجه فقط برای تفریح است، نه آزمون شخصیت.",
      en: "In this quiz, Khayyam suits someone who enjoys pauses, open questions, and small moments. Your choices leaned toward curiosity and reflection rather than firm answers. This result is just for fun, not a personality test."
    },
    needsVerification: true
  }
];

export const poetQuizQuestions = [
  {
    id: "quiet-hour",
    prompt: { fa: "یک ساعت آزاد پیدا می‌کنی؛ چه می‌کنی؟", en: "You find a free hour. What sounds best?" },
    options: [
      option("مکث می‌کنم و به پرسش‌های بی‌پاسخ فکر می‌کنم.", "Pause and think about open questions.", "khayyam", "از تأمل و پاسخ‌های قطعی‌نبودن لذت می‌بری.", "You enjoy reflection and questions without fixed answers."),
      option("بی‌هدف قدم می‌زنم و مسیر را می‌سپارم به راه.", "Wander and see where the path leads.", "rumi", "از کشف در حرکت لذت می‌بری.", "You enjoy discovery through movement."),
      option("به یک داستان بلند برمی‌گردم.", "Return to a long story.", "ferdowsi", "داستان‌های گسترده و پرماجرا را می‌پسندی.", "You like expansive, adventurous stories."),
      option("با دوستی گپ می‌زنم.", "Have a thoughtful chat with a friend.", "saadi", "گفت‌وگو و مشاهدهٔ آدم‌ها برایت مهم است.", "Conversation and observing people matter to you.")
    ],
    needsVerification: true
  },
  {
    id: "travel",
    prompt: { fa: "برای سفر، کدام برنامه را برمی‌داری؟", en: "Which travel plan would you choose?" },
    options: [
      option("کوچه‌های قدیمی و کافه‌ای دنج.", "Old lanes and a quiet café.", "hafez", "فضاهای آشنا و رازآمیز را دوست داری.", "You like familiar places with a hint of mystery."),
      option("یک مسیر پیاده‌رویِ بی‌برنامه.", "An unplanned walking route.", "rumi", "از باز گذاشتن مسیرها استقبال می‌کنی.", "You like leaving the route open."),
      option("دیدن یک بنای تاریخی و شنیدن داستانش.", "Visit a historic place and hear its story.", "ferdowsi", "پیوند مکان و روایت برایت جذاب است.", "You enjoy the link between place and story."),
      option("بازاری آرام و فرصتی برای فکرکردن.", "A quiet market and time to reflect.", "khayyam", "از مکث و پرسش‌های باز لذت می‌بری.", "You enjoy pauses and open questions.")
    ],
    needsVerification: true
  },
  {
    id: "team-role",
    prompt: { fa: "در یک کار گروهی معمولاً چه نقشی می‌گیری؟", en: "What role do you tend to take in a group?" },
    options: [
      option("پرسش‌های تازه مطرح می‌کنم.", "Bring up new questions.", "khayyam", "کنجکاوی و پرسش‌گری برایت مهم است.", "Curiosity and questioning matter to you."),
      option("شروع‌کننده و انرژی‌بخش می‌شوم.", "Get things moving and energize the group.", "rumi", "آغاز و تجربه‌کردن برایت هیجان‌انگیز است.", "Starting and experimenting excites you."),
      option("مسیر و هدف را روشن می‌کنم.", "Keep the goal and direction in view.", "ferdowsi", "به پیگیری یک مسیر بلند علاقه داری.", "You enjoy following a long-term direction."),
      option("مطمئن می‌شوم همه شنیده شوند.", "Make sure everyone is heard.", "saadi", "به تعادل در گفت‌وگو اهمیت می‌دهی.", "You value balance in conversation.")
    ],
    needsVerification: true
  },
  {
    id: "question",
    prompt: { fa: "کدام پرسش بیشتر ذهنت را درگیر می‌کند؟", en: "Which question stays with you longest?" },
    options: [
      option("آیا یک نشانه می‌تواند چند معنا داشته باشد؟", "Can one sign carry several meanings?", "hafez", "ابهام را فرصتی برای تفسیر می‌بینی.", "You see ambiguity as room for interpretation."),
      option("چطور می‌شود از مرزهای همیشگی عبور کرد؟", "How might we move beyond familiar boundaries?", "rumi", "به تغییر و امکان‌های تازه گرایش داری.", "You are drawn to change and new possibilities."),
      option("چه چیزی یک روایت را ماندگار می‌کند؟", "What makes a story endure?", "ferdowsi", "ماندگاری و حافظهٔ جمعی برایت جذاب است.", "You are interested in endurance and shared memory."),
      option("چطور می‌توان با یکدیگر بهتر رفتار کرد؟", "How can people treat one another better?", "saadi", "به رابطه‌ها و رفتار روزمره توجه می‌کنی.", "You pay attention to relationships and daily conduct.")
    ],
    needsVerification: true
  },
  {
    id: "small-joy",
    prompt: { fa: "کدام لحظهٔ ساده برایت خوشایندتر است؟", en: "Which small moment feels most rewarding?" },
    options: [
      option("شنیدن موسیقی در پایان روز.", "Listening to music at the end of the day.", "hafez", "از حال‌وهوا و زیبایی‌های روزمره الهام می‌گیری.", "You find inspiration in mood and everyday beauty."),
      option("خنده و حرکت در جمع دوستان.", "Laughter and movement with friends.", "rumi", "انرژی جمع و تجربهٔ مشترک را دوست داری.", "You enjoy shared energy and experience."),
      option("تمام کردن کاری که به آن پایبند بوده‌ام.", "Finishing something I committed to.", "ferdowsi", "پشتکار و به‌پایان‌رساندن برایت ارزشمند است.", "You value persistence and follow-through."),
      option("دیدن یک رفتار مهربانانه.", "Noticing a kind gesture.", "saadi", "مهربانی‌های کوچک توجهت را جلب می‌کنند.", "Small acts of kindness stand out to you.")
    ],
    needsVerification: true
  },
  {
    id: "book",
    prompt: { fa: "در کتاب‌فروشی کدام بخش را زودتر می‌بینی؟", en: "Which shelf do you browse first?" },
    options: [
      option("شعر و نوشته‌های خیال‌انگیز.", "Poetry and imaginative writing.", "hafez", "با زبانِ خیال و برداشت‌های گوناگون پیوند می‌گیری.", "You connect with imaginative language and varied readings."),
      option("سفرنامه و تجربه‌های شخصی.", "Travel writing and personal journeys.", "rumi", "داستان‌های دگرگونی و تجربه را می‌پسندی.", "You enjoy stories of experience and change."),
      option("حماسه و روایت‌های تاریخی.", "Epic and historical storytelling.", "ferdowsi", "از روایت‌های بزرگ و پرشخصیت لذت می‌بری.", "You enjoy large-scale stories with many characters."),
      option("حکایت و یادداشت‌های کوتاه.", "Anecdotes and short essays.", "khayyam", "تأمل‌های کوتاه و پرسش‌های بی‌پاسخ را می‌پسندی.", "You enjoy brief reflections and unanswered questions.")
    ],
    needsVerification: true
  },
  {
    id: "late-night",
    prompt: { fa: "آخر شب، کدام فکر را با خودت می‌بری؟", en: "What kind of thought do you carry into the night?" },
    options: [
      option("شاید پاسخ در خود پرسش باشد.", "Perhaps the answer is inside the question.", "hafez", "از پرسش‌های چندلایه فرار نمی‌کنی.", "You are comfortable with layered questions."),
      option("فردا می‌تواند راه تازه‌ای باز کند.", "Tomorrow may open a new path.", "rumi", "به امکانِ آغاز دوباره امید داری.", "You believe in the possibility of a fresh start."),
      option("کدام داستان را باید به یاد سپرد؟", "Which story should be remembered?", "ferdowsi", "حافظه و روایت برایت اهمیت دارند.", "Memory and storytelling matter to you."),
      option("کدام گفت‌وگو را می‌توانستم بهتر پیش ببرم؟", "Which conversation could I have handled better?", "saadi", "از بازاندیشی در رابطه‌ها می‌آموزی.", "You learn by reflecting on relationships.")
    ],
    needsVerification: true
  },
  {
    id: "pause",
    prompt: { fa: "وقتی همه‌چیز کمی آرام می‌شود، چه می‌کنی؟", en: "When everything quiets down, what do you do?" },
    options: [
      option("به نشانه‌ها و جزئیات فکر می‌کنم.", "Think about symbols and details.", "hafez", "جزئیات برایت دریچه‌ای به معنا هستند.", "Details can be a doorway to meaning for you."),
      option("کاری تازه را امتحان می‌کنم.", "Try something new.", "rumi", "تجربه‌کردن را راهی برای یادگیری می‌دانی.", "You treat experimentation as a way to learn."),
      option("به یک هدف بلندمدت برمی‌گردم.", "Return to a long-term goal.", "ferdowsi", "از دنبال‌کردن مسیرهای طولانی خسته نمی‌شوی.", "You can stay with a long journey."),
      option("برای کسی وقت می‌گذارم.", "Make time for someone.", "saadi", "ارتباط انسانی را در اولویت می‌گذاری.", "You put human connection first.")
    ],
    needsVerification: true
  }
];
