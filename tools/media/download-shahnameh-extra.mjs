import { writeFile } from "node:fs/promises";

const files = [
  ["zal-rudabeh", "King Mihrab of Kabul learns of Rudabeh’s affections for Prince Zal, 19th century, Iran.jpg"],
  ["kay-kavus", "\"Kai Kavus Ascends to the Sky\", Folio 134r from the Shahnama (Book of Kings) of Shah Tahmasp MET DP260206.jpg"]
];

for (const [id, file] of files) {
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1100`;
  const response = await fetch(url, { headers: { "User-Agent": "IranNegasht-content-review/1.0 (contact: tajprogram710@gmail.com)" } });
  if (!response.ok) {
    console.error("FAIL", id, response.status);
    continue;
  }
  const type = response.headers.get("content-type") || "";
  const ext = type.includes("png") ? "png" : "jpg";
  await writeFile(`img/shahnameh/${id}.${ext}`, Buffer.from(await response.arrayBuffer()));
  console.log("ok", id, ext, type);
}
