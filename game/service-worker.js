const CACHE = "little-hands-v4-20261207";
const scope = new URL("./", self.location.href);
const files = ["index.html", "support.html", "manifest.json", "css/style.css", "js/config.js", "js/audio.js", "js/lessons.js", "js/app.js", "js/support.js", "js/offline.js", "assets/icons/hand.svg", "assets/audio/music.wav", "assets/audio/back.mp3", "assets/audio/clear.mp3", "assets/audio/click.mp3", "assets/audio/stars.mp3", "assets/audio/success.mp3", "assets/audio/voice-fantastic.mp3", "assets/audio/voice-great-job.mp3", "assets/audio/voice-keep-going.mp3", "assets/audio/voice-wonderful.mp3",  "assets/icons/icon-192.png",
"assets/icons/icon-512.png"];
self.addEventListener("install", (event) => event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(files.map((f) => new URL(f, scope).href))).then(() => self.skipWaiting())));
self.addEventListener("activate", (event) => event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => (key.startsWith("little-hands-") || key.startsWith("little-lines-")) && key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  event.respondWith(fetch(event.request).then((response) => {
    if (response.ok) { const copy = response.clone(); event.waitUntil(caches.open(CACHE).then((cache) => cache.put(event.request, copy))); }
    return response;
  }).catch(async () => (await caches.match(event.request)) || (event.request.mode === "navigate" ? await caches.match(new URL("index.html", scope).href) : new Response("Offline", { status: 503 }))));
});
