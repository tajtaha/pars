# Iran Negasht — installation and user guide

**Project:** Iran Negasht / ایران نگاشت — “Iran, a land of a thousand stories”
/ «ایران، سرزمین هزار و یک روایت»

This guide takes a clean computer to the running website, checks that every
part works, and shows how to deploy or package it. No programming knowledge
beyond copying commands is needed. Every command is shown for Windows
(PowerShell) and macOS/Linux (Terminal); run one line at a time.

> **What you get in this submission:** an installable React + Vite website
> together with a small **Python 3 standard-library + SQLite server** in
> `server/`. The production build uses `VITE_API_BASE=same-origin`: the contact
> form posts messages to `/api/contact` and the update-notes form posts to
> `/api/subscribe`, and both are stored in `server/data/irannegasht.db`. The
> same source can also build a purely static site (empty `VITE_API_BASE`) where
> the contact form opens the visitor's email app with a prepared message and
> sends nothing. Server details: `docs/backend-contract.md` and
> `server/README.md`; beginner deployment for the school server:
> `deploy/README.md` (Persian + English).

---

## 1. What you need

| Item | Requirement |
| --- | --- |
| Operating system | Windows 10/11, macOS 12+, or a modern Linux distribution |
| Node.js | Version 20 LTS or newer (tested with **Node 26.15.0**) — for development/building |
| npm | Comes with Node.js (tested with **11.21.3**) |
| Python | Version 3.9 or newer (tested with **3.15.3**) — only needed to run the included server; stdlib only, no pip installs |
| Browser | A current Chrome, Edge, Firefox, or Safari |
| Disk space | About 300 MB for dependencies and the built site |
| Internet | Needed once for `npm install`; afterwards the built site works offline |

The source code can be obtained either from the submitted ZIP or from
<https://github.com/tajtaha/pars>. Everything below assumes the project folder
(the one containing `package.json`) is the current folder.

---

## 2. Install Node.js

1. Download the **LTS** installer from <https://nodejs.org/> and run it with
   the default options.
2. Close and reopen the terminal, then check:

```powershell
node -v
npm -v
```

You should see the two version numbers. If the command is not recognised,
Node.js is not on the PATH yet: reinstall it and open a new terminal.

---

## 3. Get the project and install dependencies

If you received a ZIP, extract it and open a terminal in the extracted folder
(the folder that contains `package.json`). If you use Git:

```powershell
git clone https://github.com/tajtaha/pars.git
cd pars
```

Then install the dependencies (first time only):

```powershell
npm install
```

This downloads React, Ant Design, Leaflet, and Vite into the local
`node_modules/` folder. It does not modify the system Node.js installation.

---

## 4. Quick check: run the automated tests

```powershell
npm test
python -m unittest discover -s server/tests -v
```

Expected result: **34 frontend tests passed, 0 failed** (calendars, quizzes,
audio credits, search folding, validation rules, profile hashing, learning
progress, and service-worker precache rules) and **28 backend tests passed**
(Python server API, SQLite storage, validation codes, rate limits, CORS,
static serving, seed/config, admin helpers). This step does not need a browser.
On Linux/macOS use `python3` instead of `python`.

---

## 5. Run the site in development mode

```powershell
npm run dev
```

Open the address printed by Vite, normally <http://localhost:5173/>. The home
page appears in Persian (right-to-left). Use the globe button in the header to
switch to English; menus, dates, and text direction change with it.

![Home page in Persian](docs/images/home-fa.jpg)
*Figure 1 — Home page after `npm run dev`, Persian (RTL) interface.*

![Home page in English](docs/images/home-en.jpg)
*Figure 2 — The same page after pressing the language button (English, LTR).*

> Use `npm run dev` for the source code. Opening `index.html` directly, or using
> a plain “Live Server” extension, cannot run the JSX/module imports.

You can now visit the main sections from the header menu:

