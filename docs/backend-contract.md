# Backend contract (implemented server)

> **Status of this submission.** The project includes a complete server written
> in **Python 3 standard library** (`http.server` + `sqlite3`) with an SQLite
> database, schema, seed script, admin CLI, and 28 backend tests. The production
> site build (`.env.production`: `VITE_API_BASE=same-origin`) posts contact
> messages and update-notes subscription requests to `/api/*` on the same
> domain; the server also serves the built `dist/` site. Deployment for the
> school server owner is documented in [`../deploy/README.md`](../deploy/README.md)
> and [`../server/README.md`](../server/README.md).
>
> The competition accepts **Python, PHP, or ASP.NET** for the server language
> (Node.js is not on the accepted list); SQLite is an acceptable database.

## 1. Files

| File | Role |
| --- | --- |
| `server/run.py` | Server entry point; loads `server/.env`, optional direct TLS (`SSL_CERT`/`SSL_KEY`) |
| `server/app.py` | Threaded HTTP server: API routes, static `dist/` serving, Range/HEAD, security headers, CORS, rate limits, body limits |
| `server/db.py` | SQLite helpers, schema initialisation, CRUD, rate-limit events, salted IP hashing |
| `server/schema.sql` | Tables `contact_messages`, `subscribers`, `rate_events` with `CHECK` constraints and indexes |
| `server/validation.py` | Python mirror of the browser validation rules and stable error codes |
| `server/seed.py` | Creates the database from the schema and inserts clearly fictitious demo rows |
| `server/admin.py` | CLI to list/moderate/delete messages and subscribers, and export JSON |
| `server/data/irannegasht.db` | Pre-seeded SQLite database included in the submission (demo rows use `example.com`) |
| `server/tests/test_api.py` | 28 backend tests |
| `server/config.example.env` | Environment template |
| `src/lib/validation.js` | Shared browser rules and stable error codes, tested by `js/validation.test.js` |
| `src/lib/api.js` | `isApiConfigured()`, `submitContact()`, `subscribeEmail()`, `ApiError` |
| `src/pages/GenericPage.jsx` | Contact form: posts JSON when an API is configured; otherwise opens a prepared `mailto:` message with a fallback link on errors |
| `src/pages/AccountPage.jsx` | Local profile + update-notes request form (posts to `/api/subscribe` in server mode) |
| `.env.production` | `VITE_API_BASE=same-origin` so the production build calls the same-origin API |
| `.env.example` | Documents `VITE_API_BASE` values (`empty`, `same-origin`, absolute URL) |

### Build modes

- `VITE_API_BASE` empty (development default) → fully static mode: contact form
  validates in the browser and opens the visitor's email app with a prepared
  message; update-notes subscription is a local browser setting only.
- `VITE_API_BASE=same-origin` (production default via `.env.production`) →
  `fetch("/api/contact")` and `fetch("/api/subscribe")` on the same origin that
  served the page. `server/run.py` serves both `dist/` and `/api/*`.
- `VITE_API_BASE=https://api.example.ir` → absolute cross-origin API; the server
  must list the site origin in `ALLOWED_ORIGIN`.

## 2. Endpoints

### `POST /api/contact`

Request body (max 16,384 bytes; `Content-Type: application/json`):

```json
{
  "name": "طاها فرزان",
  "email": "visitor@example.com",
  "message": "متن پیام ...",
  "locale": "fa"
}
```

Success (`201 Created`, JSON): `{"ok":true,"id":42}`

### `POST /api/subscribe`

Request body:

```json
{ "email": "visitor@example.com", "locale": "en" }
```

Success (`201 Created`, JSON): `{"ok":true,"status":"pending"}`.
A duplicate email returns `409 Conflict` with `error.code = "duplicate"`.
Subscriptions start with status `pending`; the project does not send automated
emails yet, so no newsletter is sent from unconfirmed rows.

### `GET /api/health`

Success (`200`, JSON):

```json
{ "ok": true, "database": "ok", "service": "irannegasht" }
```

### Error format

Every non-2xx response returns:

```json
{
  "ok": false,
  "error": {
    "code": "invalid",
    "fields": { "email": "email-invalid" }
  }
}
```

- `error.code`: `invalid`, `duplicate`, `rate-limited`, `not-found`,
  `method-not-allowed`, or `server`.
- `error.fields` (when present) uses the **same error codes** as
  `src/lib/validation.js`, so browser and server show the same sentence.

| HTTP status | `error.code` | UI behaviour |
| --- | --- | --- |
| `400` / `422` | `invalid` | Highlights fields from `fields` (or shows the generic invalid message). Also used for malformed JSON, non-object JSON, missing/invalid `Content-Length`, or `Transfer-Encoding`. |
| `405` | `method-not-allowed` | Wrong method on an API route; `Allow` header is sent. |
| `409` | `duplicate` | Repeated subscribe request for an email already stored. |
| `413` | `invalid` | Body exceeds `MAX_BODY_BYTES` (16 KB). |
| `415` | `invalid` | `Content-Type` is not `application/json`. |
| `429` | `rate-limited` | Too many requests from the hashed IP; response includes `Retry-After` seconds. |
| `500` | `server` | Unexpected server or database problem; details are not exposed. |
| network error / abort | `offline` / `timeout` | Client shows “could not reach the server” and keeps the typed message with a clickable email fallback link. |

