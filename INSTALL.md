# Iran Negasht — installation and user guide

**Project:** Iran Negasht / ایران نگاشت — “Iran, a land of a thousand stories”
/ «ایران، سرزمین هزار و یک روایت»

This guide takes a clean computer to the running website, checks that every
part works, and shows how to deploy or package it. No programming knowledge
beyond copying commands is needed. Every command is shown for Windows
(PowerShell) and macOS/Linux (Terminal); run one line at a time.

> **What you get in this submission:** a complete static website (React + Vite)
> with no server required. The contact form validates and opens the visitor's
> email app; nothing is sent to a server. A server-ready API client is already
> in the code, and the planned server (Python, PHP, or ASP.NET per the
> competition rules) is described in `docs/backend-contract.md`.

---

## 1. What you need

| Item | Requirement |
| --- | --- |
| Operating system | Windows 10/11, macOS 12+, or a modern Linux distribution |
| Node.js | Version 20 LTS or newer (tested with **Node 26.15.0**) |
| npm | Comes with Node.js (tested with **11.21.3**) |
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
```

Expected result: **34 tests passed, 0 failed** (calendars, quizzes, audio
credits, search folding, validation rules, profile hashing, learning progress,
and service-worker precache rules). This step does not need a browser.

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
| **Contact** (`pages/contact.html`) | Submit the empty form to see validation messages, then fill it correctly. |
| **My Iran Negasht** (`pages/account.html`) | Create an optional device-local profile; data stays in this browser. |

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
the first error. Fix all fields and submit: in the static build your email app
opens with the message prepared.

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

## 7. Optional: connect the future backend

This submission runs fully without a server. When the backend is implemented
later (Python, PHP, or ASP.NET — see `docs/backend-contract.md`):

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_API_BASE=http://localhost:8000` (your server address, no trailing
   slash).
3. Run `npm run build` and `npm run preview -- --port 4173`.
4. Submit the contact form; the browser now sends JSON to `/api/contact`
   instead of opening an email app.

If `VITE_API_BASE` is empty (the default), nothing is sent to any server. Do
not enable a server until the database, seed script, privacy-page wording, and
server tests are ready.

---

## 8. Deploy the website

The output is a plain static folder (`dist/`), so any HTTPS static host works
(GitHub Pages, Netlify, Cloudflare Pages, a school server, …).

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

The script runs the tests and build, copies the source, built site, docs,
screenshots, and any supplied film/certificate/form/database into a folder
named with the team leader's national code, and creates a matching `.zip`.
Items that only the student can provide (film, certificate, national code,
form) are marked with a warning if missing.

---

## 11. Where to read more

| Document | Contents |
| --- | --- |
| `README.md` | Project overview and features |
| `docs/architecture.md` | How the site is built and structured |
| `docs/code-style.md` | Naming, comment, validation, and testing conventions |
| `docs/code-tour.md` | The important code, file by file (for the film and defence) |
| `docs/backend-contract.md` | Planned server endpoints, errors, database schema, seed notes |
| `docs/verification.md` | What was tested, how, and the results |
| `docs/judges.md` | Where each judging criterion can be found |
| `docs/future-plan.md` | Development and commercialisation plan |
| `docs/ai-usage.md` | AI tools usage report |
| `docs/video-script.md` | Film running order, narration, and encoding settings |
| `docs/defense.md` | Interview preparation |
| `docs/packaging.md`, `docs/form-1.md` | Submission ZIP and sample form 1 notes |
| `THIRD-PARTY.md` | Libraries, data sources, and media licences |
| `docs/audio-credits.md` | Audio clip credits and licences |
