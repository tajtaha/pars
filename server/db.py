"""SQLite data access for the Iran Negasht server.

Every query uses parameters (never string interpolation of visitor input).
Timestamps are UTC ISO-8601 strings so SQLite's string comparisons and the
Python code agree. The module is deliberately small and has no third-party
dependencies so the same code runs on Windows, Linux, and macOS with the
Python standard library alone.
"""

from __future__ import annotations

import hashlib
import math
import secrets
import sqlite3
from contextlib import contextmanager
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Iterator

DEFAULT_SCHEMA = Path(__file__).with_name("schema.sql")
MESSAGE_STATUSES = ("new", "read", "replied", "spam")
SUBSCRIBER_STATUSES = ("pending", "confirmed", "unsubscribed")


class DuplicateSubscriber(Exception):
    """Raised when an email address is already present in subscribers."""


class MessageNotFound(Exception):
    """Raised when an admin command refers to a missing contact message."""


def utc_now() -> str:
    """Return the current UTC time in SQLite's ISO-8601 millisecond format."""
    now = datetime.now(timezone.utc)
    return now.strftime("%Y-%m-%dT%H:%M:%S.") + f"{now.microsecond // 1000:03d}Z"


def parse_utc(value: str) -> datetime:
    return datetime.fromisoformat(value.replace("Z", "+00:00"))


def connect(db_path: Path | str) -> sqlite3.Connection:
    connection = sqlite3.connect(str(db_path), timeout=10)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    connection.execute("PRAGMA busy_timeout = 10000")
    return connection


@contextmanager
def session(db_path: Path | str) -> Iterator[sqlite3.Connection]:
    """Open a connection, commit on success, roll back on error, always close."""
    connection = connect(db_path)
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


def init_database(db_path: Path | str, schema_path: Path | str = DEFAULT_SCHEMA) -> None:
    """Create the database file and apply schema.sql (safe to run repeatedly)."""
    path = Path(db_path)
    path.parent.mkdir(parents=True, exist_ok=True)
    sql = Path(schema_path).read_text(encoding="utf-8")
    with session(path) as connection:
        connection.executescript(sql)
        connection.execute("PRAGMA journal_mode = WAL")


def resolve_ip_salt(data_dir: Path | str, configured_secret: str = "") -> str:
    """Return the secret used to hash IP addresses.

    A configured IP_HASH_SECRET wins; otherwise a random secret is created once
    in the data folder and reused. The raw IP is never stored in the database.
    """
    if configured_secret:
        return configured_secret
    folder = Path(data_dir)
    folder.mkdir(parents=True, exist_ok=True)
    salt_file = folder / ".ip_salt"
    if salt_file.exists():
        value = salt_file.read_text(encoding="utf-8").strip()
        if value:
            return value
    value = secrets.token_hex(32)
    salt_file.write_text(value + "\n", encoding="utf-8")
    try:
        salt_file.chmod(0o600)
    except OSError:
        # Windows does not always support POSIX modes; the file is still local.
        pass
    return value


def hash_ip(ip_address: str, salt: str) -> str:
    return hashlib.sha256(f"{salt}:{ip_address}".encode("utf-8")).hexdigest()


def insert_contact(
    db_path: Path | str,
    *,
    name: str,
    email: str,
    message: str,
    locale: str,
    ip_hash: str | None,
) -> int:
    """Store one validated contact message and return its new id."""
    with session(db_path) as connection:
        cursor = connection.execute(
            """
            INSERT INTO contact_messages (name, email, message, locale, ip_hash)
            VALUES (?, ?, ?, ?, ?)
            """,
            (name, email, message, locale, ip_hash),
        )
        return int(cursor.lastrowid)


def insert_subscriber(
    db_path: Path | str, *, email: str, locale: str
) -> int:
    """Insert a pending subscriber; duplicate emails raise DuplicateSubscriber."""
    try:
        with session(db_path) as connection:
            cursor = connection.execute(
                "INSERT INTO subscribers (email, locale, status) VALUES (?, ?, 'pending')",
                (email, locale),
            )
            return int(cursor.lastrowid)
    except sqlite3.IntegrityError as error:
        raise DuplicateSubscriber(email) from error


