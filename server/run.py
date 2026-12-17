"""Start the Iran Negasht server (built site + JSON API + SQLite).

Typical use on the school VPS:
    python3 server/run.py

Settings come from, in order of priority:
  1. command-line flags (--host, --port, --static-dir, --data-dir)
  2. environment variables
  3. server/.env  (copy server/config.example.env to server/.env and edit)

Optional HTTPS: set SSL_CERT and SSL_KEY to PEM files. Behind Nginx/Caddy,
leave them empty and let the web server terminate HTTPS, then run this on
127.0.0.1:8000 with TRUST_PROXY=1.
"""

from __future__ import annotations

import argparse
import os
import ssl
import sys
from pathlib import Path

try:
    from . import app, db
except ImportError:
    import app, db

SERVER_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SERVER_DIR.parent
DEFAULT_ENV_FILE = SERVER_DIR / ".env"


def load_env_file(path: Path) -> dict[str, str]:
    """Parse simple KEY=VALUE lines; existing process env wins later."""
    values: dict[str, str] = {}
    if not path.is_file():
        return values
    for line in path.read_text(encoding="utf-8").splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith("#"):
            continue
        if "=" not in stripped:
            continue
        key, value = stripped.split("=", 1)
        key = key.strip()
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
            value = value[1:-1]
        if key:
            values[key] = value
    return values


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Run the Iran Negasht site and API server.")
    parser.add_argument("--host", default=None, help="bind address (default 127.0.0.1)")
    parser.add_argument("--port", type=int, default=None, help="listen port (default 8000)")
    parser.add_argument("--static-dir", default=None, help="built site folder (default dist/)")
    parser.add_argument("--data-dir", default=None, help="folder holding irannegasht.db")
    parser.add_argument("--env-file", type=Path, default=DEFAULT_ENV_FILE)
    args = parser.parse_args(argv)

    env = load_env_file(args.env_file.expanduser().resolve())
    for key, value in os.environ.items():
        env[key] = value  # real environment variables override the file
    if args.host:
        env["HOST"] = args.host
    if args.port:
        env["PORT"] = str(args.port)
    if args.static_dir:
        env["STATIC_DIR"] = args.static_dir
    if args.data_dir:
        env["DATA_DIR"] = args.data_dir

    try:
        config = app.ServerConfig.from_env(env, root=PROJECT_ROOT)
    except ValueError as error:
        print(f"Configuration error: {error}", file=sys.stderr)
        return 2

    try:
        httpd = app.create_server(config)
    except OSError as error:
        print(f"Could not start on {config.host}:{config.port}: {error}", file=sys.stderr)
        return 1

    cert = str(env.get("SSL_CERT", "")).strip()
    key = str(env.get("SSL_KEY", "")).strip()
    scheme = "http"
    if cert and key:
        try:
            context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
            context.load_cert_chain(certfile=cert, keyfile=key)
            httpd.socket = context.wrap_socket(httpd.socket, server_side=True)
            scheme = "https"
        except (OSError, ssl.SSLError) as error:
            httpd.server_close()
            print(f"HTTPS certificate error: {error}", file=sys.stderr)
            return 1

    actual_port = httpd.server_address[1]
    print("Iran Negasht server is running")
    print(f"  Site + API : {scheme}://{config.host}:{actual_port}/")
    print(f"  Health     : {scheme}://{config.host}:{actual_port}/api/health")
    print(f"  Static dir : {config.static_dir}")
    print(f"  Database   : {config.db_path}")
    if not (config.static_dir / "index.html").is_file():
        print("  WARNING: dist/index.html not found. Run 'npm run build' first.", file=sys.stderr)
    print("Press Ctrl+C to stop.")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server...")
    finally:
        httpd.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
