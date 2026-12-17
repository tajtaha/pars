# Verification notes

Last checked: 17 December 2026, against the production build in `dist/` served
with the included Python server (`python server/run.py --port 8000`,
`http://127.0.0.1:8000/`); the earlier static sweep used
`npm run preview -- --port 4173`.

This page records what was actually checked, how it was checked, and what remains
outside the scope of a browser-only student project. It is evidence, not a claim
of formal certification.

## Full regression sweep (pre-server, 16 December 2026)

Run against the final static build before the server/database phase:

- `npm test` → 34 passed, 0 failed. `npm run build` → 45 HTML files in `dist/`;
  `dist/sw.js` regenerated with 145 precache files.
- **All pages, both languages:** 41 URLs (home, 38 routes, `offline.html`,
  `404.html`) × 2 languages (Persian RTL, English LTR) rendered an `<h1>` with the
  expected `lang`/`dir`, no broken loaded images, no horizontal overflow, and zero
  console errors.
- **Responsive sweep:** 41 pages in same-origin iframes at 360 px and 768 px
  (82 loads): all rendered and none overflowed horizontally. The earlier 320 px
  probe for key pages also passed.
- **Internal references:** 337 unique same-origin links and asset URLs collected
  from the rendered pages all returned HTTP 200 (HEAD checks).
- **Feeds and manifest:** `sitemap.xml` lists 73 URLs and `feed.xml` links 6 pages;
  every target exists in `dist/`. Manifest icons (192, 512, maskable 512, Apple
  touch 180) and the 1200×630 OG image exist with matching PNG dimensions; all 4
  shortcuts exist. The two alias routes (`haft-sin.html`, `pattern-studio.html`)
  intentionally declare the canonical URL of their main route and `noindex`.
- **Search:** `Hafiz` in the Persian interface returned 4 options (Hafez page,
  feature, place, topic); `تخت جمشید` in the English interface returned 5
  options; a nonsense query showed the empty message with 4 suggestion chips.
- **Contact form:** empty submit in Persian and English produced 3 inline errors
  with focus on the name field; a 5-character message produced the short-message
  error; a valid message produced the prepared `mailto:` link and the honest
  fallback note with no fake server success state.
- **Local profile:** creating a profile, signing out, signing back in with the
  correct passphrase, and deleting the profile and local data all worked; the
  stored key is `irannegasht-profile` and the delete action removes it.
- **Tools:** 11 instrument clips loaded with `readyState 4` and durations; the map
  rendered with Leaflet from the 191 bundled place records (213 marker elements on
  screen); the pattern studio rendered 41 vector elements across 20 SVGs; the name
  tool rendered its canvas and keyboard buttons; the daily challenge accepted an
  answer and showed feedback; recipe and news deep links (`?id=fesenjan`,
  `?id=persepolis-heritage`) showed their article headings; gallery images loaded
  without broken sources (lazy images beyond the viewport were not requested).
- **Service worker:** registration active and controlling the page after a visit;
  the new precache cache holds 145 entries (the previous cache remains until the
  visitor accepts the update chip, which is expected).
- **Lighthouse** on Home, Contact, Account, Learning Paths, Instruments, Map, and
  Updates: **100** accessibility, best practices, and SEO on each.
- **Packaging script:** dry run with Persian digits normalized the national code
  and produced `<code>.zip`; a ZIP contained `01_source` without `node_modules`/
  `dist` and `04_docs/docs/images` with the 8 screenshots; a run without
  `-AllowIncomplete` refused to package while items were missing (exit 1); a
  malformed national code was rejected (exit 2). Temporary test output was
  removed.

## Post-server verification (17 December 2026)

Run against the production build after adding the Python 3 standard-library
server, SQLite schema/seed/admin tools, same-origin API mode, and deployment
kit. The database was reset to the seeded demo state before testing
(`contact_messages = 1`, `subscribers = 1`, `rate_events = 0`).

### Live browser and SQLite checks

Performed in Chromium through the in-app browser against
`python server/run.py --port 8000` at `http://127.0.0.1:8000/`:

- **Contact validation and storage (Persian):** empty submit showed 3 inline
  field errors and focused the name field. A valid submission returned HTTP
  201 and the UI showed **«پیام شما در سرور ذخیره شد. سپاس!»**; direct SQLite
  inspection confirmed the stored rows in `contact_messages` (test rows ids 2–6
  added to the seeded id 1).
