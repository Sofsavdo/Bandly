// Dars ekranidagi rasmlarni haqiqiy ilovada tekshirish (dizayn): dist/ ni xizmat qiladi, ikkita ekran rasmini oladi.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright') as typeof import('playwright');
const T: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.mp3': 'audio/mpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = createServer((q, r) => { const u = (q.url ?? '/').split('?')[0]!; let f = join('dist', u); if (!existsSync(f) || u.endsWith('/')) f = existsSync(join('dist', u, 'index.html')) && u !== '/' ? join('dist', u, 'index.html') : 'dist/index.html'; r.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); r.end(readFileSync(f)); }).listen(0);
const port = (srv.address() as { port: number }).port;
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2 });
const p = await ctx.newPage();
const done: Record<string, { n: number; best: number; at: number }> = {};
for (const id of ['ko.h1', 'ko.h2', 'ko.h3', 'ko.h4', 'ko.h5', 'ko.h6', 'ko.h7', 'ko.h8', 'ko.u1l1', 'ko.u1l2', 'ko.u1l3', 'ko.u2l1', 'ko.u2l2', 'ko.u2l3', 'ko.u3l1', 'ko.u3l2', 'ko.u3l3']) done[id] = { n: 1, best: 95, at: 1 };
await p.addInitScript(([d]) => { try { localStorage.setItem('bandly.course.v1', JSON.stringify({ ko: { srs: {}, done: d } })); localStorage.setItem('bandly.lang', 'uz'); } catch { /* */ } }, [done]);
await p.goto(`http://localhost:${port}/#/til/ko/${process.argv[2] ?? 'ko.u1l1'}`);
await p.getByRole('button', { name: /^Boshlash/ }).first().click();
const out = process.argv[3] ?? '/tmp/app';
let seenPick = false;
for (let g = 0; g < 80; g++) {
  if (await p.locator('.ex-learn .pic-img').count()) { await p.screenshot({ path: `${out}-learn.png` }); }
  if (await p.locator('.pic-opts').count()) { await p.screenshot({ path: `${out}-pick.png` }); seenPick = true; break; }
  if (await p.locator('.fb').count()) { await p.locator('.fb .btn').click(); continue; }
  if (await p.locator('.ex-learn').count()) { await p.locator('.ex-next').click(); continue; }
  const o = p.locator('.opts .opt:not(:disabled)'); if (await o.count()) { await o.first().click(); continue; }
  await p.waitForTimeout(100);
}
console.log('pick ko‘rindi:', seenPick);
await b.close(); srv.close();
