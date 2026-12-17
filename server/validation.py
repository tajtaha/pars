"""Shared validation rules for the Iran Negasht server.

The browser has the same rules in ``src/lib/validation.js``. Error codes are
stable, language-neutral identifiers; the web page and the admin tools turn
them into Persian or English text. Keeping both sides identical means a field
that passes in the browser also passes on the server, and a crafted request
cannot store data the interface would reject.
"""

from __future__ import annotations

import re

NAME_MIN = 2
NAME_MAX = 80
EMAIL_MAX = 254
MESSAGE_MIN = 10
MESSAGE_MAX = 3000

# Deliberately conservative: one @, no spaces, at least one dot in the domain,
# and no trailing dot. This mirrors EMAIL_PATTERN in src/lib/validation.js.
EMAIL_PATTERN = re.compile(r"^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$")


def _text(value: object) -> str:
    """Return trimmed text, treating missing or non-string values as empty."""
    if not isinstance(value, str):
        return ""
    return value.strip()


def normalize_email(value: object) -> str:
    """Trim and lowercase an email address before checking or storing it."""
    return _text(value).lower()


def validate_name(value: object) -> str | None:
    text = _text(value)
    if not text:
        return "name-required"
    if len(text) < NAME_MIN:
        return "name-short"
    if len(text) > NAME_MAX:
        return "name-long"
    return None


def validate_email(value: object, *, required: bool = True) -> str | None:
    text = normalize_email(value)
    if not text:
        return "email-required" if required else None
    if len(text) > EMAIL_MAX:
        return "email-long"
    if not EMAIL_PATTERN.match(text):
        return "email-invalid"
    return None


def validate_message(value: object) -> str | None:
    text = _text(value)
    if not text:
        return "message-required"
    if len(text) < MESSAGE_MIN:
        return "message-short"
    if len(text) > MESSAGE_MAX:
        return "message-long"
    return None


def normalize_locale(value: object) -> str:
    """Only Persian and English exist; anything else falls back to Persian."""
    return "en" if value == "en" else "fa"


def validate_contact(data: dict) -> dict[str, str]:
    """Return only the fields that failed, mapped to their error code."""
    errors: dict[str, str] = {}
    name_code = validate_name(data.get("name"))
    if name_code:
        errors["name"] = name_code
    email_code = validate_email(data.get("email"))
    if email_code:
        errors["email"] = email_code
    message_code = validate_message(data.get("message"))
    if message_code:
        errors["message"] = message_code
    return errors


def validate_subscribe(data: dict) -> dict[str, str]:
    """Return only the fields that failed for an update-notes request."""
    errors: dict[str, str] = {}
    email_code = validate_email(data.get("email"))
    if email_code:
        errors["email"] = email_code
    return errors
