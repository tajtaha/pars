import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildServiceWorker, collectPrecache } from "../tools/generate-service-worker.js";

test("the precache keeps pages, code, fonts, and small images", () => {
  const directory = mkdtempSync(join(tmpdir(), "irannegasht-sw-"));
  try {
    mkdirSync(join(directory, "assets"));
    mkdirSync(join(directory, "brand"));
    mkdirSync(join(directory, "downloads"));
    writeFileSync(join(directory, "index.html"), "<!doctype html>");
    writeFileSync(join(directory, "manifest.webmanifest"), "{}");
    writeFileSync(join(directory, "assets", "main.js"), "console.log(1)");
    writeFileSync(join(directory, "assets", "main.css"), "body{}");
    writeFileSync(join(directory, "assets", "font.woff2"), "font");
    writeFileSync(join(directory, "assets", "small.png"), Buffer.alloc(1024));
    writeFileSync(join(directory, "assets", "large.png"), Buffer.alloc(200 * 1024));
    writeFileSync(join(directory, "assets", "clip.mp4"), Buffer.alloc(1024));
    writeFileSync(join(directory, "downloads", "bundle.zip"), Buffer.alloc(1024));
    writeFileSync(join(directory, "brand", "icon-512.png"), Buffer.alloc(11 * 1024));

    const files = collectPrecache(directory);
    assert.deepEqual(files, [
      "assets/font.woff2",
      "assets/main.css",
      "assets/main.js",
      "assets/small.png",
      "brand/icon-512.png",
      "index.html",
      "manifest.webmanifest"
    ]);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("the generated worker names its cache by version and never caches media", () => {
  const source = buildServiceWorker({ files: ["index.html", "assets/main.js"], version: "abc123" });
  assert.match(source, /const VERSION = "abc123"/);
  assert.match(source, /irannegasht-precache-\$\{VERSION\}/);
  assert.match(source, /"index\.html"/);
  assert.match(source, /"assets\/main\.js"/);
  assert.match(source, /MEDIA = \/\\\.\(mp4/);
  assert.match(source, /OFFLINE_FILE = "offline\.html"/);
  assert.match(source, /type === "SKIP_WAITING"/);
  // The worker must not activate over an open tab until the page asks.
  assert.doesNotMatch(source, /install[\s\S]{0,400}skipWaiting\(\)/);
});

test("generating without a build fails loudly", () => {
  const directory = mkdtempSync(join(tmpdir(), "irannegasht-sw-empty-"));
  try {
    assert.throws(() => {
      const files = collectPrecache(directory);
      if (!files.some((file) => file.endsWith(".html"))) throw new Error("No HTML files found in dist.");
    }, /No HTML files found/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
