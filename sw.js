// Offline shell for the linear algebra study app.
const CACHE = 'la-v33';
const SHELL = [
 "index.html",
 "app.js",
 "app.css",
 "manifest.webmanifest",
 "switch.json",
 "audio/s11-1.mp3",
 "audio/s12-1.mp3",
 "audio/s12-2.mp3",
 "audio/s13-1.mp3",
 "audio/s13-2.mp3",
 "audio/s14-1.mp3",
 "audio/s14-2.mp3",
 "audio/s16-1.mp3",
 "audio/s16-2.mp3",
 "audio/s17-1.mp3",
 "audio/s17-2.mp3"
];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
// Only ever clear this app's own old caches: the GitHub Pages origin is shared
// with other apps, and their caches must survive our activation.
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.indexOf('la-') === 0).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((hit) => hit || fetch(request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
      return response;
    }).catch(() => caches.match('index.html')))
  );
});
