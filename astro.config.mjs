// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// Canonical origin for absolute URLs (sitemap, RSS, Open Graph).
// Keep this in sync with `url` in src/data/site.ts.
const SITE_URL = "https://smojjofy.github.io";

// https://astro.build/config
export default defineConfig({
  // User site: served from the domain root, so no `base` path is required.
  site: SITE_URL,
  trailingSlash: "ignore",
  output: "static",
  build: {
    // Emit /about/ as /about/index.html — the layout GitHub Pages expects.
    format: "directory",
  },
  integrations: [sitemap()],
  vite: {
    // @tailwindcss/vite bundles its own copy of the Vite types, which do not
    // structurally match Astro's nested copy. The plugin is correct at runtime;
    // the cast only silences the type checker.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
  markdown: {
    shikiConfig: {
      theme: "github-dark-default",
      wrap: true,
    },
  },
});
