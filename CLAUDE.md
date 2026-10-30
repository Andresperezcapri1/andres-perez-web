# BRIEF — Web de Andrés Pérez (productor musical)

> Documento de contexto para Claude Code. Cópialo a la raíz del proyecto como `CLAUDE.md`. Lo marcado como **PENDIENTE** o entre `[corchetes]` no está decidido: pregunta antes de inventarlo.
> Versión 2: incluye las decisiones de la maqueta visual (escritorio 1440 px y móvil 390 px). Los archivos de `design/` son **referencia de markup y estilos**, no código de producción: se reconstruyen en Astro + Tailwind.

## 1. Objetivo

Landing de portfolio para **vender servicios musicales** (producción, composición, ingeniería de sonido).

- **Público:** artistas que quieren colaborar, sellos y marcas.
- **Acciones deseadas:** escuchar, seguir en redes y escribir.
- **Nombre artístico:** Andrés Pérez.
- **Cargos (los tres, en todas las canciones):** Productor · Compositor · Ingeniero de sonido.
- **Idiomas:** español e inglés.

## 2. Stack y restricciones técnicas

- **Astro** (sitio estático) + **Tailwind CSS v4**.
- JS solo donde haga falta (carrusel, reproductor, animaciones). Sin React ni otros frameworks salvo que se pida.
- **No añadir librerías sin preguntar.** Preferir CSS (`scroll-snap`, transiciones, `@keyframes`) antes que una librería.
- Fuentes **autoalojadas** con `@fontsource` (no Google Fonts por CDN).
- Rutas por idioma: `/es/` y `/en/`. Textos en archivos de idioma, no incrustados en componentes.
- Datos de canciones en `src/data/songs.json`.
- **Hosting:** Cloudflare Workers (static assets, configuración en `wrangler.jsonc`: 404 propia y `public/_redirects` para / → /es/), conectado al repositorio privado de GitHub `Andresperezcapri1/andres-perez-web`: cada push a `main` publica la web en https://andres-perez.andresperezcapri.workers.dev. **Dominio:** PENDIENTE (al tenerlo, añadirlo en Cloudflare y cambiar `site` en astro.config.mjs).
- Git desde el inicio; un commit por fase.

## 3. Sistema de diseño

### Colores (única fuente de verdad: no inventar otros)

| Token | Hex | Uso |
|---|---|---|
| `ink` | `#262423` | Fondo oscuro / texto sobre claro |
| `bone` | `#f7f3ed` | Fondo claro / texto sobre oscuro |
| `accent` | `#ed8507` | Acento (botones, números, palabra en cursiva sobre oscuro, fondo de Contacto) |

```css
@theme {
  --color-ink: #262423;
  --color-bone: #f7f3ed;
  --color-accent: #ed8507;
  --font-display: "Oswald", sans-serif;
  --font-serif: "Instrument Serif", serif;
  --font-body: "Raleway", sans-serif;
}
```

- Tonos intermedios solo por **opacidad** de estos tres: texto secundario sobre oscuro `bone/80`, bordes `bone/40`, banda de sección alternativa `bone/5` sobre `ink`, pistas de progreso `bone/25`.
- **Contraste:** `accent` sobre `bone` es bajo (~2,5:1). Sobre fondo claro, el título en cursiva va en `ink`, no en naranja. Sobre `accent` el texto es `ink`. En el icono de reproducir sobre `ink`, el triángulo es `accent`.

### Tipografías

- **Títulos:** Oswald semibold 600. Los títulos de sección (h2) van en tipo frase, no en mayúsculas (decisión oct. 2026); el hero, la navegación, los botones y las etiquetas siguen en mayúsculas.
- **Contraste dentro de títulos:** Instrument Serif *italic*, minúsculas (una palabra clave por título; en oscuro, naranja; en claro, `ink`).
- **Cuerpo:** Raleway regular 400.

### Escala (escritorio / móvil)

| Elemento | Escritorio | Móvil |
|---|---|---|
| Hero (Oswald, tipo cartel) | Solo "ANDRÉS" a ancho completo (31,2 cqw ≈ 434 px en 1440); "Pérez" en sr-only | "ANDRÉS" / "PÉREZ" en dos líneas a ancho completo (31,2 / 40,5 cqw ≈ 112 / 145 px en 390) |
| Título de sección (Oswald / palabra serif) | 72 / 84 px | 48 / 56 px |
| Titular de Contacto (Oswald / serif) | 130 / 150 px | 72 / 84 px |
| Etiqueta de sección ("03 — Trabajos") | 15 px, tracking .22em, mayúsculas | 12 px, tracking .2em |
| Cuerpo | 19 px (hero 19, otros 16-19) | 16 px |
| Número del método | 80 px | 56 px |

