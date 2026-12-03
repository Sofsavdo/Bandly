// PWA butunligi: manifest to'g'ri va hamma fayl mavjud; service worker xavfsiz (API/audio keshlanmaydi, sahifa har doim tarmoqdan); offlayn sahifa mustaqil.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import vm from 'node:vm';

const m = JSON.parse(readFileSync('public/manifest.webmanifest', 'utf8')) as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
for (const k of ['name', 'short_name', 'id', 'start_url', 'scope', 'display', 'icons', 'theme_color', 'background_color']) assert.ok(m[k], `manifest.${k} bor`);
assert.equal(m.display, 'standalone');
const files = (a: { src: string }[]) => a.map((x) => x.src.split('?')[0]!);
const fileOf = (src: string) => `public${src}`;
for (const src of [...files(m.icons), ...files(m.screenshots ?? []), ...files((m.shortcuts ?? []).flatMap((s: { icons?: { src: string }[] }) => s.icons ?? []))]) assert.ok(existsSync(fileOf(src)), `manifestdagi fayl yo‘q: ${src}`);
assert.ok(m.icons.some((i: { sizes: string }) => i.sizes === '192x192') && m.icons.some((i: { sizes: string }) => i.sizes === '512x512'), '192 va 512 ikonka');
assert.ok(m.icons.some((i: { purpose?: string }) => i.purpose === 'maskable'), 'maskable ikonka (Android doira/yumaloq ko‘rinish)');
assert.ok((m.screenshots ?? []).some((s: { form_factor?: string }) => s.form_factor === 'narrow') && (m.screenshots ?? []).some((s: { form_factor?: string }) => s.form_factor === 'wide'), 'telefon va kompyuter skrinshotlari (boyitilgan o‘rnatish oynasi)');
for (const s of m.screenshots ?? []) { const [w, h] = String(s.sizes).split('x').map(Number); assert.ok(w! > 0 && h! > 0 && statSync(fileOf(s.src)).size < 400_000, `skrinshot hajmi: ${s.src}`); }
for (const s of m.shortcuts ?? []) assert.ok(String(s.url).startsWith('/') && !String(s.url).startsWith('//'), `yorliq manzili scope ichida: ${s.url}`);

// service worker
const sw = readFileSync('public/sw.js', 'utf8');
new vm.Script(sw); // sintaksis to'g'ri
assert.ok(!/cache\.put\([^)]*api/i.test(sw), 'API keshlanmaydi');
assert.match(sw, /req\.mode === 'navigate'/, 'sahifa so‘rovi alohida ishlanadi');
assert.match(sw, /const net = fetch\(req\)/, 'sahifa avval tarmoqdan (yangi versiya darhol keladi)');
assert.match(sw, /SLOW_MS = \d+/, 'sekin tarmoqda — saqlangan nusxa (kutish chegarasi)');
assert.match(sw, /usableShell/, 'saqlangan nusxa faqat uning /assets/ fayllari keshda bo‘lsa (oq ekran bo‘lmaydi)');
assert.match(sw, /offline\.html/, 'tarmoq ham, nusxa ham yo‘q — offlayn sahifa');
assert.match(sw, /startsWith\('\/assets\/'\)/, 'faqat xeshli /assets/ fayllari keshlanadi');
assert.ok(!/\/audio\//.test(sw.replace(/\/\*[\s\S]*?\*\//g, '')), 'audio ga (kodda) tegilmaydi');
assert.ok(!/respondWith[^;]*api/i.test(sw) && /startsWith\('\/api\/'\)[^\n]*return;/.test(sw), 'API so‘rovlariga SW javob bermaydi');
assert.match(sw, /req\.method !== 'GET'/, 'faqat GET');
assert.match(sw, /skipWaiting/); assert.match(sw, /clients\.claim/);

// offlayn sahifa: mustaqil (tashqi fayl so'ramaydi)
const off = readFileSync('public/offline.html', 'utf8');
assert.ok(!/(src|href)=["'](?!#|data:|javascript:)/i.test(off.replace(/<a[^>]*>/g, '')), 'offline.html tashqi resurs so‘ramaydi');
assert.match(off, /Internet aloqasi yo‘q/);

// index.html: manifest va iOS metalar
const html = readFileSync('index.html', 'utf8');
for (const t of ['rel="manifest"', 'apple-mobile-web-app-capable', 'apple-touch-icon', 'theme-color']) assert.ok(html.includes(t), `index.html: ${t}`);
console.log('pwa.test: OK');
