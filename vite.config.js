import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = fileURLToPath(new URL(".", import.meta.url));
const pages = Object.fromEntries(
  readdirSync(resolve(root, "pages"))
    .filter((file) => file.endsWith(".html"))
    .map((file) => [`page-${file.replace(/\.html$/, "")}`, resolve(root, "pages", file)])
);

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        ...pages
      }
    }
  }
});
