# Pars

Pars is a bilingual student project about Iranian culture and history. The News
section currently contains five clearly marked sample posts.

## Generate the RSS feed

Run `npm run generate:rss` to create `feed.xml` and the copy in `public/feed.xml`
used by the production build. `npm run build` regenerates both files before Vite
builds the site.

The generator uses `http://localhost:5173/` as its default site address for local
development. Before publishing, set `PARS_SITE_URL` to the site's public base URL:

```powershell
$env:PARS_SITE_URL = "https://your-published-site/"
npm run generate:rss
```

The feed is available at `/feed.xml`. Replace the sample entries in
`js/data/news.js` with reviewed content before treating the feed as news.
