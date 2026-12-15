# Verification notes

Last checked: 15 December 2026, against the production build in `dist/` served
with `npm run preview -- --port 4173`.

This page records what was actually checked, how it was checked, and what remains
outside the scope of a browser-only student project. It is evidence, not a claim
of formal certification.

## Automated checks

| Check | Command | Result |
| --- | --- | --- |
| Unit tests | `npm test` | 19 passed, 0 failed |
| Production build | `npm run build` | Completed; RSS, sitemap, captions, search index, and downloads regenerated |
| Instrument audio files | `ffprobe` + browser `loadedmetadata` | All 11 files report a duration under `ffprobe`; the ney clip was forced to decode in the browser (`readyState 4`) |
| Learning paths | `js/learningpaths.test.js` | Every path step resolves to a registered page; ids are unique; both languages are complete |
| Learning progress | `js/learningprogress.test.js` | Toggle, counts, badges, reset, and damaged-storage fallback |
| Daily challenge | `js/daily.test.js` | The question is stable per date, rotates across the bank, and options are a full permutation |

The nineteen unit tests cover Jalali conversion round-trips and invalid dates, ceremony
dates and all-day calendar entries, poet-quiz weighting, deterministic tie-breaking,
reachability of every poet through at least one answer path, PBKDF2 profile creation,
legacy salted SHA-256 profile upgrade, local audio files and their credits, the
dotar's no-recording note, learning-path targets and copy, local learning progress,
and the deterministic daily question.

## Lighthouse

Run in the in-app Chromium browser against the production preview. Scores are for
the categories the browser tool reports; this is not a performance benchmark.

| Page | Accessibility | Best practices | SEO |
| --- | --- | --- | --- |
| Home | 100 | 100 | 100 |
| Instruments (Persian, after the audio change) | 100 | 100 | 100 |
| Learning Paths | 100 | 100 | 100 |
| Account | 100 | 100 | 100 |
| Privacy | 100 | 100 | 100 |
| Updates | 100 | 100 | 100 |

The first Instruments audit scored 96 for accessibility because two short image-credit
links were under 24 CSS pixels tall. The links were given a 24-pixel inline-flex hit
area, the build was repeated, and the audit then returned 100. The first Learning Paths
audit scored 97 because the progress bar had no accessible name; it was labelled and
the page returned 100.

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
  no console errors while ticking steps or reloading. A sweep of 32 registered
  pages (Persian and English routes, map, quiz, gallery, archive, credits) found
  no console errors and no horizontal overflow at desktop width.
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
