/**
 * Thin API client for the optional server.
 *
 * The site is fully usable as a static build. When `VITE_API_BASE` is set, the
 * contact form posts to the server instead of opening the visitor's mail app.
 * Keeping every request here means the backend can be added later without
 * touching page components again, and every failure is translated into a small
 * set of codes the UI already knows how to explain in Persian and English.
 */

const API_BASE = String(import.meta.env?.VITE_API_BASE || "").replace(/\/+$/, "");
const DEFAULT_TIMEOUT = 12000;

export class ApiError extends Error {
  constructor(code, { status = 0, fields = null } = {}) {
    super(code);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
    this.fields = fields;
  }
}

export function isApiConfigured() {
  return Boolean(API_BASE);
}

function codeForStatus(status) {
  if (status === 400 || status === 422) return "invalid";
  if (status === 409) return "duplicate";
  if (status === 429) return "rate-limited";
  if (status >= 500) return "server";
  return "unknown";
}

async function post(path, body, { timeout = DEFAULT_TIMEOUT } = {}) {
  if (!API_BASE) throw new ApiError("no-server");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
      credentials: "same-origin"
    });
  } catch (error) {
    throw new ApiError(error?.name === "AbortError" ? "timeout" : "offline");
  } finally {
    clearTimeout(timer);
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    // A non-JSON error page still becomes a friendly message in the UI.
  }

  if (!response.ok) {
    throw new ApiError(payload?.error?.code || codeForStatus(response.status), {
      status: response.status,
      fields: payload?.error?.fields || null
    });
  }

  return payload;
}

/** Saves a contact message. Throws ApiError with a stable code on failure. */
export function submitContact({ name, email, message, locale }) {
  return post("/api/contact", { name, email, message, locale });
}

/** Adds an email address to the update list. */
export function subscribeEmail({ email, locale }) {
  return post("/api/subscribe", { email, locale });
}
