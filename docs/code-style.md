# Code style and conventions

This document describes the rules used throughout Iran Negasht so a reviewer or
a future maintainer can predict where code lives and how it is written.

## Language and modules

- Plain modern JavaScript (ES2022+) with JSX. No TypeScript and no renamed
  framework: a teacher can read every file without extra tooling.
- ES modules only (`import` / `export`). Use named exports for data and helpers,
  `export default` for React page and component modules.
- 2-space indentation, double quotes in JS/JSX, semicolons at statement ends,
  and short one-expression returns where they stay readable.
- Files end with a single newline. UTF-8 everywhere, including Persian text.
  Do not round-trip source files through tools that re-encode them.
- Generated files (`feed.xml`, `public/sitemap.xml`, `public/robots.txt`,
  `public/downloads/*`, `public/data/*`, `src/data/searchIndex.json`,
  `media/captions/*`, `dist/sw.js`) are written by scripts in `tools/`; edit the
  generator or the source data, never the generated output by hand.

## Naming

| Kind | Convention | Example |
| --- | --- | --- |
| Page component | `PascalCase` + `Page.jsx` under `src/pages/` | `PathsPage.jsx`, `MapPage.jsx` |
| Shared component | `PascalCase.jsx` under `src/components/` | `ErrorBoundary.jsx`, `SiteHeader.jsx` |
| Helper / library module | lower camelCase under `src/lib/` | `validation.js`, `api.js` |
| Data module | plural lower camelCase under `js/data/` or `src/data/` | `instruments.js`, `learningPaths.js` |
| Helper in data layer | lower camelCase file beside its data | `js/alphabet.js`, `js/search.js` |
| Test | same name as the module + `.test.js` in `js/` | `js/validation.test.js` |
| React state setter | `set` + state name | `setErrors`, `setPhase` |
| Event handler | `handle` + event (component) or verb (helper) | `handleSubmit`, `validateContact`, `toggleItem` |
| Boolean | `is…`, `has…`, `can…`, `should…` | `isApiConfigured()`, `hasErrors()` |
| Error code | lowercase `kebab-case` | `email-invalid`, `message-short` |
| CSS class | `kebab-case`, page prefix for page-only styles | `contact-form`, `alphabet-grid`, `is-active` |
| Storage key | `irannegasht-` prefix (legacy `pars-` read as fallback) | `irannegasht-quiz-progress` |
| CSS custom property | `--name` | `--accent`, `--font-size-base` |
| True constants | `UPPER_SNAKE_CASE` | `NAME_MAX`, `EMAIL_PATTERN`, `DEFAULT_TIMEOUT` |

A legacy value may be read from its old `pars-*` name for migration, but new
writes always use the `irannegasht-*` name.

## Comments

- **Every source file starts with a header comment** (JSDoc block or `//`
  lines) saying what the file is for and any non-obvious design decision. Keep
  it to one to four lines.
- **Section comments** explain blocks whose reason is not visible from the code:
  an invariant, a security choice, a browser workaround, a data-shape guard.
  They describe *why*, not line-by-line *what*.
- Comments may be in English or Persian. Existing code uses English for code
  comments and both languages for user-facing copy.
- Update or delete a comment when the code changes; a wrong comment is worse
  than no comment.
- Do not disable errors with empty `catch` blocks. When a failure is
  intentional (for example damaged local storage), log or return a flag that
  the UI can show.

Examples in the codebase: the storage-shape guard in `src/pages/QuizPage.jsx`,
the star-polygon invariant in `src/pages/PatternPage.jsx`, the search folding
rules in `js/search.js`, and the service-worker scope note in `src/pwa.js`.

## Components and state

- Function components with hooks; no class components except `ErrorBoundary`
  (React only exposes `getDerivedStateFromError` / `componentDidCatch` there).
- Pages receive `{ language }`; shared components receive only what they use.
- Every page is lazy-loaded in `src/App.jsx`. Adding a page means adding an
  entry to `src/data/pages.js`, a `React.lazy` import in `App.jsx`, a
  `pages/*.html` entry point, and (when it has its own styles) a stylesheet
  imported from the page module.
