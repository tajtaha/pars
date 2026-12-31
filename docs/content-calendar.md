# Iran Negasht content calendar (8-week cadence)

A light schedule so the site feels alive and gives people a reason to return.
Each item is small enough for one focused session.

| Week | Theme | Deliverable | Where it lands |
| --- | --- | --- | --- |
| 1 | Gardens and water | New sourced feature on Persian gardens and qanats (bilingual) | `js/data/news.js`, News |
| 2 | Poetry | Add 5 new proverbs and one new Hafez verse with explanation | Proverbs, Daily Ritual |
| 3 | Crafts | Add two new craft photos from Wikimedia Commons with credits | Crafts, Gallery |
| 4 | Music | Add one new licensed instrument recording with credit | Music listening room |
| 5 | Shahnameh | Add one new story illustration and a short note | Shahnameh theater |
| 6 | Cuisine | Add one regional recipe with source and photo | Recipes, Cuisine |
| 7 | History | Add 8 new Today-in-History entries with sources | Today in History |
| 8 | Community | Publish a "what's new" recap on the Updates page and share it | Updates, social |

Rules:
- Every new claim gets a public reference; photographs get author + licence.
- Add the item to the section that already exists; avoid one-off new pages unless they can be maintained.
- After each change, run `npm test` and `npm run build`, then push to `main` (Cloudflare deploys automatically).
