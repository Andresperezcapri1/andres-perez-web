import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // shortcut: dirección gratuita de Cloudflare Workers para canonical, hreflang, Open Graph y sitemap;
  // cambiar al dominio real cuando lo haya.
  site: "https://andres-perez.andresperezcapri.workers.dev",
  // / → /es/ va solo en public/_redirects (301). Si también estuviera aquí, la build de vista previa de
  // Cloudflare la añade a _redirects y falla por regla duplicada (código 100324).
  // shortcut: en `npm run dev` la raíz da 404; abrir /es/ directamente.
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
    routing: { prefixDefaultLocale: true },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
