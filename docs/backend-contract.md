# Backend contract (planned server)

> **Status of this submission.** The site is a complete static build. No backend
> server or database is included yet, and the site never claims one. The contact
> form validates in the browser and opens the visitor's email app (`mailto:`)
> with a prepared message. The Subscription button in My Iran Negasht stores a
> local reminder on this device only.
>
> This document is the bridge for the next step: the browser code that calls a
> server is already written and tested, so adding a server later needs no page
> changes. The competition accepts **Python, PHP, or ASP.NET** for the server
> language (Node.js is not on the accepted list). SQLite is an acceptable
> database; MySQL/MariaDB or SQL Server can be used instead.

## 1. What the browser already does

| File | Role |
| --- | --- |
| `src/lib/validation.js` | Shared rules and stable error codes (name, email, message). Pure functions, no DOM, tested by `js/validation.test.js`. |
| `src/lib/api.js` | `isApiConfigured()`, `submitContact()`, `subscribeEmail()`, `ApiError`. Maps HTTP failures to a small set of UI codes. |
| `src/pages/GenericPage.jsx` | Contact form. Sends a JSON request only when `VITE_API_BASE` is set; otherwise opens a `mailto:` link. |
| `.env.example` | Template for `VITE_API_BASE` and `IRAN_NEGASHT_SITE_URL`. |

When `VITE_API_BASE` is set at build time (`npm run build`), the contact form
switches from `mailto:` to `POST {VITE_API_BASE}/api/contact`. With an empty
value the build is fully static. The server must send CORS headers only if it
is hosted on a different origin than the site; the client sends
`Content-Type: application/json`, `Accept: application/json`, and
`credentials: "same-origin"`.

## 2. Endpoints

### `POST /api/contact`

Request body:

```json
{
  "name": "طاها فرزان",
  "email": "visitor@example.com",
  "message": "متن پیام ...",
  "locale": "fa"
}
```

Success (`201 Created`, JSON):

```json
{ "ok": true, "id": 42 }
```

### `POST /api/subscribe`

Request body:

```json
{ "email": "visitor@example.com", "locale": "en" }
```

Success (`201 Created`, JSON):

```json
{ "ok": true, "status": "pending" }
```

The client function exists in `src/lib/api.js`; the account page currently keeps
subscription notes in local storage and does not call it yet. When a server is
available, wire the subscribe button to this function and replace the local
"update notes" list with the server response.

### Error format

Every non-2xx response should return:

```json
{
  "error": {
    "code": "invalid",
    "fields": { "email": "email-invalid" }
  }
}
```

- `error.code` is one of the client codes below. If the server sends a known
  status code instead, the client falls back to `codeForStatus()`.
- `error.fields` is optional. When present, the keys match the form field names
  and the values are the **same error codes** as `src/lib/validation.js`, so the
  server and the browser show the same sentence.

| HTTP status | `error.code` | UI behaviour |
| --- | --- | --- |
| `400` / `422` | `invalid` | Highlights fields from `fields` (or shows the generic invalid message). |
| `409` | `duplicate` | Shown as a failure; used for repeated subscribe requests. |
| `429` | `rate-limited` | Shows the "too many requests" message; client should honour `Retry-After`. |
| `500`+ | `server` | Shows the "server problem" message; the message is not lost on the client. |
| network error / abort | `offline` / `timeout` | Shows the "could not reach the server" message and invites retry or email. |

The client timeout is 12 seconds in `src/lib/api.js`.

## 3. Validation rules (must match on both sides)

Defined in `src/lib/validation.js`. Error codes are stable and language-neutral;
the UI owns the Persian/English wording.

| Field | Rule | Codes |
| --- | --- | --- |
| `name` | Required; trimmed; 2–80 characters (`NAME_MIN`, `NAME_MAX`). | `name-required`, `name-short`, `name-long` |
| `email` | Required for contact; trimmed and lowercased; max 254 characters; one `@`, no spaces, at least one dot in the domain, no trailing dot. | `email-required`, `email-long`, `email-invalid` |
| `message` | Required; trimmed; 10–3000 characters (`MESSAGE_MIN`, `MESSAGE_MAX`). | `message-required`, `message-short`, `message-long` |
| `locale` | `"fa"` or `"en"`; any other value falls back to `"fa"`. | — |

The server must re-validate everything; the browser checks are for user
experience, not security. Reject unknown fields, cap the request body size
(for example 16 KB), and never echo raw input into HTML.

## 4. Suggested database

