# Brand assets

The Iran Negasht mark is an Achaemenid-style stone gate with a snow-capped mountain
seen through the opening, drawn in cream and stone tones on deep teal. It is original
artwork created for this project.

## Files

- `img/brand/mark.svg` — master badge: gate and mountain on a rounded teal plate.
- `img/brand/glyph.svg` — the gate and mountain without the plate, for app icons.
- `public/favicon.svg` — browser favicon; a copy of `mark.svg`.
- `public/brand/icon-512.png` — 512 × 512 app icon, also used as the structured-data logo.
- `public/apple-touch-icon.png` — 180 × 180 Apple touch icon.
- `public/favicon-32.png` — 32 × 32 PNG favicon fallback.
- `public/favicon.ico` — 16/32/48 multi-size icon for older browsers.
- `public/brand/og-image.png` — 1200 × 630 social sharing card.
- `tools/brand/og-image.html` — source layout for the social card.

## Regenerating the social card

1. Run the dev server (`npm run dev`).
2. Open `http://localhost:5173/tools/brand/og-image.html`.
3. Capture the 1200 × 630 card as a PNG and save it to `public/brand/og-image.png`.

The social card uses Vazirmatn, so render it through the dev server rather than opening
the HTML file directly; the font will not resolve from a `file://` page.
