# Three-minute demonstration

Rehearse this once with the production preview running. The aim is not to show
every page; it is to show one coherent idea — **a sourced, bilingual atlas that
teaches by doing** — and to leave time for questions.

Set up: `npm run preview -- --port 4173`, then open
`http://localhost:4173/` in a clean window at desktop width. Keep a second tab on
`pages/paths.html`.

## 0:00–0:25 — Identity

- Home. Point at the emblem, the name **Iran Negasht / ایران نگاشت**, and the
  tagline “Iran, a land of a thousand stories”.
- Change the language with the globe button. Everything, including the date and
  direction, flips. Change it back.

One sentence: “One site, two languages, and every claim traceable to a source.”

## 0:25–1:10 — The atlas

- Scroll into the era timeline: “2,500 years in seven stops.”
- Open **Map of Iran** from the nav, click one place, and show the source link on
  its record. Return with the browser back button.
- Open **Instrument Explorer**. Play the ney clip, then show the credit line, the
  “related instrument” label, and the dotar note that explains why it has no
  recording.

One sentence: “When we did not have a verified recording, we said so.”

## 1:10–2:10 — Learning by doing

- Open **Learning Paths** (Learn & Create → Learning Paths).
- Read one goal aloud, for example “From the alphabet to writing a name.”
- Tick the first step, follow **Alphabet**, try two letters, come back — the bar
  has moved and the badge has changed.
- Return to Home and answer the **Daily challenge**. The explanation appears
  immediately; the streak is kept on this device only.

One sentence: “Context, then a tool, then a check — with no account and no data
leaving the browser.”

## 2:10–2:45 — Craft and rigour

- Open **Credits & References**: creator, licence, and source for every image,
  video, and recording.
- Show the print button on any article page.
- If the browser offered the install chip in a previous visit, stop the preview
  server and reload: the page and the map still open. This is the one moment that
  proves the offline claim rather than describing it. If it was not prepared,
  mention it and show `offline.html` instead.
- Mention the build and tests: “Thirty-four unit tests cover the calendar, quizzes,
  audio credits, learning progress, profile hashing, search spelling variants, form
  validation, and the offline precache; the build regenerates the RSS feed, sitemap,
  captions, search index, downloads, and the service worker.”

## 2:45–3:00 — Close

“Iran Negasht is a student project: readable at 17 pixels, keyboard-friendly,
100 on Lighthouse accessibility, and honest about what still needs a server —
comments, a real newsletter, and active security headers.”

## Short version (45 seconds)

Home → globe button → Instrument Explorer (play ney, show credit) → Learning
Paths (tick one step) → Credits. End on the tagline.

## Likely questions

**“Is the content accurate?”** Every feature links to its source; the credits page
lists 100+ items. The project states where a gap exists instead of filling it.

**“Why no comments or newsletter?”** They need a server. The contact form
validates in the browser (inline messages, focus on the first error) and then opens
the visitor's mail app with a prepared message; the feedback form saves locally.
Both are labelled as such. The server contract and a ready client are in
`docs/backend-contract.md` and `src/lib/api.js`.

**“What happens to my data?”** Nothing leaves the browser. Preferences, quiz
scores, path progress, and the optional local profile live in local storage; the
passphrase is hashed with PBKDF2-SHA-256 and never sent.

**“Does it work on a phone?”** The layout is responsive and was checked at 360 px
in Chromium; the verification document records that physical iOS/Safari testing
was not available for this pass.

**“Does it work offline?”** Yes, after one visit: pages, the font, captions, and the
bundled map are precached, and the service worker is generated from the finished
build. Photographs, audio, and video are cached only once opened, because they are
far larger than the rest of the site.