SQLite (`data/irannegasht.db`) is enough for a school deployment and keeps the
whole database in one file that can be submitted in the ZIP. The same schema
works in MySQL/MariaDB with `AUTO_INCREMENT` and `DATETIME`/`TIMESTAMP`.

```sql
CREATE TABLE IF NOT EXISTS contact_messages (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  name         TEXT NOT NULL CHECK (length(name) BETWEEN 2 AND 80),
  email        TEXT NOT NULL CHECK (length(email) <= 254),
  message      TEXT NOT NULL CHECK (length(message) BETWEEN 10 AND 3000),
  locale       TEXT NOT NULL DEFAULT 'fa' CHECK (locale IN ('fa', 'en')),
  status       TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'spam')),
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ip_hash      TEXT
);

CREATE INDEX IF NOT EXISTS ix_contact_messages_created
  ON contact_messages (created_at);

CREATE TABLE IF NOT EXISTS subscribers (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  email        TEXT NOT NULL UNIQUE CHECK (length(email) <= 254),
  locale       TEXT NOT NULL DEFAULT 'fa' CHECK (locale IN ('fa', 'en')),
  status       TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'unsubscribed')),
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  confirmed_at TEXT
);
```

Notes:

- The `CHECK` constraints duplicate the server rules at the database layer, so
  bad data cannot be stored even if an endpoint is changed later.
- `subscribers.email` has a `UNIQUE` index. A repeated subscribe request should
  return `409` with `error.code = "duplicate"` (or `200` with the existing
  pending record, depending on the privacy choice). Never store more than one
  row per address.
- `ip_hash` is a salted SHA-256 of the client IP used only for rate limiting.
  Store only the hash, never the raw IP. If even that is not wanted, drop the
  column and rate-limit in memory. The site's privacy page must be updated to
  describe exactly what the deployed server stores.
- `status` on `subscribers` starts as `pending`. A double opt-in email can be
  added later; until then, do not send newsletters from unconfirmed rows.

### Seed script

The submission ZIP requires the database file and the script that creates the
initial data. With SQLite a seed script can be a small Python/SQL script, for
example `server/schema.sql` plus `server/seed.py` that runs the schema above and
inserts no personal data (optionally one clearly fake example row for a demo).

A suggested sample (not yet part of the repository) is:

```sql
-- server/schema.sql (same statements as above)
-- server/seed.sql
INSERT OR IGNORE INTO contact_messages (name, email, message, locale, status)
VALUES ('Sample Visitor', 'sample@example.invalid', 'This is a demonstration row for the local database.', 'en', 'read');
```

## 5. Server behaviour checklist

- **Language:** Python (Flask/FastAPI/Django), PHP (Laravel/plain PDO), or
  ASP.NET Core. Node.js is not allowed for the backend by the rubric.
- **Database:** SQLite file in `server/data/` (ignored by git if it contains
  real messages), or a managed MySQL/SQL Server database.
- **Rate limit:** for example 5 contact messages and 3 subscribe attempts per
  hashed IP per 15 minutes; answer `429` with `Retry-After`.
- **Input handling:** parameterised queries only, trim and normalise the email
  with the same rules, treat the body as untrusted.
- **Logging:** log request errors without passwords or message bodies.
- **CORS:** allow only the site origin(s), methods `POST`, and headers
  `Content-Type`, `Accept`.
- **Security headers:** keep the values from `public/_headers`; add
  `Strict-Transport-Security` on HTTPS.
- **Privacy:** update `pages/privacy.html` and `src/pages/GenericPage.jsx` FAQ
  copy before enabling the server, because the current copy truthfully says
  messages are not sent to an Iran Negasht server.
- **Tests:** add server-side tests for each validation code, `409` duplicate,
  `429` rate limit, and a database round-trip; keep `npm test` green.

## 6. Turning the server on later

1. Implement `server/` and run it locally (for example on `http://localhost:8000`).
2. Create `.env.local` with `VITE_API_BASE=http://localhost:8000`.
3. `npm run build` and open the preview; submit the contact form with invalid
   and valid data and check the inline errors, success state, network failure
   state (stop the server), and rate-limit state.
4. Update the privacy page and FAQ answer, add the database file and seed
   script to the submission package, and record the check in
   `docs/verification.md`.
5. Point `VITE_API_BASE` at the deployed HTTPS endpoint and rebuild.

Until every step is done, keep `VITE_API_BASE` empty and the honest static
`mailto:` fallback stays active.
