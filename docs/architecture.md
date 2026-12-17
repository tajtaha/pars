# Architecture

Iran Negasht is an **installable, bilingual multi-page web application** built
with React and Vite. Every page is a real HTML entry point hydrated by React in
the browser, and all content and data are bundled or generated at build time.
For deployment it also includes a small **Python 3 standard-library server**
(`server/`) with **SQLite** (`server/data/irannegasht.db`) that serves the
built `dist/` site and the `/api/contact`, `/api/subscribe`, and `/api/health`
endpoints (see [`backend-contract.md`](backend-contract.md)). The production
build uses `VITE_API_BASE=same-origin`; with an empty value the same frontend
build works as a purely static site using the prepared `mailto:` contact flow.

## 1. High-level picture

```
                 build time (Node.js)                    runtime (browser)
  ┌──────────────────────────────────────────┐   ┌────────────────────────────────┐
  │ js/data/*.js, src/data/*.js  (content)   │   │  pages/*.html + dist/assets/*  │
  │ tools/generate-*  ──► feed, sitemap,     │   │  main.jsx ─► ErrorBoundary     │
  │   captions, searchIndex.json, downloads  │   │            ─► App (route table)│
  │ vite build ─► dist/ (pages + hashed assets) │──►│            ─► lazy page chunk  │
  │   hashed JS/CSS chunks)                  │   │  SiteHeader / SiteFooter       │
  │ postbuild: tools/generate-service-worker │   │  AppStatus (notices/update)    │
  │   ─► dist/sw.js (145 precache files)     │   │  service worker + Cache API    │
  └──────────────────────────────────────────┘   └────────────────────────────────┘
                    static host (HTTPS)              localStorage / sessionStorage
```

## 2. Repository layout

| Path | Responsibility |
| --- | --- |
| `index.html`, `404.html`, `pages/*.html` | 40 Vite entry points: home, the 404 page, and 38 files in `pages/` (36 route pages plus 2 legacy alias routes). Each sets `<body data-page="...">` and loads one module via Vite. |
| `src/main.jsx` | Entry point: records the local visit, installs global error handlers, mounts React inside `ErrorBoundary`, registers the service worker. |
| `src/App.jsx` | Shell: preferences (language, theme, accent, text size), document head updates, route table with `React.lazy` page imports, Ant Design `ConfigProvider`, `SiteHeader`, `SiteFooter`, `AppStatus`. |
| `src/pages/` | 25 page modules (one per route; `GenericPage.jsx` covers About, Contact, Credits, FAQ, Privacy, Guide, Sitemap). |
| `server/` | Python 3 stdlib HTTP server (`run.py`, `app.py`, `db.py`, `validation.py`), SQLite `schema.sql` + seeded `data/irannegasht.db`, `seed.py`, `admin.py`, 28 tests, and `README.md`. |
| `deploy/` | Nginx configs, systemd unit, and beginner deployment guide (Persian + English) for the school server owner. |
| `src/components/` | 15 shared components: header, footer, hero, error boundary, status chips, share, feedback, daily challenge, Haft-Sin object, seasonal greeting, icons, related links, stats, today-in-history, video gallery. |
| `src/lib/` | `validation.js` (shared form rules) and `api.js` (optional server client). |
| `src/data/` | Page registry, learning paths, local profile and stats, themes/map basemap, image-dimension maps, site updates, videos, transcripts, generated search index. |
| `src/status.js`, `src/appErrors.js`, `src/pwa.js` | Status event bus with bilingual error notices; global error handlers; service-worker registration and install-prompt capture. |
| `js/` | Framework-free logic shared by pages and tests: calendar (Jalali), search folding, storage migration, profile hashing, quiz/poet-quiz scoring, alphabet, Shahnameh progress, daily challenge, seasonal logic. |
| `js/data/` | 14 content data modules: sites, culture, instruments, recipes, ceremonies, news, Shahnameh, Hafez, Haft-Sin, quiz, poet quiz, alphabet, today-in-history. |
| `css/` | 25 stylesheets: one shared design system (`style.css`) plus one per interactive page. |
| `img/`, `media/` | Local optimised images (WebP), 11 audio clips, 4 captioned video clips, album art, posters, captions, downloadable artwork. |
| `public/` | Fonts (self-hosted Vazirmatn), PWA icons, manifest, `offline.html`, `_headers`, `.well-known/security.txt`, generated feed/sitemap/robots/downloads. |
| `tools/` | Build and data scripts: RSS, sitemap, captions, downloads, search index, service worker, map/recipe/Shahnameh/Hafez data fetchers, submission packager. |
| `docs/` | Evidence, architecture, code tour, judge map, install screenshots, plans, film script, AI report, defence notes. |
| `js/*.test.js` | 10 test files, 34 unit tests run with `node --test`. |

