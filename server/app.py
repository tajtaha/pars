"""Iran Negasht HTTP server: JSON API + built static site (Python stdlib only).

Routes:
  POST /api/contact    store a validated contact message
  POST /api/subscribe  store a pending update-notes subscription request
  GET  /api/health     readiness check for the hosting operator
  everything else      files from the built site (dist/) with 404.html fallback

The server is intentionally built on the Python standard library
(``http.server`` + ``sqlite3``) so no pip packages or build tools are needed on
the school VPS. It can run directly behind HTTPS or behind Nginx; see
``deploy/README.md``. Privacy and security decisions live in docs/backend-contract.md.
"""

from __future__ import annotations

import ipaddress
import json
import os
import sqlite3
import sys
from dataclasses import dataclass
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

try:  # works both as ``python server/run.py`` and as ``import server.app``
    from . import db, validation
except ImportError:  # pragma: no cover - exercised when running the script directly
    import db, validation

SERVER_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SERVER_DIR.parent

CONTACT_FIELDS = {"name", "email", "message", "locale"}
SUBSCRIBE_FIELDS = {"email", "locale"}

STATIC_HEADERS = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "geolocation=(), microphone=(), camera=(), payment=()",
}

CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".ttf": "font/ttf",
    ".mp3": "audio/mpeg",
    ".ogg": "audio/ogg",
    ".wav": "audio/wav",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".xml": "application/xml; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".md": "text/markdown; charset=utf-8",
    ".pdf": "application/pdf",
}


@dataclass
class ServerConfig:
    static_dir: Path
    data_dir: Path
    db_path: Path
    schema_path: Path = db.DEFAULT_SCHEMA
    host: str = "127.0.0.1"
    port: int = 8000
    allowed_origin: str = ""
    trust_proxy: bool = False
    ip_hash_secret: str = ""
    contact_rate_limit: int = 5
    subscribe_rate_limit: int = 3
    rate_window_seconds: int = 900
    max_body_bytes: int = 16384
    quiet: bool = False

    @classmethod
    def from_env(cls, env: dict[str, str] | None = None, root: Path | None = None) -> "ServerConfig":
        values = os.environ if env is None else env
        project_root = (root or PROJECT_ROOT).resolve()

        def path_setting(name: str, default_rel: str) -> Path:
            raw = str(values.get(name, "")).strip()
            candidate = Path(raw) if raw else Path(default_rel)
            return candidate if candidate.is_absolute() else (project_root / candidate).resolve()

        def int_setting(name: str, default: int, minimum: int, maximum: int) -> int:
            raw = str(values.get(name, "")).strip()
            if not raw:
                return default
            try:
                number = int(raw)
            except ValueError:
                raise ValueError(f"{name} must be an integer") from None
            if number < minimum or number > maximum:
                raise ValueError(f"{name} must be between {minimum} and {maximum}")
            return number

        static_dir = path_setting("STATIC_DIR", "dist")
        data_dir = path_setting("DATA_DIR", "server/data")
        raw_db = str(values.get("DB_PATH", "")).strip()
        if raw_db:
            db_path = Path(raw_db) if Path(raw_db).is_absolute() else (project_root / raw_db).resolve()
        else:
            db_path = data_dir / "irannegasht.db"
        raw_schema = str(values.get("SCHEMA_PATH", "")).strip()
        schema_path = (
            (Path(raw_schema) if Path(raw_schema).is_absolute() else (project_root / raw_schema).resolve())
            if raw_schema
            else db.DEFAULT_SCHEMA
        )
        trust_proxy = str(values.get("TRUST_PROXY", "")).strip().lower() in {"1", "true", "yes", "on"}
        allowed_origin = ",".join(
            item.strip().rstrip("/")
            for item in str(values.get("ALLOWED_ORIGIN", "")).split(",")
            if item.strip()
        )
        return cls(
            static_dir=static_dir,
            data_dir=data_dir,
            db_path=db_path,
            schema_path=schema_path,
            host=str(values.get("HOST", "127.0.0.1")).strip() or "127.0.0.1",
            port=int_setting("PORT", 8000, 1, 65535),
            allowed_origin=allowed_origin,
            trust_proxy=trust_proxy,
            ip_hash_secret=str(values.get("IP_HASH_SECRET", "")).strip(),
            contact_rate_limit=int_setting("CONTACT_RATE_LIMIT", 5, 1, 10000),
            subscribe_rate_limit=int_setting("SUBSCRIBE_RATE_LIMIT", 3, 1, 10000),
            rate_window_seconds=int_setting("RATE_WINDOW_SECONDS", 900, 1, 86400),
            max_body_bytes=int_setting("MAX_BODY_BYTES", 16384, 256, 1048576),
        )


