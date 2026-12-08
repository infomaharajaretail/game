
const CACHE_NAME = "little-lines-v1";

const APP_FILES = [
  "/game/",
  "/game/index.html",
  "/game/manifest.json",
  "/game/css/style.css",
  "/game/js/app.js",
  "/game/js/audio.js",
  "/game/js/lessons.js",

  "/game/assets/audio/back.mp3",
  "/game/assets/audio/clear.mp3",
  "/game/assets/audio/click.mp3",
  "/game/assets/audio/music.wav",
  "/game/assets/audio/stars.mp3",
  "/game/assets/audio/success.mp3",
  "/game/assets/audio/voice-fantastic.mp3",
  "/game/assets/audio/voice-great-job.mp3",
  "/game/assets/audio/voice-keep-going.mp3",
  "/game/assets/audio/voice-wonderful.mp3",

  "/game/assets/icons/icon-192.png",
  "/game/assets/icons/icon-512.png"
];

// Install application and cache files
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

// Activate new version
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Network first, cache fallback
self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  if (!url.pathname.startsWith("/game/")) return;

  event.respondWith(
    fetch(request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();

          caches.open(CACHE_NAME)
            .then(cache => cache.put(request, copy));
        }

        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);

        if (cached) return cached;

        if (request.mode === "navigate") {
          return caches.match("/game/index.html");
        }

        return new Response("Offline - file not cached", {
          status: 503
        });
      })
  );
});
