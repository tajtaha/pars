// Downloads a curated set of Wikimedia Commons food photographs at 960px.
// Metadata here is copied from the Commons file pages via the API so each
// credit can be traced back to the exact file.
import { mkdir, writeFile } from "node:fs/promises";

const files = [
  ["tahdig", "Tahdig rice dish.jpg", "Stephen Howard", "CC BY-SA 2.0"],
  ["dizi", "Abgoosht Iran.jpg", "asrpictures", "CC0"],
  ["khoresh-bademjan", "Khoresh bademjan.jpg", "مانفی", "CC BY-SA 4.0"],
  ["zereshk-polo", "Rice flavoed with saffron and Zereshk.jpg", "Julia Maudlin", "CC BY 2.0"],
  ["baghali-polo", "Baghala polo.jpg", "مانفی", "CC BY-SA 4.0"],
  ["kashk-bademjan", "Kashk e Badamjan.jpg", "مانفی", "CC BY-SA 4.0"],
  ["kuku-sabzi", "Kuku Sabzi (Iranian food).jpg", "Sonabona", "CC0"],
  ["kotlet", "Kotlet (3119520131).jpg", "dynamosquito", "CC BY-SA 2.0"],
  ["tahchin", "Tahchin Persian Food.jpg", "PersianDutchNetwork", "CC BY-SA 4.0"],
  ["halva", "Persian halva.jpg", "مانفی", "CC BY-SA 4.0"],
  ["bastani", "Saffron ice cream.jpg", "Rye-96", "CC BY-SA 4.0"],
  ["faloodeh", "Faloodeh1.jpg", "Rka11111", "CC BY-SA 3.0"],
  ["sangak", "Sangak Bread 01.jpg", "Abolfazl Arabjavadi", "CC BY 4.0"],
  ["barbari", "Barbari bread 02.jpg", "Abolfazl Arabjavadi", "CC BY 4.0"],
  ["koloocheh", "Kolooche.jpg", "Sahehco", "CC0"],
  ["kabab-koobideh", "Kabab koobideh 2012.10.jpg", "Roozitaa", "CC BY-SA 3.0"],
  ["jujeh-kabab", "Jujeh Kabab 7860.jpg", "Darafsh", "CC BY-SA 4.0"],
  ["salad-shirazi", "Salad Shirazi 765.jpg", "Darafsh", "CC BY-SA 4.0"],
  ["doogh", "Dough (ayran ) dei Qashqai in Iran.jpg", "Marcuscalabresus", "CC BY-SA 4.0"],
  ["lubia-polo", "Loobia Polo.jpg", "مانفی", "CC BY-SA 4.0"],
  ["morgh-polo", "Polo Zaferani & Morgh.jpg", "Darafsh", "CC BY-SA 4.0"]
];

await mkdir("img/recipes", { recursive: true });
const manifest = [];
for (const [id, file, author, license] of files) {
  const source = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file).replace(/%20/g, "_").replace(/%28/g, "(").replace(/%29/g, ")").replace(/%26/g, "&")}`;
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file).replace(/%20/g, "_").replace(/%28/g, "(").replace(/%29/g, ")").replace(/%26/g, "&")}?width=960`;
  const response = await fetch(url, {
    headers: { "User-Agent": "IranNegasht-content-review/1.0 (contact: tajprogram710@gmail.com)" }
  });
  if (!response.ok) {
    console.error("FAILED", id, response.status, url);
    continue;
  }
  const type = response.headers.get("content-type") || "";
  const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : "jpg";
  const path = `img/recipes/${id}.${ext}`;
  const bytes = Buffer.from(await response.arrayBuffer());
  await writeFile(path, bytes);
  manifest.push({ id, file, author, license, path, source });
  console.log("ok", id, Math.round(bytes.length / 1024) + "KB", ext);
}
await writeFile("tools/media/recipe-photo-manifest.json", JSON.stringify(manifest, null, 2));
