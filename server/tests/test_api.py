"""End-to-end tests for the standard-library server, database, and seed script.

Run from the project root:
    python -m unittest discover -s server/tests -v
"""

from __future__ import annotations

import gc
import json
import sqlite3
import subprocess
import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path

SERVER_DIR = Path(__file__).resolve().parents[1]
PROJECT_ROOT = SERVER_DIR.parent
if str(SERVER_DIR) not in sys.path:
    sys.path.insert(0, str(SERVER_DIR))

import app  # noqa: E402
import db  # noqa: E402
import validation  # noqa: E402


class ServerTestCase(unittest.TestCase):
    allowed_origin = ""

    def setUp(self) -> None:
        self.temp = tempfile.TemporaryDirectory(prefix="irannegasht-test-")
        self.root = Path(self.temp.name)
        self.static_dir = self.root / "site"
        (self.static_dir / "assets").mkdir(parents=True)
        (self.static_dir / "index.html").write_text("<!doctype html><h1>خانه</h1>", encoding="utf-8")
        (self.static_dir / "404.html").write_text("<!doctype html><h1>پیدا نشد</h1>", encoding="utf-8")
        (self.static_dir / "sw.js").write_text("// service worker", encoding="utf-8")
        (self.static_dir / "manifest.webmanifest").write_text('{"name":"Iran Negasht"}', encoding="utf-8")
        (self.static_dir / "assets" / "a.js").write_text("console.log(1);", encoding="utf-8")
        (self.static_dir / "range.txt").write_text("0123456789abcdef", encoding="utf-8")
        (self.root / "secret.txt").write_text("top secret", encoding="utf-8")

        self.config = app.ServerConfig(
            static_dir=self.static_dir,
            data_dir=self.root / "data",
            db_path=self.root / "data" / "test.db",
            host="127.0.0.1",
            port=0,
            allowed_origin=self.allowed_origin,
            ip_hash_secret="unit-test-secret",
            contact_rate_limit=5,
            subscribe_rate_limit=3,
            rate_window_seconds=900,
            quiet=True,
        )
        self.httpd = app.create_server(self.config)
        self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
        self.thread.start()
        self.base = f"http://127.0.0.1:{self.httpd.server_address[1]}"

    def tearDown(self) -> None:
        self.httpd.shutdown()
        self.httpd.server_close()
        self.thread.join(timeout=5)
        # Python 3.15 on Windows may release SQLite file handles on collection.
        gc.collect()
        self.temp.cleanup()

    # ----- helpers -------------------------------------------------------

    def request(self, method: str, path: str, body: dict | bytes | str | None = None,
                headers: dict[str, str] | None = None) -> tuple[int, dict, object]:
        data = None
        request_headers = dict(headers or {})
        if isinstance(body, dict):
            data = json.dumps(body, ensure_ascii=False).encode("utf-8")
            request_headers.setdefault("Content-Type", "application/json")
        elif isinstance(body, str):
            data = body.encode("utf-8")
        elif isinstance(body, bytes):
            data = body
        if data is not None and method in {"POST", "PUT", "PATCH"}:
            request_headers.setdefault("Content-Length", str(len(data)))
        request = urllib.request.Request(
            self.base + path, data=data, method=method, headers=request_headers
        )
        try:
            with urllib.request.urlopen(request, timeout=5) as response:
                status = response.status
                response_headers = {key.lower(): value for key, value in response.headers.items()}
                raw = response.read()
        except urllib.error.HTTPError as error:
            status = error.code
            response_headers = {key.lower(): value for key, value in error.headers.items()}
            raw = error.read()
        content_type = response_headers.get("content-type", "")
        if "application/json" in content_type:
            payload: object = json.loads(raw.decode("utf-8")) if raw else None
        else:
            payload = raw.decode("utf-8", errors="replace")
        return status, response_headers, payload

    def post_json(self, path: str, body: dict) -> tuple[int, dict, object]:
        return self.request("POST", path, body)

    def valid_contact(self, **overrides) -> dict:
        body = {
            "name": "سارا تست",
            "email": "  TEST@Example.com ",
            "message": "سلام، این یک پیام آزمایشی معتبر برای فرم تماس است.",
            "locale": "fa",
        }
        body.update(overrides)
        return body

    def db_count(self, table: str) -> int:
        connection = sqlite3.connect(self.config.db_path)
        try:
            return int(connection.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0])
        finally:
            connection.close()

    def db_query(self, sql: str, params: tuple = ()) -> list[tuple]:
        connection = sqlite3.connect(self.config.db_path)
        try:
            return [tuple(row) for row in connection.execute(sql, params).fetchall()]
        finally:
            connection.close()

    # ----- tests ---------------------------------------------------------

    def test_health_and_security_headers(self) -> None:
        status, headers, payload = self.request("GET", "/api/health")
        self.assertEqual(status, 200)
        self.assertEqual(payload, {"ok": True, "service": "irannegasht-api"})
        self.assertEqual(headers["x-content-type-options"], "nosniff")
        self.assertEqual(headers["x-frame-options"], "SAMEORIGIN")
        self.assertEqual(headers["referrer-policy"], "strict-origin-when-cross-origin")
        self.assertEqual(headers["cache-control"], "no-store")
        self.assertNotIn("strict-transport-security", headers)

    def test_contact_success_stores_normalized_row(self) -> None:
        status, headers, payload = self.post_json("/api/contact", self.valid_contact())
        self.assertEqual(status, 201)
        self.assertEqual(payload["ok"], True)
        self.assertIsInstance(payload["id"], int)
        self.assertEqual(headers["cache-control"], "no-store")

        rows = self.db_query(
            "SELECT name, email, message, locale, status, ip_hash FROM contact_messages WHERE id = ?",
            (payload["id"],),
        )
        row = rows[0]
        self.assertEqual(row[0], "سارا تست")
        self.assertEqual(row[1], "test@example.com")
        self.assertEqual(row[3], "fa")
        self.assertEqual(row[4], "new")
        # Stored IP is a salted hash, never the raw client address.
        self.assertNotEqual(row[5], "127.0.0.1")
        self.assertEqual(len(row[5]), 64)
        stored = db.get_message(self.config.db_path, payload["id"])
        self.assertEqual(stored["email"], "test@example.com")
        self.assertEqual(len(db.list_messages(self.config.db_path)), 1)

    def test_contact_validation_codes(self) -> None:
        status, _, payload = self.post_json(
            "/api/contact", {"name": " ", "email": "", "message": "", "locale": "fa"}
        )
        self.assertEqual(status, 400)
        self.assertEqual(payload["error"]["code"], "invalid")
        self.assertEqual(
            payload["error"]["fields"],
            {"name": "name-required", "email": "email-required", "message": "message-required"},
        )

        cases = [
            ({"name": "A"}, "name", "name-short"),
            ({"name": "x" * 81}, "name", "name-long"),
            ({"email": "not-an-email"}, "email", "email-invalid"),
            ({"email": "a@b"}, "email", "email-invalid"),
            ({"email": "a@b."}, "email", "email-invalid"),
            ({"email": ("a" * 250) + "@b.co"}, "email", "email-long"),
            ({"message": "کوتاه"}, "message", "message-short"),
            ({"message": "x" * 3001}, "message", "message-long"),
        ]
        for overrides, field, code in cases:
            with self.subTest(field=field, code=code):
                status, _, payload = self.post_json("/api/contact", self.valid_contact(**overrides))
                self.assertEqual(status, 400)
                self.assertEqual(payload["error"]["fields"], {field: code})
        self.assertEqual(self.db_count("contact_messages"), 0)

    def test_contact_locale_fallback(self) -> None:
        status, _, payload = self.post_json("/api/contact", self.valid_contact(locale="de"))
        self.assertEqual(status, 201)
        rows = self.db_query("SELECT locale FROM contact_messages WHERE id = ?", (payload["id"],))
        self.assertEqual(rows[0][0], "fa")

    def test_unknown_fields_are_rejected(self) -> None:
        status, _, payload = self.post_json(
            "/api/contact", self.valid_contact(admin=True)
        )
        self.assertEqual(status, 400)
        self.assertEqual(payload["error"]["code"], "invalid")
        status, _, payload = self.post_json("/api/subscribe", {"email": "a@example.com", "extra": 1})
        self.assertEqual(status, 400)
        self.assertEqual(self.db_count("contact_messages"), 0)
        self.assertEqual(self.db_count("subscribers"), 0)

    def test_body_limits_and_content_type(self) -> None:
        status, _, payload = self.request(
            "POST", "/api/contact", json.dumps(self.valid_contact()),
            {"Content-Type": "text/plain"},
        )
        self.assertEqual(status, 415)
        self.assertEqual(payload["error"]["code"], "invalid")

        status, _, payload = self.request("POST", "/api/contact", b"{not json", {"Content-Type": "application/json"})
        self.assertEqual(status, 400)

        big = {"name": "Test", "email": "a@example.com", "message": "x" * 20000}
        status, _, payload = self.post_json("/api/contact", big)
        self.assertEqual(status, 413)
        self.assertEqual(payload["error"]["code"], "invalid")

        status, _, payload = self.request("POST", "/api/contact", b"[]", {"Content-Type": "application/json"})
        self.assertEqual(status, 400)
        self.assertEqual(self.db_count("contact_messages"), 0)

    def test_subscribe_and_duplicate(self) -> None:
        status, _, payload = self.post_json("/api/subscribe", {"email": "  User@Example.COM ", "locale": "en"})
        self.assertEqual(status, 201)
        self.assertEqual(payload, {"ok": True, "status": "pending"})
        rows = self.db_query("SELECT email, locale, status FROM subscribers")
        self.assertEqual(rows[0], ("user@example.com", "en", "pending"))

        status, _, payload = self.post_json("/api/subscribe", {"email": "user@example.com"})
        self.assertEqual(status, 409)
        self.assertEqual(payload["error"]["code"], "duplicate")

        status, _, payload = self.post_json("/api/subscribe", {"email": "bad"})
        self.assertEqual(status, 400)
        self.assertEqual(payload["error"]["fields"], {"email": "email-invalid"})

    def test_rate_limits_return_429_and_retry_after(self) -> None:
        for index in range(5):
            status, _, _ = self.post_json(
                "/api/contact", self.valid_contact(message=f"Valid test message number {index}.")
            )
            self.assertEqual(status, 201)
        status, headers, payload = self.post_json(
            "/api/contact", self.valid_contact(message="This sixth message should be blocked.")
        )
        self.assertEqual(status, 429)
        self.assertEqual(payload["error"]["code"], "rate-limited")
        self.assertGreater(int(headers["retry-after"]), 0)
        self.assertEqual(self.db_count("contact_messages"), 5)

        for index in range(3):
            status, _, _ = self.post_json("/api/subscribe", {"email": f"user{index}@example.com"})
            self.assertEqual(status, 201)
        status, headers, payload = self.post_json("/api/subscribe", {"email": "user4@example.com"})
        self.assertEqual(status, 429)
        self.assertEqual(payload["error"]["code"], "rate-limited")
        self.assertGreater(int(headers["retry-after"]), 0)
        self.assertEqual(self.db_count("subscribers"), 3)

    def test_static_files_404_and_headers(self) -> None:
        status, headers, body = self.request("GET", "/")
        self.assertEqual(status, 200)
        self.assertIn("text/html", headers["content-type"])
        self.assertIn("خانه", body)
        self.assertEqual(headers["cache-control"], "public, max-age=0, must-revalidate")

        status, headers, body = self.request("GET", "/missing-page")
        self.assertEqual(status, 404)
        self.assertIn("پیدا نشد", body)
        self.assertIn("text/html", headers["content-type"])

        status, headers, _ = self.request("GET", "/assets/a.js")
        self.assertEqual(status, 200)
        self.assertIn("text/javascript", headers["content-type"])
        self.assertIn("immutable", headers["cache-control"])

        status, headers, _ = self.request("GET", "/sw.js")
        self.assertEqual(status, 200)
        self.assertEqual(headers["cache-control"], "no-cache")

        status, headers, _ = self.request("GET", "/manifest.webmanifest")
        self.assertEqual(status, 200)
        self.assertEqual(headers["content-type"], "application/manifest+json; charset=utf-8")
        self.assertEqual(headers["cache-control"], "public, max-age=3600")

        status, _, body = self.request("GET", "/%2e%2e/secret.txt")
        self.assertEqual(status, 403)
        self.assertNotIn("top secret", body)

    def test_range_requests_and_head(self) -> None:
        status, headers, body = self.request("GET", "/range.txt", headers={"Range": "bytes=0-3"})
        self.assertEqual(status, 206)
        self.assertEqual(body, "0123")
        self.assertEqual(headers["content-range"], "bytes 0-3/16")
        self.assertEqual(headers["content-length"], "4")

        status, headers, body = self.request("GET", "/range.txt", headers={"Range": "bytes=10-"})
        self.assertEqual(status, 206)
        self.assertEqual(body, "abcdef")

        status, _, body = self.request("GET", "/range.txt", headers={"Range": "bytes=50-60"})
        self.assertEqual(status, 416)
        self.assertEqual(body, "")

        status, headers, body = self.request("HEAD", "/")
        self.assertEqual(status, 200)
        self.assertEqual(body, "")
        self.assertIn("text/html", headers["content-type"])
        self.assertGreater(int(headers["content-length"]), 0)

    def test_methods_and_unknown_api_routes(self) -> None:
        status, _, payload = self.request("GET", "/api/contact")
        self.assertEqual(status, 405)
        self.assertEqual(payload["error"]["code"], "method-not-allowed")
        status, _, payload = self.request("GET", "/api/unknown")
        self.assertEqual(status, 404)
        self.assertEqual(payload["error"]["code"], "not-found")
        status, _, payload = self.request("POST", "/index.html", {"x": 1})
        self.assertEqual(status, 405)
        status, _, payload = self.request("DELETE", "/api/health")
        self.assertEqual(status, 405)
        self.assertEqual(payload["error"]["code"], "method-not-allowed")

    def test_admin_helpers_roundtrip(self) -> None:
        status, _, payload = self.post_json("/api/contact", self.valid_contact(locale="en"))
        self.assertEqual(status, 201)
        message_id = payload["id"]
        self.assertTrue(db.update_message_status(self.config.db_path, message_id, "read"))
        self.assertEqual(db.get_message(self.config.db_path, message_id)["status"], "read")
        self.assertEqual(len(db.list_messages(self.config.db_path, status="read")), 1)
        exported = db.export_data(self.config.db_path)
        self.assertEqual(len(exported["contact_messages"]), 1)
        self.assertTrue(db.delete_message(self.config.db_path, message_id))
        self.assertEqual(self.db_count("contact_messages"), 0)

        db.insert_subscriber(self.config.db_path, email="one@example.com", locale="fa")
        self.assertTrue(db.update_subscriber_status(self.config.db_path, 1, "confirmed"))
        subscriber = db.list_subscribers(self.config.db_path)[0]
        self.assertEqual(subscriber["status"], "confirmed")
        self.assertIsNotNone(subscriber["confirmed_at"])
        self.assertTrue(db.delete_subscriber(self.config.db_path, 1))
        self.assertEqual(self.db_count("subscribers"), 0)