def check_rate_limit(
    db_path: Path | str,
    *,
    ip_hash: str,
    endpoint: str,
    limit: int,
    window_seconds: int,
) -> tuple[bool, int]:
    """Check and record an attempt atomically.

    Returns ``(allowed, retry_after_seconds)``. When the limit is reached no
    new event is recorded, so repeated blocked attempts do not extend the wait.
    """
    now_dt = datetime.now(timezone.utc)
    cutoff = now_dt - timedelta(seconds=window_seconds)
    cutoff_text = cutoff.strftime("%Y-%m-%dT%H:%M:%S.") + f"{cutoff.microsecond // 1000:03d}Z"
    retention_cutoff = (now_dt - timedelta(days=1)).strftime("%Y-%m-%dT%H:%M:%S.000Z")
    now_text = now_dt.strftime("%Y-%m-%dT%H:%M:%S.") + f"{now_dt.microsecond // 1000:03d}Z"

    connection = connect(db_path)
    try:
        connection.execute("BEGIN IMMEDIATE")
        connection.execute("DELETE FROM rate_events WHERE created_at < ?", (retention_cutoff,))
        rows = connection.execute(
            """
            SELECT created_at FROM rate_events
            WHERE ip_hash = ? AND endpoint = ? AND created_at >= ?
            ORDER BY created_at ASC, id ASC
            """,
            (ip_hash, endpoint, cutoff_text),
        ).fetchall()
        if len(rows) >= limit:
            connection.commit()
            oldest = parse_utc(rows[0]["created_at"])
            retry_after = max(1, math.ceil((oldest + timedelta(seconds=window_seconds) - now_dt).total_seconds()))
            return False, retry_after
        connection.execute(
            "INSERT INTO rate_events (ip_hash, endpoint, created_at) VALUES (?, ?, ?)",
            (ip_hash, endpoint, now_text),
        )
        connection.commit()
        return True, 0
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


def _message_dict(row: sqlite3.Row) -> dict:
    return {key: row[key] for key in row.keys()}


def list_messages(
    db_path: Path | str, *, status: str | None = None, limit: int = 100
) -> list[dict]:
    query = "SELECT id, name, email, message, locale, status, created_at FROM contact_messages"
    params: list[object] = []
    if status:
        query += " WHERE status = ?"
        params.append(status)
    query += " ORDER BY id DESC LIMIT ?"
    params.append(max(1, min(int(limit), 1000)))
    with session(db_path) as connection:
        rows = connection.execute(query, params).fetchall()
    return [_message_dict(row) for row in rows]


def get_message(db_path: Path | str, message_id: int) -> dict:
    with session(db_path) as connection:
        row = connection.execute(
            "SELECT id, name, email, message, locale, status, created_at FROM contact_messages WHERE id = ?",
            (message_id,),
        ).fetchone()
    if row is None:
        raise MessageNotFound(str(message_id))
    return _message_dict(row)


def update_message_status(db_path: Path | str, message_id: int, status: str) -> bool:
    if status not in MESSAGE_STATUSES:
        raise ValueError("Unknown message status")
    with session(db_path) as connection:
        cursor = connection.execute(
            "UPDATE contact_messages SET status = ? WHERE id = ?", (status, message_id)
        )
        return cursor.rowcount > 0


def delete_message(db_path: Path | str, message_id: int) -> bool:
    with session(db_path) as connection:
        cursor = connection.execute("DELETE FROM contact_messages WHERE id = ?", (message_id,))
        return cursor.rowcount > 0


def list_subscribers(
    db_path: Path | str, *, status: str | None = None, limit: int = 100
) -> list[dict]:
    query = "SELECT id, email, locale, status, created_at, confirmed_at FROM subscribers"
    params: list[object] = []
    if status:
        query += " WHERE status = ?"
        params.append(status)
    query += " ORDER BY id DESC LIMIT ?"
    params.append(max(1, min(int(limit), 1000)))
    with session(db_path) as connection:
        rows = connection.execute(query, params).fetchall()
    return [_message_dict(row) for row in rows]


def update_subscriber_status(db_path: Path | str, subscriber_id: int, status: str) -> bool:
    if status not in SUBSCRIBER_STATUSES:
        raise ValueError("Unknown subscriber status")
    confirmed_at = utc_now() if status == "confirmed" else None
    with session(db_path) as connection:
        cursor = connection.execute(
            "UPDATE subscribers SET status = ?, confirmed_at = ? WHERE id = ?",
            (status, confirmed_at, subscriber_id),
        )
        return cursor.rowcount > 0


def delete_subscriber(db_path: Path | str, subscriber_id: int) -> bool:
    with session(db_path) as connection:
        cursor = connection.execute("DELETE FROM subscribers WHERE id = ?", (subscriber_id,))
        return cursor.rowcount > 0


def export_data(db_path: Path | str) -> dict:
    """Return messages and subscribers for admin backup/export (not public)."""
    with session(db_path) as connection:
        messages = [
            _message_dict(row)
            for row in connection.execute(
                "SELECT id, name, email, message, locale, status, created_at FROM contact_messages ORDER BY id"
            ).fetchall()
        ]
        subscribers = [
            _message_dict(row)
            for row in connection.execute(
                "SELECT id, email, locale, status, created_at, confirmed_at FROM subscribers ORDER BY id"
            ).fetchall()
        ]
    return {"exported_at": utc_now(), "contact_messages": messages, "subscribers": subscribers}
