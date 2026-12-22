// v2: 항상 최신 HTML/manifest를 받아 오도록 캐시 우회 (API·외부 이미지 제외)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method === 'GET' && req.url.startsWith(self.location.origin)) {
    event.respondWith(
      fetch(req, { cache: 'no-store' }).catch(() => fetch(req))
    );
    return;
  }
  event.respondWith(fetch(req));
});
