# Iran Negasht — server deployment guide (راهنمای راه‌اندازی سرور)

This folder is written for the person who owns the school server. It assumes
only basic Linux commands. The site is a **built static site** (`dist/`) plus a
small **Python 3 server** (`server/`) that also stores contact messages and
subscription requests in **SQLite**. No Node.js, PHP, or pip packages are needed
on the server.

نسخهٔ کوتاه فارسی در پایان همین فایل آمده است.

---

## 1. What you need

| Item | Notes |
| --- | --- |
| VPS | IP address `193.242.125.230` (the server provided by the school) |
| Domain | `irannegasht.ir` and `www.irannegasht.ir` |
| Python | version **3.9 or newer** (`python3 --version`) — standard library only |
| Nginx + Certbot | optional for testing, **recommended** for the real HTTPS site |
| Files to upload | `dist/` (built site, 45 HTML files), `server/`, `deploy/`, `docs/`, `INSTALL.md`, `README.md`, `THIRD-PARTY.md` |

The uploaded project folder looks like this (same layout as the competition ZIP):

```text
irannegasht/
  dist/                 built website (HTML, JS, CSS, images, audio, sw.js)
  server/               Python API + static server + SQLite schema/seed/admin
    run.py              main entry point
    app.py, db.py, validation.py, schema.sql, seed.py, admin.py
    data/irannegasht.db pre-seeded database (demo rows only)
    config.example.env  environment template
  docs/                 full project documentation
  INSTALL.md
  README.md
  THIRD-PARTY.md
```

## 2. DNS and firewall (host/domain panel)

1. **Nameservers** — if the panel asks you to enter nameservers, use the two
   Parspack nameservers given by the school (confirm the exact spelling in the
   panel; usually `meadow.parspack.net` and `mountain.parspack.net`). Changing
   nameservers moves **all** DNS records to Parspack, including any existing
   mail (MX) records — check those first.
2. **A records** inside the DNS zone:
   - `@` (or `irannegasht.ir`) → `193.242.125.230`
   - `www` → `193.242.125.230`
3. **Firewall** on the VPS: allow TCP **22** (SSH), **80** (HTTP), **443** (HTTPS).
   Do **not** open port 8000 to the internet; only Nginx on the same machine
   needs it.
4. Wait until `ping irannegasht.ir` (or an online DNS checker) shows the VPS IP.

## 3. Upload and first check

Upload the whole `irannegasht/` folder to `/opt/irannegasht` on the VPS (via the
host panel file manager or `scp`). Then connect by SSH and check Python:

```bash
cd /opt/irannegasht
python3 --version                 # must be 3.9 or newer
python3 -m unittest discover -s server/tests -q
```

The last command runs the 28 backend tests. It should finish with `OK`.

> The database is already created and seeded. If you ever need to recreate it
> from scratch (this **deletes** stored messages and subscribers):
> ```bash
> python3 server/seed.py --reset
> ```
> Without `--reset` the seed script only adds the demo rows if the tables are
> empty. Demo rows use `example.com` addresses and are clearly fictitious.

## 4. Configure the server

```bash
cd /opt/irannegasht
cp server/config.example.env server/.env
python3 -c "import secrets; print(secrets.token_hex(32))"   # copy this output
nano server/.env
```

Set these values in `server/.env`:

```dotenv
HOST=127.0.0.1
PORT=8000
STATIC_DIR=dist
DATA_DIR=server/data
TRUST_PROXY=1
ALLOWED_ORIGIN=https://irannegasht.ir,https://www.irannegasht.ir
IP_HASH_SECRET=<paste the 64-character random hex string>
CONTACT_RATE_LIMIT=5
SUBSCRIBE_RATE_LIMIT=3
RATE_WINDOW_SECONDS=900
```

`IP_HASH_SECRET` is only used to hash visitor IP addresses for rate limiting;
raw IP addresses are never written to the database. Keep this file private
(`chmod 600 server/.env`).

### Quick test without Nginx (HTTP only)

To see the site immediately from your browser, run the server directly on port
80 (temporary test; stop it with Ctrl+C afterwards):

```bash
sudo python3 server/run.py --host 0.0.0.0 --port 80
```

Then open `http://193.242.125.230/` or `http://irannegasht.ir/` (after DNS is
active). Do **not** use this mode as the final setup — HTTPS is needed for the
installable app/service worker and for secure passphrase hashing in "My Iran
Negasht". Use Nginx below for the real site.

## 5. Recommended setup: Nginx + systemd + Let's Encrypt