class IranNegashtHandler(BaseHTTPRequestHandler):
    """Request handler; ``config`` is attached by create_server()."""

    config: ServerConfig
    protocol_version = "HTTP/1.1"
    server_version = "IranNegasht/1.0"
    sys_version = ""

    # ----- headers and small helpers -------------------------------------

    def log_message(self, format: str, *args: object) -> None:
        # Standard access logs include the client IP; keep our own log free of
        # visitor addresses and never log request bodies.
        if getattr(self.config, "quiet", False):
            return
        sys.stderr.write("[%s] %s\n" % (self.log_date_time_string(), format % args))

    def _is_https(self) -> bool:
        if isinstance(self.connection, object) and hasattr(self.connection, "cipher"):
            return True
        if self.config.trust_proxy:
            return self.headers.get("X-Forwarded-Proto", "").split(",")[0].strip().lower() == "https"
        return False

    def _send_common_headers(self, *, api: bool = False) -> None:
        for name, value in STATIC_HEADERS.items():
            self.send_header(name, value)
        if self._is_https():
            self.send_header("Strict-Transport-Security", "max-age=31536000")
        if self.close_connection:
            self.send_header("Connection", "close")
        origin = (self.headers.get("Origin") or "").strip().rstrip("/")
        allowed = [item.strip().rstrip("/") for item in self.config.allowed_origin.split(",") if item.strip()]
        if origin and origin in allowed:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Methods", "POST, GET, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, Accept")
            self.send_header("Access-Control-Max-Age", "600")
        if api:
            self.send_header("Cache-Control", "no-store")

    def _send_json(
        self,
        status: int,
        payload: dict,
        *,
        extra_headers: dict[str, str] | None = None,
        head_only: bool = False,
    ) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self._send_common_headers(api=True)
        for name, value in (extra_headers or {}).items():
            self.send_header(name, value)
        self.end_headers()
        if not head_only:
            try:
                self.wfile.write(body)
            except (BrokenPipeError, ConnectionResetError):
                pass

    def _send_error(self, status: int, code: str, *, fields: dict | None = None,
                    extra_headers: dict[str, str] | None = None, head_only: bool = False) -> None:
        error: dict = {"code": code}
        if fields:
            error["fields"] = fields
        self._send_json(status, {"error": error}, extra_headers=extra_headers, head_only=head_only)

    def _client_ip(self) -> str:
        remote = self.client_address[0] if self.client_address else "0.0.0.0"
        if self.config.trust_proxy:
            forwarded = self.headers.get("X-Forwarded-For", "")
            first = forwarded.split(",")[0].strip()
            if first:
                try:
                    ipaddress.ip_address(first)
                    return first
                except ValueError:
                    pass
        return remote

    def _rate_limit_headers(self, retry_after: int) -> dict[str, str]:
        return {"Retry-After": str(retry_after)}

    # ----- HTTP verbs ----------------------------------------------------

    def do_OPTIONS(self) -> None:  # noqa: N802 - BaseHTTPRequestHandler naming
        self.send_response(204)
        self._send_common_headers(api=True)
        self.send_header("Allow", "GET, HEAD, POST, OPTIONS")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self) -> None:  # noqa: N802
        self._route_get(head_only=False)

    def do_HEAD(self) -> None:  # noqa: N802
        self._route_get(head_only=True)

    def _route_get(self, *, head_only: bool) -> None:
        path = urlsplit(self.path).path
        if path == "/api/health":
            self._send_json(200, {"ok": True, "service": "irannegasht-api"}, head_only=head_only)
            return
        if path == "/api" or path.startswith("/api/"):
            if path.rstrip("/") in {"/api/contact", "/api/subscribe"}:
                self._send_error(405, "method-not-allowed", head_only=head_only)
            else:
                self._send_error(404, "not-found", head_only=head_only)
            return
        self._serve_static(path, head_only=head_only)

    def do_POST(self) -> None:  # noqa: N802
        path = urlsplit(self.path).path.rstrip("/") or "/"
        if path not in {"/api/contact", "/api/subscribe"}:
            if path.startswith("/api/"):
                self._send_error(404, "not-found")
            else:
                self._send_error(405, "method-not-allowed")
            return
        data, failure = self._read_json_body()
        if failure is not None:
            status, code, fields, close = failure
            if close:
                # The body was not consumed, so do not reuse this connection.
                self.close_connection = True
            self._send_error(status, code, fields=fields or None)
            return
        assert data is not None
        if path == "/api/contact":
            self._handle_contact(data)
        else:
            self._handle_subscribe(data)

    def _method_not_allowed(self) -> None:
        self._send_error(405, "method-not-allowed")

    do_PUT = _method_not_allowed  # noqa: N815
    do_PATCH = _method_not_allowed  # noqa: N815
    do_DELETE = _method_not_allowed  # noqa: N815

    # ----- API handlers --------------------------------------------------

    def _read_json_body(self) -> tuple[dict | None, tuple | None]:
        """Parse a small JSON object, or return ``(None, (status, code, fields, close))``."""
        content_type = self.headers.get("Content-Type", "").split(";")[0].strip().lower()
        if content_type != "application/json":
            return None, (415, "invalid", {}, True)
        if self.headers.get("Transfer-Encoding"):
            return None, (400, "invalid", {}, True)
        raw_length = self.headers.get("Content-Length")
        if raw_length is None:
            return None, (411, "invalid", {}, True)
        try:
            length = int(raw_length)
        except ValueError:
            return None, (400, "invalid", {}, True)
        if length < 0 or length > self.config.max_body_bytes:
            return None, (413, "invalid", {}, True)
        raw = self.rfile.read(length)
        if len(raw) != length:
            return None, (400, "invalid", {}, True)
        try:
            data = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            return None, (400, "invalid", {}, False)
        if not isinstance(data, dict):
            return None, (400, "invalid", {}, False)
        return data, None

    def _has_unknown_fields(self, data: dict, allowed: set[str]) -> bool:
        return any(key not in allowed for key in data.keys())

    def _check_rate(self, endpoint: str, limit: int) -> tuple[bool, int]:
        ip_hash = db.hash_ip(self._client_ip(), self.server.ip_salt)  # type: ignore[attr-defined]
        return db.check_rate_limit(
            self.config.db_path,
            ip_hash=ip_hash,
            endpoint=endpoint,
            limit=limit,
            window_seconds=self.config.rate_window_seconds,
        )

    def _handle_contact(self, data: dict) -> None:
        if self._has_unknown_fields(data, CONTACT_FIELDS):
            self._send_error(400, "invalid")
            return
        fields = validation.validate_contact(data)
        if fields:
            self._send_error(400, "invalid", fields=fields)
            return
        allowed, retry_after = self._check_rate("contact", self.config.contact_rate_limit)
        if not allowed:
            self._send_error(
                429, "rate-limited", extra_headers=self._rate_limit_headers(retry_after)
            )
            return
        try:
            message_id = db.insert_contact(
                self.config.db_path,
                name=str(data["name"]).strip(),
                email=validation.normalize_email(data["email"]),
                message=str(data["message"]).strip(),
                locale=validation.normalize_locale(data.get("locale")),
                ip_hash=db.hash_ip(self._client_ip(), self.server.ip_salt),  # type: ignore[attr-defined]
            )
        except Exception as error:  # noqa: BLE001 - convert every storage failure to JSON
            sys.stderr.write(f"[irannegasht-api] contact storage error: {type(error).__name__}\n")
            self._send_error(500, "server")
            return
        self._send_json(201, {"ok": True, "id": message_id})

    def _handle_subscribe(self, data: dict) -> None:
        if self._has_unknown_fields(data, SUBSCRIBE_FIELDS):
            self._send_error(400, "invalid")
            return
        fields = validation.validate_subscribe(data)
        if fields:
            self._send_error(400, "invalid", fields=fields)
            return
        allowed, retry_after = self._check_rate("subscribe", self.config.subscribe_rate_limit)
        if not allowed:
            self._send_error(
                429, "rate-limited", extra_headers=self._rate_limit_headers(retry_after)
            )
            return
        try:
            db.insert_subscriber(
                self.config.db_path,
                email=validation.normalize_email(data["email"]),
                locale=validation.normalize_locale(data.get("locale")),
            )
        except db.DuplicateSubscriber:
            self._send_error(409, "duplicate")
            return
        except sqlite3.Error as error:
            sys.stderr.write(f"[irannegasht-api] subscribe storage error: {type(error).__name__}\n")
            self._send_error(500, "server")
            return
        self._send_json(201, {"ok": True, "status": "pending"})

    # ----- static site ---------------------------------------------------

    def _serve_static(self, raw_path: str, *, head_only: bool) -> None:
        try:
            decoded = unquote(raw_path, errors="strict")
        except UnicodeDecodeError:
            self._send_plain(400, "Bad request")
            return
        if "\x00" in decoded:
            self._send_plain(400, "Bad request")
            return
        root = self.config.static_dir.resolve()
        if not (root / "index.html").is_file():
            self._send_plain(503, "The built site was not found. Run 'npm run build' first.")
            return

        relative = decoded.lstrip("/")
        candidate = (root / relative).resolve() if relative else root / "index.html"
        if not candidate.is_relative_to(root):
            self._send_plain(403, "Forbidden")
            return
        if candidate.is_dir():
            candidate = candidate / "index.html"
        elif not candidate.exists() and not Path(relative).suffix:
            with_html = Path(str(candidate) + ".html")
            if with_html.is_file():
                candidate = with_html
        if candidate.is_file():
            self._send_file(candidate, root, status=200, head_only=head_only)
            return
        not_found = root / "404.html"
        if not_found.is_file():
            self._send_file(not_found, root, status=404, head_only=head_only)
        else:
            self._send_plain(404, "Not found", head_only=head_only)

    def _content_type(self, path: Path) -> str:
        return CONTENT_TYPES.get(path.suffix.lower(), "application/octet-stream")

    def _cache_control(self, relative: str) -> str:
        if relative == "sw.js":
            return "no-cache"
        if relative == "manifest.webmanifest":
            return "public, max-age=3600"
        if relative.startswith("assets/"):
            return "public, max-age=31536000, immutable"
        return "public, max-age=0, must-revalidate"

    def _parse_range(self, header: str, size: int) -> tuple[int, int] | None | str:
        """Return (start, end) for a valid single range, None for none, 'invalid'."""
        if not header.startswith("bytes=") or "," in header:
            return "invalid"
        spec = header[len("bytes="):].strip()
        if "-" not in spec:
            return "invalid"
        start_text, end_text = spec.split("-", 1)
        try:
            if start_text == "":
                length = int(end_text)
                if length <= 0:
                    return "invalid"
                start = max(0, size - length)
                end = size - 1
            else:
                start = int(start_text)
                end = int(end_text) if end_text else size - 1
        except ValueError:
            return "invalid"
        if start < 0 or start >= size or end < start:
            return "invalid"
        return start, min(end, size - 1)

    def _send_file(self, path: Path, root: Path, *, status: int, head_only: bool) -> None:
        try:
            size = path.stat().st_size
        except OSError:
            self._send_plain(404, "Not found", head_only=head_only)
            return
        relative = path.relative_to(root).as_posix()
        content_type = self._content_type(path)
        start, end = 0, size - 1
        response_status = status
        range_header = self.headers.get("Range") if status == 200 else None
        if range_header and size > 0:
            parsed = self._parse_range(range_header, size)
            if parsed == "invalid":
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{size}")
                self.send_header("Content-Length", "0")
                self._send_common_headers()
                self.end_headers()
                return
            if parsed is not None:
                start, end = parsed
                response_status = 206
        length = 0 if size == 0 else end - start + 1
        self.send_response(response_status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(length))
        self.send_header("Accept-Ranges", "bytes")
        self._send_common_headers()
        self.send_header("Cache-Control", self._cache_control(relative))
        if response_status == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.end_headers()
        if head_only or length == 0:
            return
        try:
            with path.open("rb") as handle:
                handle.seek(start)
                remaining = length
                while remaining > 0:
                    chunk = handle.read(min(65536, remaining))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    remaining -= len(chunk)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def _send_plain(self, status: int, message: str, *, head_only: bool = False) -> None:
        body = (message + "\n").encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self._send_common_headers()
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        if not head_only:
            try:
                self.wfile.write(body)
            except (BrokenPipeError, ConnectionResetError):
                pass


def create_server(config: ServerConfig) -> ThreadingHTTPServer:
    """Initialise the database and bind a threaded HTTP server."""
    config.data_dir.mkdir(parents=True, exist_ok=True)
    db.init_database(config.db_path, config.schema_path)
    ip_salt = db.resolve_ip_salt(config.data_dir, config.ip_hash_secret)
    handler = type("BoundIranNegashtHandler", (IranNegashtHandler,), {"config": config})
    server = ThreadingHTTPServer((config.host, config.port), handler)
    server.daemon_threads = True
    server.ip_salt = ip_salt  # type: ignore[attr-defined]
    server.config = config  # type: ignore[attr-defined]
    return server
