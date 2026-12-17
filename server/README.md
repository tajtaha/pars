# Iran Negasht backend (Python 3 standard library + SQLite)

This folder is the complete server for **ایران نگاشت / Iran Negasht**. It uses
only the Python standard library (`http.server`, `sqlite3`, `hashlib`,
`secrets`), so there are no packages to install and no build step on the server.

It serves:

- the built static site in `dist/` (also works with `python3 server/run.py`),
- `POST /api/contact` — validated contact messages stored in SQLite,
- `POST /api/subscribe` — update-notes email requests stored with status `pending`,
- `GET /api/health` — JSON readiness check for the hosting operator.

Deployment step-by-step (Persian + English) is in [`../deploy/README.md`](../deploy/README.md).
The API contract and validation rules are in [`../docs/backend-contract.md`](../docs/backend-contract.md).

## Quick start (from the project root)

```bash
python3 server/seed.py             # create/ensure the database if missing
python3 server/run.py              # http://127.0.0.1:8000/
python3 server/run.py --port 9000  # different port
python3 -m unittest discover -s server/tests -v
```

On Windows the same commands work with `python` instead of `python3`.

Settings are read from, in order: command-line flags, real environment
variables, then `server/.env`. Copy `server/config.example.env` to
`server/.env` and edit as needed.

## Files

| File | Purpose |
| --- | --- |
| `run.py` | Entry point, loads `.env`, optional direct TLS (`SSL_CERT`/`SSL_KEY`) |
| `app.py` | Threaded HTTP server: routing, API handlers, static files, Range, security headers, CORS, rate limits |
| `db.py` | SQLite helpers, schema init, message/subscriber CRUD, rate-limit events, salted IP hashing |
| `schema.sql` | Tables `contact_messages`, `subscribers`, `rate_events` with `CHECK` constraints and indexes |
| `validation.py` | Python mirror of the browser validation rules and error codes |
| `seed.py` | Creates the schema and inserts two clearly fictitious demo rows (`example.com`) |
| `admin.py` | CLI to list/moderate/delete rows and export JSON |
| `config.example.env` | Template for `server/.env` |
| `data/irannegasht.db` | Pre-seeded SQLite database included with the submission |
| `tests/test_api.py` | 28 tests: validation codes, storage round-trips, rate limits, CORS, headers, static fallback, Range, seed/config, admin helpers |

## Configuration (`server/.env`)

| Variable | Default | Meaning |
| --- | --- | --- |
| `HOST` | `127.0.0.1` | Listen address. Keep `127.0.0.1` behind Nginx. |
| `PORT` | `8000` | Listen port. |
| `STATIC_DIR` | `dist` | Built site folder (relative to project root unless absolute). |
| `DATA_DIR` | `server/data` | Folder containing `irannegasht.db` and the auto-generated `.ip_salt`. |
| `DB_PATH` | `DATA_DIR/irannegasht.db` | Optional explicit database file path. |
| `TRUST_PROXY` | `0` | Set to `1` **only** behind Nginx/Caddy on the same machine so `X-Forwarded-For`/`X-Forwarded-Proto` are trusted. Never enable when the port is exposed directly. |
| `ALLOWED_ORIGIN` | empty | Optional comma-separated extra browser origins allowed by CORS. Not needed for the same-origin production build. |
| `IP_HASH_SECRET` | auto | Secret for HMAC-SHA256 of IP addresses used only for rate limiting. If empty, a random secret is generated once in `DATA_DIR/.ip_salt`. |
| `CONTACT_RATE_LIMIT` | `5` | Contact posts allowed per hashed IP per window. |
| `SUBSCRIBE_RATE_LIMIT` | `3` | Subscribe posts allowed per hashed IP per window. |
| `RATE_WINDOW_SECONDS` | `900` | Rate-limit window (15 minutes). |
| `MAX_BODY_BYTES` | `16384` | Maximum JSON request body size. |
| `SSL_CERT`, `SSL_KEY` | empty | Optional PEM files for direct HTTPS (normally Nginx handles TLS instead). |

