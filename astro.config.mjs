import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://humandesign.kleyos.com",
  i18n: {
    defaultLocale: "fr",
    locales: ["fr", "en", "es", "de"],
    routing: {
      prefixDefaultLocale: true
    }
  },
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()]
  }
});
