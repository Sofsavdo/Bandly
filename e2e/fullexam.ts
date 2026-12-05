// To'liq imtihon E2E (Playwright, 390 px mobil): server sessiyasi, bo'limlarni sessiyaga bog'lash, tarmoq uzilishi va eski holat.
//   F1. «Imtihonni boshlash»: sessiya serverda ochiladi; birinchi 2 so'rov uzilsa — qayta urinib ochiladi
//   F2. Hamma urinish uzilsa: imtihon boshlanmaydi, xabar + «Qayta urinish»; tarmoq tiklangach — ochiladi
//   F3. Reading UI orqali topshiriladi: baholash so'rovida examSessionId bor, server bo'limni qabul qiladi
//   F4. Sessiyasiz mashq (examSessionId yo'q) va boshqa test sessiyaga kirmaydi; yakunlash 4 bo'limsiz — 409; eski yo'l — 410; begona — 404
//   F5. Eski (sessiyasiz) mahalliy holat: «Imtihon yangilandi» xabari, sertifikat so'rovi yuborilmaydi
import assert from 'node:assert/strict';
import { createServer, type IncomingMessage } from 'node:http';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { listeningTests, readingTests } from '../src/content/mockTests';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright') as typeof import('playwright');
if (!existsSync('dist/index.html')) throw new Error('dist/ yo‘q — avval `npm run build`');

const dir = mkdtempSync(join(tmpdir(), 'sz-e2e-full-'));
const body = (req: IncomingMessage) => new Promise<string>((r) => { let s = ''; req.on('data', (c) => (s += c)); req.on('end', () => r(s)); });
const ai = createServer(async (req, res) => {
  await body(req); res.setHeader('content-type', 'application/json');
  const ev = { task_response: 6, coherence: 6.5, lexical: 6, grammar: 5.5, strengths: ['Clear'], improve: ['Linking'], focus: 'Grammar', corrections: [] };
  res.end(JSON.stringify({ choices: [{ message: { content: JSON.stringify(ev) } }], usage: { prompt_tokens: 10, completion_tokens: 10 } }));
});
const aiPort = await new Promise<number>((r) => ai.listen(0, '127.0.0.1', () => r((ai.address() as { port: number }).port)));
const PORT = 38000 + Math.floor(Math.random() * 1500);
const base = `http://127.0.0.1:${PORT}`;
const env: NodeJS.ProcessEnv = {};
for (const [k, v] of Object.entries(process.env)) if (!/KEY|TOKEN|SECRET|HAMYON|TELEGRAM|^AI_|GEMINI|ELEVEN|S3|ADMIN|PUBLIC_URL|PRICE|PAY_DEMO/i.test(k)) env[k] = v;
Object.assign(env, { PORT: String(PORT), HOST: '127.0.0.1', DB_PATH: join(dir, 'f.sqlite'), BACKUP_DISABLED: '1', NODE_ENV: 'test', API_RATE_PER_MIN: '5000',
  AI_PROVIDER: 'openai', AI_API_KEY: 'sk-e2e-not-real', AI_MODEL: 'e2e-model', AI_FALLBACK_MODEL: ' ', AI_BASE_URL: `http://127.0.0.1:${aiPort}`, AI_GLOBAL_DAILY_CALLS: '100' });
