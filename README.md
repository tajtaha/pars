# Pars

Pars (Ù¾Ø§Ø±Ø³) is a bilingual (Persian RTL / English LTR) school project exploring
Iranian culture and history through accessible stories, interactive tools, and
source-linked features. The interface is built with React, Vite, semantic HTML,
CSS, and JavaScript.

- **Manager, author, and designer:** Taha (tajtaha)
- **Teacher and project supervisor:** Abbas Ashofteh
- **Email:** tajprogram710@gmail.com
- **Phone:** +98 938 759 7786
- **Source code:** https://github.com/tajtaha/pars
- **Live site:** https://pars-nu.vercel.app
- **First commit:** 4 December 2026

Pars has no backend: search, quizzes, local progress, the name tool, the pattern
studio, and the Haft-Sin scene all run in the browser. The contact form opens the
visitor's email application; it does not submit data to a server.

## Run locally

```powershell
npm install
npm run dev
```

Open the local address printed by Vite. Live Server alone cannot run the source
tree because JSX and module imports need Vite's transforms. To preview a static
deployment, use `npm run build` and serve the generated `dist/` folder with any
static web server.

## Project layout

- `src/` â€” React app, shared components, page components, and page registry
- `css/` â€” shared design system and page-specific styles
- `js/data/` â€” site, culture, quizzes, news, Haft-Sin, Shahnameh, recipes,
  instruments, ceremonies, alphabet, and Today-in-History content
- `src/assets/haftsin/` â€” locally bundled CC0 FBX models for the Haft-Sin scene
- `img/` â€” optimized WebP photos and downloadable artwork
- `pages/` â€” HTML entry points for the individual routes
- `public/` â€” favicon, RSS, sitemap, robots, and the self-hosted font
- `tools/` â€” RSS and sitemap generation

Map records are bundled in `js/data/map-places.json` for offline access and are
sourced from Wikidata and OpenStreetMap. To refresh that dataset, run
`npm run refresh:map-data`, then review the results before publication.

## Generate feeds and build

`npm run generate:rss` writes `feed.xml` at the project root and copies it to
`public/feed.xml`. `npm run generate:sitemap` writes `public/sitemap.xml` and
updates `public/robots.txt`. Both run automatically before the production build:

```powershell
$env:PARS_SITE_URL = "https://your-domain.example/"
npm run build
```

Set `PARS_SITE_URL` when the final custom domain is confirmed; it is used for
canonical URLs, Open Graph metadata, the RSS feed, the sitemap, and `robots.txt`.
Without it, generated links use `https://pars-nu.vercel.app`. Publish the
contents of `dist/` at the configured URL. If deploying below a path prefix,
include that prefix in `PARS_SITE_URL` and verify the host's fallback to
`404.html`.

## Features and competition areas

- **Heritage and history:** scroll-led timeline, bilingual local heritage
  records, Leaflet/OpenStreetMap map, filters, search, and accessible place list
- **Culture and creativity:** Hafez reading, Persian name lettering, procedural
  pattern studio, interactive 3D Haft-Sin table, Persian alphabet, instrument
  explorer, and a licensed culture gallery
- **Daily history:** Jalali/Gregorian date navigation, 15 sourced entries for the
  Persian year, and reference-linked facts for dates without an entry
- **Storytelling and access:** branching Shahnameh retellings with labeled
  what-if paths, keyboard-friendly controls, and a seasonal theme selector
- **Learning:** four-topic quiz, local progress, and a clearly non-official
  participation certificate; a weighted, for-fun poet quiz
- **Food and calendar:** home-style recipes with scalable ingredients and a
  regional map; ceremony countdowns with downloadable all-day calendar entries
- **Publishing:** five sourced news features, an RSS 2.0 feed, and culture topic
  pages with Wikimedia Commons photography, short locally hosted video clips,
  and attribution
- **Information and access:** About, Contact, FAQ, guided site tour, privacy,
  credits, sitemap, 404 page, theme/language/text-size controls, and local page
  feedback

## Sources, credits, and licences

