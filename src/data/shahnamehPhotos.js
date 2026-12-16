/**
 * Shahnameh illustration credits and sources.
 */
import bijanManijeh from "../../img/shahnameh/bijan-manijeh.jpg";
import esfandiyar from "../../img/shahnameh/esfandiyar.jpg";
import haftKhan from "../../img/shahnameh/haft-khan.jpg";
import jamshid from "../../img/shahnameh/jamshid.jpg";
import kayKhosrow from "../../img/shahnameh/kay-khosrow.jpg";
import kayKavus from "../../img/shahnameh/kay-kavus.jpg";
import rostamShaghad from "../../img/shahnameh/rostam-shaghad.jpg";
import rostamSohrab from "../../img/shahnameh/rostam-sohrab.jpg";
import siyavash from "../../img/shahnameh/siyavash.png";
import zahhak from "../../img/shahnameh/zahhak.jpg";
import zalRudabeh from "../../img/shahnameh/zal-rudabeh.jpg";

const commons = (file) => `https://commons.wikimedia.org/wiki/File:${file}`;

// Public-domain Shahnameh paintings from Wikimedia Commons.
export const shahnamehPhotos = {
  "rostam-sohrab": {
    src: rostamSohrab,
    alt: {
      fa: "نگارهٔ رستم و سهراب از شاهنامهٔ ویندزور",
      en: "Rostam and Sohrab in an illustration from the Windsor Shahnameh"
    },
    title: { fa: "رستم و سهراب، شاهنامهٔ ویندزور", en: "Rostam and Sohrab, Windsor Shahnameh" },
    credit: "Muhammad Yusuf",
    license: "Public domain",
    source: commons("Rostam_and_Sohrab_from_the_Windsor_Shahnameh.png")
  },
  "zahhak-kaveh": {
    src: zahhak,
    alt: {
      fa: "نگارهٔ ضحاک بر تخت، منسوب به سلطان محمد",
      en: "Zahhak enthroned, attributed to Sultan Muhammad"
    },
    title: { fa: "ضحاک بر تخت، منسوب به سلطان محمد", en: "Zahhak enthroned, attributed to Sultan Muhammad" },
    credit: "Sultan Muhammad (attributed)",
    license: "Public domain",
    source: commons("Sultan_Muhammad_Tiran_Zahhak.jpg")
  },
  "haft-khan": {
    src: haftKhan,
    alt: {
      fa: "نگارهٔ خان هفتم رستم و کشتن دیو سپید",
      en: "Rostam's seventh labour, killing the White Demon"
    },
    title: { fa: "خان هفتم رستم، کشتن دیو سپید", en: "Rostam's seventh labour, the White Demon" },
    credit: "Artists of the court of Bāysunghur",
    license: "Public domain",
    source: commons("Seventh_Labour_of_Rostam_%E2%80%93_Killing_the_White_Demon.jpg")
  },
  jamshid: {
    src: jamshid,
    alt: {
      fa: "نگارهٔ بارگاه جمشید از شاهنامهٔ شاه تهماسب",
      en: "The court of Jamshid from the Shahnameh of Shah Tahmasp"
    },
    title: { fa: "بارگاه جمشید، شاهنامهٔ شاه تهماسب", en: "The Court of Jamshid, Shahnameh of Shah Tahmasp" },
    credit: "Anonymous, Shahnameh of Shah Tahmasp",
    license: "Public domain",
    source: commons("%22The_Court_of_Jamshid%22,_Folio_24v_from_the_Shahnama_(Book_of_Kings)_of_Shah_Tahmasp.jpg")
  },
  siyavash: {
    src: siyavash,
    alt: {
      fa: "نگارهٔ سیاوش از شاهنامهٔ شاه تهماسب",
      en: "Siyavush from the Shahnameh of Shah Tahmasp"
    },
    title: { fa: "سیاوش، شاهنامهٔ شاه تهماسب", en: "Siyavush, Shahnameh of Shah Tahmasp" },
    credit: "Anonymous, Shahnameh of Shah Tahmasp",
    license: "Public domain",
    source: commons("Siyavush_(The_Shahnama_of_Shah_Tahmasp).png")
  },
  "bijan-manijeh": {
    src: bijanManijeh,
    alt: {
      fa: "نگارهٔ بیژن و منیژه از نسخهٔ شاهنامهٔ موزهٔ متروپولیتن",
      en: "Bizhan and Manizheh from a Shahnameh folio in the Metropolitan Museum"
    },
    title: { fa: "بیژن و منیژه، نسخهٔ متروپولیتن", en: "Bizhan and Manizheh, Metropolitan Museum folio" },
    credit: "'Abd al-Vahhab",
    license: "Public domain",
    source: commons("Bizhan_Shahnameh_Met_1970.301.42_n01.jpg")
  },
  esfandiyar: {
    src: esfandiyar,
    alt: {
      fa: "نگارهٔ زخمی‌شدن اسفندیار به دست رستم",
      en: "Rostam shoots Esfandiyar in the eyes in a Great Ilkhanid Shahnameh folio"
    },
    title: { fa: "رستم و اسفندیار، شاهنامهٔ ایلخانی", en: "Rustam and Esfandiyar, Great Ilkhanid Shahnameh" },
    credit: "Unknown artist",
    license: "Public domain",
    source: commons("Rustam_Shoots_Isfandiyar_in_the_Eyes,_folio_from_the_Great_Ilkhanid_Shahnama.jpg")
  },
  "kay-khosrow": {
    src: kayKhosrow,
    alt: {
      fa: "نگارهٔ کیخسرو از نسخهٔ شاهنامهٔ موزهٔ متروپولیتن",
      en: "Kay Khosrow in a Shahnameh folio from the Metropolitan Museum"
    },
    title: { fa: "کیخسرو، نسخهٔ متروپولیتن", en: "Kay Khosrow, Metropolitan Museum folio" },
    credit: "Unknown artist, Metropolitan Museum of Art",
    license: "Public domain",
    source: commons("Kai_Khusrau_Shahnameh_Met_34.24.5.jpg")
  },
  "kay-kavus": {
    src: kayKavus,
    alt: {
      fa: "نگارهٔ کیکاوس که با تخت پرنده به آسمان می‌رود، از شاهنامهٔ شاه طهماسب",
      en: "Kay Kavus ascending to the sky in the Shahnameh of Shah Tahmasp"
    },
    title: { fa: "کیکاوس به آسمان می‌رود؛ شاهنامهٔ شاه طهماسب", en: "Kay Kavus ascends to the sky, Shahnameh of Shah Tahmasp" },
    credit: "Qadimi / Ferdowsi",
    license: "CC0",
    source: commons("%22Kai_Kavus_Ascends_to_the_Sky%22,_Folio_134r_from_the_Shahnama_(Book_of_Kings)_of_Shah_Tahmasp_MET_DP260206.jpg")
  },
  "zal-rudabeh": {
    src: zalRudabeh,
    alt: {
      fa: "نگارهٔ مهراب کابل که از دلبستگی رودابه به زال آگاه می‌شود، سدهٔ نوزدهم",
      en: "King Mihrab of Kabul learns of Rudabeh's affections for Zal, 19th century"
    },
    title: { fa: "مهراب از دلبستگی رودابه آگاه می‌شود", en: "Mihrab learns of Rudabeh's affection for Zal" },
    credit: "San Diego Museum of Art",
    license: "Public domain",
    source: commons("King_Mihrab_of_Kabul_learns_of_Rudabeh%E2%80%99s_affections_for_Prince_Zal,_19th_century,_Iran.jpg")
  },
  "rostam-shaghad": {
    src: rostamShaghad,
    alt: {
      fa: "نگارهٔ مرگ رستم و رخش از شاهنامهٔ بزرگ مغول",
      en: "The death of Rustam and his horse Rakhsh from the Great Mongol Shahnameh"
    },
    title: { fa: "مرگ رستم و رخش، شاهنامهٔ بزرگ مغول", en: "The death of Rustam and Rakhsh, Great Mongol Shahnameh" },
    credit: "Unknown artist",
    license: "Public domain",
    source: commons("The_death_of_the_hero_Rustam_and_his_horse_Rakhsh,_Folio_from_the_Great_Mongol_Shahnameh.jpg")
  }
};
