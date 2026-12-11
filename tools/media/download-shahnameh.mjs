import { mkdir, writeFile } from "node:fs/promises";

const files = [
  ["haft-khan", "Seventh Labour of Rostam – Killing the White Demon.jpg"],
  ["jamshid", "\"The Court of Jamshid\", Folio 24v from the Shahnama (Book of Kings) of Shah Tahmasp.jpg"],
  ["siyavash", "Siyavush (The Shahnama of Shah Tahmasp).png"],
  ["bijan-manijeh", "Bizhan Shahnameh Met 1970.301.42 n01.jpg"],
  ["esfandiyar", "Rustam Shoots Isfandiyar in the Eyes, folio from the Great Ilkhanid Shahnama.jpg"],
  ["rostam-shaghad", "The death of the hero Rustam and his horse Rakhsh, Folio from the Great Mongol Shahnameh.jpg"],
  ["kay-khosrow", "Kai Khusrau Shahnameh Met 34.24.5.jpg"]
];

const encode = (file) => encodeURIComponent(file).replace(/%20/g, "_").replace(/%28/g, "(").replace(/%29/g, ")").replace(/%26/g, "&").replace(/%2C/g, ",").replace(/%3B/g, ";").replace(/%27/g, "'");
await mkdir("img/shahnameh", { recursive: true });
for (const [id, file] of files) {
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encode(file)}?width=1100`;
  const response = await fetch(url, { headers: { "User-Agent": "IranNegasht-content-review/1.0" } });
  if (!response.ok) { console.error("FAIL", id, response.status, url); continue; }
  const type = response.headers.get("content-type") || "";
  const ext = type.includes("png") ? "png" : "jpg";
  await writeFile(`img/shahnameh/${id}.${ext}`, Buffer.from(await response.arrayBuffer()));
  console.log("ok", id, ext);
}
