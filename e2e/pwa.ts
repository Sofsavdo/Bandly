// PWA sekin/uzilgan internetda (Playwright, haqiqiy service worker):
//   P1. Birinchi ochilish, sahifa 7 s kechikadi (saqlangan nusxa yo'q) — offlayn sahifa EMAS, sahifa kutib ochiladi
//   P2. Ochilgandan keyin: sahifa so'rovi 30 s osilib qoladi — 5 s atrofida saqlangan nusxa ochiladi
//   P3. Sahifa so'rovi bir marta uziladi (aborted) — saqlangan nusxa ochiladi, «Internet aloqasi yo'q» emas
//   P4. Saqlangan nusxaning /assets/ fayli keshda yo'q (yangi deploy) — nusxa ishlatilmaydi, oq ekran yo'q
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright') as typeof import('playwright');
if (!existsSync('dist/index.html')) throw new Error('dist/ yo‘q — avval `npm run build`');
const dir = mkdtempSync(join(tmpdir(), 'sz-e2e-pwa-'));
const PORT = 39600 + Math.floor(Math.random() * 300);
const base = `http://localhost:${PORT}`; // localhost — xavfsiz kontekst (SW ishlaydi)
const env: NodeJS.ProcessEnv = {};
for (const [k, v] of Object.entries(process.env)) if (!/KEY|TOKEN|SECRET|HAMYON|TELEGRAM|^AI_|GEMINI|ELEVEN|S3|ADMIN|PUBLIC_URL|PRICE|PAY_DEMO/i.test(k)) env[k] = v;
Object.assign(env, { PORT: String(PORT), HOST: '127.0.0.1', DB_PATH: join(dir, 'p.sqlite'), BACKUP_DISABLED: '1', NODE_ENV: 'test', API_RATE_PER_MIN: '5000' });
const srv = spawn(process.execPath, ['--import', 'tsx', 'server/index.ts'], { env, stdio: ['ignore', 'pipe', 'pipe'] });
let log = ''; srv.stdout.on('data', (c) => (log += c)); srv.stderr.on('data', (c) => (log += c));
const browser = await chromium.launch();
const step = async (name: string, fn: () => Promise<void>) => { const t0 = Date.now(); await fn(); console.log(`  ✓ ${name} (${Date.now() - t0} ms)`); };
const isApp = async (p: import('playwright').Page) => !/Internet aloqasi yo‘q/.test(await p.locator('body').innerText().catch(() => '')) && (await p.locator('#root *').count()) > 0;

try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(`${base}/api/health`)).ok) break; } catch { /* */ }
    if (i > 150 || srv.exitCode !== null) throw new Error('server ishga tushmadi:\n' + log);
    await new Promise((r) => setTimeout(r, 200));
  }
  const ctx = await browser.newContext({ locale: 'uz-UZ', viewport: { width: 390, height: 800 }, isMobile: true, serviceWorkers: 'allow' });
  const p = await ctx.newPage();
  const page = `${base}/?source=pwa&sw=1`;
  let mode: 'ok' | 'slow7' | 'hang' | 'abort' = 'slow7';
  await ctx.route((u) => u.pathname === '/' , async (r) => {
    if (r.request().resourceType() !== 'document' && !r.request().serviceWorker()) return r.continue(); // SW ichidan sahifa so'rovi — 'fetch' turi
    if (mode === 'slow7') { await new Promise((x) => setTimeout(x, 7000)); return r.continue(); }
    if (mode === 'hang') { await new Promise((x) => setTimeout(x, 30_000)); return r.abort('timedout').catch(() => undefined); }
    if (mode === 'abort') return r.abort('connectionreset');
    return r.continue();
  });

  await step('P1. Birinchi ochilish, sahifa 7 s kechikadi — kutib ochiladi (offlayn emas)', async () => {
    await p.goto(page, { timeout: 30_000 });
    await p.locator('#root *').first().waitFor({ timeout: 20_000 });
    assert.ok(await isApp(p));
    await p.waitForFunction(() => !!navigator.serviceWorker?.controller || navigator.serviceWorker?.ready.then(() => true), null, { timeout: 15_000 });
    // SW boshqaruvga o'tgach bir marta oddiy ochilish: sahifa va assets keshga tushadi
    mode = 'ok';
    await p.reload(); await p.locator('#root *').first().waitFor({ timeout: 20_000 });
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15_000 });
    await p.reload(); await p.locator('#root *').first().waitFor({ timeout: 20_000 });
    const cached = await p.evaluate(async () => !!(await (await caches.open('sz-shell-v2')).match('/__shell')));
    assert.ok(cached, 'oxirgi sahifa saqlandi');
  });

  await step('P2. Sahifa so‘rovi osilib qoladi — saqlangan nusxa ~5 s da ochiladi', async () => {
    mode = 'hang';
    const t0 = Date.now();
    await p.goto(page, { timeout: 20_000, waitUntil: 'domcontentloaded' });
    await p.locator('#root *').first().waitFor({ timeout: 15_000 });
    const dt = Date.now() - t0;
    assert.ok(dt < 12_000, `saqlangan nusxa tez ochildi (${dt} ms)`);
    assert.ok(await isApp(p), 'ilova ochildi, offlayn sahifa emas');
  });

  await step('P3. Sahifa so‘rovi uziladi — saqlangan nusxa, «Internet aloqasi yo‘q» emas', async () => {
    mode = 'abort';
    await p.goto(page, { timeout: 20_000, waitUntil: 'domcontentloaded' });
    await p.locator('#root *').first().waitFor({ timeout: 15_000 });
    assert.ok(await isApp(p));
  });

  await step('P4. Saqlangan nusxaning assets fayli keshda yo‘q — nusxa ishlatilmaydi (oq ekran yo‘q)', async () => {
    await p.evaluate(async () => { const c = await caches.open('sz-assets-v1'); for (const k of await c.keys()) await c.delete(k); });
    mode = 'abort';
    await p.goto(page, { timeout: 20_000, waitUntil: 'domcontentloaded' }).catch(() => undefined);
    await p.waitForTimeout(2500);
    const body = await p.locator('body').innerText();
    assert.ok(/Internet aloqasi yo‘q/.test(body) || (await p.locator('#root *').count()) > 0, 'oq ekran emas: ilova yoki offlayn sahifa');
    mode = 'ok';
  });
  await ctx.close();
  console.log('pwa e2e: OK');
} catch (e) {
  console.error(e); console.error(log.slice(-2000)); process.exitCode = 1;
} finally {
  await browser.close(); srv.kill(); rmSync(dir, { recursive: true, force: true });
}
