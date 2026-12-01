/* Sellzen service worker — ataylab MINIMAL va xavfsiz.
 *  • HTML (sahifa) DOIM tarmoqdan olinadi: yangi versiya deploydan keyin keyingi ochilishdayoq keladi (qayta o'rnatish kerak emas).
 *  • /assets/* (nomi tarkibiga bog'liq xeshli fayllar) keshlanadi: ikkinchi ochilish tezroq.
 *  • API, audio, media va boshqa hamma narsa tarmoqqa BORADI (SW aralashmaydi): eskirgan javob yoki to'lib ketgan xotira xavfi yo'q.
 *  • Internet yo'q bo'lsa — /offline.html.
 * Xato bo'lsa o'chirish: sayt manzili oxiriga ?nosw=1 qo'shib oching (ro'yxatdan o'tmaydi va eskisini o'chiradi). */
const SHELL = 'sz-shell-v1';
const ASSETS = 'sz-assets-v1';
const KEEP = new Set([SHELL, ASSETS]);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.add(new Request('/offline.html', { cache: 'reload' }))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (!KEEP.has(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Sahifa: har doim tarmoqdan; tarmoq yo'q bo'lsa — offlayn sahifa
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(async () => (await caches.match('/offline.html')) || new Response('Offline', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } })));
    return;
  }
  // Xeshli fayllar: avval keshdan (mazmuni o'zgarmaydi), yo'q bo'lsa tarmoqdan va keshga
  if (url.pathname.startsWith('/assets/')) {
    e.respondWith((async () => {
      const cache = await caches.open(ASSETS);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok && res.status === 200) cache.put(req, res.clone()).catch(() => undefined);
      return res;
    })());
  }
});
