// Descarga una vez las canciones de la playlist "By Parapé" y sus portadas.
// Uso: npm run songs
// Lee la página pública de embed de Spotify (sin claves). La API oficial exige Premium
// desde feb. 2026 y no devuelve playlists con Client Credentials.
// Al volver a ejecutarlo conserva los colaboradores ya confirmados en songs.json.
// Tras editar la playlist, la caché de Spotify puede servir la versión antigua unos minutos: revisa la lista que imprime.
import { readFile, writeFile, mkdir, readdir, unlink } from "node:fs/promises";
import assert from "node:assert/strict";

const PLAYLIST_ID = "2o0YKw0G4LQTkgBxKHfLgb";
const SONGS_FILE = "src/data/songs.json";
const COVERS_DIR = "src/assets/covers";
const ROLES = {
  es: ["Producción", "Composición", "Ingeniería de sonido"],
  en: ["Production", "Songwriting", "Sound engineering"],
};

const slugify = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
assert.equal(slugify("PIENSAS EN NOSOTROS? - Remix"), "piensas-en-nosotros-remix");
assert.equal(slugify("It's Not That Bad"), "it-s-not-that-bad");

async function embed(type, id) {
  const res = await fetch(`https://open.spotify.com/embed/${type}/${id}`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  });
  if (!res.ok) throw new Error(`${type} ${id}: HTTP ${res.status}`);
  const json = (await res.text()).match(/<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)?.[1];
  if (!json) throw new Error(`${type} ${id}: no hay __NEXT_DATA__ (Spotify ha cambiado la página)`);
  return JSON.parse(json).props.pageProps.state.data.entity;
}

const previous = JSON.parse(await readFile(SONGS_FILE, "utf8").catch(() => "[]"));
const playlist = await embed("playlist", PLAYLIST_ID);
await mkdir(COVERS_DIR, { recursive: true });

const songs = [];
for (const { uri } of playlist.trackList) {
  const id = uri.split(":").pop();
  const track = await embed("track", id);

  let slug = slugify(track.title);
  if (songs.some((s) => s.id === slug)) slug += `-${id.slice(0, 6).toLowerCase()}`;

  const biggest = track.visualIdentity.image.reduce((a, b) => (b.maxWidth > a.maxWidth ? b : a));
  const img = await fetch(biggest.url);
  if (!img.ok) throw new Error(`portada de ${track.title}: HTTP ${img.status}`);
  await writeFile(`${COVERS_DIR}/${slug}.jpg`, Buffer.from(await img.arrayBuffer()));

  songs.push({
    id: slug,
    title: track.title,
    year: track.releaseDate ? new Date(track.releaseDate.isoString).getUTCFullYear() : null,
    roles: ROLES,
    collaborators: previous.find((p) => p.spotifyUri === uri)?.collaborators ?? [],
    spotifyUri: uri,
    spotifyUrl: `https://open.spotify.com/track/${id}`,
    cover: `covers/${slug}.jpg`,
  });
  console.log(`✓ ${track.title} (${songs.at(-1).year}) — ${track.artists.map((a) => a.name).join(", ")}`);
}

await writeFile(SONGS_FILE, JSON.stringify(songs, null, 2) + "\n");

// Borra las portadas de canciones que ya no están en la playlist.
for (const file of await readdir(COVERS_DIR)) {
  if (!songs.some((s) => s.cover === `covers/${file}`)) {
    await unlink(`${COVERS_DIR}/${file}`);
    console.log(`✗ ${file} (ya no está en la playlist)`);
  }
}
console.log(`\n${songs.length} canciones → ${SONGS_FILE}`);