## API summary

| Method | Path | Success | Notes |
| --- | --- | --- | --- |
| `POST` | `/api/contact` | `201 {"ok":true,"id":N}` | Body `{name,email,message,locale}`; trims/normalises; rejects unknown fields; stores `ip_hash` from the rate-limit hash. |
| `POST` | `/api/subscribe` | `201 {"ok":true,"status":"pending"}` | Body `{email,locale}`; duplicate email returns `409 {"error":{"code":"duplicate",...}}`. |
| `GET` | `/api/health` | `200 {"ok":true,"database":"ok","service":"irannegasht"}` | Used by the hosting operator. |
| `OPTIONS` | `/api/*` | `204` | CORS preflight (only for allowed origins). |

Error responses use `{"ok":false,"error":{"code":"invalid"|"duplicate"|"rate-limited"|"not-found"|"method-not-allowed"|"server", "fields":{...}}}`.
Validation failure codes are the same stable codes as `src/lib/validation.js`
(`name-required`, `email-invalid`, `message-short`, …). Rate-limited responses
include `Retry-After` seconds. Requests must use `Content-Type: application/json`
and a valid `Content-Length`; bodies over the limit return `413`.

## Security and privacy behaviour

- All SQL queries use bound parameters; user input is never interpolated into SQL.
- Every input is re-validated server-side; unknown JSON fields are rejected.
- Visitor IP addresses are never stored raw. A secret-keyed SHA-256 hash is
  stored with rate-limit events (pruned after the window) and on the contact row.
- Rate-limit checks run in a per-process lock so parallel requests cannot exceed
  the limit; responses include `Retry-After`.
- Security headers on every response: `X-Content-Type-Options: nosniff`,
  `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`,
  `Permissions-Policy`, plus `Strict-Transport-Security` when HTTPS is detected
  (via TLS or trusted `X-Forwarded-Proto: https`).
- CORS allows only the configured origins (never `*`) and only `POST`/`GET`/`OPTIONS`.
- Static file serving normalises the path and refuses traversal outside `dist/`;
  directory-style URLs map to `index.html`; missing pages fall back to
  `dist/404.html` with status 404. `Range` and `HEAD` are supported for media.
- The server does not log message bodies, email addresses, or IP addresses.

## Admin CLI

Run from the project root (prefix with `sudo -u irannegasht` in production):

```bash
python server/admin.py list-messages [--status new|read|replied|spam] [--limit N] [--json]
python server/admin.py set-message-status <id> new|read|replied|spam
python server/admin.py delete-message <id>
python server/admin.py list-subscribers [--status pending|confirmed|unsubscribed] [--limit N] [--json]
python server/admin.py set-subscriber-status <id> pending|confirmed|unsubscribed
python server/admin.py delete-subscriber <id>
python server/admin.py export [--out backup.json]
```

`set-subscriber-status ... confirmed` records a confirmation time. Subscriptions
start as `pending`; Iran Negasht does not send automated emails yet — export or
review the list and use the project email address for confirmations and deletion
requests.

## Database and seed script

`python3 server/seed.py` creates `server/data/irannegasht.db` from `schema.sql`
and inserts two clearly fictitious demo rows (one read contact message and one
pending subscriber, both at `example.com`). It is safe to run repeatedly;
`--reset` deletes the existing database first. The pre-built database shipped
with this folder was produced with `--reset`.

To recreate it before packaging/submission (removes test data):

```bash
python3 server/seed.py --reset
```

The schema lives in `schema.sql`; both the validation rules and the `CHECK`
constraints guard the database, and `subscribers.email` is `UNIQUE`.

## Tests

```bash
python3 -m unittest discover -s server/tests -v
```

28 tests cover the health endpoint and headers, contact storage and
normalisation, all validation codes, unknown fields, body-size and content-type
limits, subscription success/duplicate, rate limiting with `Retry-After`, static
site serving and 404 fallback, path traversal safety, Range/HEAD requests,
method handling, admin helpers, CORS, config parsing, and the seed script.
