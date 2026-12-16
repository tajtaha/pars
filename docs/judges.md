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

- Comments and a real newsletter need a server, so they are not claimed. The
  contact form opens the visitor's mail app, and the feedback form saves locally.
- Security headers only take effect once the site is hosted behind a server that
  reads `public/_headers`; GitHub Pages does not. The privacy page states this.
- One instrument (dotar) has no verified recording. The card explains the gap
  instead of using a mislabelled file.
- Every photograph and recording is credited with its licence and source. Where a
  related instrument is used, the card names the actual instrument.
- Offline mode precaches pages, code, and the font, not the gallery or the
  recordings. Media opened before going offline stays available; the rest needs a
  connection. Comments, accounts, and leaderboards are not claimed because they
  would need the server.

## Reproduce the checks

```powershell
npm install
npm test          # 30 unit tests
npm run build     # regenerates feeds, captions, search index, downloads, and dist/sw.js
npm run preview -- --port 4173
```

Then open `http://localhost:4173/pages/paths.html` and
`http://localhost:4173/pages/credits.html`. The full evidence log is in
[`verification.md`](verification.md).