### 5.1 Install packages (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install -y nginx certbot python3-certbot-nginx
```

### 5.2 Create a service user and permissions

```bash
sudo useradd --system --home /opt/irannegasht --shell /usr/sbin/nologin irannegasht
sudo chown -R root:root /opt/irannegasht
sudo chmod -R u=rwX,go=rX /opt/irannegasht
sudo mkdir -p /opt/irannegasht/server/data
sudo chown -R irannegasht:irannegasht /opt/irannegasht/server/data
sudo chmod 750 /opt/irannegasht/server/data
sudo chmod 600 /opt/irannegasht/server/.env 2>/dev/null || true
```

The service only needs write access to `server/data/` (the SQLite database,
its journal files, and the auto-generated `.ip_salt`).

### 5.3 Install the systemd service

```bash
sudo cp deploy/irannegasht.service /etc/systemd/system/irannegasht.service
sudo systemctl daemon-reload
sudo systemctl enable --now irannegasht
sudo systemctl status irannegasht --no-pager
curl http://127.0.0.1:8000/api/health
```

Expected health response:

```json
{"ok":true,"database":"ok","service":"irannegasht"}
```

If it fails to start: `sudo journalctl -u irannegasht -n 50 --no-pager`.

> The unit file assumes the project is at `/opt/irannegasht` and the service
> user is `irannegasht`. Edit `User=`, `Group=`, `WorkingDirectory=`, and
> `ExecStart=` if you used different paths or a different user (for example
> `www-data`). On distributions where Python is `python3.12` and `python3` does
> not exist, point `ExecStart=` at the real `python3` path.

### 5.4 Nginx: first HTTP, then HTTPS with Certbot

```bash
sudo cp deploy/nginx-http-only.conf /etc/nginx/sites-available/irannegasht.conf
sudo ln -sf /etc/nginx/sites-available/irannegasht.conf /etc/nginx/sites-enabled/irannegasht.conf
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

Check `http://irannegasht.ir` and `http://www.irannegasht.ir` load the site,
then obtain the certificate:

```bash
sudo certbot --nginx -d irannegasht.ir -d www.irannegasht.ir
```

Certbot edits the Nginx config to add the 443 server and HTTP→HTTPS redirect.
Choose the redirect option if asked. Auto-renewal is installed by the package;
verify it with:

```bash
sudo certbot renew --dry-run
```

If you prefer a fixed, ready HTTPS config instead of Certbot's edit, use
`deploy/nginx-irannegasht.conf` after the certificate files exist at
`/etc/letsencrypt/live/irannegasht.ir/`.

### 5.5 Final checks

```bash
curl -I https://irannegasht.ir/
curl https://irannegasht.ir/api/health
curl -I http://irannegasht.ir/          # should redirect to https://
```

Open the site in a browser:
- Home page loads in Persian and English; theme toggle works.
- Contact page: submit a test message → green success message; it appears in
  `python3 server/admin.py list-messages`.
- My Iran Negasht → create a local profile, sign in, submit an email in the
  update-notes server form → success/pending message; it appears in
  `python3 server/admin.py list-subscribers`.
- Invalid input shows inline Persian/English errors; rapid repeated submits
  show the "too many requests" message.

## 6. Day-to-day operation

Run admin commands as the service user (so file ownership stays consistent):

```bash
cd /opt/irannegasht
sudo -u irannegasht python3 server/admin.py list-messages
sudo -u irannegasht python3 server/admin.py list-messages --status new
sudo -u irannegasht python3 server/admin.py set-message-status 1 replied
sudo -u irannegasht python3 server/admin.py list-subscribers
sudo -u irannegasht python3 server/admin.py set-subscriber-status 1 confirmed
sudo -u irannegasht python3 server/admin.py delete-message 1
sudo -u irannegasht python3 server/admin.py delete-subscriber 1
sudo -u irannegasht python3 server/admin.py export --out /tmp/irannegasht-backup.json
```

(Use `--help` on any subcommand for all options. To delete a person's data on
email request: `delete-message` for a contact message and `delete-subscriber`
for a subscription request.)

### Backup the database

The whole database is one file. Copy it while the service is quiet or use
SQLite's online backup:

```bash
sudo -u irannegasht sqlite3 /opt/irannegasht/server/data/irannegasht.db \
  ".backup '/opt/irannegasht/server/data/backup-$(date +%F).db'"
```

(or stop the service for a few seconds and `cp` the `.db` file; do not copy a
live database without its `-wal`/`-shm` files). Keep backups outside the web
root and restrict their permissions.

### Updating the website

The VPS does not need Node.js. Rebuild the site on a development computer with
`npm run build` (production build uses `.env.production`, which sets
`VITE_API_BASE=same-origin`), then upload the new `dist/` folder to
`/opt/irannegasht/dist/` and run:

```bash
sudo systemctl restart irannegasht
```

`server/` code changes only need the same restart; the database file is kept.

### Logs

```bash
sudo journalctl -u irannegasht -f          # server output
sudo tail -f /var/log/nginx/access.log     # web server access log
sudo tail -f /var/log/nginx/error.log
```