- **Contact rate limit:** after 5 accepted contact messages (5 stored rows and
  5 `rate_events`), the 6th POST returned HTTP 429 and no 6th message was
  stored. This was an intentional test of the 5-per-15-minute limit.
- **Subscription form on Account (Persian):** after creating a local profile,
  the server-backed subscription form appeared. A valid request
  (`subscriber.test@example.com`) returned HTTP 201 and showed **«درخواست عضویت
  ثبت شد و در انتظار تأیید است.»**. Repeating the same email returned HTTP 409
  and showed **«این ایمیل از پیش در فهرست درخواست‌های عضویت ثبت شده است.»**.
  An invalid address showed **«نشانی ایمیل معتبر نیست؛ نمونه:
  name@example.com»**. After fixing the missing error key, an empty submit
  showed **«نشانی ایمیل را بنویسید.»**, focused the field, and set
  `aria-invalid="true"`.
- **Server-aware FAQ and privacy pages:** `/pages/faq.html` and
  `/pages/privacy.html` in both Persian and English described that the contact
  form sends data to the Iran Negasht server/SQLite in server mode, that
  subscriptions are stored as pending with no automated newsletter yet, and
  that only a salted/keyed IP hash is kept. Root `/faq.html` and `/privacy.html`
  correctly served the built 404 page instead of a route.
- **Offline/error fallback:** the server was stopped while a valid contact form
  was filled with test values. Submitting then kept all three field values,
  showed the error status **«به سرور دسترسی نبود. می‌توانید همین پیام را با ایمیل
  بفرستید: ارسال همین پیام با ایمیل»** (`form-status is-error`), exposed a
  populated `mailto:tajprogram710@gmail.com?...` link containing the same
  name/email/message, showed no inline field errors, and returned the submit
  button to enabled **«ارسال پیام»**. No fake success message appeared.
- **Clean reset:** after stopping the server, `python server/seed.py --reset`
  restored `contact_messages = 1`, `subscribers = 1`, `rate_events = 0`; all
  test rows were removed before packaging.

### Packaging draft check (17 December 2026)

- `powershell -ExecutionPolicy Bypass -File tools/package-submission.ps1
  -NationalCode 0012345678 -AllowIncomplete` ran the 34 frontend tests and 28
  backend tests, rebuilt `dist/` (45 HTML files; `sw.js` with 145 precache
  files, version `a1891e7907a5`), and reported the 3 missing student items
  (Form 1, film, certificate) while creating the draft ZIP.
- Draft output: `submission/0012345678.zip` (136.1 MB draft, 787 entries).
  Top-level entries were `01_source/`, `02_built-site/`, `03_database/`,
  `04_docs/`, and `README-for-judges.txt`; `00_form1/`, `05_film/`, and
  `06_certificate/` were correctly absent because those items were not supplied.
- `README-for-judges.txt` listed the contents, the supplied database/server
  item, the 3 missing student items, build mode (`VITE_API_BASE=same-origin`),
  backend/deploy commands, and test counts.
- `01_source/` contained `package.json`, `server/`, `deploy/`, and
  `.env.production`, and excluded `.git`, `node_modules`, `dist`, `submission`,
  `.env`, `.ip_salt`, `__pycache__`, `*.pyc`, `*.db-wal`/`*.db-shm`,
  `StillMissing.txt`, and the unused raw brand exploration PNGs.
- `03_database/` contained the Python server, schema, seed/admin scripts, and
  `data/irannegasht.db`; the packaged database had exactly the clean demo rows
  (`contact_messages = 1`, `subscribers = 1`, `rate_events = 0`).
- `04_docs/` contained `INSTALL.md`, `README.md`, `THIRD-PARTY.md`, `docs/`
  (including all 8 `docs/images` screenshots) and `deploy/README.md`.
- The temporary `submission/` folder was removed after inspecting the draft so
  only the source of truth remains in the working tree.

## Automated checks

