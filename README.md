# Andrés Pérez — web de productor musical

Landing bilingüe (español e inglés) para presentar y vender servicios de **producción, composición e ingeniería de sonido**: trabajos publicados, método de trabajo y contacto directo.

**Web en producción:** https://andres-perez.m-studios.workers.dev

![Vista previa de la web](public/og.png)

## Qué incluye

- **Dos idiomas** (`/es/` y `/en/`) con textos en archivos de idioma (`src/i18n`), `hreflang` y redirección `/` → `/es/`.
- **Carrusel de vinilos** con las canciones (portada, año y cargos) y vista de detalle funda + disco, con soporte de teclado y táctil.
- **Reproductor de Spotify bajo demanda**: un único embed reutilizado cuyo script solo se carga en el primer clic, para cuidar el rendimiento y las cookies de terceros.
- **Método de trabajo** en cuatro pasos y **contacto** con botón de copiar email y `tel:` en móvil. Sin formulario ni analítica.
- **Accesibilidad y rendimiento**: HTML semántico, enlace para saltar al contenido, foco visible, `prefers-reduced-motion`, imágenes con `astro:assets` y fuentes autoalojadas.
- **SEO**: `title`, `description`, Open Graph (imagen 1200×630 generada desde la propia web), `sitemap.xml` y `robots.txt`.

## Stack

| Área | Tecnología |
|---|---|
| Framework | Astro 7 (sitio estático) |
| Estilos | Tailwind CSS v4 (tokens en `@theme`) |
| Fuentes | Oswald, Instrument Serif y Raleway con `@fontsource` (sin CDN) |
| JavaScript | Solo donde hace falta: carrusel, reproductor y animaciones. Sin React ni otros frameworks |
| Hosting | Cloudflare Workers (static assets) |

## Estructura

```
src/
  components/   Hero, Work (carrusel), Vinyl, Player, Method, Contact…
  data/         songs.json (canciones) y contact.json
  i18n/         es.json, en.json
  layouts/      Base.astro (SEO, hreflang, Open Graph)
  pages/        [lang]/index.astro, 404, og, sitemap.xml, robots.txt
scripts/        fetch-songs.mjs (descarga de canciones y portadas)
public/         favicon, og.png y _redirects
```

## Puesta en marcha

Requiere Node 24 (`.node-version`).

```bash
npm install
npm run dev        # http://localhost:4321/es/  (en desarrollo la raíz da 404: abre /es/)
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Sirve `dist/` en local |
| `npm run songs` | Descarga las canciones de la playlist y sus portadas a `songs.json` y `src/assets/covers` |
| `npm run og` | Regenera `public/og.png` capturando la plantilla `/og/` con un navegador sin interfaz (necesita Brave instalado en macOS) |

## Despliegue

La web se publica en **Cloudflare Workers** con la configuración de `wrangler.jsonc` (sirve `./dist`, con página 404 propia). El repositorio está conectado a Cloudflare: cada push a `main` publica la web. Pendiente: dominio propio (al tenerlo, cambiar `site` en `astro.config.mjs`).

## Decisiones técnicas

- **La redirección `/` → `/es/` vive solo en `public/_redirects`.** Si también se declarara en `astro.config.mjs`, la build de vista previa de Cloudflare la duplicaría y fallaría (error 100324).
- **Canciones sin API oficial.** `scripts/fetch-songs.mjs` lee la página pública de embed de Spotify, porque la API oficial exige Premium y no devuelve playlists con credenciales de cliente. Al volver a ejecutarlo conserva los colaboradores ya confirmados.
- **Sin librerías extra**: el carrusel usa `scroll-snap`, transiciones y `@keyframes` de CSS antes que dependencias.

## Cómo se ha construido

Proyecto desarrollado con **Claude Code** a partir de un brief de diseño y de producto (`CLAUDE.md`) con tokens de color, tipografías, estructura de la página y reglas de trabajo, y un commit por fase. El diseño parte de referencias propias que se fueron retocando; las decisiones de producto, el contenido y la revisión son míos.

## Derechos

Las canciones y portadas pertenecen a sus autores y se enlazan o acreditan; el código de este repositorio no se publica con licencia de reutilización.
