# Verification notes

Last checked: 16 December 2026, against the production build in `dist/` served
with `npm run preview -- --port 4173`.

This page records what was actually checked, how it was checked, and what remains
outside the scope of a browser-only student project. It is evidence, not a claim
of formal certification.

## Automated checks

| Check | Command | Result |
| --- | --- | --- |
| Unit tests | `npm test` | 34 passed, 0 failed (10 test files) |
| Production build | `npm run build` | Completed; RSS, sitemap, captions, search index, downloads, and `dist/sw.js` regenerated |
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

## Validation, error handling, and API fallback

Checked in the browser against the production preview on 16 December 2026:

- **Contact form:** pressing the submit button on an empty form (Persian and English)
  showed three inline messages (“Name…”, “Email…”, “Message…”) linked with
  `aria-describedby`, marked the fields `aria-invalid="true"`, announced the summary
  with `role="alert"`, and moved focus to the name field. A partly filled form kept
  valid fields unmarked. The text area accepts 10–3,000 characters, the name 2–80.
- **Static fallback:** with no `VITE_API_BASE` set, a valid form opened a prepared
  `mailto:` link and displayed the honest note that the email app was opened and
  nothing was sent to a server. There is no fake success message.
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
- GitHub Pages does not apply `public/_headers`. Active security headers, real
  authentication, server-side subscriptions, and site-wide analytics remain
  deferred until a server is added.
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
npm run build
npm run preview -- --port 4173
```

Then open `http://localhost:4173/pages/instruments.html` and inspect the cards,
credits, related-instrument labels, and the dotar note. The audio credit table is
in [`docs/audio-credits.md`](audio-credits.md).

To repeat the offline check: open any page once, wait for the service worker to
finish installing, stop the preview server, and reload. `dist/sw.js` is generated
by the `postbuild` script; open it to see the exact precache list and version.