### Componentes

- **Botón primario:** píldora `accent`, texto `ink`, Oswald 600 mayúsculas, tracking .08em, padding 16×30 (móvil: ancho completo).
- **Botón secundario:** píldora con borde `bone`, mismo texto. En fondo naranja: botón `ink` con texto `accent`.
- **Etiqueta/pill:** borde `bone`, mayúsculas, tracking .12em (los tres cargos).
- **Cinta (marquee):** banda `accent`, texto `ink`, Oswald 600 mayúsculas con "Producción / Composición / Ingeniería de sonido" repetido; scroll horizontal continuo en CSS (pausa con `prefers-reduced-motion`).
- **Disco decorativo:** *(sustituido por `Vinyl.astro` en la V4)* círculo con anillos concéntricos (`repeating-radial-gradient` de `ink` y `bone/10`), centro `accent`, agujero `ink` con borde `bone`, reflejo cónico. Escritorio 440 px, móvil 240 px. Propuesta: rotación lenta.
- **Caja de CD (jewel case):** *(eliminada en la V4 de Trabajos)* 240×240 px, borde fino `ink/35`, lomo izquierdo de 16 px (`bone/22`), brillo diagonal (`linear-gradient` 115° blanco .38 → 0 → .14), sombra suave inferior, radio 3 px. Portada dentro, a la derecha del lomo.

### Estética y movimiento

Retro, con animaciones. Propuestas a confirmar: cinta en movimiento, rotación lenta del disco, aparición suave al hacer scroll, y brillo que se desplaza al pasar el ratón por una caja. Respetar siempre `prefers-reduced-motion`.

## 4. Referencia visual (inspiración, NO clonar)

https://dataconale.com/ — se toma el ritmo y las ideas de interacción: titular grande con una palabra en cursiva serif, secciones numeradas, cinta de texto, contacto con titular enorme y botón de copiar email, enlace "saltar al contenido", metadatos OG. No se toman textos, estructura exacta, colores ni código.

## 5. Estructura de la página (orden y ritmo de color)

| # | Sección | Fondo | Notas |
|---|---|---|---|
| — | **Header** | `ink` | Nombre en Oswald; nav: Sobre mí, Trabajos, Método, Contacto; selector ES/EN. Móvil: nombre + ES/EN + botón menú (44 px) con menú desplegable. |
| — | **Hero** | `ink` | Tipo cartel a pantalla completa: nombre a ancho completo, foto circular en medio y la cinta cruzándolo. Ver orden abajo. |
| — | **Cinta** | `accent` | Marquee de servicios fina (12-14 px), dentro del hero, inclinada −3°: por encima del nombre y por debajo de la foto. |
| 02 | **Sobre mí** | `ink` + `bone/5` | Retrato (420×520) a la izquierda y texto a la derecha; título "Hola, soy *Andrés.*"; tres pills de cargos. Móvil: título, foto, texto, pills. |
| 03 | **Trabajos** | `ink` | Carrusel de vinilos con vista de detalle funda + disco (sección 6) y embed de Spotify. |
| 04 | **Método de trabajo** | `ink` | Título "Cómo *trabajo.*"; 4 pasos numerados 01-04 en `accent` con línea superior `bone/40`. Escritorio: 4 columnas. Móvil: lista vertical. |
| 05 | **Contacto** | `accent` | Titular "Hagamos *música.*" (propuesta de copy); email grande con botón **Copiar**; móvil con `tel:` en el teléfono; redes. Sin formulario. |
| — | **Footer** | `ink` | "© 2026 Andrés Pérez" y "Volver arriba ↑". |

**Hero (decisión oct. 2026, inspirado en "Brutalist Billboard"):** ocupa toda la pantalla; el nombre en Oswald llena el ancho; sin serif en el hero (la serif cursiva sigue en los títulos de sección). Sin disco, sin cargos ni lema, sin fila de logos ni tarjetas. Foto circular en medio (de momento un círculo provisional; la foto se sube luego).
**Hero, orden en escritorio:** "ANDRÉS" de borde a borde con la foto en el centro y la cinta cruzándolo → botones "Escuchar trabajos" / "Hablemos" (contorno, relleno naranja al pasar el ratón) justo debajo; el conjunto centrado en vertical.
**Hero, orden en móvil:** ANDRÉS / PÉREZ en dos líneas con la foto en la unión y la cinta cruzándolas → botones apilados y a ancho completo.

**Contenido PENDIENTE (en la maqueta aparece entre `[corchetes]`):** lema del hero; foto y bio (ES/EN); títulos y descripción de los 4 pasos (los de la maqueta — Brief, Producción, Mezcla, Máster y entrega — son una propuesta); email; móvil; enlaces de redes; titular de Contacto.