The Python server does not log message bodies, emails, or IP addresses.

## 7. Troubleshooting

| Symptom | Check |
| --- | --- |
| Browser shows Nginx default page | `sudo nginx -t`, symlink in `/etc/nginx/sites-enabled/`, reload Nginx |
| `502 Bad Gateway` | `sudo systemctl status irannegasht`, `curl http://127.0.0.1:8000/api/health` |
| `403` on `/tmp` from systemd | Unit uses `PrivateTmp=true`; `seed.py`/tests need a temp dir — normal server operation is fine |
| Contact form says server unreachable | API same-origin build is deployed (`dist/` rebuilt with `VITE_API_BASE=same-origin`), Nginx proxies `/api/` to `127.0.0.1:8000` |
| Certbot fails | DNS A records must point to `193.242.125.230` and port 80 must be open and reachable from the internet |
| Permission error on `server/data/` | `sudo chown -R irannegasht:irannegasht /opt/irannegasht/server/data` |
| Settings changed but ignored | Real environment variables override `server/.env`; check the unit file |

---

## نسخهٔ کوتاه فارسی (برای صاحب سرور)

1. **پیش‌نیاز:** فقط Python 3.9 یا بالاتر روی سرور لازم است؛ Node.js و نصب بسته‌های pip لازم نیست. برای HTTPS نهایی، Nginx و Certbot هم نصب می‌شوند.
2. **DNS:** در پنل دامنه، اگر نام‌سرور (NS) خواسته شد از `meadow.parspack.net` و `mountain.parspack.net` استفاده کنید (املای دقیق را در پنل تأیید کنید). سپس رکورد `A` برای `irannegasht.ir` و `www` را روی IP سرور `193.242.125.230` قرار دهید. تغییر نام‌سرور می‌تواند رکوردهای ایمیل (MX) قبلی را جابه‌جا کند؛ ابتدا بررسی کنید. پورت‌های 80 و 443 در فایروال باز باشند.
3. **بارگذاری:** پوشهٔ پروژه (شامل `dist`، `server`، `deploy`، `docs`) را در `/opt/irannegasht` قرار دهید.
4. **آزمون سلامت:**
   ```bash
   cd /opt/irannegasht
   python3 -m unittest discover -s server/tests -q
   ```
   باید با `OK` تمام شود (۲۸ آزمون).
5. **تنظیمات:** `cp server/config.example.env server/.env` و سپس `HOST=127.0.0.1`، `PORT=8000`، `TRUST_PROXY=1`، `ALLOWED_ORIGIN=https://irannegasht.ir,https://www.irannegasht.ir` و یک مقدار تصادفی برای `IP_HASH_SECRET` (با دستور `python3 -c "import secrets; print(secrets.token_hex(32))"`) قرار دهید.
6. **نصب سرویس:** فایل `deploy/irannegasht.service` را در `/etc/systemd/system/` کپی کنید، سپس:
   ```bash
   sudo systemctl daemon-reload
   sudo systemctl enable --now irannegasht
   curl http://127.0.0.1:8000/api/health
   ```
   پاسخ باید `{"ok":true,"database":"ok","service":"irannegasht"}` باشد.
7. **Nginx و HTTPS:** ابتدا `deploy/nginx-http-only.conf` را در `/etc/nginx/sites-available/irannegasht.conf` کپی و فعال کنید (`nginx -t` و `reload`). سپس:
   ```bash
   sudo certbot --nginx -d irannegasht.ir -d www.irannegasht.ir
   ```
   گواهی HTTPS خودکار تمدید می‌شود (`sudo certbot renew --dry-run`).
8. **بررسی نهایی:** `https://irannegasht.ir` باز شود؛ فرم تماس پیام آزمایشی را با پیام سبز تأیید کند و در `python3 server/admin.py list-messages` دیده شود. فرم عضویت در «ایران نگاشت من» هم باید پیام «در انتظار تأیید» بدهد و در `list-subscribers` ثبت شود.
9. **پشتیبان‌گیری:** فایل `server/data/irannegasht.db` تنها پایگاه‌دادهٔ پروژه است؛ به‌طور منظم از آن نسخهٔ پشتیبان بگیرید. دستورهای مدیریتی در `server/README.md` و بخش ۶ بالا آمده است.
10. **عیب‌یابی:** اگر خطای `502` دیدید، `sudo systemctl status irannegasht` و `sudo journalctl -u irannegasht -n 50` را بررسی کنید. اگر صفحهٔ پیش‌فرض Nginx را دیدید، لینک پیکربندی در `sites-enabled` و `sudo nginx -t` را بررسی کنید.

> نکته: پوشهٔ `server/data` باید قابل نوشتن برای کاربر سرویس باشد. اگر از کاربر دیگری استفاده می‌کنید، `User=` و `Group=` در فایل سرویس را تغییر دهید.
