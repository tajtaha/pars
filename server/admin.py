"""Small admin CLI for reading, moderating, and exporting stored data.

Examples (from the project root):
    python server/admin.py list-messages
    python server/admin.py list-messages --status new --json
    python server/admin.py set-message-status 1 read
    python server/admin.py list-subscribers
    python server/admin.py export --out backup.json

The public site never exposes these messages; this tool reads the SQLite file
directly on the server. Pass --db if the database lives somewhere else.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

try:
    from . import db
except ImportError:
    import db

DEFAULT_DB = Path(__file__).resolve().parent / "data" / "irannegasht.db"


def _safe_stdout() -> None:
    if hasattr(sys.stdout, "reconfigure"):
        try:
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass


def _print_messages(messages: list[dict], as_json: bool) -> None:
    if as_json:
        print(json.dumps(messages, ensure_ascii=False, indent=2))
        return
    if not messages:
        print("No messages.")
        return
    print(f"{'id':>4}  {'created_at':24}  {'status':8}  {'locale':6}  name / email")
    for item in messages:
        print(
            f"{item['id']:>4}  {item['created_at']:24}  {item['status']:8}  "
            f"{item['locale']:6}  {item['name']} <{item['email']}>"
        )
        print(f"      {item['message']}")


def _print_subscribers(subscribers: list[dict], as_json: bool) -> None:
    if as_json:
        print(json.dumps(subscribers, ensure_ascii=False, indent=2))
        return
    if not subscribers:
        print("No subscribers.")
        return
    print(f"{'id':>4}  {'created_at':24}  {'status':12}  {'locale':6}  email")
    for item in subscribers:
        confirmed = item.get("confirmed_at") or ""
        print(
            f"{item['id']:>4}  {item['created_at']:24}  {item['status']:12}  "
            f"{item['locale']:6}  {item['email']}"
            + (f"  (confirmed {confirmed})" if confirmed else "")
        )


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Admin tool for the Iran Negasht database.")
    parser.add_argument("--db", type=Path, default=DEFAULT_DB, help="path to irannegasht.db")
    subs = parser.add_subparsers(dest="command", required=True)

    list_messages = subs.add_parser("list-messages", help="show stored contact messages")
    list_messages.add_argument("--status", choices=db.MESSAGE_STATUSES)
    list_messages.add_argument("--limit", type=int, default=100)
    list_messages.add_argument("--json", action="store_true")

    set_msg = subs.add_parser("set-message-status", help="change a message status")
    set_msg.add_argument("id", type=int)
    set_msg.add_argument("status", choices=db.MESSAGE_STATUSES)

    del_msg = subs.add_parser("delete-message", help="delete a contact message")
    del_msg.add_argument("id", type=int)

    list_sub = subs.add_parser("list-subscribers", help="show update-notes addresses")
    list_sub.add_argument("--status", choices=db.SUBSCRIBER_STATUSES)
    list_sub.add_argument("--limit", type=int, default=100)
    list_sub.add_argument("--json", action="store_true")

    set_sub = subs.add_parser("set-subscriber-status", help="change a subscriber status")
    set_sub.add_argument("id", type=int)
    set_sub.add_argument("status", choices=db.SUBSCRIBER_STATUSES)

    del_sub = subs.add_parser("delete-subscriber", help="delete a subscriber")
    del_sub.add_argument("id", type=int)

    export = subs.add_parser("export", help="export all rows as JSON")
    export.add_argument("--out", type=Path, default=None)
    return parser


def main(argv: list[str] | None = None) -> int:
    _safe_stdout()
    args = build_parser().parse_args(argv)
    if not args.db.exists():
        print(f"Database not found: {args.db}. Run: python server/seed.py", file=sys.stderr)
        return 1
    try:
        if args.command == "list-messages":
            _print_messages(
                db.list_messages(args.db, status=args.status, limit=args.limit), args.json
            )
        elif args.command == "set-message-status":
            changed = db.update_message_status(args.db, args.id, args.status)
            print("Updated." if changed else "Message not found.")
            return 0 if changed else 1
        elif args.command == "delete-message":
            changed = db.delete_message(args.db, args.id)
            print("Deleted." if changed else "Message not found.")
            return 0 if changed else 1
        elif args.command == "list-subscribers":
            _print_subscribers(
                db.list_subscribers(args.db, status=args.status, limit=args.limit), args.json
            )
        elif args.command == "set-subscriber-status":
            changed = db.update_subscriber_status(args.db, args.id, args.status)
            print("Updated." if changed else "Subscriber not found.")
            return 0 if changed else 1
        elif args.command == "delete-subscriber":
            changed = db.delete_subscriber(args.db, args.id)
            print("Deleted." if changed else "Subscriber not found.")
            return 0 if changed else 1
        elif args.command == "export":
            payload = json.dumps(db.export_data(args.db), ensure_ascii=False, indent=2)
            if args.out:
                args.out.write_text(payload + "\n", encoding="utf-8")
                print(f"Exported to {args.out}")
            else:
                print(payload)
    except (db.MessageNotFound, ValueError) as error:
        print(f"ERROR: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