- Hafez text and references: [Ganjoor](https://ganjoor.net/hafez/)
- Text references: [Encyclopaedia Iranica](https://iranicaonline.org/) and
  [UNESCO](https://whc.unesco.org/), plus Britannica entries for modern-history
  dates
- Place records: Wikidata and OpenStreetMap contributors (ODbL)
- Photographs: Wikimedia Commons, with author and licence credited beneath each
  image and on the Credits page
- Video clips: Wikimedia Commons, downloaded at 480p, converted to MP4, and
  credited beneath each clip and on the Credits page
- Vazirmatn by Saber Rastikerdar â€” SIL Open Font License 1.1
- Leaflet 1.9.4 â€” BSD 2-Clause; React 19.1.0 â€” MIT; Vite 6.3.5 â€” MIT;
  Three.js 0.180.0 â€” MIT
- Haft-Sin scene models: Kenney Food Kit (CC0)

## Content notes

- Pars is a student project, not an official heritage authority. Each section
  links to its source so readers can check a detail independently.
- Quiz questions draw on the site's sourced pages; the participation
  certificate is not an official certification.
- The five news features are evergreen, source-linked explainers rather than a
  live news feed.
- Recipe quantities are approximate and scale with the serving count; check
  product labels for allergens.
- The Shahnameh "what if" paths are explicitly fictional; the traditional
  account and its Ganjoor reference are shown alongside.
- The pattern studio is a contemporary geometric exercise, not a reconstruction
  of a specific historical design.
- Countdowns use calendar dates; the exact astronomical moment of Nowruz and
  Yalda varies each year.
- No account system, analytics, public comment feed, or visitor counter is
  operated. Language, theme, text size, quiz progress, and optional page
  feedback stay in this browser's local storage. Map tiles come from
  OpenStreetMap, the name tool may load calligraphy fonts from Google Fonts, and
  Hafez readings may request public text from Ganjoor.

## Lighthouse

Build and preview the production output, then open Chrome DevTools â†’ Lighthouse.
Run Accessibility, Best Practices, SEO, and Performance audits on the home, map,
quiz, cuisine, and one culture detail page at both desktop and mobile sizes.
Check map requests separately: Leaflet tiles need an internet connection.

Run `npm test` to check the poet-quiz scoring and Jalali calendar conversion.
Site photographs are converted to WebP for display; total local downloads stay
well below 5 GB.

---

# Ù¾Ø§Ø±Ø³

Ù¾Ø§Ø±Ø³ Ù¾Ø±ÙˆÚ˜Ù‡â€ŒØ§ÛŒ Ø¯Ø§Ù†Ø´â€ŒØ¢Ù…ÙˆØ²ÛŒ Ùˆ Ø¯ÙˆØ²Ø¨Ø§Ù†Ù‡ (ÙØ§Ø±Ø³ÛŒ Ø±Ø§Ø³Øªâ€ŒØ¨Ù‡â€ŒÚ†Ù¾ / Ø§Ù†Ú¯Ù„ÛŒØ³ÛŒ Ú†Ù¾â€ŒØ¨Ù‡â€ŒØ±Ø§Ø³Øª) Ø¨Ø±Ø§ÛŒ
Ú©Ø§ÙˆØ´ ÙØ±Ù‡Ù†Ú¯ Ùˆ ØªØ§Ø±ÛŒØ® Ø§ÛŒØ±Ø§Ù† Ø¨Ø§ Ø±ÙˆØ§ÛŒØªâ€ŒÙ‡Ø§ÛŒ Ø¯Ø³ØªØ±Ø³â€ŒÙ¾Ø°ÛŒØ±ØŒ Ø§Ø¨Ø²Ø§Ø±Ù‡Ø§ÛŒ ØªØ¹Ø§Ù…Ù„ÛŒ Ùˆ Ù†ÙˆØ´ØªÙ‡â€ŒÙ‡Ø§ÛŒ
Ø¯Ø§Ø±Ø§ÛŒ Ø§Ø±Ø¬Ø§Ø¹ Ø§Ø³Øª. Ø±Ø§Ø¨Ø· Ø¨Ø§ ReactØŒ ViteØŒ HTML Ù…Ø¹Ù†Ø§ÛŒÛŒØŒ CSS Ùˆ JavaScript Ø³Ø§Ø®ØªÙ‡ Ø´Ø¯Ù‡ Ø§Ø³Øª.

- **Ù…Ø¯ÛŒØ±ØŒ Ù†ÙˆÛŒØ³Ù†Ø¯Ù‡ Ùˆ Ø·Ø±Ø§Ø­:** ØªÙ‡Ø§ (tajtaha)
- **Ø¢Ù…ÙˆØ²Ú¯Ø§Ø± Ùˆ Ù†Ø§Ø¸Ø± Ù¾Ø±ÙˆÚ˜Ù‡:** Ø¹Ø¨Ø§Ø³ Ø¢Ø´ÙØªÙ‡
- **Ø§ÛŒÙ…ÛŒÙ„:** tajprogram710@gmail.com
- **ØªÙ„ÙÙ†:** â€Ž+98 938 759 7786
- **Ú©Ø¯ Ù…Ù†Ø¨Ø¹:** https://github.com/tajtaha/pars
- **Ø³Ø§ÛŒØª Ù…Ù†ØªØ´Ø±Ø´Ø¯Ù‡:** https://pars-nu.vercel.app
- **Ù†Ø®Ø³ØªÛŒÙ† commit:** Û´ Ø¯Ø³Ø§Ù…Ø¨Ø± Û²Û°Û²Û¶

Ù¾Ø§Ø±Ø³ Ø³Ø±ÙˆØ± Ù†Ø¯Ø§Ø±Ø¯: Ø¬Ø³Øªâ€ŒÙˆØ¬ÙˆØŒ Ø¢Ø²Ù…ÙˆÙ†â€ŒÙ‡Ø§ØŒ Ù¾ÛŒØ´Ø±ÙØª Ù…Ø­Ù„ÛŒØŒ Ø§Ø¨Ø²Ø§Ø± Ù†Ø§Ù…ØŒ Ø§Ø³ØªÙˆØ¯ÛŒÙˆ Ù†Ù‚Ø´ Ùˆ ØµØ­Ù†Ù‡Ù”
Ù‡ÙØªâ€ŒØ³ÛŒÙ† ëª¨ë‘ Ø¯Ø± Ù…Ø±ÙˆØ±Ú¯Ø± Ø§Ø¬Ø±Ø§ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯. ÙØ±Ù… ØªÙ…Ø§Ø³ Ø¨Ø±Ù†Ø§Ù…Ù‡Ù” Ø§ÛŒÙ…ÛŒÙ„ Ø¨Ø§Ø²Ø¯ÛŒØ¯Ú©Ù†Ù†Ø¯Ù‡ Ø±Ø§ Ø¨Ø§Ø²
Ù…ÛŒâ€ŒÚ©Ù†Ø¯ Ùˆ Ú†ÛŒØ²ÛŒ Ø¨Ù‡ Ø³Ø±ÙˆØ± Ù†Ù…ÛŒâ€ŒÙØ±Ø³ØªØ¯.

## Ø§Ø¬Ø±Ø§ÛŒ Ù…Ø­Ù„ÛŒ

```powershell
npm install
npm run dev
```

Ù†Ø´Ø§Ù†ÛŒ Ù…Ø­Ù„ÛŒâ€ŒØ§ÛŒ Ø±Ø§ Ú©Ù‡ Vite Ù†Ù…Ø§ÛŒØ´ Ù…ÛŒâ€ŒØ¯Ù‡Ø¯ Ø¨Ø§Ø² Ú©Ù†ÛŒØ¯. Live Server Ø¨Ù‡â€ŒØªÙ†Ù‡Ø§ÛŒÛŒ Ù†Ù…ÛŒâ€ŒØªÙˆØ§Ù†Ø¯
Ú©Ø¯ Ù…Ù†Ø¨Ø¹ Ø±Ø§ Ø§Ø¬Ø±Ø§ Ú©Ù†Ø¯ØŒ Ú†ÙˆÙ† JSX Ùˆ importÙ‡Ø§ Ø¨Ù‡ Ù¾Ø±Ø¯Ø§Ø²Ø´ Vite Ù†ÛŒØ§Ø² Ø¯Ø§Ø±Ù†Ø¯. Ø¨Ø±Ø§ÛŒ Ù¾ÛŒØ´â€ŒÙ†Ù…Ø§ÛŒØ´
Ù†Ø³Ø®Ù‡Ù” Ø§ÛŒØ³ØªØ§ØŒ `npm run build` Ø±Ø§ Ø§Ø¬Ø±Ø§ Ùˆ Ù¾ÙˆØ´Ù‡Ù” `dist/` Ø±Ø§ Ø¨Ø§ ÛŒÚ© ÙˆØ¨â€ŒØ³Ø±ÙˆØ± Ø§ÛŒØ³ØªØ§ Ù†Ù…Ø§ÛŒØ´ Ø¯Ù‡ÛŒØ¯.

## Ø³Ø§Ø®ØªØ§Ø± Ù¾Ø±ÙˆÚ˜Ù‡

- `src/` â€” Ø¨Ø±Ù†Ø§Ù…Ù‡ Ùˆ Ø§Ø¬Ø²Ø§ÛŒ ReactØŒ ØµÙØ­Ù‡â€ŒÙ‡Ø§ Ùˆ ÙÙ‡Ø±Ø³Øª Ù…Ø³ÛŒØ±Ù‡Ø§
- `css/` â€” Ù†Ø¸Ø§Ù… Ø·Ø±Ø§Ø­ÛŒ Ù…Ø´ØªØ±Ú© Ùˆ Ø³Ø¨Ú©â€ŒÙ‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ ØµÙØ­Ù‡â€ŒÙ‡Ø§
- `js/data/` â€” Ø¯Ø§Ø¯Ù‡â€ŒÙ‡Ø§ÛŒ Ù…Ú©Ø§Ù†â€ŒÙ‡Ø§ØŒ ÙØ±Ù‡Ù†Ú¯ØŒ Ø¢Ø²Ù…ÙˆÙ†â€ŒÙ‡Ø§ØŒ ØªØ§Ø²Ù‡â€ŒÙ‡Ø§ØŒ Ù‡ÙØªâ€ŒØ³ÛŒÙ†ØŒ Ø¯Ø³ØªÙˆØ±Ù‡Ø§ØŒ
  Ø³Ø§Ø²Ù‡Ø§ØŒ Ø¢ÛŒÛŒÙ†â€ŒÙ‡Ø§ØŒ Ø§Ù„ÙØ¨Ø§ Ùˆ Ø¯Ø§Ø³ØªØ§Ù†â€ŒÙ‡Ø§ÛŒ Ø´Ø§Ù‡Ù†Ø§Ù…Ù‡
- `src/assets/haftsin/` â€” Ù…Ø¯Ù„â€ŒÙ‡Ø§ÛŒ FBX Ù…Ø­Ù„ÛŒ Ø¨Ø§ Ù…Ø¬ÙˆØ² CC0 Ø¨Ø±Ø§ÛŒ Ø³ÙØ±Ù‡Ù” Ù‡ÙØªâ€ŒØ³ÛŒÙ†
- `img/` â€” Ø¹Ú©Ø³â€ŒÙ‡Ø§ÛŒ WebP Ø¨Ù‡ÛŒÙ†Ù‡â€ŒØ´Ø¯Ù‡ Ùˆ ØªØµÙˆÛŒØ±Ù‡Ø§ÛŒ Ù‚Ø§Ø¨Ù„ Ø¨Ø§Ø±Ú¯ÛŒØ±ÛŒ
- `pages/` â€” ÙˆØ±ÙˆØ¯ÛŒâ€ŒÙ‡Ø§ÛŒ HTML ØµÙØ­Ù‡â€ŒÙ‡Ø§
- `public/` â€” Ù†Ø´Ø§Ù† Ø³Ø§ÛŒØªØŒ RSSØŒ Ù†Ù‚Ø´Ù‡Ù” Ø³Ø§ÛŒØªØŒ robots Ùˆ Ù‚Ù„Ù… Ù…Ø­Ù„ÛŒ
- `tools/` â€” Ø³Ø§Ø®Øª Ø®ÙˆØ±Ø§Ú© RSS Ùˆ Ù†Ù‚Ø´Ù‡Ù” Ø³Ø§ÛŒØª

Ø±Ú©ÙˆØ±Ø¯Ù‡Ø§ÛŒ Ù†Ù‚Ø´Ù‡ Ø¨Ø±Ø§ÛŒ Ø§Ø³ØªÙØ§Ø¯Ù‡Ù” Ù…Ø­Ù„ÛŒ Ø¯Ø± `js/data/map-places.json` Ù‚Ø±Ø§Ø± Ø¯Ø§Ø±Ù†Ø¯ Ùˆ Ø§Ø²
ÙˆÛŒÚ©ÛŒâ€ŒØ¯Ø§Ø¯Ù‡ Ùˆ OpenStreetMap Ú¯Ø±ÙØªÙ‡ Ø´Ø¯Ù‡â€ŒØ§Ù†Ø¯. Ø¨Ø±Ø§ÛŒ Ø¨Ù‡â€ŒØ±ÙˆØ²Ø±Ø³Ø§Ù†ÛŒ Ø¯Ø§Ø¯Ù‡â€ŒÙ‡Ø§ØŒ Ø¯Ø³ØªÙˆØ±
`npm run refresh:map-data` Ø±Ø§ Ø§Ø¬Ø±Ø§ Ùˆ Ù¾ÛŒØ´ Ø§Ø² Ø§Ù†ØªØ´Ø§Ø± Ù†ØªØ§ÛŒØ¬ Ø±Ø§ Ø¨Ø±Ø±Ø³ÛŒ Ú©Ù†ÛŒØ¯.

## Ø³Ø§Ø®Øª Ø®ÙˆØ±Ø§Ú©â€ŒÙ‡Ø§ Ùˆ Ù†Ø³Ø®Ù‡Ù” Ù†Ù‡Ø§ÛŒÛŒ

`npm run generate:rss` ÙØ§ÛŒÙ„ `feed.xml` Ø±Ø§ Ø¯Ø± Ø±ÛŒØ´Ù‡ Ù…ÛŒâ€ŒØ³Ø§Ø²Ø¯ Ùˆ Ø¢Ù† Ø±Ø§ Ø¯Ø±
`public/feed.xml` Ù†ÛŒØ² Ú©Ù¾ÛŒ Ù…ÛŒâ€ŒÚ©Ù†Ø¯. `npm run generate:sitemap` Ù†Ù‚Ø´Ù‡Ù” Ø³Ø§ÛŒØª Ø±Ø§ Ø¯Ø±
`public/sitemap.xml` Ù…ÛŒâ€ŒØ³Ø§Ø²Ø¯ Ùˆ `public/robots.txt` Ø±Ø§ Ø¨Ù‡â€ŒØ±ÙˆØ² Ù…ÛŒâ€ŒÚ©Ù†Ø¯. Ù‡Ø± Ø¯Ùˆ Ù¾ÛŒØ´ Ø§Ø²
Ø³Ø§Ø®Øª Ù†Ø³Ø®Ù‡Ù” Ù†Ù‡Ø§ÛŒÛŒ Ø§Ø¬Ø±Ø§ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯:

```powershell
$env:PARS_SITE_URL = "https://your-domain.example/"
npm run build
```

Ù¾Ø³ Ø§Ø² ØªØ£ÛŒÛŒØ¯ Ø¯Ø§Ù…Ù†Ù‡Ù” Ù†Ù‡Ø§ÛŒÛŒØŒ `PARS_SITE_URL` Ø±Ø§ ØªÙ†Ø¸ÛŒÙ… Ú©Ù†ÛŒØ¯Ø› Ù‡Ù…ÛŒÙ† Ù…Ù‚Ø¯Ø§Ø± Ø¯Ø± canonicalØŒ
ÙØ±Ø§Ø¯Ø§Ø¯Ù‡Ù” Ø´Ø¨Ú©Ù‡â€ŒÙ‡Ø§ÛŒ Ø§Ø¬ØªÙ…Ø§Ø¹ÛŒØŒ Ø®ÙˆØ±Ø§Ú© RSSØŒ Ù†Ù‚Ø´Ù‡Ù” Ø³Ø§ÛŒØª Ùˆ `robots.txt` Ø¨Ù‡ Ú©Ø§Ø± Ù…ÛŒâ€ŒØ±ÙˆØ¯. Ø§Ú¯Ø±
Ù…ØªØºÛŒØ± ØªÙ†Ø¸ÛŒÙ… Ù†Ø´ÙˆØ¯ØŒ Ù¾ÛŒÙˆÙ†Ø¯Ù‡Ø§ Ø§Ø² `https://pars-nu.vercel.app` Ø³Ø§Ø®ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯. Ù…Ø­ØªÙˆØ§ÛŒ
`dist/` Ø±Ø§ Ø¯Ø± Ù†Ø´Ø§Ù†ÛŒ ØªÙ†Ø¸ÛŒÙ…â€ŒØ´Ø¯Ù‡ Ù…Ù†ØªØ´Ø± Ùˆ Ù…Ø³ÛŒØ± ØµÙØ­Ù‡Ù” `404.html` Ø±Ø§ Ø¯Ø± Ù…ÛŒØ²Ø¨Ø§Ù† Ø¨Ø±Ø±Ø³ÛŒ Ú©Ù†ÛŒØ¯.

## Ù‚Ø§Ø¨Ù„ÛŒØªâ€ŒÙ‡Ø§ Ùˆ Ø­ÙˆØ²Ù‡â€ŒÙ‡Ø§ÛŒ Ù…Ø³Ø§Ø¨Ù‚Ù‡

- **Ù…ÛŒØ±Ø§Ø« Ùˆ ØªØ§Ø±ÛŒØ®:** Ø®Ø· Ø²Ù…Ø§Ù†ÛŒ Ù¾ÛŒÙ…Ø§ÛŒØ´ÛŒØŒ Ø±Ú©ÙˆØ±Ø¯Ù‡Ø§ÛŒ Ø¯ÙˆØ²Ø¨Ø§Ù†Ù‡ØŒ Ù†Ù‚Ø´Ù‡Ù” Leaflet Ø¨Ø§ Ø¯Ø§Ø¯Ù‡â€ŒÙ‡Ø§ÛŒ
  Ù…Ø­Ù„ÛŒØŒ ÙÛŒÙ„ØªØ± Ùˆ Ø¬Ø³Øªâ€ŒÙˆØ¬Ùˆ Ùˆ ÙÙ‡Ø±Ø³Øª Ø¯Ø³ØªØ±Ø³â€ŒÙ¾Ø°ÛŒØ± Ù…Ú©Ø§Ù†â€ŒÙ‡Ø§
- **ÙØ±Ù‡Ù†Ú¯ Ùˆ Ø®Ù„Ø§Ù‚ÛŒØª:** Ø®ÙˆØ§Ù†Ø´ Ø­Ø§ÙØ¸ØŒ Ù†ÙˆØ´ØªÙ† Ù†Ø§Ù… ÙØ§Ø±Ø³ÛŒØŒ Ø§Ø³ØªÙˆØ¯ÛŒÙˆ Ù†Ù‚Ø´ Ù‡Ù†Ø¯Ø³ÛŒØŒ Ø³ÙØ±Ù‡Ù” Ø³Ù‡â€ŒØ¨Ø¹Ø¯ÛŒ
  Ù‡ÙØªâ€ŒØ³ÛŒÙ†ØŒ Ú©Ø§ÙˆØ´Ú¯Ø± Ø§Ù„ÙØ¨Ø§ØŒ Ú©Ø§ÙˆØ´Ú¯Ø± Ø³Ø§Ø²Ù‡Ø§ Ùˆ Ú¯Ø§Ù„Ø±ÛŒ ØªØµØ§ÙˆÛŒØ± Ø¯Ø§Ø±Ø§ÛŒ Ù…Ø¬ÙˆØ²
- **ØªØ§Ø±ÛŒØ® Ø±ÙˆØ²Ø§Ù†Ù‡:** Ù¾ÛŒÙ…Ø§ÛŒØ´ ØªØ§Ø±ÛŒØ® Ø´Ù…Ø³ÛŒ Ùˆ Ù…ÛŒÙ„Ø§Ø¯ÛŒØŒ Û²Û³ Ù…Ø¯Ø®Ù„ Ø¯Ø§Ø±Ø§ÛŒ Ù…Ù†Ø¨Ø¹ Ø¨Ø±Ø§ÛŒ Ø³Ø§Ù„ Ø´Ù…Ø³ÛŒ Ùˆ
  ÙˆØ§Ù‚Ø¹ÛŒØªâ€ŒÙ‡Ø§ÛŒ Ø§Ø±Ø¬Ø§Ø¹â€ŒØ¯Ø§Ø± Ø¨Ø±Ø§ÛŒ ØªØ§Ø±ÛŒØ®â€ŒÙ‡Ø§ÛŒ Ø¨Ø¯ÙˆÙ† Ù…Ø¯Ø®Ù„
- **Ø±ÙˆØ§ÛŒØª Ùˆ Ø¯Ø³ØªØ±Ø³â€ŒÙ¾Ø°ÛŒØ±ÛŒ:** Ø±ÙˆØ§ÛŒØªâ€ŒÙ‡Ø§ÛŒ Ø§Ù†ØªØ®Ø§Ø¨ÛŒ Ø´Ø§Ù‡Ù†Ø§Ù…Ù‡ Ø¨Ø§ Ø´Ø§Ø®Ù‡â€ŒÙ‡Ø§ÛŒ Â«Ú†Ù‡ Ù…ÛŒâ€ŒØ´Ø¯ Ø§Ú¯Ø±Â»ØŒ
  Ú©Ù†ØªØ±Ù„â€ŒÙ‡Ø§ÛŒ ØµÙØ­Ù‡â€ŒÚ©Ù„ÛŒØ¯ÛŒ Ùˆ Ø§Ù†ØªØ®Ø§Ø¨ Ù¾ÙˆØ³ØªÙ‡Ù” ÙØµÙ„ÛŒ
- **ÛŒØ§Ø¯Ú¯ÛŒØ±ÛŒ:** Ø¢Ø²Ù…ÙˆÙ† Ú†Ù‡Ø§Ø±Ù…ÙˆØ¶ÙˆØ¹ÛŒØŒ Ø°Ø®ÛŒØ±Ù‡Ù” Ù…Ø­Ù„ÛŒ Ù¾ÛŒØ´Ø±ÙØª Ùˆ Ú¯ÙˆØ§Ù‡ÛŒ Ù…Ø´Ø§Ø±Ú©ØªÙ ØºÛŒØ±Ø±Ø³Ù…ÛŒ
- **Ø®ÙˆØ±Ø§Ú© Ùˆ Ú¯Ø§Ù‡â€ŒØ´Ù…Ø§Ø±:** Ø¯Ø³ØªÙˆØ±Ù‡Ø§ÛŒ Ø®Ø§Ù†Ú¯ÛŒ Ø¨Ø§ Ø§Ù†Ø¯Ø§Ø²Ù‡Ù” Ù‚Ø§Ø¨Ù„ ØªØºÛŒÛŒØ± Ùˆ Ù†Ù‚Ø´Ù‡Ù” Ù…Ù†Ø·Ù‚Ù‡â€ŒØ§ÛŒØ›
  Ø´Ù…Ø§Ø±Ø´ Ø¢ÛŒÛŒÙ†â€ŒÙ‡Ø§ Ùˆ Ø¯Ø±ÛŒØ§ÙØª Ø±ÙˆÛŒØ¯Ø§Ø¯ ØªÙ‚ÙˆÛŒÙ…ÛŒ
- **Ø³Ø±Ú¯Ø±Ù…ÛŒ:** Ø¢Ø²Ù…ÙˆÙ† Ø´Ø§Ø¹Ø± ÙØ§Ø±Ø³ÛŒ Ø¨Ø§ Ø§Ù…ØªÛŒØ§Ø²Ø¯Ù‡ÛŒ ÙˆØ²Ù†ÛŒ Ùˆ Ù†ØªÛŒØ¬Ù‡Ù” Ù‚Ø§Ø¨Ù„ Ø¨Ø§Ø±Ú¯ÛŒØ±ÛŒ
- **Ø§Ù†ØªØ´Ø§Ø±:** Ù¾Ù†Ø¬ Ù†ÙˆØ´ØªÙ‡Ù” Ù…Ø³ØªÙ†Ø¯ØŒ Ø®ÙˆØ±Ø§Ú© RSS 2.0 Ùˆ ØµÙØ­Ù‡â€ŒÙ‡Ø§ÛŒ Ù…ÙˆØ¶ÙˆØ¹ÛŒ ÙØ±Ù‡Ù†Ú¯ Ù‡Ù…Ø±Ø§Ù‡ Ø¨Ø§
  Ø¹Ú©Ø³â€ŒÙ‡Ø§ÛŒ ÙˆÛŒÚ©ÛŒâ€ŒÙ…Ø¯ÛŒØ§ Ú©Ø§Ù…Ø§Ù†Ø² Ùˆ Ø§Ø¹ØªØ¨Ø§Ø±Ø¯Ù‡ÛŒ
- **Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ùˆ Ø¯Ø³ØªØ±Ø³â€ŒÙ¾Ø°ÛŒØ±ÛŒ:** Ø¯Ø±Ø¨Ø§Ø±Ù‡ØŒ ØªÙ…Ø§Ø³ØŒ Ù¾Ø±Ø³Ø´â€ŒÙ‡Ø§ÛŒ Ù…ØªØ¯Ø§ÙˆÙ„ØŒ ØªÙˆØ± Ø±Ø§Ù‡Ù†Ù…Ø§ØŒ Ø­Ø±ÛŒÙ… Ø®ØµÙˆØµÛŒØŒ
  Ù…Ù†Ø§Ø¨Ø¹ØŒ Ù†Ù‚Ø´Ù‡Ù” Ø³Ø§ÛŒØªØŒ ØµÙØ­Ù‡Ù” 404ØŒ ØªÙ†Ø¸ÛŒÙ…Ø§Øª Ù¾ÙˆØ³ØªÙ‡/Ø²Ø¨Ø§Ù†/Ø§Ù†Ø¯Ø§Ø²Ù‡Ù” Ù…ØªÙ† Ùˆ Ø¨Ø§Ø²Ø®ÙˆØ±Ø¯ Ù…Ø­Ù„ÛŒ

## Ù…Ù†Ø§Ø¨Ø¹ØŒ Ø§Ø¹ØªØ¨Ø§Ø±Ù‡Ø§ Ùˆ Ù…Ø¬ÙˆØ²Ù‡Ø§

- Ù…ØªÙ† Ùˆ Ø§Ø±Ø¬Ø§Ø¹â€ŒÙ‡Ø§ÛŒ Ø­Ø§ÙØ¸: [Ú¯Ù†Ø¬ÙˆØ±](https://ganjoor.net/hafez/)
- Ù…Ù†Ø§Ø¨Ø¹ Ù…ØªÙ†ÛŒ: [Ø¯Ø§Ù†Ø´Ù†Ø§Ù…Ù‡Ù” Ø§ÛŒØ±Ø§Ù†ÛŒÚ©Ø§](https://iranicaonline.org/) Ùˆ
  [ÛŒÙˆÙ†Ø³Ú©Ùˆ](https://whc.unesco.org/)ØŒ Ø¨Ù‡â€ŒÙ‡Ù…Ø±Ø§Ù‡ Ù…Ø¯Ø®Ù„â€ŒÙ‡Ø§ÛŒ Ø¨Ø±ÛŒØªØ§Ù†ÛŒÚ©Ø§ Ø¨Ø±Ø§ÛŒ ØªØ§Ø±ÛŒØ® Ù…Ø¹Ø§ØµØ±
- Ø¯Ø§Ø¯Ù‡â€ŒÙ‡Ø§ÛŒ Ù…Ú©Ø§Ù†: ÙˆÛŒÚ©ÛŒâ€ŒØ¯Ø§Ø¯Ù‡ Ùˆ Ù…Ø´Ø§Ø±Ú©Øªâ€ŒÚ©Ù†Ù†Ø¯Ú¯Ø§Ù† OpenStreetMap (ODbL)
- Ø¹Ú©Ø³â€ŒÙ‡Ø§: ÙˆÛŒÚ©ÛŒâ€ŒÙ…Ø¯ÛŒØ§ Ú©Ø§Ù…Ø§Ù†Ø²ØŒ Ø¨Ø§ Ø°Ú©Ø± Ù†ÙˆÛŒØ³Ù†Ø¯Ù‡ Ùˆ Ù…Ø¬ÙˆØ² Ø²ÛŒØ± Ù‡Ø± ØªØµÙˆÛŒØ±
- ÙˆØ²ÛŒØ±Ù…ØªÙ†ØŒ Ø³Ø§Ø®ØªÙ‡Ù” ØµØ§Ø¨Ø± Ø±Ø§Ø³ØªÛŒâ€ŒÚ©Ø±Ø¯Ø§Ø± â€” Ù…Ø¬ÙˆØ² SIL Open Font License 1.1
- Leaflet 1.9.4 â€” BSD 2-ClauseØ› React 19.1.0 â€” MITØ› Vite 6.3.5 â€” MITØ›
  Three.js 0.180.0 â€” MIT
- Ù…Ø¯Ù„â€ŒÙ‡Ø§ÛŒ ØµØ­Ù†Ù‡Ù” Ù‡ÙØªâ€ŒØ³ÛŒÙ†: Kenney Food Kit (CC0)

## ÛŒØ§Ø¯Ø¯Ø§Ø´Øªâ€ŒÙ‡Ø§ÛŒ Ù…Ø­ØªÙˆØ§

- Ù¾Ø§Ø±Ø³ ÛŒÚ© Ù¾Ø±ÙˆÚ˜Ù‡Ù” Ø¯Ø§Ù†Ø´â€ŒØ¢Ù…ÙˆØ²ÛŒ Ø§Ø³ØªØŒ Ù†Ù‡ Ù…Ø±Ø¬Ø¹ Ø±Ø³Ù…ÛŒ Ù…ÛŒØ±Ø§Ø«. Ù‡Ø± Ø¨Ø®Ø´ Ù¾ÛŒÙˆÙ†Ø¯ Ù…Ù†Ø¨Ø¹ Ø®ÙˆØ¯ Ø±Ø§
  Ø¯Ø§Ø±Ø¯ ØªØ§ Ø®ÙˆØ§Ù†Ù†Ø¯Ù‡ Ø¬Ø²Ø¦ÛŒØ§Øª Ø±Ø§ Ù…Ø³ØªÙ‚Ù„ Ø¨Ø±Ø±Ø³ÛŒ Ú©Ù†Ø¯.
- Ù¾Ø±Ø³Ø´â€ŒÙ‡Ø§ÛŒ Ø¢Ø²Ù…ÙˆÙ† Ø¨Ø± Ù¾Ø§ÛŒÙ‡Ù” ØµÙØ­Ù‡â€ŒÙ‡Ø§ÛŒ Ø¯Ø§Ø±Ø§ÛŒ Ù…Ù†Ø¨Ø¹ Ø³Ø§ÛŒØªâ€ŒØ§Ù†Ø¯ Ùˆ Ú¯ÙˆØ§Ù‡ÛŒ Ù…Ø´Ø§Ø±Ú©Øª Ø±Ø³Ù…ÛŒ Ù†ÛŒØ³Øª.
- Ù¾Ù†Ø¬ Ù†ÙˆØ´ØªÙ‡Ù” ØªØ§Ø²Ù‡â€ŒÙ‡Ø§ ÛŒØ§Ø¯Ø¯Ø§Ø´Øªâ€ŒÙ‡Ø§ÛŒ Ù…Ø³ØªÙ†Ø¯ Ùˆ Ù‡Ù…ÛŒØ´Ú¯ÛŒâ€ŒØ§Ù†Ø¯ØŒ Ù†Ù‡ Ø®Ø¨Ø± Ø²Ù†Ø¯Ù‡.
- Ù…Ù‚Ø¯Ø§Ø±Ù‡Ø§ÛŒ Ø¯Ø³ØªÙˆØ± ØªÙ‚Ø±ÛŒØ¨ÛŒâ€ŒØ§Ù†Ø¯ Ùˆ Ø¨Ø§ ØªØ¹Ø¯Ø§Ø¯ Ù†ÙØ±Ø§Øª Ù…Ù‚ÛŒØ§Ø³ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯Ø› Ø¨Ø±Ú†Ø³Ø¨ Ù…ÙˆØ§Ø¯ Ø±Ø§ Ø¨Ø±Ø§ÛŒ
  Ø­Ø³Ø§Ø³ÛŒØªâ€ŒÙ‡Ø§ Ø¨Ø±Ø±Ø³ÛŒ Ú©Ù†ÛŒØ¯.
- Ø´Ø§Ø®Ù‡â€ŒÙ‡Ø§ÛŒ Â«Ú†Ù‡ Ù…ÛŒâ€ŒØ´Ø¯ Ø§Ú¯Ø±Â» Ø´Ø§Ù‡Ù†Ø§Ù…Ù‡ Ø¢Ø´Ú©Ø§Ø±Ø§ Ø®ÛŒØ§Ù„ÛŒâ€ŒØ§Ù†Ø¯ Ùˆ Ø±ÙˆØ§ÛŒØª Ø§ØµÙ„ÛŒ Ù‡Ù…Ø±Ø§Ù‡ Ø¨Ø§ Ø§Ø±Ø¬Ø§Ø¹
  Ú¯Ù†Ø¬ÙˆØ± Ù†Ù…Ø§ÛŒØ´ Ø¯Ø§Ø¯Ù‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯.
- Ø§Ø³ØªÙˆØ¯ÛŒÙˆ Ù†Ù‚Ø´ ÛŒÚ© ØªÙ…Ø±ÛŒÙ† Ù‡Ù†Ø¯Ø³ÛŒ Ø§Ù…Ø±ÙˆØ²ÛŒ Ø§Ø³ØªØŒ Ù†Ù‡ Ø¨Ø§Ø²Ø³Ø§Ø²ÛŒ ÛŒÚ© Ù†Ù‚Ø´ ØªØ§Ø±ÛŒØ®ÛŒ Ù…Ø´Ø®Øµ.
- Ø´Ù…Ø§Ø±Ø´â€ŒÙ‡Ø§ Ø¨Ø± Ù¾Ø§ÛŒÙ‡Ù” ØªØ§Ø±ÛŒØ® ØªÙ‚ÙˆÛŒÙ…ÛŒâ€ŒØ§Ù†Ø¯Ø› Ù„Ø­Ø¸Ù‡Ù” Ù†Ø¬ÙˆÙ…ÛŒ Ø¯Ù‚ÛŒÙ‚ Ù†ÙˆØ±ÙˆØ² Ùˆ ÛŒÙ„Ø¯Ø§ Ù‡Ø± Ø³Ø§Ù„ ØªØºÛŒÛŒØ±
  Ù…ÛŒâ€ŒÚ©Ù†Ø¯.
- Ø³Ø§ÛŒØª Ø­Ø³Ø§Ø¨ Ú©Ø§Ø±Ø¨Ø±ÛŒØŒ Ø§Ø¨Ø²Ø§Ø± Ø¢Ù…Ø§Ø±ØŒ Ø¯ÛŒØ¯Ú¯Ø§Ù‡ Ø¹Ù…ÙˆÙ…ÛŒ ÛŒØ§ Ø´Ù…Ø§Ø±Ù†Ø¯Ù‡Ù” Ø¨Ø§Ø²Ø¯ÛŒØ¯ Ù†Ø¯Ø§Ø±Ø¯. Ø²Ø¨Ø§Ù†ØŒ Ù¾ÙˆØ³ØªÙ‡ØŒ
  Ø§Ù†Ø¯Ø§Ø²Ù‡Ù” Ù…ØªÙ†ØŒ Ù¾ÛŒØ´Ø±ÙØª Ø¢Ø²Ù…ÙˆÙ† Ùˆ Ø¨Ø§Ø²Ø®ÙˆØ±Ø¯ Ø§Ø®ØªÛŒØ§Ø±ÛŒ ÙÙ‚Ø· Ø¯Ø± Ø­Ø§ÙØ¸Ù‡Ù” Ù…Ø­Ù„ÛŒ Ù‡Ù…ÛŒÙ† Ù…Ø±ÙˆØ±Ú¯Ø±
  Ù…ÛŒâ€ŒÙ…Ø§Ù†Ù†Ø¯. Ú©Ø§Ø´ÛŒâ€ŒÙ‡Ø§ÛŒ Ù†Ù‚Ø´Ù‡ Ø§Ø² OpenStreetMap Ù…ÛŒâ€ŒØ¢ÛŒÙ†Ø¯ØŒ Ø§Ø¨Ø²Ø§Ø± Ù†Ø§Ù… Ù…Ù…Ú©Ù† Ø§Ø³Øª Ù‚Ù„Ù…â€ŒÙ‡Ø§ÛŒ
  Ø®ÙˆØ´â€ŒÙ†ÙˆÛŒØ³ÛŒ Ø±Ø§ Ø§Ø² Google Fonts Ø¨Ø§Ø±Ú¯ÛŒØ±ÛŒ Ú©Ù†Ø¯ Ùˆ Ø®ÙˆØ§Ù†Ø´ Ø­Ø§ÙØ¸ Ù…Ù…Ú©Ù† Ø§Ø³Øª Ù…ØªÙ† Ø¹Ù…ÙˆÙ…ÛŒ Ø±Ø§ Ø§Ø²
  Ú¯Ù†Ø¬ÙˆØ± Ø¨Ø®ÙˆØ§Ù†Ø¯.

## Lighthouse

Ø®Ø±ÙˆØ¬ÛŒ production Ø±Ø§ Ø¨Ø³Ø§Ø²ÛŒØ¯ Ùˆ Ù¾ÛŒØ´â€ŒÙ†Ù…Ø§ÛŒØ´ Ú©Ù†ÛŒØ¯Ø› Ø³Ù¾Ø³ Ø¯Ø± Chrome DevTools â†’ Lighthouse
Ù…Ù…ÛŒØ²ÛŒâ€ŒÙ‡Ø§ÛŒ AccessibilityØŒ Best PracticesØŒ SEO Ùˆ Performance Ø±Ø§ Ø¨Ø±Ø§ÛŒ Ø®Ø§Ù†Ù‡ØŒ Ù†Ù‚Ø´Ù‡ØŒ
Ø¢Ø²Ù…ÙˆÙ† Ùˆ ÛŒÚ© ØµÙØ­Ù‡Ù” Ø¬Ø²Ø¦ÛŒØ§Øª ÙØ±Ù‡Ù†Ú¯ Ø¯Ø± Ø§Ù†Ø¯Ø§Ø²Ù‡Ù” Ø¯Ø³Ú©ØªØ§Ù¾ Ùˆ Ù…ÙˆØ¨Ø§ÛŒÙ„ Ø§Ø¬Ø±Ø§ Ú©Ù†ÛŒØ¯. Ú©Ø§Ø´ÛŒâ€ŒÙ‡Ø§ÛŒ Ù†Ù‚Ø´Ù‡
Ø¨Ù‡ Ø§ØªØµØ§Ù„ Ø§ÛŒÙ†ØªØ±Ù†Øª Ù†ÛŒØ§Ø² Ø¯Ø§Ø±Ù†Ø¯.

Ø¨Ø±Ø§ÛŒ Ø¢Ø²Ù…ÙˆÙ† Ø§Ù…ØªÛŒØ§Ø²Ø¯Ù‡ÛŒ Ø´Ø§Ø¹Ø± Ùˆ ØªØ¨Ø¯ÛŒÙ„ ØªÙ‚ÙˆÛŒÙ… Ø¬Ù„Ø§Ù„ÛŒØŒ `npm test` Ø±Ø§ Ø§Ø¬Ø±Ø§ Ú©Ù†ÛŒØ¯. Ø¹Ú©Ø³â€ŒÙ‡Ø§ÛŒ
Ø³Ø§ÛŒØª Ø¨Ø±Ø§ÛŒ Ù†Ù…Ø§ÛŒØ´ Ø¨Ù‡ WebP ØªØ¨Ø¯ÛŒÙ„ Ø´Ø¯Ù‡â€ŒØ§Ù†Ø¯ Ùˆ Ù…Ø¬Ù…ÙˆØ¹ Ø¨Ø§Ø±Ú¯ÛŒØ±ÛŒâ€ŒÙ‡Ø§ÛŒ Ù…Ø­Ù„ÛŒ Ø¨Ø³ÛŒØ§Ø± Ú©Ù…ØªØ± Ø§Ø² Ûµ
Ú¯ÛŒÚ¯Ø§Ø¨Ø§ÛŒØª Ø§Ø³Øª.