The client timeout is 12 seconds in `src/lib/api.js`.

### CORS and security headers

- Same-origin deployment needs no CORS headers. If `ALLOWED_ORIGIN` is set
  (comma-separated list), only those origins receive
  `Access-Control-Allow-Origin` plus `Access-Control-Allow-Methods: POST, GET, OPTIONS`
  and `Access-Control-Allow-Headers: Content-Type, Accept`. `OPTIONS` returns `204`.
  Wildcards are never sent.
- Every response includes `X-Content-Type-Options: nosniff`,
  `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`,
  and `Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=()`.
  `Strict-Transport-Security: max-age=31536000` is added when the request arrived
  over TLS or a trusted `X-Forwarded-Proto: https` (with `TRUST_PROXY=1`).
- Static responses set `Cache-Control` (`no-cache` for HTML/sw.js/manifest and
  similar, long-lived immutable caching for hashed `/assets/*`, images, fonts,
  audio, video). Missing pages return `dist/404.html` with status `404`. Requests
  are constrained to `dist/` (path traversal returns 404/403, never files outside).

## 3. Validation rules (identical on browser and server)

Defined in `src/lib/validation.js` and mirrored in `server/validation.py`. Error
codes are stable and language-neutral; the UI owns the Persian/English wording.

| Field | Rule | Codes |
| --- | --- | --- |
| `name` | Required; trimmed; 2–80 characters (`NAME_MIN`, `NAME_MAX`). | `name-required`, `name-short`, `name-long` |
| `email` | Required for contact and subscribe; trimmed and lowercased; max 254 characters; one `@`, no spaces, at least one dot in the domain, no trailing dot. | `email-required`, `email-long`, `email-invalid` |
| `message` | Required (contact); trimmed; 10–3000 characters (`MESSAGE_MIN`, `MESSAGE_MAX`). | `message-required`, `message-short`, `message-long` |
| `locale` | `"fa"` or `"en"`; any other value falls back to `"fa"` for contact and subscribe. | — |

Unknown JSON fields are rejected with `invalid`. The server always re-validates;
browser checks are for user experience only.

## 4. Database (SQLite)

The schema is in `server/schema.sql`; the pre-built database is
`server/data/irannegasht.db` and is recreated with:

```bash
python3 server/seed.py --reset
```

Tables:

- `contact_messages` — `id`, `name`, `email`, `message`, `locale`, `status`
  (`new`, `read`, `replied`, `spam`), `created_at` (UTC ISO-8601), `ip_hash`
  (salted/keyed SHA-256 of the client IP, never the raw address).
- `subscribers` — `id`, `email` (`UNIQUE`), `locale`, `status` (`pending`,
  `confirmed`, `unsubscribed`), `created_at`, `confirmed_at`.
- `rate_events` — `id`, `ip_hash`, `endpoint` (`contact`/`subscribe`),
  `created_at`; rows older than the window are pruned automatically.

All tables use `CHECK` constraints matching the server validation limits, and
all queries use bound parameters. `PRAGMA journal_mode = WAL` is enabled for
concurrent reads/writes.

Rate limits (configurable in `server/.env`): 5 contact posts and 3 subscribe
posts per hashed IP per 15-minute window; `429` replies include `Retry-After`.
IP hashing uses HMAC-SHA256 with `IP_HASH_SECRET` (or an auto-generated
`server/data/.ip_salt`); raw IP addresses are not stored. With `TRUST_PROXY=1`
behind Nginx, the client IP is read from `X-Forwarded-For`.

## 5. Privacy wording

The privacy page (`src/pages/GenericPage.jsx`) and My Iran Negasht privacy notes
describe both modes truthfully:

- local profile, preferences, progress, feedback, and visit counts stay in the
  browser and are never sent to the server;
- in server mode, a contact message stores name, email, message, locale, status,
  submission time, and a salted IP hash; an update-notes request stores email,
  locale, status, and request/confirmation times;
- no third-party analytics, advertising cookies, or shared visitor counters are
  used; messages and subscriptions are deleted on email request.

## 6. Admin operations

```bash
python3 server/admin.py list-messages [--status new] [--limit 100] [--json]
python3 server/admin.py set-message-status <id> read
python3 server/admin.py delete-message <id>
python3 server/admin.py list-subscribers [--status pending] [--json]
python3 server/admin.py set-subscriber-status <id> confirmed
python3 server/admin.py delete-subscriber <id>
python3 server/admin.py export [--out backup.json]
```

These read/write the SQLite file directly on the server; the public site never
exposes stored messages or subscriber addresses.

## 7. Deployment

See [`../deploy/README.md`](../deploy/README.md) for beginner-level steps
(Persian + English): DNS A records to `193.242.125.230`, Python server
configuration, systemd service, Nginx HTTP→HTTPS with Let's Encrypt, backups,
and troubleshooting. Quick local run:

```bash
python3 server/run.py
# http://127.0.0.1:8000/ and http://127.0.0.1:8000/api/health
```