## 3. Routing and page loading

- Each page is a real HTML file, so URLs work without JavaScript routing and
  every page has its own title, description, canonical URL, Open Graph and
  JSON-LD metadata injected by the `htmlMetadata()` Vite plugin
  (`vite.config.js`, using `IRAN_NEGASHT_SITE_URL`, default
  `https://irannegasht.ir`).
- `App.jsx` maps `document.body.dataset.page` to a lazily imported page
  component. The browser downloads the shared shell plus only the chunk for the
  current page. There is no client-side router; links are ordinary `<a href>`
  and the two alias routes (`pattern-studio.html`, `haft-sin.html`) point to the
  canonical page with `noindex, follow`.
- Vite's `manualChunks` keeps React, Ant Design, and Leaflet in separate
  long-cache vendor chunks; `antd-content` (Tabs, Tag, Timeline) is only pulled
  in by pages that use those controls.
- Deep links such as `paths.html#hafez-voice` work because the target section
  exists after the page chunk renders; `PathsPage.jsx` scrolls manually if the
  browser has already handled the fragment before mount.

## 4. Data flow

1. **Content modules** (`js/data/*.js`, `src/data/*.js`) export plain arrays and
   objects. They are imported statically where small, or dynamically (search
   index, map JSON) so the first view stays light.
2. **Generated artifacts** are produced by `tools/` scripts before `vite build`:
   `generate-rss.js` (feed), `generate-sitemap.js` (sitemap + robots),
   `generate-captions.js` (VTT files), `generate-search-index.js`
   (`src/data/searchIndex.json`), `generate-downloads.js` (printable
   collections, calendar files, JSON). `postbuild` runs
   `generate-service-worker.js` to write `dist/sw.js` from the actual `dist/`
   listing, so hashed filenames never go stale.
3. **Search** (`js/search.js` + `SiteHeader.jsx`): the index chunk loads on
   first search focus, not on page load. Queries and indexed text both pass
   through `fold()` (NFKD, Persian/Arabic letter unification, diacritic
   removal) and an alias table maps spelling variants (`Hafez` / `Hafiz` /
   `حافظ`, `Esfahan` / `اصفهان`, `Takht-e Jamshid` / `Persepolis`) to one
   token. In-memory page titles/descriptions are searched first; content
   matches are ranked (title > prefix > substring > per-token) and tie-broken
   by index order.
4. **Hafez reading** (`HafezPage.jsx`): the bundled local catalog is tried
   first (works offline); if unavailable the Ganjoor API is queried with an
   18-second timeout and AbortController cleanup. Opened poems are cached in
   memory, and the UI distinguishes loading, static fallback, and real errors.
5. **Local-only state**: quizzes, learning paths, daily streaks, Shahnameh
   paths, alphabet practice, preferences, local profile, visit stats, page
   feedback, and Haft-Sin state never leave the browser. No analytics or
   third-party scripts run.

### Persistence map

| Storage key | Written by | Contents |
| --- | --- | --- |
| `irannegasht-language`, `-theme`, `-accent`, `-font-size` | `src/App.jsx` | Display preferences (read on load, applied to `<html>`/`<body>`). |
| `irannegasht-quiz-progress` | `src/pages/QuizPage.jsx` | Per-topic best scores, completed topics, attempt count. |
| `irannegasht-learn-progress`, `irannegasht-alphabet-learned`, `irannegasht-shahnameh-progress` | `js/` helpers and page modules | Learning-path ticks, alphabet letters, story paths. |
| `irannegasht-daily-answer`, `irannegasht-daily-streak` | `DailyChallenge.jsx` | Today's answer and streak. |
| `irannegasht-feedback:<page>[:<article>]` | `PageFeedback.jsx` | Optional local page feedback. |
| `irannegasht-visits` | `src/data/localStats.js` | Per-page local visit counts. |
| `irannegasht-profile`, `irannegasht-session`, `irannegasht-update-notes` | `src/data/localProfile.js` | Optional local profile (salt + PBKDF2-SHA-256 hash, 600,000 iterations), session flag, local subscription notes. |
| `irannegasht-install-dismissed` | `AppStatus.jsx` | Dismissed install chip. |
| `pars-*` legacy keys | read-only fallback in storage helpers | Migrated values from the pre-rename site. |

All storage reads tolerate missing, malformed, or legacy values and return a
usable default plus a failure flag where the UI should tell the visitor.

## 5. Bilingual and RTL support

- `App.jsx` persists `language` (`fa` default, `en`), sets
  `document.documentElement.lang` and `dir`, and passes `language` to every
  page. Persian uses `Intl` with `fa-IR` and the Persian calendar.
