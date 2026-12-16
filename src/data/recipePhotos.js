/**
 * Recipe photo credits and sources.
 */
import ashReshteh from "../../img/recipes/ash-reshteh.jpg";
import baghaliPolo from "../../img/recipes/baghali-polo.jpg";
import barbari from "../../img/recipes/barbari.jpg";
import bastani from "../../img/recipes/bastani.jpg";
import dizi from "../../img/recipes/dizi.jpg";
import doogh from "../../img/recipes/doogh.jpg";
import faloodeh from "../../img/recipes/faloodeh.jpg";
import fesenjan from "../../img/recipes/fesenjan.jpg";
import gaz from "../../img/recipes/gaz.jpg";
import ghormehSabzi from "../../img/recipes/ghormeh-sabzi.jpg";
import halva from "../../img/recipes/halva.jpg";
import jujehKabab from "../../img/recipes/jujeh-kabab.jpg";
import kababKoobideh from "../../img/recipes/kabab-koobideh.jpg";
import kashkEBademjan from "../../img/recipes/kashk-bademjan.jpg";
import khoreshBademjan from "../../img/recipes/khoresh-bademjan.jpg";
import koloocheh from "../../img/recipes/koloocheh.jpg";
import kotlet from "../../img/recipes/kotlet.jpg";
import kukuSabzi from "../../img/recipes/kuku-sabzi.jpg";
import lubiaPolo from "../../img/recipes/lubia-polo.jpg";
import mirzaGhasemi from "../../img/recipes/mirza-ghasemi.jpg";
import morghPolo from "../../img/recipes/morgh-polo.jpg";
import saladShirazi from "../../img/recipes/salad-shirazi.jpg";
import sangak from "../../img/recipes/sangak.jpg";
import sholehZard from "../../img/recipes/sholezard.jpg";
import tahchin from "../../img/recipes/tahchin.jpg";
import tahdig from "../../img/recipes/tahdig.jpg";
import zereshkPolo from "../../img/recipes/zereshk-polo.jpg";