| Check | Command | Result |
| --- | --- | --- |
| Unit tests | `npm test` | 34 passed, 0 failed (10 test files) |
| Backend tests | `python -m unittest discover -s server/tests -q` | 28 passed (`Ran 28 tests ... OK`) |
| Production build | `npm run build` | Completed; RSS, sitemap, captions, search index, downloads, and `dist/sw.js` (145 files) regenerated |
| Instrument audio files | `ffprobe` + browser `loadedmetadata` | All 11 files report a duration under `ffprobe`; the ney clip was forced to decode in the browser (`readyState 4`) |
| Learning paths | `js/learningpaths.test.js` | Every path step resolves to a registered page; ids are unique; both languages are complete |
| Learning progress | `js/learningprogress.test.js` | Toggle, counts, badges, reset, and damaged-storage fallback |
| Daily challenge | `js/daily.test.js` | The question is stable per date, rotates across the bank, and options are a full permutation |
| Search folding | `js/search.test.js` | Persian and Arabic letter forms unify, diacritics and apostrophes fold, spelling variants share one token, and a Persian query reaches an English entry |
| Offline precache | `js/serviceworker.test.js` | Pages, code, the font, and small images are precached; photographs, audio, video, and downloads are excluded; the worker waits to activate |
| Form validation | `js/validation.test.js` | Name, email, and message bounds, whitespace trimming, normalized email, stable error codes, and bilingual message keys |

The thirty-four unit tests cover Jalali conversion round-trips and invalid dates, ceremony
dates and all-day calendar entries, poet-quiz weighting, deterministic tie-breaking,
reachability of every poet through at least one answer path, PBKDF2 profile creation,
legacy salted SHA-256 profile upgrade, local audio files and their credits, the
dotar's no-recording note, learning-path targets and copy, local learning progress,
the deterministic daily question, search spelling variants, form validation rules,
and the service-worker precache rules.

The 28 backend tests in `server/tests/test_api.py` cover health and security
headers, contact success/storage/normalisation, shared validation error codes and
locale fallback, unknown-field rejection, body size and content-type limits,
subscriptions and duplicates, rate limiting with `Retry-After`, static files and
404s, `Range`/`HEAD`, method/unknown-route handling, admin helpers, CORS, the seed
script reset/idempotency, and environment configuration.

## Validation, error handling, and API modes

The pre-server static browser checks on 16 December covered the same validation
and error UI with no `VITE_API_BASE`; server-mode checks are recorded in the
17 December section above:

- **Contact form:** pressing the submit button on an empty form (Persian and English)
  showed three inline messages (“Name…”, “Email…”, “Message…”) linked with
  `aria-describedby`, marked the fields `aria-invalid="true"`, announced the summary
  with `role="alert"`, and moved focus to the name field. A partly filled form kept
  valid fields unmarked. The text area accepts 10–3,000 characters, the name 2–80.
- **Static fallback:** with no `VITE_API_BASE` set, a valid form opened a prepared
  `mailto:` link and displayed the honest note that the email app was opened and
  nothing was sent to a server. The production build (`.env.production`) instead
  posts JSON to same-origin `/api/contact` and `/api/subscribe`.
- **Profile form:** empty/invalid local-profile fields show inline bilingual messages
  and focus moves to the first invalid field. The existing PBKDF2 profile flows were
  rechecked.
- **Render errors:** a temporary crashing component was wrapped by `ErrorBoundary`;
  the bilingual fallback appeared with Reload, Home, and email actions (the temporary
  crash was removed afterwards).
- **Global errors:** `Promise.reject(new Error("demo"))` in the console produced the
  dismissible bilingual status notice; the same happens for uncaught `error` events.
- **Offline/update statuses:** the saved-pages notice appeared after the service
  worker activated, the update chip appeared when a new worker was waiting and only
  reloaded after the visitor accepted it, and the offline page rendered correctly in
  both languages.
- **Code comments:** every source file now starts with a header comment (enforced by
  the file-header pass); the core modules (`search.js`, `App.jsx`, validation/API,
  map, quiz, pattern studio, local profile, etc.) carry section comments explaining
  the non-obvious parts. Documentation: `docs/code-style.md`, `docs/code-tour.md`.

## Lighthouse

Run in the in-app Chromium browser against the production preview. Scores are for
the categories the browser tool reports; this is not a performance benchmark.

