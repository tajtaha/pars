/**
 * Shared form validation rules.
 *
 * The same functions run in the browser (inline errors) and can be reused by a
 * future server endpoint, so the rules never drift apart. Each checker returns
 * a stable error code (or null); the UI maps the code to a Persian or English
 * sentence. No DOM access here, which is what makes the module testable with
 * plain `node --test`.
 */

export const NAME_MIN = 2;
export const NAME_MAX = 80;
export const EMAIL_MAX = 254;
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 3000;

// Deliberately conservative: one @, no spaces, at least one dot in the domain.
// Stricter than the browser's `type="email"` check, and it rejects trailing dots.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

export function normalizeEmail(value) {
  return String(value ?? "").trim().toLowerCase();
}

export function validateName(value) {
  const text = String(value ?? "").trim();
  if (!text) return "name-required";
  if (text.length < NAME_MIN) return "name-short";
  if (text.length > NAME_MAX) return "name-long";
  return null;
}

export function validateEmail(value, { required = true } = {}) {
  const text = normalizeEmail(value);
  if (!text) return required ? "email-required" : null;
  if (text.length > EMAIL_MAX) return "email-long";
  if (!EMAIL_PATTERN.test(text)) return "email-invalid";
  return null;
}

export function validateMessage(value) {
  const text = String(value ?? "").trim();
  if (!text) return "message-required";
  if (text.length < MESSAGE_MIN) return "message-short";
  if (text.length > MESSAGE_MAX) return "message-long";
  return null;
}

/** Validates the whole contact form and returns `{ field: code | null }`. */
export function validateContact({ name, email, message }) {
  return {
    name: validateName(name),
    email: validateEmail(email),
    message: validateMessage(message)
  };
}

/** True when any field in a validation result has an error code. */
export function hasErrors(result) {
  return Object.values(result).some(Boolean);
}

/** First invalid field name, used to move focus to the error. */
export function firstErrorField(result) {
  return Object.keys(result).find((field) => result[field]) || null;
}
