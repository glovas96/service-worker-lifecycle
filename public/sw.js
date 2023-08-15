/* Версию меняй руками, чтобы увидеть waiting → skipWaiting */
const VERSION = 'v3';
const CACHE = `lifecycle-${VERSION}`;
const SHELL = ['/', '/index.html', '/app.js', '/sw.js'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => {
      // НЕ вызываю skipWaiting — ждём кнопку в UI
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => {
          self.clients.matchAll().then((clients) => {
            clients.forEach((c) => c.postMessage({ type: 'LOG', msg: `delete cache ${key}` }));
          });
          return caches.delete(key);
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(event.request).then((hit) => hit || fetch(event.request).then((res) => {
        if (event.request.url.includes(self.location.origin)) {
          cache.put(event.request, res.clone());
        }
        return res;
      }))
    )
  );
});