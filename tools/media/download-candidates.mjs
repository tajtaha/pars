import { mkdir, writeFile } from "node:fs/promises";

const files = [
  ["barbari-a", "Barbari bread.jpg"],
  ["barbari-b", "Barbari bread Iran.jpg"],
  ["doogh-a", "Fresh ayran.jpg"],
  ["doogh-b", "Dough at rest stop.jpg"],
  ["doogh-c", "Some ayran in copper cups.jpg"],
  ["bastani-a", "Bastani parizi01.jpg"],
  ["bastani-b", "Akbar Mashti.JPG"],
  ["dizi-a", "Dizi of Abgoosht.JPG"],
  ["dizi-b", "Abgoosht.jpg"],
  ["sangak-a", "Sangak bread is the most traditional -tehran bread (5884588438).jpg"],
  ["sangak-b", "Sangak bread in Tehran, national bread of Iran. (41573929245).jpg"]
];

const target = (file) => encodeURIComponent(file).replace(/%20/g, "_").replace(/%28/g, "(").replace(/%29/g, ")").replace(/%26/g, "&");
await mkdir("tools/media/candidates", { recursive: true });
const out = [];
for (const [id, file] of files) {
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${target(file)}?width=960`;
  const response = await fetch(url, { headers: { "User-Agent": "IranNegasht-content-review/1.0" } });
  if (!response.ok) { console.error("FAIL", id, response.status); continue; }
  const type = response.headers.get("content-type") || "";
  const ext = type.includes("png") ? "png" : "jpg";
  const path = `tools/media/candidates/${id}.${ext}`;
  await writeFile(path, Buffer.from(await response.arrayBuffer()));
  out.push({ id, path });
  console.log("ok", id);
}
await writeFile("tools/media/candidates/index.json", JSON.stringify(out));
