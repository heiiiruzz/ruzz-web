const CACHE_NAME = 'ruzz-pwa-v1';
const APP_SHELL = [
  './',
  './index.html',
  './Ruzz.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './ruzzbulat.png',
  './logoruzz.png',
  './background.jpg',
  './back2.jpg',
  './back4.jpg',
  './homestay.jpg',
  './homestayNM.jpg',
  './grandmax.jpg',
  './kamar.jpg',
  './nmtravel.jpg',
  './supabase-config.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok && event.request.url.startsWith(self.location.origin)) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('./Ruzz.html');
          }
          return undefined;
        });
    })
  );
});