- Keep derived lists in `useMemo` only when the calculation is not trivial;
  never mutate imported data arrays or objects.
- All user-visible strings exist in both Persian and English in a local
  `words` / `copy` object. Numbers use `Intl.NumberFormat` with `fa-IR` or
  `en-US`; dates use `Intl.DateTimeFormat` with the Persian calendar for `fa`.
- Set `dir` and `lang` from the active language; avoid hard-coded left/right
  in new CSS (use logical properties such as `inset-inline-start`).

## Validation and error handling

- Shared field rules live in `src/lib/validation.js` and return language-neutral
  error codes or `null`. Never show a raw exception message, browser validation
  bubble, HTTP status, or stack trace to a visitor.
- A new validation code needs: the check in `validation.js`, wording in both
  languages at the call site, and a test in `js/validation.test.js`.
- Forms use `noValidate` plus the shared checks, mark invalid inputs with
  `aria-invalid` and `aria-describedby`, show each message beside its field,
  and move focus to the first invalid field on submit.
- Server calls go through `src/lib/api.js`. Map failures to the small code set
  (`invalid`, `duplicate`, `rate-limited`, `server`, `offline`, `timeout`); the
  UI chooses the sentence. See `docs/backend-contract.md`.
- Render failures are caught by `src/components/ErrorBoundary.jsx`; errors in
  event handlers, timers, and promises go through `installGlobalErrorHandlers()`
  in `src/appErrors.js`. Both show bilingual copy from `src/status.js` and log
  the technical detail to the console only.
- Storage reads validate shape and recover from damaged JSON by returning an
  empty state plus a flag. Storage writes are wrapped and report failure
  instead of crashing the page.

## CSS

- `css/style.css` holds tokens, resets, header/footer, shared components, and
  utility/feedback styles. Each interactive page has its own stylesheet in
  `css/` imported by its page module.
- Colours, radii, and accents come from CSS custom properties set on
  `<html>`/`<body>`; both light and dark themes must pass contrast. The same
  accent values are passed to Ant Design through `ConfigProvider`.
- Prefer logical properties (`padding-inline`, `margin-block`, `inset-inline`)
  so RTL and LTR share one rule.
- State classes use `is-` (`is-active`, `is-correct`). Never rely on colour
  alone to communicate state; add text or an icon.
- Keep touch targets at least 44×44 CSS pixels and never remove the visible
  `:focus-visible` outline.

## Data, sources, and media

- No invented facts, sources, credits, recordings, or artwork. Every content
  record that describes a real place, poem, person, image, or sound carries a
  source URL and, for media, a creator and licence. When a verified item does
  not exist (the dotar recording), the data says so explicitly instead of
  substituting a mislabelled file.
- Keep records bilingual (`{ fa, en }`) unless the value is a name or URL.
- Images are local WebP with a recorded width and height to prevent layout
  shift; video needs a poster and VTT captions; audio is MP3 with a credit
  record. New media must be added to the credit tables and the credits page.

## Tests

- `npm test` runs `node --test` over `js/*.test.js`. Tests use only Node's
  built-in `assert` and `node:test`; no browser or network is needed.
- Test pure logic (calendars, scoring, validation, search folding, storage
  recovery, profile hashing, service-worker precache rules) rather than
  rendering snapshots. Stub `window`/storage locally when a module needs it.
- Every fixed bug that lives in a testable function gets a regression test.
- The full gate before a commit is `npm test`, `npm run build`, and a quick
  browser pass on the affected pages (including 360 px width and the Persian
  language when user-facing copy changed).

## Recommended definition of done

1. `npm test` passes (34 tests at the time of writing).
2. `npm run build` completes and regenerates `dist/sw.js`.
3. Affected pages checked in both languages, keyboard-only, at 360 px and
   desktop width; no new console errors or horizontal overflow.
4. New visible change has a dated entry in `src/data/siteUpdates.js` when it is
   something a visitor would notice.
5. Documentation that states a count or behaviour is updated in the same commit.
