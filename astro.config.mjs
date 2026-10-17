import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // shortcut: dirección gratuita de Cloudflare Workers para canonical, hreflang, Open Graph y sitemap;
  // cambiar al dominio real cuando lo haya.
  site: "https://andres-perez.andresperezcapri.workers.dev",
  redirects: { "/": "/es/" },
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
    routing: { prefixDefaultLocale: true },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
