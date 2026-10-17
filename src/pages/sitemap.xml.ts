// sitemap.xml sin dependencias: una URL por idioma, cada una con sus alternativas hreflang.
// La plantilla /og/ queda fuera a propósito.
import type { APIRoute } from "astro";
import { langs } from "../i18n";

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const alternates = langs
    .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(`/${l}/`)}"/>`)
    .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${url("/es/")}"/>`)
    .join("\n");
  const entries = langs.map((l) => `  <url>\n    <loc>${url(`/${l}/`)}</loc>\n${alternates}\n  </url>`).join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