- Copy lives beside the component as `{ fa, en }` objects; there is no runtime
  translation download. The font is the self-hosted variable Vazirmatn, with
  `public/fonts/OFL.txt`.
- Head metadata is updated per route, including `og:locale`.

## 6. Error handling and validation layers

| Layer | Where | What the visitor sees |
| --- | --- | --- |
| Field validation | `src/lib/validation.js`, `GenericPage.jsx`, `AccountPage.jsx` | Inline Persian/English message beside the field, `aria-invalid`, `aria-describedby`, focus moved to the first invalid field. Form uses `noValidate`. |
| API failures | `src/lib/api.js` | Specific message for invalid, offline, timeout, rate-limited, server, or generic failure; success clears the form. |
| Rendering failure | `ErrorBoundary.jsx` | Bilingual fallback with Reload, Home, email contact, and copy-diagnostics buttons instead of a blank page. |
| Event/timer/promise errors | `src/appErrors.js` → `status.js` → `AppStatus.jsx` | Dismissible alert chip (`role="alert"`) from the shared error notices; technical detail only in the console. |
| Storage failure | storage helpers and page state | An inline note that this browser is blocking storage, with the page still usable. |
| Network/data load failure | Hafez catalog, search index | Honest error state with retry or static content; no fabricated data. |

## 7. Installable and offline (PWA)

- `public/manifest.webmanifest` defines name, short name, icons (192/512,
  maskable), theme colours, start URL, display `standalone`, and four
  shortcuts (Map, Quiz, Learning Paths, Today in History).
- `src/pwa.js` registers `sw.js` only in production builds and at the site root,
  captures `beforeinstallprompt`, listens for updates, and tells `AppStatus`
  when a new version is waiting. The worker does **not** force a reload; it
  waits for the visitor to accept (`skipWaiting`) and reload.
- `tools/generate-service-worker.js` precaches 145 files (HTML routes, JS/CSS
  chunks, font, captions, manifest, icons, small brand images — about 3 MB) in
  a versioned cache derived from the file list. Photographs, audio, video, and
  `downloads/` are excluded from precache; images are cached at runtime with a
  60-entry cap, and media requests bypass the worker so range requests work.
- Unseen routes or images while offline are covered by `offline.html`, which is
  bilingual and links to the home page.
- `public/_headers` supplies security headers and cache rules for hosts that
  read it (Netlify/Cloudflare Pages); GitHub Pages ignores it, which the
  privacy page states.

## 8. Backend boundary and data flow

`src/lib/api.js` reads `VITE_API_BASE` at build time. The production build sets
it to `same-origin`, so the contact form posts JSON to `/api/contact` and the
update-notes request form in My Iran Negasht posts to `/api/subscribe` on the
same domain; `server/run.py` serves both `dist/` and the API. With an empty
value, the site is purely static and the contact form opens a prepared
`mailto:` message (with a clickable fallback link on failure).

The server validates every field again using the same stable error codes as
`src/lib/validation.js`, stores rows in SQLite with `CHECK`/`UNIQUE`
constraints, applies per-hashed-IP rate limits (5 contact and 3 subscribe per
15 minutes), keeps only a salted/keyed hash of IP addresses, and exposes
`GET /api/health`. Full details, schema, and admin CLI are in
[`backend-contract.md`](backend-contract.md) and [`../server/README.md`](../server/README.md).

## 9. Performance and accessibility choices

- Lazy page chunks and split vendor chunks keep the initial payload small; the
  home page does not download the map, quiz, pattern studio, or search index.
- The search index (~300 kB) loads on first search focus only.
- Images are local WebP with width/height attributes and `loading="lazy"` where
  below the fold; videos do not preload before play and have captions.
- Base text size is 17 px with a user-controlled text-size slider; controls
  have 44 px targets, visible focus rings, skip link, semantic landmarks, and
  `prefers-reduced-motion` handling.
- Lighthouse audits recorded in `docs/verification.md` reached 100 for
  Accessibility, Best Practices, and SEO on the tested pages.

## 10. Deployment

The build output is `dist/`. For the full project, run `server/run.py` (Python 3
stdlib + SQLite) behind Nginx with HTTPS and systemd on the school VPS; complete
beginner instructions in Persian and English are in
[`../deploy/README.md`](../deploy/README.md). A purely static `dist/` also works
on any HTTPS static host; set `IRAN_NEGASHT_SITE_URL` before building if the
domain or path prefix differs from `https://irannegasht.ir`. Configure the host
to serve `404.html` for unknown paths, serve `sw.js` with
`Cache-Control: no-cache`, and, where supported, apply the headers in
`public/_headers`. See `INSTALL.md` for the step-by-step guide.
