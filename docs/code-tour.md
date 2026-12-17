# Code tour: the parts worth explaining

This is a guide for the film's code-explanation segment, the live defence, and
anyone reviewing the repository. It picks the code that carries the project's
engineering decisions, not every file. Open the files in an editor beside this
page.

## 1. Entry point and shell

**Files:** `src/main.jsx`, `src/App.jsx`, `src/components/SiteHeader.jsx`

- `main.jsx` records the local visit, installs global error handlers, mounts
  `<ErrorBoundary><App /></ErrorBoundary>` on `#root`, and registers the
  service worker. The order matters: a failure anywhere after this point is
  still caught by something visible.
- `App.jsx` reads `document.body.dataset.page` (set in each HTML entry) and
  chooses the lazy page component. It also owns the four display preferences
  and applies them to `<html>`/`<body>` in one effect so CSS variables, `lang`,
  `dir`, and text size are correct before the page chunk finishes loading.
- Each `React.lazy(() => import("./pages/…"))` creates a separate chunk.
  `vite.config.js` keeps React, Ant Design, and Leaflet in separate
  long-cache vendor chunks and puts Tabs/Tag/Timeline in `antd-content` so the
  shell every page loads stays small.

**Try:** open DevTools → Network, load Home, then open Map. A new page chunk
and Leaflet chunk load only on the Map navigation.

## 2. Document head and generated routes

**Files:** `vite.config.js`, `src/data/pages.js`, `tools/generate-sitemap.js`, `tools/generate-rss.js`

- `htmlMetadata()` is a small Vite plugin: for every HTML entry it derives the
  canonical URL from `IRAN_NEGASHT_SITE_URL`, injects canonical, Open Graph,
  Twitter card, JSON-LD `WebSite` data, icons, manifest link, and the RSS
  `alternate` link. Alias routes get `noindex, follow`; `404.html` gets no
  canonical.
- `src/data/pages.js` is the single page registry used by the header search,
  sitemap page, footer, and tests.
- Prebuild scripts regenerate the RSS feed, sitemap, robots.txt, captions,
  search index, and downloads on every build, so they cannot drift from the
  data modules.

## 3. Search folding (`js/search.js` + `SiteHeader.jsx`)

This is the best short Persian-language algorithm in the project.

- `fold()` runs text through NFKD normalisation, maps Persian and Arabic forms
  of the same letter to one form (ي/ی, ك/ک, ة/ه, أ/ا, …), removes diacritics
  and apostrophe-like marks, and collapses whitespace.
- `ALIAS_GROUPS` maps spelling variants to one canonical token: `Hafez`,
  `Hafiz`, `حافظ`; `Esfahan`, `اصفهان`; `Takht-e Jamshid`, `Persepolis`,
  `تخت جمشید`. The same fold is applied to the query and the indexed text, so
  a Persian query finds an English entry and the reverse. A unit test proves
  no spelling appears in two groups.
- `SiteHeader.jsx` loads the ~300 kB index chunk on the first focus of the
  search input, caches the promise, searches titles/descriptions already in
  memory first, then ranks content matches (exact title > prefix > substring,
  plus a small per-token bonus, ties by index order).

**Try:** type `Hafiz`, then `Esfahan`, then `تخت جمشید` in the header search.

## 4. Validation and the optional API client

**Files:** `src/lib/validation.js`, `src/lib/api.js`, `src/pages/GenericPage.jsx`, `src/pages/AccountPage.jsx`, `js/validation.test.js`

- `validation.js` is pure: each checker trims/normalises and returns a stable
  error code (`email-invalid`, `message-short`, …) or `null`; no DOM, so Node's
  test runner can test it directly. `server/validation.py` mirrors the same
  codes so browser and server show the same message (`docs/backend-contract.md`).
- `GenericPage.jsx` calls `validateContact()` on submit, shows inline messages
  in both languages, sets `aria-invalid` and `aria-describedby`, focuses the
  first invalid field, and uses `noValidate` so the browser's own bubbles never
  replace the Persian/English copy.
- `api.js` reads `VITE_API_BASE`. Empty → the validated message opens a
  `mailto:` link (static fallback). In the production build `.env.production`
  sets `same-origin`, so the form posts JSON to `/api/contact` and
  `AccountPage.jsx` posts update-notes requests to `/api/subscribe`, with a
  12-second timeout. `ApiError` carries a UI code (`offline`, `timeout`,
  `rate-limited`, `server`, `invalid`, `duplicate`) and maps every failure to a
  friendly sentence. On server failure the contact form keeps the typed message
  and offers a clickable email fallback.
- `AccountPage.jsx` reuses `validateName`, `validateEmail` and the passphrase
  check for the local profile form, plus a server-mode subscription request form.
- `server/app.py` re-validates JSON bodies, enforces body-size/content-type
  limits, rate-limits per hashed IP (`429` + `Retry-After`), stores rows with
  bound parameters, and serves `dist/` with security headers and 404 fallback;
  `server/tests/test_api.py` exercises these behaviours.

**Tests:** `js/validation.test.js` covers name/email/message limits, trimming
and lowercasing, every-field reporting, and `firstErrorField`.

## 5. Error handling at three levels

**Files:** `src/components/ErrorBoundary.jsx`, `src/appErrors.js`, `src/status.js`, `src/components/AppStatus.jsx`

1. **Render errors** → `ErrorBoundary.getDerivedStateFromError` swaps in a
   bilingual fallback with Reload, Home, email contact, and "copy diagnostics"
   buttons. The technical error goes to `console.error` only.
