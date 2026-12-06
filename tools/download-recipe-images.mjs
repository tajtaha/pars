import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = resolve(root, "img", "recipes");
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

const images = [
  ["fesenjan.jpg", "Khoresht-e_fesenjan.jpg"],
  ["ghormeh-sabzi.jpg", "Ghormeh_Sabzi.JPG"],
  ["tahdig.png", "Persianmom's_mother's_(persiangrandma)_perfect_tahdig_rice.png"],
  ["ash-reshteh.jpg", "Ash_Reshteh.JPG"],
  ["mirza-ghasemi.jpg", "Mirza-Qasemi_dish.jpg"],
  ["sholezard.jpg", "Sholezard_for_Nowruz.jpg"],
  ["gaz.jpg", "Gaz_Candy_From_Iran.jpg"],
  ["dizi.jpg", "Dizi.jpg"]
];

await mkdir(outputDir, { recursive: true });

for (const [target, file] of images) {
  const url = `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(file)}?width=900`;
  let saved = false;
  for (let attempt = 1; attempt <= 4 && !saved; attempt += 1) {
    const response = await fetch(url, { headers: { "user-agent": "ParsStudentProject/1.0 (educational)" } });
    if (response.status === 429) {
      await wait(3000 * attempt);
      continue;
    }
    if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    await writeFile(resolve(outputDir, target), buffer);
    console.log(`${target}: ${(buffer.length / 1024).toFixed(0)} KB`);
    saved = true;
  }
  await wait(1200);
}
