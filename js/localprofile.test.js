import test from "node:test";
import assert from "node:assert/strict";
import { createProfile, readProfile, signIn } from "../src/data/localProfile.js";

function memoryStorage(seed = {}) {
  const values = new Map(Object.entries(seed));
  return {
    getItem: (key) => (values.has(key) ? values.get(key) : null),
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
    key: (index) => [...values.keys()][index] ?? null,
    get length() { return values.size; }
  };
}

function installWindow(seed = {}) {
  const localStorage = memoryStorage(seed);
  const sessionStorage = memoryStorage();
  globalThis.window = { localStorage, sessionStorage };
  return { localStorage, sessionStorage };
}

test("profile uses PBKDF2-SHA-256 and verifies the passphrase", async () => {
  const { sessionStorage } = installWindow();
  const profile = await createProfile({ name: "Test Visitor", passphrase: "correct horse" });
  assert.equal(profile.version, 2);
  assert.equal(profile.algo, "PBKDF2-SHA-256");
  assert.equal(profile.iterations, 600000);
  assert.match(profile.hash, /^[0-9a-f]{64}$/);
  assert.notEqual(profile.hash, "correct horse");

  assert.equal(await signIn("wrong passphrase"), false);
  assert.equal(await signIn("correct horse"), true);
  assert.equal(sessionStorage.getItem("irannegasht-session"), "1");
  delete globalThis.window;
});

test("a legacy salted SHA-256 profile still signs in and is upgraded", async () => {
  const salt = "0123456789abcdef0123456789abcdef";
  const legacyHash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`${salt}:old passphrase`)
  );
  const hash = [...new Uint8Array(legacyHash)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const legacy = {
    version: 1,
    name: "Legacy Visitor",
    email: "",
    salt,
    hash,
    subscribed: false,
    createdAt: "2026-12-01T00:00:00.000Z",
    updatedAt: "2026-12-01T00:00:00.000Z"
  };
  const { localStorage } = installWindow({ "irannegasht-profile": JSON.stringify(legacy) });

  assert.equal(await signIn("old passphrase"), true);
  const upgraded = readProfile();
  assert.equal(upgraded.version, 2);
  assert.equal(upgraded.algo, "PBKDF2-SHA-256");
  assert.equal(upgraded.iterations, 600000);
  assert.notEqual(upgraded.salt, salt);
  assert.notEqual(upgraded.hash, hash);
  assert.equal(JSON.parse(localStorage.getItem("irannegasht-profile")).algo, "PBKDF2-SHA-256");
  delete globalThis.window;
});