## 6. Trabajos: carrusel de vinilos (componente clave)

**Fuente:** playlist de Spotify "By Parapé" (11 canciones): https://open.spotify.com/playlist/2o0YKw0G4LQTkgBxKHfLgb

**Datos por canción** (`src/data/songs.json`):

```json
{
  "id": "slug-de-la-cancion",
  "title": "Título",
  "year": 2026,
  "roles": { "es": ["Producción", "Composición", "Ingeniería de sonido"], "en": ["Production", "Songwriting", "Sound engineering"] },
  "collaborators": [],
  "spotifyUri": "spotify:track:XXXXXXXX",
  "spotifyUrl": "https://open.spotify.com/track/XXXXXXXX",
  "cover": "/covers/slug.jpg"
}
```

Todas las canciones: productor, compositor e ingeniero de sonido. Título, año y colaboradores: **PENDIENTE** (sacarlos de Spotify y confirmarlos). Colaboradores: solo nombrar a quien haya dado permiso.

### Diseño V4 (oct. 2026, carrusel de vinilos; sustituye al carrusel de CDs)
- **Vinilo** (`Vinyl.astro`): portada impresa en círculo, borde con surcos, anillo de etiqueta, agujero y brillo.
- **Carrusel:** disco central grande y vecinos más pequeños (sin giro 3D); los extremos se desvanecen. Encima, título (Oswald 38 px; al cambiar, efecto scroll + panel de aeropuerto: el viejo sale por arriba y el nuevo entra por debajo en 0,35 s mientras sus letras giran hasta la definitiva (30 ms entre letras, 2-3 giros de 60 ms; título quieto en ~0,5-0,75 s), con destello naranja al asentarse. Se probaron el fundido y anime.js, y se descartaron) a la izquierda y año/roles a la derecha (desde 1024 px en una sola línea; en móvil y tableta, el año en una línea y los cargos debajo, cortando solo entre cargos). El disco se desliza al centro en 0,45 s (ease-out). Debajo, flechas ←/→, reproducir (64 px) y "Abrir en Spotify". Móvil: un disco central (224 px) con los vecinos asomando y puntos de posición. Sin avance automático.
- **Fondo:** `ink` fijo, texto `bone`, palabra serif en `accent`; botón reproducir `accent` con triángulo `ink` (se probó alternar `accent`/`ink` por canción y se descartó, oct. 2026).
- **Detalle:** tocar el disco central (o Enter en la pista) desvanece el carrusel; entra la funda por la izquierda y el disco sale rodando hasta la mitad; al lado, título, año/roles, reproducir y "Abrir en Spotify". "←" o Escape vuelven y el foco regresa a la pista.
- **Sonando:** el disco de la canción que suena gira (3 s por vuelta). **Modo DJ:** si suena una canción y cambias de disco, se para la actual y empieza la nueva (con flechas, teclado o clic se pide al instante y Spotify carga mientras el disco se desliza; deslizando, al parar); si no sonaba nada, no empieza nada.
- Todo respeta `prefers-reduced-motion` (sin transiciones ni giro). Objetivos táctiles ≥ 44 px.

### Portadas
Se descargan una vez con `npm run songs` (`scripts/fetch-songs.mjs`), que genera `src/data/songs.json` y guarda las portadas (640 px) en `src/assets/covers/` para que Astro las optimice. El script lee la página pública de embed de Spotify, sin claves. **Decisión de octubre de 2026:** no se usa la API oficial porque desde febrero de 2026 exige Premium y no devuelve las canciones de una playlist con Client Credentials. Al volver a ejecutarlo se conservan los `collaborators` ya escritos. La web no depende de Spotify para mostrarlas. Las portadas de la maqueta son composiciones provisionales, no las reales.

## 7. Reproductor (Spotify embebido)

- **iFrame API de Spotify** con **un único reproductor** reutilizado (`loadUri`), nunca un iframe por canción.
- **Sin barra propia** (decisión del autor, oct. 2026): bajo el carrusel (o el detalle) solo se muestra el embed oficial de Spotify (152 px de alto), que aparece tras el primer clic en reproducir.
- El audio solo empieza con un clic/toque. El script de Spotify se carga **tras la primera interacción** (rendimiento y cookies).
- Sin aviso de fragmentos de 30 s (quitado por decisión del autor, oct. 2026); se mantiene "Abrir en Spotify".
- No depender de `preview_url` de la API de Spotify.

## 8. Requisitos transversales

