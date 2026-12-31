"""WSGI entry point for free hosts like PythonAnywhere (API only, no card needed).

Export the WSGI callable ``application``. It reuses the same validation,
SQLite storage, rate limiting, and CORS rules as ``server/app.py`` but serves
only the ``/api/*`` endpoints; the static frontend lives on Cloudflare Pages.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from urllib.parse import urlsplit

try:
    from . import app as http_app, db, validation
except ImportError:  # pragma: no cover - PythonAnywhere imports this file directly
    import app as http_app
    import db
    import validation

CONFIG = http_app.ServerConfig.from_env()
CONFIG.data_dir.mkdir(parents=True, exist_ok=True)
db.init_database(CONFIG.db_path, CONFIG.schema_path)
IP_SALT = db.resolve_ip_salt(CONFIG.data_dir, CONFIG.ip_hash_secret)

CONTACT_FIELDS = {"name", "email", "message", "locale"}
SUBSCRIBE_FIELDS = {"email", "locale"}


def _cors_headers(environ: dict) -> list[tuple[str, str]]:
    origin = environ.get("HTTP_ORIGIN", "").rstrip("/")
    allowed = [item.strip() for item in CONFIG.allowed_origin.split(",") if item.strip()]
    headers = [("Vary", "Origin")]
    if not allowed or origin in allowed:
        target = origin or (allowed[0] if allowed else "*")
        headers += [
            ("Access-Control-Allow-Origin", target),
            ("Access-Control-Allow-Methods", "GET, POST, OPTIONS"),
            ("Access-Control-Allow-Headers", "Content-Type"),
            ("Access-Control-Max-Age", "600"),
        ]
    return headers


def _respond(start_response, status: int, payload: dict, environ: dict, extra: list[tuple[str, str]] | None = None):
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    headers = [
        ("Content-Type", "application/json; charset=utf-8"),
        ("Content-Length", str(len(body))),
        ("Cache-Control", "no-store"),
        ("X-Content-Type-Options", "nosniff"),
    ] + _cors_headers(environ) + (extra or [])
    start_response(f"{status} {_reason(status)}", headers)
    return [body]


def _reason(status: int) -> str:
    return {200: "OK", 201: "Created", 204: "No Content", 400: "Bad Request", 404: "Not Found",
            405: "Method Not Allowed", 409: "Conflict", 411: "Length Required", 413: "Payload Too Large",
            415: "Unsupported Media Type", 429: "Too Many Requests", 500: "Internal Server Error"}.get(status, "OK")


def _error(start_response, environ: dict, status: int, code: str, fields: dict | None = None, extra=None):
    payload = {"ok": False, "error": {"code": code}}
    if fields:
        payload["error"]["fields"] = fields
    return _respond(start_response, status, payload, environ, extra)


def _client_ip(environ: dict) -> str:
    if CONFIG.trust_proxy:
        forwarded = environ.get("HTTP_X_FORWARDED_FOR", "").split(",")[0].strip()
        if forwarded:
            return forwarded
    return environ.get("REMOTE_ADDR") or "unknown"


def _read_json(environ: dict):
    if environ.get("HTTP_TRANSFER_ENCODING"):
        return None, 400
    content_type = environ.get("CONTENT_TYPE", "").split(";")[0].strip().lower()
    if content_type != "application/json":
        return None, 415
    try:
        length = int(environ.get("CONTENT_LENGTH") or "0")
    except ValueError:
        return None, 400
    if length < 0 or length > CONFIG.max_body_bytes:
        return None, 413
    raw = environ.get("wsgi.input").read(length) if length else b""
    try:
        data = json.loads(raw.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return None, 400
    if not isinstance(data, dict):
        return None, 400
    return data, None


def application(environ, start_response):
    method = (environ.get("REQUEST_METHOD") or "GET").upper()
    path = urlsplit(environ.get("PATH_INFO") or "/").path.rstrip("/") or "/"

    if method == "OPTIONS":
        start_response("204 No Content", _cors_headers(environ) + [("Content-Length", "0"), ("Allow", "GET, POST, OPTIONS")])
        return [b""]

    if path == "/api/health":
        if method not in {"GET", "HEAD"}:
            return _error(start_response, environ, 405, "method-not-allowed")
        return _respond(start_response, 200, {"ok": True, "service": "irannegasht-api"}, environ)

    if path not in {"/api/contact", "/api/subscribe"}:
        return _error(start_response, environ, 404, "not-found")

    if method != "POST":
        return _error(start_response, environ, 405, "method-not-allowed")

    data, bad = _read_json(environ)
    if bad is not None:
        return _error(start_response, environ, bad, "invalid")

    allowed_fields = CONTACT_FIELDS if path == "/api/contact" else SUBSCRIBE_FIELDS
    if any(key not in allowed_fields for key in data):
        return _error(start_response, environ, 400, "invalid")

    if path == "/api/contact":
        fields = validation.validate_contact(data)
        if fields:
            return _error(start_response, environ, 400, "invalid", fields)
        endpoint, limit = "contact", CONFIG.contact_rate_limit
    else:
        fields = validation.validate_subscribe(data)
        if fields:
            return _error(start_response, environ, 400, "invalid", fields)
        endpoint, limit = "subscribe", CONFIG.subscribe_rate_limit

    ip_hash = db.hash_ip(_client_ip(environ), IP_SALT)
    allowed, retry_after = db.check_rate_limit(CONFIG.db_path, ip_hash=ip_hash, endpoint=endpoint,
                                               limit=limit, window_seconds=CONFIG.rate_window_seconds)
    if not allowed:
        return _error(start_response, environ, 429, "rate-limited", extra=[("Retry-After", str(retry_after))])

    try:
        if path == "/api/contact":
            message_id = db.insert_contact(
                CONFIG.db_path, name=str(data["name"]).strip(), email=validation.normalize_email(data["email"]),
                message=str(data["message"]).strip(), locale=validation.normalize_locale(data.get("locale")), ip_hash=ip_hash)
            return _respond(start_response, 201, {"ok": True, "id": message_id}, environ)
        db.insert_subscriber(CONFIG.db_path, email=validation.normalize_email(data["email"]),
                             locale=validation.normalize_locale(data.get("locale")))
        return _respond(start_response, 201, {"ok": True, "status": "pending"}, environ)
    except db.DuplicateSubscriber:
        return _error(start_response, environ, 409, "duplicate")
    except Exception as error:  # noqa: BLE001
        sys.stderr.write(f"[irannegasht-wsgi] storage error: {type(error).__name__}\n")
        return _error(start_response, environ, 500, "server")
