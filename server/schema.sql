-- Iran Negasht server database schema (SQLite).
-- Run with:  python server/seed.py --reset
-- The CHECK constraints repeat the server validation rules at the database
-- layer so invalid rows cannot be stored even if an endpoint changes later.

PRAGMA foreign_keys = ON;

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

-- Short-lived rate-limit events. Only a salted hash of the IP is stored,
-- never the raw address; old rows are pruned automatically by db.py.
CREATE TABLE IF NOT EXISTS rate_events (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash      TEXT NOT NULL,
  endpoint     TEXT NOT NULL CHECK (endpoint IN ('contact', 'subscribe')),
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS ix_rate_events_lookup
  ON rate_events (ip_hash, endpoint, created_at);