| Section | What to try |
| --- | --- |
| **Map of Iran** (`pages/map.html`) | Click a place on the map or in the list; its card shows the source link. |
| **Instrument Explorer** (`pages/instruments.html`) | Filter by family, press play on a clip, read the credit line under the player, and try the listening game. |
| **Learning Paths** (`pages/paths.html`) | Read a path's goal, tick a step, and return later — the tick is kept in this browser. |
| **Quiz** (`pages/quiz.html`) | Answer a topic; an explanation appears after each answer. |
| **Contact** (`pages/contact.html`) | In dev/static mode, submit the empty form to see validation messages, then fill it correctly. In the built server mode, a valid form stores the message in the SQLite database. |
| **My Iran Negasht** (`pages/account.html`) | Create an optional device-local profile; in server mode, also submit an update-notes email request (stored with status “pending”). |

---

## 6. Build the production site and preview it

Stop the dev server with `Ctrl+C`, then run:

```powershell
npm run build
npm run preview -- --port 4173
```

Open <http://localhost:4173/>. The build command also regenerates the RSS
feed, sitemap, robots.txt, captions, search index, downloadable files, and
`dist/sw.js` (the offline service worker). The finished, deployable site is the
`dist/` folder.

> `npm run build` reads `.env.production`, which sets
> `VITE_API_BASE=same-origin`. The built pages therefore call `/api/contact`
> and `/api/subscribe` on the same origin; under `npm run preview` there is no
> API, so the contact form shows its friendly “could not reach the server”
> message plus a clickable email fallback link. To test the connected forms,
> run the included Python server after building (section 7). For a purely
> static build with the prepared `mailto:` contact flow, create `.env.local`
> with an empty `VITE_API_BASE=` and rebuild.

### 6.1 Verify the main pages

![Learning Paths in Persian](docs/images/paths-fa.jpg)
*Figure 3 — Learning Paths (`pages/paths.html`): six paths with steps and a completion check.*

![Instrument Explorer in Persian](docs/images/instruments-fa.jpg)
*Figure 4 — Instrument Explorer: quick-reference table, cards, licensed audio, and credits.*

![Map of Iran in Persian](docs/images/map-fa.jpg)
*Figure 5 — Offline-capable map with bundled boundaries, filters, search, and source-linked place cards.*

### 6.2 Verify form validation and error messages

Open **Contact** (`pages/contact.html`) and press the submit button
(“بازکردن برنامهٔ ایمیل” in Persian, “Open email app” in English) with an empty
or partly filled form. Each invalid field shows a Persian (or English) message
beside it, the field is marked invalid for screen readers, and focus moves to
the first error. Fix all fields and submit: in the server build (section 7) the
message is stored and a success message appears; in a static build your email
app opens with the message prepared.

![Contact form validation in Persian](docs/images/contact-validation-fa.jpg)
*Figure 6 — Contact form showing inline validation messages instead of the browser's own bubbles.*

To see the last-resort error notice, open the browser console (F12) on any page
and run `Promise.reject(new Error("demo"))`. A bilingual, dismissible alert
appears at the top of the page; the page keeps working.

### 6.3 Verify the local profile

Open **My Iran Negasht** (`pages/account.html`). Create a profile with a
passphrase of at least 8 characters. Only a salted PBKDF2-SHA-256 hash is
stored in this browser; “Delete profile and local data” removes everything.

![My Iran Negasht in Persian](docs/images/account-fa.jpg)
*Figure 7 — Local profile, update notes, and device-only visit statistics.*

### 6.4 Verify install and offline mode

1. Keep the preview running and open <http://localhost:4173/> once in Chrome or
   Edge (wait a few seconds for the service worker to finish caching).
2. An install chip may appear at the top; accept it (or use the install icon in
   the address bar) to install the app.
3. Stop the preview server with `Ctrl+C`, then reload the page. The page, its
   style, the font, and the map still open because they were precached.
   Photographs, audio, and video are cached only after they have been opened.
4. For an address that was never cached, the bilingual offline page is shown.

![Offline page in Persian](docs/images/offline-fa.jpg)
*Figure 8 — Offline fallback page for addresses that were not cached.*

> After a new build, an already-open tab shows “A new version is ready —
> Reload”. It never reloads by itself; close extra `localhost:4173` tabs if an
> older worker keeps serving old files during testing.

### 6.5 Other checks

