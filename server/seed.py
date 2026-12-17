"""Create and seed the Iran Negasht SQLite database.

Usage (from the project root):
    python server/seed.py            # create schema; add demo rows if empty
    python server/seed.py --reset    # delete the old file and recreate it
    python server/seed.py --db C:\\path\\to\\irannegasht.db
"""

from __future__ import annotations

import argparse
import sqlite3
import sys
from pathlib import Path

try:
    from . import db
except ImportError:
    import db

SERVER_DIR = Path(__file__).resolve().parent
DEFAULT_DATA_DIR = SERVER_DIR / "data"

DEMO_CONTACT = {
    "name": "Sample Visitor (demo)",
    "email": "sample.visitor@example.com",
    "message": "This is a clearly fictitious demonstration message for the Iran Negasht database seed.",
    "locale": "en",
    "status": "read",
}
DEMO_SUBSCRIBER = {
    "email": "demo.subscriber@example.com",
    "locale": "en",
    "status": "pending",
}


def seed_database(db_path: Path) -> dict[str, int]:
    """Create the schema and insert clearly-marked demo rows if tables are empty."""
    if db_path.exists():
        db.init_database(db_path)
    else:
        db.init_database(db_path)

    connection = db.connect(db_path)
    try:
        contact_count = connection.execute("SELECT COUNT(*) FROM contact_messages").fetchone()[0]
        if contact_count == 0:
            connection.execute(
                """
                INSERT INTO contact_messages (name, email, message, locale, status, ip_hash)
                VALUES (?, ?, ?, ?, ?, NULL)
                """,
                (
                    DEMO_CONTACT["name"],
                    DEMO_CONTACT["email"],
                    DEMO_CONTACT["message"],
                    DEMO_CONTACT["locale"],
                    DEMO_CONTACT["status"],
                ),
            )
        subscriber_count = connection.execute("SELECT COUNT(*) FROM subscribers").fetchone()[0]
        if subscriber_count == 0:
            connection.execute(
                "INSERT INTO subscribers (email, locale, status) VALUES (?, ?, ?)",
                (DEMO_SUBSCRIBER["email"], DEMO_SUBSCRIBER["locale"], DEMO_SUBSCRIBER["status"]),
            )
        connection.commit()
        contacts = connection.execute("SELECT COUNT(*) FROM contact_messages").fetchone()[0]
        subscribers = connection.execute("SELECT COUNT(*) FROM subscribers").fetchone()[0]
        return {"contact_messages": int(contacts), "subscribers": int(subscribers)}
    finally:
        connection.close()


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Create and seed the Iran Negasht SQLite database.")
    parser.add_argument("--data-dir", type=Path, default=None, help="folder for irannegasht.db")
    parser.add_argument("--db", type=Path, default=None, help="explicit database file path")
    parser.add_argument("--reset", action="store_true", help="delete the existing database first")
    args = parser.parse_args(argv)

    data_dir = (args.data_dir or DEFAULT_DATA_DIR).resolve()
    db_path = (args.db or (data_dir / "irannegasht.db")).resolve()
    db_path.parent.mkdir(parents=True, exist_ok=True)

    if args.reset:
        for suffix in ("", "-wal", "-shm"):
            target = Path(str(db_path) + suffix)
            if target.exists():
                target.unlink()
        demo_salt = db_path.parent / ".ip_salt"
        if demo_salt.exists():
            demo_salt.unlink()

    try:
        counts = seed_database(db_path)
    except sqlite3.Error as error:
        print(f"ERROR: could not seed the database: {error}", file=sys.stderr)
        return 1
    print(f"Database ready: {db_path}")
    print(f"  contact_messages: {counts['contact_messages']}")
    print(f"  subscribers:      {counts['subscribers']}")
    print("Demo rows are clearly fictitious (example.com addresses).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