| Page | Accessibility | Best practices | SEO |
| --- | --- | --- | --- |
| Home | 100 | 100 | 100 |
| Contact (after validation pass) | 100 | 100 | 100 |
| Instruments (Persian, after the audio change) | 100 | 100 | 100 |
| Learning Paths | 100 | 100 | 100 |
| Map | 100 | 100 | 100 |
| Quiz | 100 | 100 | 100 |
| Credits | 100 | 100 | 100 |
| Account | 100 | 100 | 100 |
| Privacy | 100 | 100 | 100 |
| Updates | 100 | 100 | 100 |

The first Instruments audit scored 96 for accessibility because two short image-credit
links were under 24 CSS pixels tall. The links were given a 24-pixel inline-flex hit
area, the build was repeated, and the audit then returned 100. The first Learning Paths
audit scored 97 because the progress bar had no accessible name; it was labelled and
the page returned 100.

## Search variants

Checked in the header search on Learning Paths with the English interface:

- `Hafiz` returned *Fal-e Hafez*, the Hafez feature, the Tomb of Hafez, and the
  ghazal topic, even though the site spells the name "Hafez".
- `تخت جمشید` (Persian) returned the Persepolis entries; `Esfahan` returned the
  Isfahan entries; `Sizdah Bedar` and `شاهنامه` each reached the expected pages.
- A nonsense query showed the empty message and four suggestion chips; clicking
  `Hafez` replaced the query and returned the Hafez results.

The folding lives in `js/search.js`. It is applied to both the query and the indexed
text, so the variants meet in the middle. `js/search.test.js` also proves that no
spelling is mapped to two different canonical tokens.

## Offline and installation

- `npm run build` now ends with `tools/generate-service-worker.js`, which writes
  `dist/sw.js` with a cache name derived from the precache list plus a schema marker.
  The list holds 145 files — every HTML route, the JavaScript and CSS chunks, the
  variable font, captions, the manifest, and small brand images (about 3.0 MB).
  Photographs, audio, video, and the downloads folder are excluded.
- The worker is registered only in the production build and at the site root, so
  `pages/*.html` sit inside its scope. Media requests bypass it so range requests
  keep working, and images are cached as they are viewed with a 60-entry cap.
- **Offline test:** after one online visit, the preview server was stopped. Home,
  Learning Paths, Instruments, Map, and Quiz each reloaded with the React interface
  intact (127, 101, 105, 273, and 65 interactive elements), and a URL that was never
  cached showed the bilingual `offline.html` fallback.
- The status chip was exercised by forcing the `offline` event: it appeared with
  the saved-pages message and disappeared on `online`.
- A newly installed worker waits instead of taking over an open tab. The update chip
  sends `SKIP_WAITING` and reloads when the visitor accepts it.
- Manifest: `standalone`, `start_url`, four shortcuts, and the 192, 512, and maskable
  icons all returned 200 with `image/png`. The install chip appears only when the
  browser fires `beforeinstallprompt`; the browser decides when a visitor is eligible.

## Browser and interaction checks

- **Languages and direction:** Persian renders with `lang="fa"` and `dir="rtl"`;
  English renders with `lang="en"` and `dir="ltr"`. The instrument audio summary and
  related-instrument labels were checked in both languages.
- **Audio:** the player controls and credit lines render for 11 instruments. The ney
  clip was forced to load and reported `readyState 4` with a duration of 25.8 s.
  Every file was also probed with FFmpeg. The dotar card displays a specific note
  explaining why no recording is offered.
- **Related-instrument labels:** the tanbur, sorna, and dayereh cards show a visible
  “Related instrument” line naming the actual instrument and tradition. Three labels
  were confirmed in Persian and English.
- **Local profile:** create, sign out, wrong-passphrase rejection, correct sign-in,
  update, export, and deletion were exercised in the browser. PBKDF2 creation and
  automatic upgrade of a legacy salted SHA-256 profile are also covered by
  `js/localprofile.test.js`.
- **Other flows:** light/dark theme, accent palette, text size, gallery filters,
  archive year/type filters, feedback `mailto:` link, citation anchors, Shahnameh
  deep links, and map deep links were exercised in earlier passes of this project.
- **Learning paths:** ticking a step updated the count, the meter, and the badge
  (“First steps” at 1 of 17), wrote the expected key to local storage, and survived
  a hard reload with the checkbox still checked. Resetting clears the same key.
