const CACHE_NAME = 'bintang-sholat-v1.5.1';
const ASSETS = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './register-sw.js',
  './manifest.webmanifest',
  './kak3d.jpg',
  './sl-icon.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './dub-belajar.mp3',
  './dub-hadiah.mp3',
  './dub-hafalan-lulus.mp3',
  './dub-sahur.mp3',
  './dub-sholat.mp3',
  './dub-stop-hp.mp3',
  './dub-subuh.mp3',
  './dub-tercatat.mp3',
  './dub-tidur.mp3'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).then((res) => {
      if (res && res.status === 200 && res.type === 'basic') {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
