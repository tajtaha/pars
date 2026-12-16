/**
 * Build-time generator for WebVTT captions from the video records.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { videoTranscripts } from "../src/data/videoTranscripts.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = resolve(root, "media/captions");
mkdirSync(outputDirectory, { recursive: true });

function timestamp(seconds) {
  const totalMs = Math.round(seconds * 1000);
  const hours = Math.floor(totalMs / 3600000);
  const minutes = Math.floor((totalMs % 3600000) / 60000);
  const secs = Math.floor((totalMs % 60000) / 1000);
  const ms = totalMs % 1000;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${String(ms).padStart(3, "0")}`;
}

let count = 0;
for (const [id, languages] of Object.entries(videoTranscripts)) {
  for (const [language, cues] of Object.entries(languages)) {
    const body = cues.map((cue, index) => `${index + 1}\n${timestamp(cue.start)} --> ${timestamp(cue.end)}\n${cue.text}`).join("\n\n");
    writeFileSync(resolve(outputDirectory, `${id}.${language}.vtt`), `WEBVTT\n\n${body}\n`, "utf8");
    count += 1;
  }
}
console.log(`Wrote ${count} caption files to ${outputDirectory}.`);
