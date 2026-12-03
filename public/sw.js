/* Sellzen service worker — ataylab MINIMAL va xavfsiz.
 *  • HTML (sahifa) avval tarmoqdan olinadi: yangi versiya deploydan keyin keyingi ochilishdayoq keladi (qayta o'rnatish kerak emas).
 *    Muvaffaqiyatli olingan sahifa oxirgi nusxa sifatida saqlanadi.
 *  • Internet sekin yoki uzilib-ulanayotgan bo'lsa: tarmoq 5 soniyada javob bermasa yoki xato bersa — oxirgi saqlangan sahifa ochiladi
 *    (faqat u ishlatadigan /assets/* fayllar keshda bo'lsa — aks holda oq ekran bo'lmasin deb tarmoqni kutamiz).
 *    Saqlangan nusxa bo'lmasa — tarmoq oxirigacha kutiladi (sekin internetda ham ochiladi), bir marta qayta uriniladi.
 *  • /assets/* (nomi tarkibiga bog'liq xeshli fayllar) keshlanadi: ikkinchi ochilish tezroq.
 *  • API, audio, media va boshqa hamma narsa tarmoqqa BORADI (SW aralashmaydi): eskirgan javob yoki to'lib ketgan xotira xavfi yo'q.
 *  • Qurilmada internet o'chiq (offline) yoki saqlangan sahifa yo'q va tarmoq ishlamasa — /offline.html.
 * Xato bo'lsa o'chirish: sayt manzili oxiriga ?nosw=1 qo'shib oching (ro'yxatdan o'tmaydi va eskisini o'chiradi). */
const SHELL = 'sz-shell-v2';
const ASSETS = 'sz-assets-v1';
const KEEP = new Set([SHELL, ASSETS]);
const PAGE = '/__shell';            // oxirgi muvaffaqiyatli sahifa (kalit)
const SLOW_MS = 5000;               // shundan keyin saqlangan nusxa ko'rsatiladi
const ASSET_LIMIT = 120;            // eski xeshli fayllar cheksiz yig'ilmasin

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.add(new Request('/offline.html', { cache: 'reload' }))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (!KEEP.has(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Saqlangan sahifa faqat u ishlatadigan barcha /assets/* fayllar keshda bo'lsa yaraydi (aks holda deploydan keyin oq ekran bo'lardi). */
async function usableShell() {
  const shell = await caches.open(SHELL);
  const hit = await shell.match(PAGE);
  if (!hit) return null;
  const html = await hit.clone().text();
  const refs = [...new Set(html.match(/\/assets\/[\w.-]+\.(?:js|css)/g) || [])];
  const assets = await caches.open(ASSETS);
  for (const r of refs) if (!(await assets.match(r))) return null;
  return hit;
}

async function saveShell(res) {
  try {
    const type = res.headers.get('content-type') || '';
    if (res.ok && res.status === 200 && type.includes('text/html')) await (await caches.open(SHELL)).put(PAGE, res);
  } catch { /* saqlash shart emas */ }
}

async function navigate(req, isApp) {
  const net = fetch(req).then((res) => { if (isApp) void saveShell(res.clone()); return res; });
  net.catch(() => undefined);
  if (!isApp) return netOrOffline(req, net);
  // Tarmoq tez javob bersa — o'sha; sekin bo'lsa yoki xato bersa — saqlangan nusxa (bo'lsa)
  const first = await Promise.race([net.then((r) => ({ r }), () => ({ err: true })), wait(SLOW_MS).then(() => ({ slow: true }))]);
  if (first.r) return first.r;
  // Qurilmada internet umuman o'chiq — avvalgidek offlayn sahifa (eskirgan ilova xatolar bilan ochilmasin)
  if (self.navigator && self.navigator.onLine === false) return netOrOffline(req, net, true);
  const cached = await usableShell();
  if (cached) return cached;
  return netOrOffline(req, net, true);
}

/** Saqlangan nusxasiz: sekin bo'lsa ham tarmoqni oxirigacha kutamiz; xato bo'lsa bir marta qayta urinamiz; baribir bo'lmasa — offlayn sahifa. */
async function netOrOffline(req, net, isApp = false) {
  try { return await net; } catch { /* qayta urinish */ }
  try { await wait(1500); const res = await fetch(req); if (isApp) void saveShell(res.clone()); return res; } catch { /* offlayn */ }
  return (await caches.match('/offline.html')) || new Response('Offline', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
}

async function trimAssets(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - ASSET_LIMIT; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // Faqat ilova sahifalari (API, media, offlayn sahifaning o'zi emas)
    if (url.pathname.startsWith('/api/') || url.pathname === '/offline.html') return;
    // Ilova (SPA) — faqat bosh manzil (PWA start_url: /?source=pwa); ochiq sahifalar (/vositalar/…, /r/…) saqlanmaydi
    e.respondWith(navigate(req, url.pathname === '/' || url.pathname === '/index.html'));
    return;
  }
  // Xeshli fayllar: avval keshdan (mazmuni o'zgarmaydi), yo'q bo'lsa tarmoqdan va keshga
  if (url.pathname.startsWith('/assets/')) {
    e.respondWith((async () => {
      const cache = await caches.open(ASSETS);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok && res.status === 200) cache.put(req, res.clone()).then(() => trimAssets(cache)).catch(() => undefined);
      return res;
    })());
  }
});
