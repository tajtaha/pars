# Judges' map: where each score lives

This sheet is for examiners and for anyone reviewing the project against the
competition rubric (20 rows, 92 points). It points at the exact page and control
for each row, so nothing has to be taken on trust.

Start here: **`https://irannegasht.ir/`** — the header has search, language, text
size, accent, theme, print, and account controls on every page.

| # | Rubric row | Pts | Where to look | What to try |
| --- | --- | --- | --- | --- |
| 1 | Site identity | 8 | Home, About (`pages/about.html`), footer, page source | Name, emblem, tagline, domain in canonical/Open Graph tags, project goals and audience on About |
| 2 | Features | 8 | Header; `pages/gallery.html`, `ceremonies.html`, `today.html`, `downloads.html`, `sitemap.html` | Search a word (try `Hafiz`, `تخت جمشید`, or `Esfahan` for spelling variants), switch FA/EN, change text size and accent, print a page, install the app from the address bar, open the calendar feed |
| 3 | Navigation | 5 | Nav bar (five groups), breadcrumbs, footer columns | Open every group; use the sitemap page; follow a deep link such as `pages/shahnameh.html` |
| 4 | Implementation | 3 | Repository `src/`, `js/`, `css/`, `tools/` | React + Vite, hand-written components, generated RSS/sitemap/search index; no page builder |
| 5 | Multimedia | 3 | `pages/instruments.html`, `pages/culture.html`, home video gallery | Play a clip, read its credit, open the captions, resize for WebP photos |
| 6 | Interactivity | 6 | Home, `pages/contact.html`, `pages/faq.html`, page feedback, `pages/instruments.html`, `pages/archive.html` | Answer the daily challenge, open a prepared email, save local feedback, filter instruments, play the instrument game, tick a learning-path step |
| 7 | Art and psychology | 2 | Home hero, seasonal greeting, accent palettes | Compare the four accents and light/dark themes |
| 8 | UI/UX | 7 | Every page at 360 px, 768 px, and desktop | Responsive layout, visible focus rings, 44 px controls, skip link, 100 Lighthouse accessibility |
| 9 | E-services | 3 | `pages/downloads.html` | Download a video, map data, a printable collection, the calendar, or the RSS feed |
| 10 | Credibility | 4 | `pages/privacy.html`, `pages/credits.html`, `docs/verification.md` | Check the privacy statement, the PBKDF2 note, the credit list, and the author/contact details |
| 11 | Updates | 2 | `pages/updates.html`, `pages/archive.html`, `feed.xml` | Every visible change has a date; the archive is searchable and filterable |
| 12 | Content level | 3 | `pages/paths.html` | Each path states audience, time, goal, and a final check |
| 13 | Content structure | 8 | Home, `pages/culture.html`, `pages/poetry.html`, `pages/instruments.html` | Text, audio, captioned video, animation, and interactive tools inside a consistent page structure |
| 14 | Writing | 4 | Any culture or news page | Short paragraphs, plain headings, bilingual copy, image alt text |
| 15 | Content quality | 3 | `pages/news.html`, `pages/news-article.html?id=persepolis-heritage` | Sourced features; claims that lack a source are absent, and the dotar card says so |
| 16 | References | 3 | `pages/credits.html`, `docs/audio-credits.md` | 100+ entries with creator, licence, and source link; in-text source links |
| 17 | Values | 2 | Culture, festivals, Shahnameh pages | Respectful, non-political framing of living traditions |
| 18 | News | 3 | `pages/news.html`, `feed.xml`, `pages/today.html`, `pages/ceremonies.html` | Dated features, RSS, daily history, and ceremony countdowns |
| 19 | Standards | 5 | Page source; `npm test`; `npm run build` | Semantic landmarks, meta/OG/JSON-LD, sitemap, robots, generated captions, installable manifest, offline service worker, tests |
| 20 | Educational message | 10 | `pages/paths.html` → any path | Read the goal, follow the ordered steps, finish the check; return and tick the steps |

## The teaching method in one line

Each path runs **context → tool → check**: read a sourced page, use the matching
interactive tool, then answer a question in your own words. Progress is stored in
the browser only, so a classroom can use one device without accounts.

## Deliberate limits

- The contact form and update-notes request form are connected to the project's
  Python/SQLite server (see `server/` and `docs/backend-contract.md`). There is
  no automated newsletter or double opt-in email service yet: subscriptions are
  stored as `pending` until the team confirms or removes them by email.
- The production server (`server/run.py`) sends security headers and Nginx adds
  HTTPS/HSTS at the domain. A purely static `dist/` deployment still relies on
  the host reading `public/_headers`; GitHub Pages ignores it.
- One instrument (dotar) has no verified recording. The card explains the gap
  instead of using a mislabelled file.
- Every photograph and recording is credited with its licence and source. Where a
  related instrument is used, the card names the actual instrument.
- Offline mode precaches pages, code, and the font, not the gallery or the
  recordings. Media opened before going offline stays available; the rest needs a
  connection. Public comments, online accounts, and leaderboards are not
  claimed; the optional profile stays device-local.

## Reproduce the checks

```powershell
npm install
npm test          # 34 frontend unit tests
npm run build     # regenerates feeds, captions, search index, downloads, and dist/sw.js
python server/seed.py --reset
python server/run.py --port 8000   # full site + API + SQLite on http://127.0.0.1:8000/
```

Backend tests can be run separately with:

```powershell
python -m unittest discover -s server/tests -q   # 28 backend tests
```

For a static-only preview (contact falls back to `mailto:`), build with an empty
`VITE_API_BASE` and run `npm run preview -- --port 4173`.