class CorsTestCase(ServerTestCase):
    allowed_origin = "https://allowed.example"

    def test_cors_allows_only_configured_origin(self) -> None:
        status, headers, _ = self.request(
            "GET", "/api/health", headers={"Origin": "https://allowed.example"}
        )
        self.assertEqual(status, 200)
        self.assertEqual(headers["access-control-allow-origin"], "https://allowed.example")
        self.assertIn("origin", headers["vary"].lower())

        status, headers, _ = self.request(
            "GET", "/api/health", headers={"Origin": "https://evil.example"}
        )
        self.assertEqual(status, 200)
        self.assertNotIn("access-control-allow-origin", headers)

        status, headers, body = self.request(
            "OPTIONS", "/api/contact",
            headers={"Origin": "https://allowed.example", "Access-Control-Request-Method": "POST"},
        )
        self.assertEqual(status, 204)
        self.assertEqual(headers["access-control-allow-origin"], "https://allowed.example")
        self.assertIn("POST", headers["access-control-allow-methods"])
        self.assertEqual(body, "")


class ValidationTestCase(unittest.TestCase):
    def test_validation_matches_documented_codes(self) -> None:
        self.assertEqual(validation.validate_name("A"), "name-short")
        self.assertEqual(validation.validate_name("  سارا  "), None)
        self.assertEqual(validation.validate_email("USER@Example.COM "), None)
        self.assertEqual(validation.validate_email("a@b"), "email-invalid")
        self.assertEqual(validation.validate_message("too short"), "message-short")
        self.assertIsNone(validation.validate_message("long enough message"))
        self.assertEqual(validation.normalize_locale("en"), "en")
        self.assertEqual(validation.normalize_locale("fr"), "fa")


