import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Change `site` here when the site moves to another domain.
export default defineConfig({
  site: "https://juliocamacho.org",
  trailingSlash: "always",
  integrations: [
    sitemap({
      i18n: { defaultLocale: "pt", locales: { pt: "pt-BR", en: "en" } },
    }),
  ],
});