- **Daily challenge:** on 15 December 2026 the page served the Sasanian/Taq Kasra
  question. Choosing the correct option showed the explanation and streak (“1 day
  in a row”), stored only the date/choice/streak keys, and disabled the options
  after a reload.
- **Reading pass:** the base font rose from 16 to 17 pixels. A second sweep of
  sixteen pages found the smallest rendered text at 12 pixels (map country labels
  and map pin numbers); captions and credits now start at 13.3 pixels, and body
  text computes at 17 pixels. No page has horizontal overflow at 1366 pixels.
- **Console:** the Instruments page produced no console errors during loading,
  language switching, or audio metadata loading. The Learning Paths page produced
  no console errors while ticking steps or reloading. A sweep of all 38 HTML
  routes (Persian and English, map, quiz, gallery, archive, credits, updates)
  found no console errors and no horizontal overflow at desktop width. The same
  pages were rechecked after the search and offline pass, together with the
  static `offline.html`, with no console errors.
- **Narrow screens:** an iframe probe loaded Home and Learning Paths at 320, 360,
  390, 440, 470, 560, and 760 CSS pixels. None reported horizontal overflow and the
  header stayed between 112 and 123 pixels tall. Below 560 pixels the decorative
  tagline is hidden; below 460 pixels the print and accent buttons leave the header
  (print remains in the browser menu), which keeps the brand and the four remaining
  controls on one row.

## Limits and honest gaps

- Testing was performed in Chromium through the OpenCode browser. No physical
  iOS, Safari, Firefox, or Android device was available for this pass.
- Keyboard focus order and visible focus styles were checked, but no full
  screen-reader session (NVDA, JAWS, or VoiceOver) was recorded.
- Lighthouse does not measure real-device performance, and the audio files are
  checked for decoding and duration rather than judged for subjective quality.
- No verified dotar recording was found. The site states this instead of using an
  unlicensed or mislabelled file.
- The ney-anban excerpt is CC BY-NC-SA 3.0. It is suitable for this non-commercial
  student site but must be replaced if the site becomes commercial.
- The live domain is not configured yet: DNS, VPS, Nginx, and HTTPS deployment on
  `irannegasht.ir` / `193.242.125.230` must be performed by the school server owner
  using `deploy/README.md`. This verification was run locally on
  `http://127.0.0.1:8000/`.
- Active security headers are applied by the included Python server and the Nginx
  configs in `deploy/`. Static-only hosting does not automatically apply
  `public/_headers`; choose a host that honors them or use the included server.
- No automated newsletter sender, double opt-in, unsubscribe flow, or web admin
  panel exists yet. Subscriptions are stored as `pending` and managed through the
  command-line `server/admin.py`; contact messages also have no automatic email
  notification.
- Offline support needs one online visit first, and media is not downloaded with
  the app: a clip or photograph plays offline only after it has been opened once.
  Service workers also require HTTPS or `localhost`, so the feature activates on
  the real domain and in the preview, not over plain HTTP on a LAN address.
- The install prompt is the browser's decision. Chromium desktop and Android show
  the chip; iOS Safari installs through Share → Add to Home Screen and does not
  fire `beforeinstallprompt`, which the site does not try to work around.

## Reproduce

```powershell
npm install
npm test
python -m unittest discover -s server/tests -v
npm run build
python server/seed.py --reset
python server/run.py --port 8000
```

Then open `http://127.0.0.1:8000/pages/instruments.html` and inspect the cards,
credits, related-instrument labels, and the dotar note. The audio credit table is
in [`docs/audio-credits.md`](audio-credits.md). To inspect stored test data run
`python server/admin.py list-messages` or `list-subscribers`; reset with
`python server/seed.py --reset`.

For a static-only preview (contact falls back to `mailto:`), build with an empty
`VITE_API_BASE` in `.env.local` and run `npm run preview -- --port 4173`.

To repeat the offline check: open any page once, wait for the service worker to
finish installing, stop the server, and reload (or submit the contact form to see
the preserved values and `mailto:` fallback). `dist/sw.js` is generated by the
`postbuild` script; open it to see the exact precache list and version. To repeat
the packaging draft check, run `tools/package-submission.ps1` with
`-AllowIncomplete` and remove `submission/` afterwards.