class SeedAndConfigTestCase(unittest.TestCase):
    def test_seed_script_is_idempotent_and_resets(self) -> None:
        with tempfile.TemporaryDirectory(prefix="irannegasht-seed-") as folder:
            db_path = Path(folder) / "irannegasht.db"
            seed = SERVER_DIR / "seed.py"
            first = subprocess.run(
                [sys.executable, str(seed), "--db", str(db_path)],
                capture_output=True, text=True, encoding="utf-8", check=False,
            )
            self.assertEqual(first.returncode, 0, first.stderr)
            self.assertTrue(db_path.is_file())
            connection = sqlite3.connect(db_path)
            contacts = connection.execute("SELECT COUNT(*) FROM contact_messages").fetchone()[0]
            subscriber = connection.execute("SELECT COUNT(*) FROM subscribers").fetchone()[0]
            connection.close()
            self.assertEqual((contacts, subscriber), (1, 1))

            second = subprocess.run(
                [sys.executable, str(seed), "--db", str(db_path)],
                capture_output=True, text=True, encoding="utf-8", check=False,
            )
            self.assertEqual(second.returncode, 0, second.stderr)
            connection = sqlite3.connect(db_path)
            self.assertEqual(connection.execute("SELECT COUNT(*) FROM contact_messages").fetchone()[0], 1)
            connection.execute("INSERT INTO subscribers (email, locale) VALUES ('x@example.com', 'fa')")
            connection.commit()
            connection.close()

            reset = subprocess.run(
                [sys.executable, str(seed), "--db", str(db_path), "--reset"],
                capture_output=True, text=True, encoding="utf-8", check=False,
            )
            self.assertEqual(reset.returncode, 0, reset.stderr)
            connection = sqlite3.connect(db_path)
            self.assertEqual(connection.execute("SELECT COUNT(*) FROM subscribers").fetchone()[0], 1)
            connection.close()

    def test_config_from_env_resolves_paths_and_validates(self) -> None:
        root = Path(tempfile.gettempdir()) / "irannegasht-config-test"
        config = app.ServerConfig.from_env(
            {"PORT": "9090", "HOST": "0.0.0.0", "TRUST_PROXY": "yes", "ALLOWED_ORIGIN": "https://a.example/"},
            root=root,
        )
        self.assertEqual(config.port, 9090)
        self.assertEqual(config.host, "0.0.0.0")
        self.assertTrue(config.trust_proxy)
        self.assertEqual(config.allowed_origin, "https://a.example")
        self.assertEqual(config.static_dir, (root / "dist").resolve())
        self.assertEqual(config.db_path, (root / "server" / "data" / "irannegasht.db").resolve())
        with self.assertRaises(ValueError):
            app.ServerConfig.from_env({"PORT": "not-a-number"}, root=root)
        with self.assertRaises(ValueError):
            app.ServerConfig.from_env({"CONTACT_RATE_LIMIT": "0"}, root=root)


if __name__ == "__main__":
    unittest.main()
