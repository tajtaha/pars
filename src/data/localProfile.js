import { resetVisitStats } from "./localStats.js";

// This is an optional, device-local profile. It has no server side and no
// network calls: the passphrase is salted and hashed in the browser only so a
// casual visitor to the same device cannot open the profile by accident. It is
// not a substitute for a real online account.
const PROFILE_KEY = "irannegasht-profile";
const SESSION_KEY = "irannegasht-session";
const SUBSCRIPTION_KEY = "irannegasht-update-notes";

function bytesToHex(buffer) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function randomSalt() {
  if (!globalThis.crypto?.getRandomValues) throw new Error("secure-context-required");
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  return bytesToHex(bytes);
}

async function hashPassphrase(passphrase, salt) {
  if (!globalThis.crypto?.subtle) throw new Error("secure-context-required");
  const data = new TextEncoder().encode(`${salt}:${passphrase}`);
  return bytesToHex(await globalThis.crypto.subtle.digest("SHA-256", data));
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
    version: 1,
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
  const hash = await hashPassphrase(passphrase, profile.salt);
  if (hash !== profile.hash) return false;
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
