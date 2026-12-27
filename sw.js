/* ==========================================================================
   Edukasaun Timor Student Book — Service Worker
   - Network-First for app shell, lesson scripts, and word lists (fast updates)
   - Cache-First for immutable media (images & audio) to save mobile data
   ========================================================================== */

const SHELL_CACHE = "edukasaun-studentbook-shell-v13";
const RUNTIME_CACHE = "edukasaun-studentbook-runtime-v13";
const MEDIA_CACHE = "edukasaun-studentbook-media-v2";

const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./lessons/catalog.js",
  "./lessons/audio-transcripts.js",
  "./lessons/wordlist-en-tet.js",
  "./lessons/wordlist-tet-en.js",
  "./manifest.json?v=2",
  "./images/logo.png"
];

const MEDIA_EXT_RE = /\.(mp3|wav|ogg|m4a|jpg|jpeg|png|webp|svg)$/i;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter(
            (key) =>
              key.startsWith("edukasaun-studentbook-") &&
              key !== SHELL_CACHE &&
              key !== RUNTIME_CACHE &&
              key !== MEDIA_CACHE
          )
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Cache-First for images and audio so already-cached media plays instantly
  // without re-downloading over mobile data.
  if (MEDIA_EXT_RE.test(url.pathname) && !url.pathname.endsWith("/logo.png")) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((networkResponse) => {
          if (networkResponse && networkResponse.ok && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(MEDIA_CACHE).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // Network-First for HTML, CSS, JS, and data files so updates load cleanly while online.
  event.respondWith(
    fetch(request, { cache: "no-cache" })
      .then((networkResponse) => {
        if (networkResponse && networkResponse.ok && networkResponse.status === 200) {
          const copy = networkResponse.clone();
          caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
        }
        return networkResponse;
      })
      .catch(() => caches.match(request))
  );
});
