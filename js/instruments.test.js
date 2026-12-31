import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { instruments } from "./data/instruments.js";
import { extraRecordings } from "../src/data/recordings.js";

const audioDirectory = fileURLToPath(new URL("../media/audio/", import.meta.url));

test("every instrument audio path points to a local file with credit and source", () => {
  const referenced = new Set();
  for (const instrument of instruments) {
    if (!instrument.audioPath) continue;
    referenced.add(instrument.audioPath);
    assert.ok(existsSync(audioDirectory + instrument.audioPath), `${instrument.id}: missing ${instrument.audioPath}`);
    const audio = instrument.credits.audio;
    assert.ok(audio, `${instrument.id}: audio credits are missing`);
    assert.match(audio.source, /^https:\/\//, `${instrument.id}: source must be an https link`);
    assert.ok(audio.credit && audio.title?.fa && audio.title?.en, `${instrument.id}: incomplete credit or title`);
  }
  for (const recording of extraRecordings) {
    referenced.add(recording.file);
    assert.ok(existsSync(audioDirectory + recording.file), `${recording.id}: missing ${recording.file}`);
    assert.match(recording.source, /^https:\/\//, `${recording.id}: source must be an https link`);
    assert.ok(recording.credit && recording.title?.fa && recording.title?.en, `${recording.id}: incomplete credit or title`);
  }
  const files = readdirSync(audioDirectory).filter((name) => name.endsWith(".mp3"));
  assert.deepEqual(files.sort(), [...referenced].sort(), "unreferenced or missing MP3 files");
});

test("the dotar documents why it has no recording", () => {
  const dotar = instruments.find((instrument) => instrument.id === "dotar");
  assert.equal(dotar.audioPath, null);
  assert.ok(dotar.audioNote?.fa && dotar.audioNote?.en);
});