- **Search:** focus the header search and type `Hafiz` (English UI) — it finds
  the Hafez entries even though the site spells the name “Hafez”. Also try
  `Esfahan` and `تخت جمشید`.
- **Display controls:** change theme (sun/moon), text size (A button), and
  accent colour; choices persist after reload.
- **Narrow screen:** resize the browser to about 360 px wide; menus collapse
  into the mobile toggle and no horizontal scrollbar appears.
- **Accessibility:** Tab through a page; the skip link and focus rings are
  visible, and every control can be reached by keyboard.

> Screenshots above are real captures of the production preview at desktop
> width. Commands are shown as text so they can be copied exactly; terminal
> screenshots are intentionally not simulated.

---

## 7. Run the included server (full site + API + database)

The server uses only Python 3's standard library and SQLite — there is no pip
install and no Node.js requirement on the server. The database
`server/data/irannegasht.db` is already created and seeded with two clearly
fictitious `example.com` demo rows; recreate it any time with
`python server/seed.py --reset`.

```powershell
python server/run.py
```

Open <http://127.0.0.1:8000/> and <http://127.0.0.1:8000/api/health>. The
Python server serves the built `dist/` site and the API on the same origin, so
no CORS configuration is needed.

1. Contact page: submit a valid message → green success message; verify it was
   stored: `python server/admin.py list-messages`.
2. My Iran Negasht: create/sign in to a local profile, then use the
   “Submit subscription request” form in the Update notes section → “awaiting
   confirmation” message; verify: `python server/admin.py list-subscribers`.
3. Validation: submit empty/short/invalid values → inline errors in Persian or
   English, same rules as the browser.
4. Rate limit: submit 6 contact messages quickly from the same address → the
   6th shows the “too many requests” message. Restarting with a fresh database
   (`python server/seed.py --reset`) clears test rows and rate-limit events.
5. Offline/server failure: stop the server and submit → the friendly “could not
   reach the server” message keeps the typed message and offers an email link.
6. Duplicate subscription: submit the same email twice → duplicate message.

Configuration lives in `server/.env` (copy `server/config.example.env`):
`HOST`, `PORT`, `ALLOWED_ORIGIN`, `TRUST_PROXY`, rate-limit settings, and
`IP_HASH_SECRET`. Admin commands (list/moderate/delete/export) are documented in
`server/README.md`. For deploying on the school VPS with Nginx, HTTPS, and
systemd, follow `deploy/README.md`.

---

## 8. Deploy the website

### Option A — recommended: school VPS with the Python server

Follow [`deploy/README.md`](deploy/README.md) (beginner steps in Persian and
English): upload `dist/`, `server/`, `deploy/`, and docs to the VPS; set DNS A
records to `193.242.125.230`; configure `server/.env`; install the provided
systemd unit and Nginx config; obtain HTTPS with Certbot; verify
`https://irannegasht.ir/api/health` and both forms. No Node.js is needed on the
server.

### Option B — purely static build

The `dist/` folder can also be hosted on any HTTPS static host (GitHub Pages,
Netlify, Cloudflare Pages, …), but then the contact form uses the prepared
`mailto:` fallback. Build a static version with `.env.local` containing an
empty `VITE_API_BASE=` before running `npm run build`.

1. If the final domain differs from `https://irannegasht.ir`, set it before
   building so canonical links, Open Graph, RSS, and the sitemap are correct:

   ```powershell
   $env:IRAN_NEGASHT_SITE_URL = "https://your-domain.example/"
   npm run build
   ```

2. Upload the **contents** of `dist/` to the host.
3. Configure the host to:
   - serve `404.html` for unknown addresses;
   - serve `sw.js` with `Cache-Control: no-cache` (the `public/_headers` file
     does this automatically on Netlify and Cloudflare Pages);
   - use HTTPS (required for service workers and WebCrypto outside localhost).
4. Open the deployed home page once, then check one inner page and the offline
   fallback.

---

## 9. Troubleshooting