2. **Event/timer/promise errors** → `installGlobalErrorHandlers()` listens for
   `unhandledrejection` and `error` (ignoring resource load errors) and calls
   `announceStatus()`, a custom DOM event.
3. **Status bus** → `AppStatus` listens to that event and renders a dismissible
   chip in the same fixed stack used for install/update/offline messages, with
   `role="alert"`/`role="status"`.

**Try:** in the console on any page, run
`Promise.reject(new Error("demo"))` to see the bilingual notice.

## 6. Local profile and hashing

**Files:** `src/data/localProfile.js`, `js/localprofile.test.js`, `src/pages/AccountPage.jsx`

- The optional profile stores only a random 16-byte salt and the derived hash.
- `hashPassphrase()` uses WebCrypto `PBKDF2-HMAC-SHA-256` with 600,000
  iterations and a 256-bit output; the iteration count is stored with the
  record so legacy profiles (old salted SHA-256) upgrade transparently at
  sign-in.
- `sameHash()` compares hex strings without short-circuiting on the first
  different character.
- If `crypto.subtle` is unavailable (non-secure context), the page explains
  why the profile cannot be created instead of silently storing something
  weak.
- All of this stays in `localStorage`/`sessionStorage`; nothing is sent to a
  server, which the privacy page states.

## 7. Service worker and offline mode

**Files:** `src/pwa.js`, `tools/generate-service-worker.js`, `js/serviceworker.test.js`, `public/offline.html`

- The worker file is **generated after** `vite build`, so its precache list is
  read from the real `dist/` and includes hashed chunk names. It precaches
  HTML pages, JS/CSS, font, captions, manifest, icons, and small brand images
  (145 files), excluding photographs, audio, video, and downloads.
- The cache name includes a hash of the file list; when a new build is
  deployed the browser installs the new worker in a waiting state. `pwa.js`
  sends `PWA_UPDATE_EVENT`, `AppStatus` shows "A new version is ready —
  Reload", and only the visitor's click calls `skipWaiting`.
- The worker resolves requests against its own scope (works under a path
  prefix), bypasses media requests so byte-range video/audio requests keep
  working, and caches viewed images at runtime with a 60-entry cap.
- A unit test builds a temporary `dist`-like folder and asserts the precache
  include/exclude rules.

## 8. Pure logic tested without a browser

**Files:** `js/*.js` + `js/*.test.js`

- `js/today.js` / `js/daily.js`: Jalali↔Gregorian conversion, leap-year and
  round-trip checks, deterministic daily question selection from the quiz bank
  (same date → same question, rotates across days, options are a permutation).
- `js/poetquiz.js`: weighted poet-quiz scoring with deterministic tie-breaking;
  tests prove every poet is reachable through at least one answer path.
- `js/learningProgress.js`, `js/alphabet.js`, `js/shahnameh.js`,
  `js/ceremonies.js`, `js/search.js`, `js/localProfile.js`: local state and
  helpers with damaged-storage recovery, date calculations, search folding,
  and hashing.
- **Run all frontend tests** in the project root with `npm test` (34 tests,
  Node's built-in test runner, no browser). **Run all backend tests** with
  `python3 -m unittest discover -s server/tests` (28 tests, Python stdlib).

## 9. Interactive pages worth opening in the demo

| Page | File | Idea to show |
| --- | --- | --- |
| Quiz + certificate | `src/pages/QuizPage.jsx` | Progress restored from validated storage; canvas certificate is explicitly labelled participation, not official. |
| Pattern Studio | `src/pages/PatternPage.jsx` | `polygonPath()` / `starPolygonPaths()` generate {n/k} stars as SVG strokes; one component tree feeds preview, seamless tile, and SVG/PNG export. |
| Write Your Name | `src/pages/NamePage.jsx` | Curated spellings + transparent fallback transliteration drawn at 2× on canvas; labelled as a graphic interpretation, not professional calligraphy. |
| Hafez | `src/pages/HafezPage.jsx` | Local catalog first; Ganjoor API fallback with 18 s timeout and abort cleanup; cache, reduced-motion handling, honest error state. |
| Map | `src/pages/MapPage.jsx` | Curated + Wikidata/OSM place records merged, filtered client-side; Leaflet created in try/catch with an accessible list that still works if the map fails. |
| Instruments | `src/pages/InstrumentsPage.jsx` | Data-driven cards, compare panel, "listen and guess", 11 audio clips with visible credit/source and labelled related-instrument clips; dotar card explains the missing verified recording. |
| Learning Paths | `src/pages/PathsPage.jsx` | Six paths with ordered steps persisted locally; anchor deep links handled after mount. |

## 10. Submission scripts and backend

- `tools/package-submission.ps1` builds the site, runs frontend tests, and
  assembles the submission folder and ZIP including `server/` and `deploy/`
  (see `docs/packaging.md`).
- `server/run.py` starts the Python 3 stdlib HTTP server + SQLite database that
  serves `dist/` and `/api/*`; `server/app.py` holds routing/security/static
  handling, `server/db.py` holds SQL and rate-limit helpers,
  `server/validation.py` mirrors the browser codes, `server/seed.py` creates and
  seeds `server/data/irannegasht.db`, and `server/admin.py` lists/exports data.
  Run backend tests with `python3 -m unittest discover -s server/tests`.
- One-off `add-*` maintenance helpers are not kept in the repository; generator
  scripts named `generate-*` produce files in `public/` and `src/data/`.
