// Downloads a curated set of Wikimedia Commons instrument photographs.
// Metadata is kept beside the download so every credit can be checked.
import { mkdir, writeFile } from "node:fs/promises";

const files = [
  ["instrument-tanbur", "Kurdish tanbur maker from Kermanshah, Iran.jpg", "DTH-BD-NVT", "CC BY-SA 4.0"],
  ["instrument-dotar", "Dotar Iran.jpg", "Yas Irani", "CC BY-SA 4.0"],
  ["instrument-sorna", "Surna, from Hamedan.jpg", "Hoseynqolipour", "Public domain"],
  ["instrument-dayereh", "DairaShahidi1.jpg", "Bertramz", "CC BY-SA 3.0"],
  ["instrument-ney-anban", "نی انبان ساخته شده در آبپخش.jpg", "Rohalamin", "CC BY-SA 4.0"]
];

const encode = (file) => encodeURIComponent(file)
  .replace(/%20/g, "_")
  .replace(/%28/g, "(")
  .replace(/%29/g, ")")
  .replace(/%26/g, "&")
  .replace(/%2C/g, ",")
  .replace(/%3B/g, ";")
  .replace(/%27/g, "'");

await mkdir("tools/media/instrument-candidates", { recursive: true });
const manifest = [];
for (const [id, file, author, license] of files) {
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encode(file)}?width=1200`;
  const source = `https://commons.wikimedia.org/wiki/File:${encode(file)}`;
  const response = await fetch(url, {
    headers: { "User-Agent": "IranNegasht-content-review/1.0 (contact: tajprogram710@gmail.com)" }
  });
  if (!response.ok) {
    console.error("FAIL", id, response.status, url);
    continue;
  }
  const type = response.headers.get("content-type") || "";
  const ext = type.includes("png") ? "png" : "jpg";
  const path = `tools/media/instrument-candidates/${id}.${ext}`;
  const bytes = Buffer.from(await response.arrayBuffer());
  await writeFile(path, bytes);
  manifest.push({ id, file, author, license, path, source });
  console.log("ok", id, Math.round(bytes.length / 1024) + "KB", ext);
}
await writeFile("tools/media/instrument-photo-manifest.json", JSON.stringify(manifest, null, 2));
