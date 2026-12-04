import { readdirSync } from "node:fs";
import { relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = fileURLToPath(new URL(".", import.meta.url));
const canonicalBase = (process.env.PARS_SITE_URL || "https://pars.example").replace(/\/+$/, "");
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
    name: "pars-html-metadata",
    transformIndexHtml(html, context) {
      const sourcePath = relative(root, context.filename).replace(/\\/g, "/");
      const route = sourcePath === "index.html" ? "/" : `/${sourcePath}`;
      const canonicalRoute = aliasRoutes[sourcePath] ? `/${aliasRoutes[sourcePath]}` : route;
      const canonical = `${canonicalBase}${canonicalRoute}`;
      const isNotFound = sourcePath === "404.html";
      const assetPrefix = sourcePath.includes("/") ? "../" : "./";
      const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() || "Pars";
      const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || "";
      const tags = [
        `<link rel="icon" type="image/svg+xml" href="${assetPrefix}favicon.svg">`,
        ...(isNotFound ? [] : [`<link rel="canonical" href="${canonical}">`]),
        `<meta property="og:type" content="website">`,
        `<meta property="og:title" content="${title}">`,
        `<meta property="og:description" content="${description}">`,
        `<meta property="og:url" content="${canonical}">`,
        `<meta property="og:image" content="${canonicalBase}/img/persepolis.webp">`,
        `<meta property="og:locale" content="fa_IR">`,
        `<meta name="twitter:card" content="summary_large_image">`,
        ...(isNotFound || aliasRoutes[sourcePath] ? [`<meta name="robots" content="noindex, follow">`] : [])
      ].join("\n  ");
      return html.replace("</head>", `  ${tags}\n</head>`);
    }
  };
}

export default defineConfig({
  base: "./",
  define: {
    __PARS_SITE_URL__: JSON.stringify(canonicalBase)
  },
  plugins: [react(), htmlMetadata()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        notFound: resolve(root, "404.html"),
        ...pages
      }
    }
  }
});
