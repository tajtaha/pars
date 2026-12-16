/**
 * Local profile storage: salted PBKDF2-SHA-256 passphrase hashing, legacy upgrade, export, and deletion.
 */
import { resetVisitStats } from "./localStats.js";

// This is an optional, device-local profile. It has no server side and no
// network calls: the passphrase is salted and hashed in the browser only so a
// casual visitor to the same device cannot open the profile by accident. It is
// not a substitute for a real online account.
const PROFILE_KEY = "irannegasht-profile";
const SESSION_KEY = "irannegasht-session";
const SUBSCRIPTION_KEY = "irannegasht-update-notes";
const HASH_ALGORITHM = "PBKDF2-SHA-256";
// OWASP's 2023 floor for PBKDF2-HMAC-SHA-256. Stored with each profile so a
// later increase can be applied without locking anyone out.
const HASH_ITERATIONS = 600000;
const HASH_BITS = 256;

function bytesToHex(buffer) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function randomSalt() {
  if (!globalThis.crypto?.getRandomValues) throw new Error("secure-context-required");
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  return bytesToHex(bytes);
}

// Derive a 256-bit key with WebCrypto. Only the salt and the derived hash are
// stored; the passphrase itself never touches storage.
async function hashPassphrase(passphrase, salt, iterations = HASH_ITERATIONS) {
  if (!globalThis.crypto?.subtle) throw new Error("secure-context-required");
  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(passphrase),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await globalThis.crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(salt), iterations },
    key,
    HASH_BITS
  );
  return bytesToHex(bits);
}

// Profiles created before the PBKDF2 upgrade used one salted SHA-256 digest.
// Verification stays available so an existing local profile is not lost.
async function legacyHashPassphrase(passphrase, salt) {
  if (!globalThis.crypto?.subtle) throw new Error("secure-context-required");
  const data = new TextEncoder().encode(`${salt}:${passphrase}`);
  return bytesToHex(await globalThis.crypto.subtle.digest("SHA-256", data));
}

// Compare two hex digests without stopping at the first differing character,
// so the check does not leak how much of a guess was correct.
function sameHash(left, right) {
  if (typeof left !== "string" || typeof right !== "string" || left.length !== right.length) return false;
  let mismatch = 0;
  for (let index = 0; index < left.length; index += 1) {
    mismatch |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return mismatch === 0;
}

function safeIterations(value) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return HASH_ITERATIONS;
  return Math.min(Math.max(Math.round(parsed), 10000), 2000000);
}

export function readProfile() {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.name !== "string" || typeof parsed.hash !== "string") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function isSignedIn() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1" && Boolean(readProfile());
  } catch {
    return false;
  }
}

function rememberSession() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // The profile still exists; only this tab's session flag could not be saved.
  }
}

export function signOut() {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Nothing to clear when session storage is blocked.
  }
}

export async function createProfile({ name, email = "", passphrase, subscribed = false }) {
  if (readProfile()) throw new Error("profile-exists");
  const cleanName = String(name || "").trim();
  if (cleanName.length < 2) throw new Error("name-required");
  if (String(passphrase || "").length < 6) throw new Error("passphrase-too-short");
  const salt = randomSalt();
  const hash = await hashPassphrase(passphrase, salt);
  const now = new Date().toISOString();
  const profile = {
    version: 2,
    algo: HASH_ALGORITHM,
    iterations: HASH_ITERATIONS,
    name: cleanName,
    email: String(email || "").trim(),
    salt,
    hash,
    subscribed: Boolean(subscribed),
    createdAt: now,
    updatedAt: now
  };
  window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  window.localStorage.setItem(SUBSCRIPTION_KEY, subscribed ? "1" : "0");
  rememberSession();
  return profile;
}

export async function signIn(passphrase) {
  const profile = readProfile();
  if (!profile) throw new Error("profile-missing");
  const isPbkdf2 = profile.algo === HASH_ALGORITHM && profile.version >= 2;
  const hash = isPbkdf2
    ? await hashPassphrase(passphrase, profile.salt, safeIterations(profile.iterations))
    : await legacyHashPassphrase(passphrase, profile.salt);
  if (!sameHash(hash, profile.hash)) return false;
  if (!isPbkdf2) {
    // Transparently re-hash an older salted SHA-256 profile with PBKDF2.
    const salt = randomSalt();
    const upgraded = {
      ...profile,
      version: 2,
      algo: HASH_ALGORITHM,
      iterations: HASH_ITERATIONS,
      salt,
      hash: await hashPassphrase(passphrase, salt),
      updatedAt: new Date().toISOString()
    };
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(upgraded));
    } catch {
      // Sign-in still succeeds; the upgrade can be retried next time.
    }
  }
  rememberSession();
  return true;
}

export function updateProfile(patch = {}) {
  const profile = readProfile();
  if (!profile) throw new Error("profile-missing");
  const next = {
    ...profile,
    name: typeof patch.name === "string" && patch.name.trim() ? patch.name.trim().slice(0, 80) : profile.name,
    email: typeof patch.email === "string" ? patch.email.trim().slice(0, 254) : profile.email,
    updatedAt: new Date().toISOString()
  };
  window.localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
  return next;
}

export function setSubscription(subscribed) {
  const profile = readProfile();
  if (profile) {
    const next = { ...profile, subscribed: Boolean(subscribed), updatedAt: new Date().toISOString() };
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
    window.localStorage.setItem(SUBSCRIPTION_KEY, subscribed ? "1" : "0");
    return next;
  }
  try {
    window.localStorage.setItem(SUBSCRIPTION_KEY, subscribed ? "1" : "0");
  } catch {
    // Ignore blocked storage.
  }
  return null;
}

export function exportLocalData() {
  const profile = readProfile();
  const safeProfile = profile
    ? {
      name: profile.name,
      email: profile.email,
      subscribed: profile.subscribed,
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt
    }
    : null;
  let feedback = [];
  try {
    feedback = Object.keys(window.localStorage)
      .filter((key) => key.startsWith("irannegasht-feedback:"))
      .map((key) => ({ page: key.replace("irannegasht-feedback:", ""), value: JSON.parse(window.localStorage.getItem(key)) }));
  } catch {
    feedback = [];
  }
  return {
    exportedAt: new Date().toISOString(),
    profile: safeProfile,
    feedback,
    note: "Exported from this browser only. No server copy exists."
  };
}

export function deleteLocalProfile() {
  try {
    window.localStorage.removeItem(PROFILE_KEY);
    window.localStorage.removeItem(SUBSCRIPTION_KEY);
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith("irannegasht-feedback:"))
      .forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // Ignore blocked storage.
  }
  signOut();
  resetVisitStats();
}