- **Mobile-first**, probar en móvil de gama media.
- **Accesibilidad:** HTML semántico, `<button>` y `<a>` reales, `aria-label` en botones de icono, foco visible, `alt` en imágenes, teclado en el carrusel (`←` `→`), `prefers-reduced-motion`, enlace "saltar al contenido".
- **SEO:** `title`, `description`, Open Graph (1200×630), `theme-color`, `hreflang` ES/EN, `sitemap.xml`.
- **Rendimiento:** imágenes con `astro:assets`, `font-display: swap`, JS mínimo.
- **Cookies/RGPD:** el reproductor de Spotify usa cookies de terceros; cargarlo solo tras clic ayuda. **Analítica: PENDIENTE.**
- **Derechos:** portadas y canciones de terceros con enlace y crédito; confirmar permisos con colaboradores.

## 9. Fases de trabajo

1. Proyecto Astro + Tailwind + tokens de diseño + fuentes (página de prueba).
2. Layout base: header, footer, menú móvil, i18n ES/EN.
3. Hero (escritorio y móvil) + cinta.
4. Sobre mí.
5. Datos de canciones + script de portadas.
6. Carrusel de CDs (CSS) y comportamiento hover/táctil.
7. Reproductor Spotify.
8. Método de trabajo y Contacto.
9. Animaciones (con `prefers-reduced-motion`).
10. Revisión: móvil, accesibilidad, rendimiento, SEO.
11. Despliegue (hosting y dominio).

## 10. Reglas para Claude Code

- Un cambio concreto por vez; no hacer "toda la web" de golpe.
- Explicar el código solo cuando el autor lo pida (viene de Java y está aprendiendo el ecosistema JS).
- Usar solo los tokens de color y tipografía definidos arriba; nada de colores o fuentes nuevos.
- Preguntar antes de añadir dependencias o decidir algo marcado como PENDIENTE.
- Los archivos de `design/` guían la apariencia: respetar medidas, orden y jerarquía; no copiarlos tal cual.
- Commit al terminar cada fase.

### Skills principales: `caveman` y `ponytail`

- Usar **caveman** (respuestas breves) y **ponytail** (el cambio más pequeño que resuelve la tarea) por defecto en este proyecto. Para revisar: `ponytail-review`; para cambios acotados: `surgical-patch`, `lean-build`, `verify-and-stop`.
- **Colores y fuentes:** solo los de la sección 3. Ninguna skill (`frontend-design`, `theme-factory`, `ui-ux-pro-max`…) puede proponer ni aplicar otros. Si cambian, el autor lo comunicará.

### Skill `ui-ux-pro-max`

Instalada en `.claude/skills/ui-ux-pro-max` (https://github.com/nextlevelbuilder/ui-ux-pro-max-skill). Usarla en todo trabajo de interfaz (componentes, layout, animación, accesibilidad, revisión), con estas reglas:

- **Este brief manda sobre la skill.** No usar `--design-system` para elegir estilo, colores ni fuentes: ya están decididos (sección 3). Si la skill propone otra paleta, tipografía o patrón de landing, se ignora.
- **Para qué sí:** guías de stack (`--stack astro`, `--stack html-tailwind`), buenas prácticas de UX (`--domain ux`: carrusel, foco, `prefers-reduced-motion`, objetivos táctiles…) y la checklist de Quick Reference §1–§3 como revisión antes de cerrar cada fase.
- **Iconos:** la skill recomienda Phosphor/Heroicons para React. Aquí no hay React: SVG inline. No añadir paquetes de iconos sin preguntar.
- **Animación:** la skill sugiere GSAP (`--motion`, `--domain gsap`). No usarlo sin preguntar; priorizar CSS como dice la sección 2.
- Consulta: `python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<consulta>" --stack astro` (o `--domain ux`).

## 11. Pendientes

- [x] Lema del hero: eliminado del diseño (oct. 2026)
- [x] Foto circular del hero (src/assets/hero/andres.jpg: versión en blanco y negro con contorno naranja, recorte cuadrado 680 px)
- [x] Foto de Sobre mí (src/assets/about/andres.jpg, 840×1040)
- [x] Bio (ES/EN)
- [x] Títulos y descripciones de los 4 pasos del método (Escucha, Producción, Mezcla, Máster y entrega) + nota de servicios sueltos
- [x] Email y número de móvil (src/data/contact.json)
- [x] Enlaces de redes: eliminados del diseño (oct. 2026)
- [ ] Lista final de canciones: título, año, colaboradores
- [x] Titular de Contacto: "Hagamos música." (sin línea extra debajo); título de Trabajos: "Mis trabajos."
- [x] Hosting (Cloudflare, oct. 2026)
- [ ] Dominio propio
- [ ] ¿Analítica? ¿Aviso de cookies?
- [x] Logo: monograma "AP" en círculo (Oswald) + nombre; al hacer scroll queda solo el monograma (decidido oct. 2026)
