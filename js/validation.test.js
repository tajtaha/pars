import test from "node:test";
import assert from "node:assert/strict";
import {
  EMAIL_MAX,
  MESSAGE_MAX,
  firstErrorField,
  hasErrors,
  normalizeEmail,
  validateContact,
  validateEmail,
  validateMessage,
  validateName
} from "../src/lib/validation.js";

test("names must be present and stay within the length limits", () => {
  assert.equal(validateName(""), "name-required");
  assert.equal(validateName("   "), "name-required");
  assert.equal(validateName("A"), "name-short");
  assert.equal(validateName("علی"), null);
  assert.equal(validateName("x".repeat(81)), "name-long");
});

test("email addresses are trimmed, lowercased, and checked", () => {
  assert.equal(normalizeEmail("  Name@Example.COM "), "name@example.com");
  assert.equal(validateEmail("name@example.com"), null);
  assert.equal(validateEmail("first.last+tag@example.co.uk"), null);
  assert.equal(validateEmail(""), "email-required");
  assert.equal(validateEmail("", { required: false }), null);
  assert.equal(validateEmail("name@example"), "email-invalid");
  assert.equal(validateEmail("name@example."), "email-invalid");
  assert.equal(validateEmail("name @example.com"), "email-invalid");
  assert.equal(validateEmail("name@@example.com"), "email-invalid");
  assert.equal(validateEmail("name@exam ple.com"), "email-invalid");
  assert.equal(validateEmail(`${"a".repeat(EMAIL_MAX)}@example.com`), "email-long");
});

test("messages have a minimum and a maximum", () => {
  assert.equal(validateMessage(""), "message-required");
  assert.equal(validateMessage("short"), "message-short");
  assert.equal(validateMessage("Ten chars!"), null);
  assert.equal(validateMessage("x".repeat(MESSAGE_MAX + 1)), "message-long");
});

test("the contact form reports every invalid field at once", () => {
  const result = validateContact({ name: "", email: "nope", message: "hi" });
  assert.deepEqual(result, {
    name: "name-required",
    email: "email-invalid",
    message: "message-short"
  });
  assert.equal(hasErrors(result), true);
  assert.equal(firstErrorField(result), "name");

  const valid = validateContact({ name: "Taha", email: "taha@example.com", message: "A real message." });
  assert.equal(hasErrors(valid), false);
  assert.equal(firstErrorField(valid), null);
});
