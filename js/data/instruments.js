export const instruments = [
  {
    id: "tar", name: { fa: "تار", en: "Tar" }, family: "string",
    howPlayed: { fa: "با مضراب نواخته می‌شود.", en: "Played with a plectrum." },
    description: { fa: "سازی زهی با کاسه‌ای دوبخشی و دستهٔ بلند؛ شکل و شیوهٔ اجرا در گونه‌های مختلف تغییر می‌کند.", en: "A long-necked string instrument with a double-bowl body; forms and performance practice vary." },
    diagram: "long-neck", audioPath: null,
    photo: "music-tar.webp",
    photoAlt: { fa: "نوازندهٔ تار در کنسرت", en: "Tar player in concert" },
    credits: {
      audio: null,
      image: "Ahangarha · CC BY-SA 4.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Amir-sharifi-tar-01.jpg"
    }
  },
  {
    id: "setar", name: { fa: "سه‌تار", en: "Setar" }, family: "string",
    howPlayed: { fa: "با ناخن یا انگشت نواخته می‌شود.", en: "Played with a fingernail or fingertip." },
    description: { fa: "سازی زهی با کاسهٔ کوچک و دستهٔ بلند؛ نام آن به‌تنهایی شمار سیم‌های امروزی را مشخص نمی‌کند.", en: "A string instrument with a small body and long neck; its name alone does not describe every modern string arrangement." },
    diagram: "long-neck", audioPath: null,
    photo: "instrument-setar.webp",
    photoAlt: { fa: "نوازندهٔ سه‌تار، نگارهٔ دورهٔ قاجار", en: "Setar player in a Qajar-era painting" },
    credits: {
      audio: null,
      image: "Public domain · Inalco",
      imageSource: "https://commons.wikimedia.org/wiki/File:Joueur_de_set%C3%A2r,_1830-1840,_Iran.jpg"
    }
  },
  {
    id: "santur", name: { fa: "سنتور", en: "Santur" }, family: "string",
    howPlayed: { fa: "با دو مضراب سبک روی سیم‌ها نواخته می‌شود.", en: "Played by striking the strings with two light beaters." },
    description: { fa: "سازی زهیِ ضربه‌ای با جعبهٔ تشدید ذوزنقه‌ای و چند ردیف سیم.", en: "A struck-string instrument with a trapezoidal sound box and multiple courses of strings." },
    diagram: "trapezoid", audioPath: null,
    photo: "instrument-santur.webp",
    photoAlt: { fa: "نوازندهٔ سنتور", en: "Santur player" },
    credits: {
      audio: null,
      image: "Ahmadsoltani7 · CC BY-SA 4.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Photo_of_Santur_Playing_-_Mehdi_Siadat.jpg"
    }
  },
  {
    id: "kamancheh", name: { fa: "کمانچه", en: "Kamancheh" }, family: "string",
    howPlayed: { fa: "با آرشه نواخته می‌شود و نوازنده ساز را می‌چرخاند تا به سیم‌های گوناگون برسد.", en: "Played with a bow; the player turns the instrument to reach different strings." },
    description: { fa: "سازی زهیِ آرشه‌ای با کاسهٔ کوچک و میلهٔ انتهایی.", en: "A bowed string instrument with a small body and an endpin." },
    diagram: "bowed", audioPath: null,
    photo: "music-kamancheh.webp",
    photoAlt: { fa: "نوازندهٔ کمانچه", en: "Kamancheh player" },
    credits: {
      audio: null,
      image: "NogolDalil · CC BY-SA 4.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Niusha_Barimani_Musician.jpg"
    }
  },
  {
    id: "ney", name: { fa: "نی", en: "Ney" }, family: "wind",
    howPlayed: { fa: "با دمیدن هوا از لبهٔ ساز نواخته می‌شود.", en: "Played by directing air across the instrument's edge." },
    description: { fa: "سازی بادیِ لوله‌ای با سوراخ‌هایی برای تغییر زیرایی.", en: "A tubular wind instrument with holes used to change pitch." },
    diagram: "flute", audioPath: null,
    photo: "instrument-ney.webp",
    photoAlt: { fa: "نی ایرانی", en: "Persian ney" },
    credits: {
      audio: null,
      image: "Zimbricchio · CC BY-SA 4.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Persian_ney_with_6_holes.jpg"
    }
  },
  {
    id: "daf", name: { fa: "دف", en: "Daf" }, family: "percussion",
    howPlayed: { fa: "با دست و انگشتان روی پوست و کنارهٔ ساز ضربه می‌زنند.", en: "Played by striking the membrane and rim with hands and fingers." },
    description: { fa: "سازی کوبه‌ایِ قاب‌دار با پوست و حلقه‌های فلزی درون قاب.", en: "A frame drum with a membrane and metal rings set inside its frame." },
    diagram: "frame-drum", audioPath: null,
    photo: "instrument-daf.webp",
    photoAlt: { fa: "دو دف", en: "Pair of dafs" },
    credits: {
      audio: null,
      image: "Olaf · CC BY-SA 2.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:Pair_of_dafs.jpg"
    }
  },
  {
    id: "tombak", name: { fa: "تنبک", en: "Tombak" }, family: "percussion",
    howPlayed: { fa: "با انگشتان و کف دست روی پوست نواخته می‌شود.", en: "Played with fingers and palms on the membrane." },
    description: { fa: "طبل جام‌شکلِ یک‌روپوست که در گروه‌نوازی و تکنوازی به کار می‌رود.", en: "A goblet-shaped, single-headed drum used in ensemble and solo playing." },
    diagram: "goblet-drum", audioPath: null,
    photo: "instrument-tombak.webp",
    photoAlt: { fa: "تنبک", en: "Tombak" },
    credits: {
      audio: null,
      image: "dynamosquito · CC BY-SA 2.0",
      imageSource: "https://commons.wikimedia.org/wiki/File:TOM.BAK.jpg"
    }
  }
];