// Photographs from Wikimedia Commons. Each entry keeps its author, licence,
// and the file page so the credit can be checked and reused correctly.
const commons = (file) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const recipePhotos = {
  fesenjan: {
    src: fesenjan,
    alt: { fa: "کاسهٔ خورش فسنجان با گردو و رب انار", en: "Bowl of fesenjan walnut and pomegranate stew" },
    credit: "stringparts",
    license: "CC BY 2.0",
    source: commons("Khoresht-e_fesenjan.jpg")
  },
  "ghormeh-sabzi": {
    src: ghormehSabzi,
    alt: { fa: "کاسهٔ خورش قورمه‌سبزی", en: "Bowl of ghormeh sabzi herb stew" },
    credit: "Amin Majidi",
    license: "CC0",
    source: commons("Ghormeh_Sabzi.JPG")
  },
  tahdig: {
    src: tahdig,
    alt: { fa: "ته‌دیگ طلایی و برشتهٔ برنج", en: "Golden crisp tahdig rice served on a platter" },
    credit: "Stephen Howard",
    license: "CC BY-SA 2.0",
    source: commons("Tahdig_rice_dish.jpg")
  },
  "ash-reshteh": {
    src: ashReshteh,
    alt: { fa: "کاسهٔ آش رشته", en: "Bowl of ash reshteh noodle soup" },
    credit: "AilinParsa",
    license: "CC BY-SA 3.0",
    source: commons("Ash_Reshteh.JPG")
  },
  "mirza-ghasemi": {
    src: mirzaGhasemi,
    alt: { fa: "ظرف میرزا قاسمی با بادمجان و گوجه", en: "Mirza ghasemi aubergine dish" },
    credit: "Diako1971",
    license: "CC BY-SA 3.0",
    source: commons("Mirza-Qasemi_dish.jpg")
  },
  "sholeh-zard": {
    src: sholehZard,
    alt: { fa: "کاسهٔ شله‌زرد زعفرانی تزیین‌شده", en: "Decorated bowl of saffron sholezard rice pudding" },
    credit: "Rye-96",
    license: "CC BY-SA 4.0",
    source: commons("Sholezard_for_Nowruz.jpg")
  },
  gaz: {
    src: gaz,
    alt: { fa: "شیرینی گز اصفهان", en: "Iranian gaz nougat sweets" },
    credit: "Sidster",
    license: "CC BY-SA 2.5",
    source: commons("Gaz_Candy_From_Iran.jpg")
  },
  dizi: {
    src: dizi,
    alt: { fa: "قابلمهٔ آبگوشت با گوشت، نخود و سیب‌زمینی", en: "Pot of abgoosht with meat, chickpeas, and potato" },
    credit: "Soroush90gh",
    license: "CC BY-SA 3.0",
    source: commons("Abgoosht.jpg")
  },
  "khoresh-bademjan": {
    src: khoreshBademjan,
    alt: { fa: "خورش بادمجان با گوشت و سس گوجه", en: "Khoresh bademjan aubergine and meat stew" },
    credit: "مانفی",
    license: "CC BY-SA 4.0",
    source: commons("Khoresh_bademjan.jpg")
  },
  "zereshk-polo": {
    src: zereshkPolo,
    alt: { fa: "زرشک‌پلو با مرغ و زعفران", en: "Zereshk polo rice with barberries and saffron" },
    credit: "Julia Maudlin",
    license: "CC BY 2.0",
    source: commons("Rice_flavoed_with_saffron_and_Zereshk.jpg")
  },
  "baghali-polo": {
    src: baghaliPolo,
    alt: { fa: "باقالی‌پلو با شوید و باقالی", en: "Baghali polo rice with dill and fava beans" },
    credit: "مانفی",
    license: "CC BY-SA 4.0",
    source: commons("Baghala_polo.jpg")
  },
  "kashk-bademjan": {
    src: kashkEBademjan,
    alt: { fa: "کشک بادمجان با نعناع داغ", en: "Kashk bademjan aubergine dip with mint" },
    credit: "مانفی",
    license: "CC BY-SA 4.0",
    source: commons("Kashk_e_Badamjan.jpg")
  },
  "kuku-sabzi": {
    src: kukuSabzi,
    alt: { fa: "کوکو سبزی تزیین‌شده با گردو و زرشک", en: "Kuku sabzi herb omelette garnished with walnuts and barberries" },
    credit: "Sonabona",
    license: "CC0",
    source: commons("Kuku_Sabzi_(Iranian_food).jpg")
  },
  kotlet: {
    src: kotlet,
    alt: { fa: "کتلت گوشت و سیب‌زمینی در تابه", en: "Persian meat and potato kotlet in a pan" },
    credit: "dynamosquito",
    license: "CC BY-SA 2.0",
    source: commons("Kotlet_(3119520131).jpg")
  },
  tahchin: {
    src: tahchin,
    alt: { fa: "تخم‌مرغ‌پلو یا ته‌چین زعفرانی برش‌خورده", en: "Sliced saffron tahchin rice cake" },
    credit: "PersianDutchNetwork",
    license: "CC BY-SA 4.0",
    source: commons("Tahchin_Persian_Food.jpg")
  },
  halva: {
    src: halva,
    alt: { fa: "حلوا با خلال پسته و بادام", en: "Persian halva topped with pistachio and almond slivers" },
    credit: "مانفی",
    license: "CC BY-SA 4.0",
    source: commons("Persian_halva.jpg")
  },
  bastani: {
    src: bastani,
    alt: { fa: "بستنی سنتی زعفرانی در نان وافل", en: "Saffron bastani ice cream in wafer" },
    credit: "IDangerMouse",
    license: "Public domain",
    source: commons("Akbar_Mashti.JPG")
  },
  faloodeh: {
    src: faloodeh,
    alt: { fa: "کاسهٔ فالوده با آبلیمو و نعناع", en: "Bowl of faloodeh with lime and mint" },
    credit: "Rka11111",
    license: "CC BY-SA 3.0",
    source: commons("Faloodeh1.jpg")
  },
  sangak: {
    src: sangak,
    alt: { fa: "نان سنگک تازه", en: "Fresh sangak bread" },
    credit: "Jadi",
    license: "CC BY 2.0",
    source: commons("Sangak_bread_is_the_most_traditional_-tehran_bread_(5884588438).jpg")
  },
  barbari: {
    src: barbari,
    alt: { fa: "نان بربری برشته", en: "Baked barbari bread" },
    credit: "Wayiran",
    license: "CC BY-SA 3.0",
    source: commons("Barbari_bread.jpg")
  },
  koloocheh: {
    src: koloocheh,
    alt: { fa: "کلوچه‌های فومنی با نقش‌های قالب", en: "Fuman koloocheh cookies with stamped patterns" },
    credit: "Sahehco",
    license: "CC0",
    source: commons("Kolooche.jpg")
  },
  "kabab-koobideh": {
    src: kababKoobideh,
    alt: { fa: "کباب کوبیده روی آتش", en: "Kabab koobideh grilling over charcoal" },
    credit: "Roozitaa",
    license: "CC BY-SA 3.0",
    source: commons("Kabab_koobideh_2012.10.jpg")
  },
  "jujeh-kabab": {
    src: jujehKabab,
    alt: { fa: "جوجه‌کباب با برنج زعفرانی", en: "Jujeh kabab with saffron rice" },
    credit: "Darafsh",
    license: "CC BY-SA 4.0",
    source: commons("Jujeh_Kabab_7860.jpg")
  },
  "salad-shirazi": {
    src: saladShirazi,
    alt: { fa: "کاسهٔ سالاد شیرازی", en: "Bowl of Shirazi salad" },
    credit: "Darafsh",
    license: "CC BY-SA 4.0",
    source: commons("Salad_Shirazi_765.jpg")
  },
  doogh: {
    src: doogh,
    alt: { fa: "دوغ در لیوان‌های مسی", en: "Doogh served in copper cups" },
    credit: "bnhsu",
    license: "CC BY-SA 2.0",
    source: commons("Some_ayran_in_copper_cups.jpg")
  },
  "lubia-polo": {
    src: lubiaPolo,
    alt: { fa: "لوبیاپلو با گوشت", en: "Lubia polo rice with green beans and meat" },
    credit: "مانفی",
    license: "CC BY-SA 4.0",
    source: commons("Loobia_Polo.jpg")
  },
  "morgh-polo": {
    src: morghPolo,
    alt: { fa: "مرغ‌پلو زعفرانی", en: "Saffron morgh polo with chicken" },
    credit: "Darafsh",
    license: "CC BY-SA 4.0",
    source: commons("Polo_Zaferani_%26_Morgh.jpg")
  }
};
