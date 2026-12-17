# Three-minute demonstration

Rehearse this once with the production build served by the project server. The
aim is not to show every page; it is to show one coherent idea — **a sourced,
bilingual atlas that teaches by doing** — and to leave time for questions.

Set up: from the project root run `python server/seed.py --reset`, then
`python server/run.py --port 8000`, and open `http://127.0.0.1:8000/` in a clean
window at desktop width. Keep a second tab on `pages/paths.html`, and keep one
terminal ready for `python server/admin.py list-messages` and
`list-subscribers`. The static fallback can be demonstrated separately with
`npm run preview -- --port 4173` after building with an empty `VITE_API_BASE`.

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

One sentence: “Context, then a tool, then a check — and learning progress stays
in this browser.”

## 2:10–2:45 — Craft and rigour

- Open **Credits & References**: creator, licence, and source for every image,
  video, and recording. Show the print button on any article page.
- Open **Contact**. Press submit on the empty form to show the three inline
  errors and focus on the first field, then fill it and send it. The success
  message says it was stored on the server; switch to the terminal and run
  `python server/admin.py list-messages` to show the SQLite row. (Optional
  honesty check: stop the server and submit again — the typed text stays and a
  `mailto:` fallback appears instead of a fake success message.)
- On **Account**, enter an email in the subscription box and show the “pending
  approval” message, then show `python server/admin.py list-subscribers`. Note
  that there is no automated newsletter or double opt-in yet.
- Mention the offline state if the service worker has already been installed:
  stop the server and reload a previously visited page, or show `offline.html`
  for a route that was never cached.
- Mention the tests: “Thirty-four frontend unit tests cover the calendar, quizzes,
  audio credits, learning progress, profile hashing, search spelling variants,
  form validation, and offline precache; twenty-eight backend tests cover the
  shared validation, SQLite schema/seed, API routes, error shapes, body limits,
  and rate limits. The build regenerates the RSS feed, sitemap, captions, search
  index, downloads, and service worker.”

## 2:45–3:00 — Close

“Iran Negasht is a student project: readable at 17 pixels, keyboard-friendly,
100 on Lighthouse accessibility, and honest about its boundaries. The Python +
SQLite server is implemented and tested in `server/`; deploying it on the school
VPS with DNS and HTTPS is the next step, and automated newsletter email and a web
moderation panel are still future work.”

## Short version (45 seconds)

Home → globe button → Instrument Explorer (play ney, show credit) → Learning
Paths (tick one step) → Contact (show validation or server-backed success) →
Credits. End on the tagline.

## Likely questions

**“Is the content accurate?”** Every feature links to its source; the credits page
lists 100+ items. The project states where a gap exists instead of filling it.

**“Do you have a server and database?”** Yes in this version: `server/` runs on
Python 3's standard library with SQLite, serves the built site, and provides
`/api/contact`, `/api/subscribe`, and `/api/health`. The production build uses
same-origin API calls. The school server owner still has to place it on the VPS
and configure DNS/HTTPS; until then, `127.0.0.1:8000` is the local demonstration.
A static-only build with an empty `VITE_API_BASE` keeps the browser validation
and the honest `mailto:` fallback.

**“Why no automated newsletter?”** Subscriptions are stored with status
`pending`; there is no double opt-in or email sender yet, so the site does not
claim that anyone was subscribed to a newsletter. The admin CLI can list and
export rows. Double opt-in and unsubscribe links are in the future plan.

**“What happens to my data?”** Preferences, quiz scores, path progress, and the
optional local profile stay in browser `localStorage`; the passphrase is hashed
with PBKDF2-SHA-256 and never sent. Only data a visitor explicitly submits in the
contact or subscription form goes to SQLite on the server. The server stores a
keyed/salted hash of the IP for rate limiting, not the raw IP, and has no
analytics or tracking scripts.

**“Does it work on a phone?”** The layout is responsive and was checked at 360 px
in Chromium; the verification document records that physical iOS/Safari testing
was not available for this pass.

**“Does it work offline?”** Yes, after one visit: pages, the font, captions, and
the bundled map are precached, and the service worker is generated from the
finished build. Photographs, audio, and video are cached only once opened,
because they are far larger than the rest of the site.
