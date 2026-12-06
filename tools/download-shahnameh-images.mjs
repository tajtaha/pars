import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = resolve(root, "img", "shahnameh");
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

const images = [
  ["rostam-sohrab.png", "Rostam and Sohrab from the Windsor Shahnameh.png"],
  ["zahhak.jpg", "Sultan Muhammad Tiran Zahhak.jpg"]
];

await mkdir(outputDir, { recursive: true });

for (const [target, file] of images) {
  const url = `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(file)}?width=900`;
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    const response = await fetch(url, { headers: { "user-agent": "ParsStudentProject/1.0 (educational)" } });
    if (response.status === 429) {
      await wait(3000 * attempt);
      continue;
    }
    if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    await writeFile(resolve(outputDir, target), buffer);
    console.log(`${target}: ${(buffer.length / 1024).toFixed(0)} KB`);
    break;
  }
  await wait(1200);
}