Then open `http://127.0.0.1:8000/pages/paths.html` and
`http://127.0.0.1:8000/pages/credits.html` (or the preview URLs in static mode).
The full evidence log is in [`verification.md`](verification.md).

## New 100-point rubric: where each submission item lives

The rows above map the site's features. The 9th Competition's 100-point judging
sheet (Documentation 9, Idea 16, Visual 30, Coding/data 30, Interview 15; 70
points needed to advance) is addressed by these files:

| Rubric item | Points | Deliverable in the repository |
| --- | --- | --- |
| 1. Database + entity relationship, seed script, and use in the project | 10 | **Implemented:** Python 3 stdlib server + SQLite in `server/` (`app.py`, `db.py`, `schema.sql`, `seed.py`, `admin.py`, `data/irannegasht.db`, 28 tests). Schema (`contact_messages`, `subscribers`, `rate_events`, `CHECK`/`UNIQUE`, indexes), endpoints, and admin CLI: [`backend-contract.md`](backend-contract.md) and [`../server/README.md`](../server/README.md); forms wired in `GenericPage.jsx` and `AccountPage.jsx` |
| 2. Error handling and validation | 10 | `src/lib/validation.js`, `server/validation.py` (same error codes), `js/validation.test.js`, `server/tests/test_api.py`, `src/lib/api.js`, `src/pages/GenericPage.jsx`, `src/pages/AccountPage.jsx`, `src/components/ErrorBoundary.jsx`, `src/appErrors.js`, `src/status.js`, `src/components/AppStatus.jsx`; evidence below and in [`verification.md`](verification.md) |
| 3. Code comments and readability | 5 | Header comment in every source file; section comments in core logic; [`code-style.md`](code-style.md); [`code-tour.md`](code-tour.md) |
| 4. Idea and creativity | 16 | Home, `pages/paths.html`, `pages/map.html`, `pages/instruments.html`, `pages/pattern-studio.html`; About page |
| 5. Visual design, UI/UX, responsiveness, readability | 30 | Live site at 360 px / tablet / desktop, 17 px base text, four accents, light/dark themes, print; screenshots in `docs/images/`; Lighthouse 100s |
| 6. Coding, architecture, multimedia, references, originality | 30 | React + Vite multi-page source with lazy routes and vendor chunks; Python stdlib + SQLite backend; 34 frontend unit tests + 28 backend tests; `THIRD-PARTY.md`; `pages/credits.html`; [`architecture.md`](architecture.md), [`backend-contract.md`](backend-contract.md) |
| 7. Future development and commercialisation plan | 5 | [`future-plan.md`](future-plan.md) (Persian; licence-aware) |
| 8. Documentation package and installation guide | 4 | [`INSTALL.md`](../INSTALL.md) with 8 real screenshots, [`../deploy/README.md`](../deploy/README.md), [`packaging.md`](packaging.md), [`form-1.md`](form-1.md), `THIRD-PARTY.md`, `README.md`, `tools/package-submission.ps1` |
| 9. Film and defence | 5+15 | [`video-script.md`](video-script.md) (timed script, 720p/25 fps encode, ffprobe checks), [`defense.md`](defense.md) (Q&A and rehearsal) |
| AI usage disclosure | — | [`ai-usage.md`](ai-usage.md) (Persian; honest report with placeholders for tools only the team used) |

### Error handling and validation evidence (new in this pass)

- **Shared rules:** name 2–80 chars, email ≤254 with pattern check, message
  10–3000 chars; validators return stable codes (`name-too-short`,
  `email-invalid`, `message-too-long`, …) rather than sentences. `js/validation.test.js`
  adds 4 tests to the suite (30 → 34).
- **Contact form:** `noValidate`; submitting empty or partly filled shows three
  inline Persian/English messages, sets `aria-invalid` and `aria-describedby`,
  moves focus to the first invalid field, and announces the error summary via
  `role="alert"`. The same form prepares a `mailto:` message when no API is set.
- **Local profile:** account errors appear inline beside the field in both
  languages and focus moves to the field.
- **API client and live server:** 12-second timeout via `AbortController`;
  HTTP statuses map to codes (`invalid`, `duplicate`, `rate-limited`,
  `server`, `offline`, `timeout`, `unknown`), and all are shown as tailored
  messages, never raw exceptions. Server mode uses `VITE_API_BASE=same-origin`;
  `server/tests/test_api.py` (28 tests) covers every validation code, storage
  round-trips, duplicate `409`, rate-limit `429` with `Retry-After`, body and
  content-type limits, CORS allowlist, headers, static 404/Range/HEAD, seed and
  config. See [`verification.md`](verification.md) for the live browser pass.
- **Render errors:** `ErrorBoundary` catches rendering/loading failures and shows
  a bilingual fallback with reload, home, email, and copy-details actions.
- **Uncaught errors:** global `error` and `unhandledrejection` listeners publish
  a bilingual dismissible notice in `AppStatus` (`role="alert"`). Verified in the
  browser by forcing an unhandled rejection; also verified with a temporary
  crashing component (hook reverted after the test).
- **Backend implementation:** `server/` (Python 3 standard library + SQLite):
  `run.py`, `app.py`, `db.py`, `validation.py`, `schema.sql`, `seed.py`,
  `admin.py`, `config.example.env`, `data/irannegasht.db`, `tests/test_api.py`,
  and `README.md`. `docs/backend-contract.md` documents the endpoints, payloads,
  error codes and status mapping, schema with constraints, seed script, admin
  CLI, and deployment. `deploy/` contains Nginx configs, systemd unit, and
  Persian/English beginner instructions. `.env.production` sets
  `VITE_API_BASE=same-origin`; `.env.example` documents the modes.
