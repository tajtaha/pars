import { readdirSync } from "node:fs";
import { relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = fileURLToPath(new URL(".", import.meta.url));
const canonicalBase = (process.env.IRAN_NEGASHT_SITE_URL || process.env.PARS_SITE_URL || "https://irannegasht.ir").replace(/\/+$/, "");
const aliasRoutes = {
  "pages/pattern-studio.html": "pages/pattern.html",
  "pages/haft-sin.html": "pages/haftsin.html"
};
const pages = Object.fromEntries(
  readdirSync(resolve(root, "pages"))
    .filter((file) => file.endsWith(".html"))
    .map((file) => [`page-${file.replace(/\.html$/, "")}`, resolve(root, "pages", file)])
);

function htmlMetadata() {
  return {
    name: "irannegasht-html-metadata",
    transformIndexHtml(html, context) {
      const sourcePath = relative(root, context.filename).replace(/\\/g, "/");
      const route = sourcePath === "index.html" ? "/" : `/${sourcePath}`;
      const canonicalRoute = aliasRoutes[sourcePath] ? `/${aliasRoutes[sourcePath]}` : route;
      const canonical = `${canonicalBase}${canonicalRoute}`;
      const isNotFound = sourcePath === "404.html";
      const assetPrefix = sourcePath.includes("/") ? "../" : "./";
      const pageImage = (() => {
        if (sourcePath === "index.html") return "og-image.png";
        if (/news|today|archive|updates/.test(route)) return "og-news.jpg";
        if (/shahnameh|poetry|hafez|proverbs|literature/.test(route)) return "og-shahnameh.jpg";
        if (/cuisine|recipe|haftsin|festivals|ceremonies/.test(route)) return "og-food.jpg";
        if (/architecture|map|gallery|instruments|music|crafts|culture/.test(route)) return "og-architecture.jpg";
        return "og-culture.jpg";
      })();
      const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() || "Iran Negasht";
      const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || "";
      const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${canonicalBase}/#website`,
            name: "Iran Negasht",
            alternateName: "ایران نگاشت",
            url: canonicalBase,
            inLanguage: ["fa", "en"],
            description: description,
            author: {
              "@type": "Person",
              name: "Taha Farzaneh",
              alternateName: "tajtaha",
              url: "https://github.com/tajtaha"
            },
            publisher: {
              "@type": "Organization",
              "@id": `${canonicalBase}/#organization`,
              name: "Iran Negasht",
              email: "tajprogram710@gmail.com",
              logo: {
                "@type": "ImageObject",
                url: `${canonicalBase}/brand/icon-512.png`,
                width: 512,
                height: 512
              }
            }
          },
          {
            "@type": "WebPage",
            "@id": canonical,
            url: canonical,
            name: title,
            description: description,
            inLanguage: sourcePath.includes("pages/") ? "fa" : "fa",
            isPartOf: { "@id": `${canonicalBase}/#website` },
            about: { "@id": `${canonicalBase}/#organization` }
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Iran Negasht", item: `${canonicalBase}/` },
              ...(canonicalRoute !== "/" ? [{ "@type": "ListItem", position: 2, name: title, item: canonical }] : [])
            ]
          }
        ]
      };
      const tags = [
        `<link rel="icon" type="image/svg+xml" href="${assetPrefix}favicon.svg">`,
        `<link rel="icon" type="image/png" sizes="32x32" href="${assetPrefix}favicon-32.png">`,
        `<link rel="apple-touch-icon" sizes="180x180" href="${assetPrefix}apple-touch-icon.png">`,
        `<link rel="manifest" href="${assetPrefix}manifest.webmanifest">`,
        `<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#102b2b">`,
        `<meta name="application-name" content="Iran Negasht">`,
        `<meta name="apple-mobile-web-app-title" content="Iran Negasht">`,
        `<meta name="apple-mobile-web-app-capable" content="yes">`,
        ...(isNotFound ? [] : [`<link rel="canonical" href="${canonical}">`]),
        `<meta name="author" content="Taha Farzaneh (tajtaha)">`,
        `<meta name="designer" content="Taha Farzaneh (tajtaha)">`,
        `<meta name="contact" content="tajprogram710@gmail.com">`,
        `<link rel="alternate" type="application/rss+xml" title="Iran Negasht — News &amp; Stories" href="${assetPrefix}feed.xml">`,
        `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`,
        `<meta property="og:type" content="website">`,
        `<meta property="og:site_name" content="Iran Negasht">`,
        `<meta property="og:title" content="${title}">`,
        `<meta property="og:description" content="${description}">`,
        `<meta property="og:url" content="${canonical}">`,
        `<meta property="og:image" content="${canonicalBase}/brand/${pageImage}">`,
        `<meta property="og:image:type" content="image/png">`,
        `<meta property="og:image:width" content="1200">`,
        `<meta property="og:image:height" content="630">`,
        `<meta property="og:image:alt" content="Iran Negasht — an Achaemenid gate with a snow-capped mountain">`,
        `<meta property="og:locale" content="fa_IR">`,
        `<meta property="og:locale:alternate" content="en_US">`,
        `<meta name="twitter:card" content="summary_large_image">`,
        `<meta name="twitter:title" content="${title}">`,
        `<meta name="twitter:description" content="${description}">`,
        `<meta name="twitter:image" content="${canonicalBase}/brand/${pageImage}">`,
        ...(isNotFound || aliasRoutes[sourcePath] ? [`<meta name="robots" content="noindex, follow">`] : [])
      ].join("\n  ");
      return html.replace("</head>", `  ${tags}\n</head>`);
    }
  };
}

export default defineConfig({
  base: "./",
  define: {
    __IRAN_NEGASHT_SITE_URL__: JSON.stringify(canonicalBase)
  },
  plugins: [react(), htmlMetadata()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        notFound: resolve(root, "404.html"),
        ...pages
      },
      output: {
        // The page components already load on demand. Keep the shared runtime,
        // Ant Design, and Leaflet in separate cacheable vendor chunks so a
        // content change does not invalidate the whole application bundle.
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return "react-vendor";
          if (/[\\/]node_modules[\\/]leaflet[\\/]/.test(id)) return "leaflet-vendor";

          const antdComponent = id.match(/[\\/]node_modules[\\/]antd[\\/]es[\\/]([^\\/]+)/)?.[1];
          if (antdComponent) {
            // Tabs, tags, and timelines are only used by lazy page components,
            // so keep them out of the shell that every page loads.
            return ["tabs", "tag", "timeline"].includes(antdComponent) ? "antd-content" : "antd-shell";
          }
          if (/[\\/]node_modules[\\/](antd|@ant-design|rc-[^\\/]+|@rc-component)[\\/]/.test(id)) return "antd-foundation";
          return "vendor";
        }
      }
    }
  }
});