| Problem | Fix |
| --- | --- |
| `node` or `npm` is not recognised | Install Node.js LTS, then close and reopen the terminal. |
| `python` or `python3` is not recognised | Install Python 3.9+ (with the standard library) and open a new terminal; on Windows use `python`, on Linux/macOS try `python3`. |
| Backend tests fail on Windows with a file-in-use error | Close any running `server/run.py` or DB viewer, then re-run `python -m unittest discover -s server/tests -v`. |
| `http://127.0.0.1:8000/` shows the “dist not found” warning | Run `npm run build` first so `dist/index.html` exists, or pass `--static-dir`. |
| Contact form says server unreachable under `npm run preview` | Preview has no API. Run `python server/run.py` instead (same `dist/` is served with `/api/*`). |
| Port 8000 is already in use | Run `python server/run.py --port 8001`, or set `PORT=8001` in `server/.env`. |
| Server cannot write the database | Make `server/data/` writable by the user running the server; in systemd, check `User=` and `ReadWritePaths`. |
| `npm install` fails behind a school network | Check the internet/proxy connection and run `npm install` again. |
| Port 5173 or 4173 is already in use | Stop the other process, or choose another port: `npm run preview -- --port 4174` (use the same port everywhere). |
| The page is blank when opening a file directly | Run `npm run dev` (or `npm run preview` after building); do not open `index.html` from disk. |
| An old version keeps appearing on localhost:4173 | Close all localhost:4173 tabs, or open DevTools → Application → Service Workers → Unregister, then reload. |
| Persian text looks wrong in Windows PowerShell 5.1 | Files are UTF-8; the old console may display non-ASCII text incorrectly. The website and modern terminals (Windows Terminal / PowerShell 7) show it correctly. |
| PowerShell blocks `tools\package-submission.ps1` | Run: `powershell -ExecutionPolicy Bypass -File tools\package-submission.ps1 -NationalCode YOUR_CODE`. |
| A new language/API setting did not take effect | Environment variables are read at build time: stop, rebuild with `npm run build`, restart preview. |
| Offline reload fails on first try | The first online visit must finish caching (a few seconds). Keep the tab open briefly, then stop the server. |

---

## 10. Package the submission

See `docs/packaging.md` and `docs/form-1.md`. In short, once the film and
certificate are ready, run:

```powershell
powershell -ExecutionPolicy Bypass -File tools\package-submission.ps1 `
  -NationalCode 0012345678 `
  -Film "C:\path\to\film.mp4" `
  -Certificate "C:\path\to\certificate.jpg" `
  -Form1 "C:\path\to\form1.pdf" `
  -DatabaseDir "C:\path\to\server"
```

The script runs the frontend tests and build, copies the source (including
`server/` and `deploy/`), built site, docs, screenshots, the seeded SQLite
database with schema/seed scripts (`03_database/`), and any supplied
film/certificate/form into a folder named with the team leader's national code,
and creates a matching `.zip`. The database defaults to the project's `server/`
folder (override with `-DatabaseDir` if needed). Items that only the student can
provide (film, certificate, national code, form) are marked with a warning if
missing.

---

## 11. Where to read more

| Document | Contents |
| --- | --- |
| `README.md` | Project overview and features |
| `docs/architecture.md` | How the site is built and structured |
| `docs/code-style.md` | Naming, comment, validation, and testing conventions |
| `docs/code-tour.md` | The important code, file by file (for the film and defence) |
| `docs/backend-contract.md` | Implemented server endpoints, error codes, SQLite schema, seed script, admin CLI |
| `server/README.md` | Backend reference, configuration, tests, and commands |
| `deploy/README.md` | Beginner server deployment guide (Persian + English) |
| `docs/verification.md` | What was tested, how, and the results |
| `docs/judges.md` | Where each judging criterion can be found |
| `docs/future-plan.md` | Development and commercialisation plan |
| `docs/ai-usage.md` | AI tools usage report |
| `docs/video-script.md` | Film running order, narration, and encoding settings |
| `docs/defense.md` | Interview preparation |
| `docs/packaging.md`, `docs/form-1.md` | Submission ZIP and sample form 1 notes |
| `THIRD-PARTY.md` | Libraries, data sources, and media licences |
| `docs/audio-credits.md` | Audio clip credits and licences |
