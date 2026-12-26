const CACHE_NAME = 'ascend-shell-v33';
const APP_FILES = ['./', './index.html', './styles.css', './guides.js', './products.js', './academy.js', './app.js', './react-ui.js', './features.js', './journal.js', './vendor/react.production.min.js', './vendor/react-dom.production.min.js', './vendor/htm.umd.js', './manifest.webmanifest', './icons/apple-touch-icon.png', './icons/logo-64.png', './icons/logo-192.png', './icons/logo-512.png', './vendor/gsap.min.js', './vendor/fonts/instrument-serif-latin-400-italic.woff2', './vendor/fonts/instrument-serif-latin-ext-400-italic.woff2', './vendor/fonts/urbanist-latin-wght-normal.woff2', './vendor/fonts/urbanist-latin-ext-wght-normal.woff2'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      if (event.request.mode === 'navigate') return caches.match('./index.html');
      return Response.error();
    }))
  );
});