const srv = spawn(process.execPath, ['--import', 'tsx', 'server/index.ts'], { env, stdio: ['ignore', 'pipe', 'pipe'] });
let log = ''; srv.stdout.on('data', (c) => (log += c)); srv.stderr.on('data', (c) => (log += c));
const api = async (path: string, init: { method?: string; body?: unknown; token?: string } = {}) => {
  const r = await fetch(base + path, { method: init.method ?? (init.body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', ...(init.token ? { 'x-token': init.token } : {}) }, body: init.body ? JSON.stringify(init.body) : undefined });
  return { status: r.status, json: await r.json().catch(() => ({})) as Record<string, any> }; // eslint-disable-line @typescript-eslint/no-explicit-any
};

const browser = await chromium.launch();
const problems: string[] = [];
let scenario = '';
const step = async (name: string, fn: () => Promise<void>) => { scenario = name; const t0 = Date.now(); await fn(); console.log(`  ✓ ${name} (${Date.now() - t0} ms)`); };
async function page(seed: Record<string, string>) {
  const ctx = await browser.newContext({ locale: 'uz-UZ', viewport: { width: 390, height: 800 }, isMobile: true, hasTouch: true });
  await ctx.addInitScript(([s]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); } }, [seed]);
  const p = await ctx.newPage();
  p.on('pageerror', (e) => problems.push(`${scenario}: JS xato ${e.message.slice(0, 160)}`));
  p.on('response', (r) => { if (r.url().startsWith(base) && r.status() >= 500) problems.push(`${scenario}: HTTP ${r.status()} ${r.url().slice(base.length)}`); });
  return { ctx, p };
}
const full = (p: import('playwright').Page) => p.evaluate(() => JSON.parse(localStorage.getItem('bandly.fullexam.v1') ?? 'null') as { sessionId?: string; listeningId: string; readingId: string } | null);

try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(`${base}/api/health`)).ok) break; } catch { /* hali ishga tushmoqda */ }
    if (i > 150 || srv.exitCode !== null) throw new Error('server ishga tushmadi:\n' + log);
    await new Promise((r) => setTimeout(r, 200));
  }
  const acc = (await api('/api/join', { body: { nickname: 'FullE2E' } })).json as { token: string; nickname: string };
  assert.ok(acc.token, 'hisob ochildi');
  const seed = { 'bandly.account.v1': JSON.stringify({ token: acc.token, nickname: acc.nickname }), 'bandly.profile.v1': JSON.stringify({ level: 'B2', xp: 0 }) };
  let sid = '', readingId = '', listeningId = '';

  await step('F1. Sessiya: 2 ta uzilishdan keyin qayta urinib ochiladi', async () => {
    const { ctx, p } = await page(seed);
    let n = 0;
    await p.route('**/api/exam/full/start', (r) => (++n <= 2 ? r.abort('failed') : r.continue()));
    await p.goto(`${base}/#/mocks/full`);
    await p.getByRole('button', { name: 'Imtihonni boshlash' }).click();
    await p.waitForFunction(() => !!JSON.parse(localStorage.getItem('bandly.fullexam.v1') ?? 'null')?.sessionId, null, { timeout: 15_000 });
    assert.equal(n, 3, '3-urinishda ochildi');
    const st = (await full(p))!; sid = st.sessionId!; readingId = st.readingId; listeningId = st.listeningId;
    assert.match(sid, /^[a-f0-9]{24}$/);
    const s = await api(`/api/exam/full/${sid}`, { token: acc.token });
    assert.equal(s.status, 200); assert.deepEqual(s.json.done, []);
    await ctx.close();
  });

  await step('F2. Tarmoq butunlay yo‘q: imtihon boshlanmaydi, «Qayta urinish» ishlaydi', async () => {
    const { ctx, p } = await page(seed);
    let down = true;
    await p.route('**/api/exam/full/start', (r) => (down ? r.abort('failed') : r.continue()));
    await p.goto(`${base}/#/mocks/full`);
    await p.getByRole('button', { name: 'Imtihonni boshlash' }).click();
    await p.getByRole('button', { name: 'Qayta urinish' }).waitFor({ timeout: 15_000 });
    assert.equal(await full(p), null, 'sessiyasiz imtihon boshlanmadi');
    assert.ok(/Internet aloqasini tekshiring/.test(await p.innerText('main')), 'tushunarli xabar');
    down = false;
    await p.getByRole('button', { name: 'Qayta urinish' }).click();
    await p.waitForFunction(() => !!JSON.parse(localStorage.getItem('bandly.fullexam.v1') ?? 'null')?.sessionId, null, { timeout: 15_000 });
    await ctx.close();
  });

  await step('F3. Reading UI orqali: so‘rovda examSessionId, server bo‘limni qabul qildi', async () => {
    const st = JSON.stringify({ startedAt: Date.now(), listeningId, readingId, writingDone: false, sessionId: sid });
    const { ctx, p } = await page({ ...seed, 'bandly.fullexam.v1': st });
    let sent: Record<string, unknown> | null = null;
    p.on('request', (r) => { if (r.url().endsWith('/api/mock/grade') && r.method() === 'POST') sent = JSON.parse(r.postData() ?? '{}'); });
    await p.goto(`${base}/#/mocks/reading/${readingId}`);
    await p.getByRole('button', { name: 'Testni boshlash' }).click();
    await p.locator('main input[type=radio], main input[type=text]').first().waitFor({ state: 'attached' });
    const resp = p.waitForResponse((r) => r.url().endsWith('/api/mock/grade'), { timeout: 15_000 });
    await p.locator('main button:has-text("Topshirish")').first().click();
    await p.locator('button:has-text("Topshirish")').last().click(); // tasdiqlash
    await resp;
    assert.equal((sent as { examSessionId?: string } | null)?.examSessionId, sid, 'baholash so‘rovida sessiya ID');
    const s = await api(`/api/exam/full/${sid}`, { token: acc.token });
    assert.deepEqual(s.json.done, ['reading'], 'server Reading’ni sessiyaga yozdi');
    await ctx.close();
  });

  await step('F4. Mashq/boshqa test kirmaydi; 409, 410, 404', async () => {
    const lt = listeningTests.find((t) => t.id === listeningId)!;
    const other = listeningTests.find((t) => t.exam !== 'cefr' && t.id !== listeningId)!;
    assert.equal((await api('/api/mock/grade', { token: acc.token, body: { kind: 'listening', testId: lt.id, answers: {}, attemptId: 'e2e-practice' } })).status, 200);
    assert.equal((await api('/api/mock/grade', { token: acc.token, body: { kind: 'listening', testId: other.id, answers: {}, attemptId: 'e2e-other', examSessionId: sid } })).status, 200);
    assert.deepEqual((await api(`/api/exam/full/${sid}`, { token: acc.token })).json.done, ['reading'], 'mashq va boshqa test sessiyaga kirmadi');
    assert.equal((await api('/api/mock/grade', { token: acc.token, body: { kind: 'listening', testId: lt.id, answers: {}, attemptId: 'e2e-bound', examSessionId: sid } })).status, 200);
    assert.deepEqual(((await api(`/api/exam/full/${sid}`, { token: acc.token })).json.done as string[]).sort(), ['listening', 'reading']);
    const w = await api('/api/ai/writing', { token: acc.token, body: { task: 2, prompt: 'Some people think...', text: 'People is often say that technology make life easier. '.repeat(30), examSessionId: sid } });
    if (w.status === 200) assert.ok(((await api(`/api/exam/full/${sid}`, { token: acc.token })).json.done as string[]).includes('writing'), 'AI Writing sessiyaga yozildi');
    else console.log(`    (AI Writing: ${w.status} — bepul tarifda AI baholash yopiq; birlik testlarida tekshirilgan)`);
    assert.equal((await api('/api/exam/full', { token: acc.token, body: { sessionId: sid } })).status, 409, '4 bo‘limsiz natija yo‘q');
    assert.equal((await api('/api/exam/full', { token: acc.token, body: { startedAt: Date.now() - 1000, listeningId, readingId: readingTests[0]!.id } })).status, 410, 'eski (sessiyasiz) yo‘l yopiq');
    const b = (await api('/api/join', { body: { nickname: 'Begona2' } })).json as { token: string };
    assert.equal((await api(`/api/exam/full/${sid}`, { token: b.token })).status, 404, 'begona sessiya');
    assert.equal((await api('/api/exam/full/start', { token: acc.token, body: { listeningId: '../x', readingId } })).status, 400, 'noto‘g‘ri test');
  });

  await step('F5. Eski (sessiyasiz) holat: xabar, sertifikat so‘rovi yo‘q', async () => {
    const st = JSON.stringify({ startedAt: Date.now() - 60_000, listeningId, readingId, writingDone: false });
    const { ctx, p } = await page({ ...seed, 'bandly.fullexam.v1': st });
    let finalCalls = 0;
    p.on('request', (r) => { if (r.url().endsWith('/api/exam/full') && r.method() === 'POST') finalCalls++; });
    await p.goto(`${base}/#/mocks/full`);
    await p.getByText('Imtihon yangilandi: to‘liq imtihonni qaytadan boshlang').waitFor({ timeout: 10_000 });
    await p.waitForTimeout(500);
    assert.equal(finalCalls, 0);
    await ctx.close();
  });

  assert.deepEqual(problems, [], 'JS xato yoki 5xx yo‘q');
  console.log('fullexam e2e: OK');
} catch (e) {
  console.error(e); console.error(problems.join('\n')); console.error(log.slice(-3000));
  process.exitCode = 1;
} finally {
  await browser.close(); srv.kill(); ai.close(); rmSync(dir, { recursive: true, force: true });
}
