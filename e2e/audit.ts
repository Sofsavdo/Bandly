// UI tekshiruvi: har sahifa × 6 til × (telefon 360 px, kompyuter 1280 px) × (mehmon, o'quvchi, admin).
// Topadi: gorizontal skrol, ekrandan chiqib ketgan blok, sig'magan/kesilgan matn, 2 qatordan oshgan tugma,
// tarjima qilinmagan o'zbekcha matn (boshqa tillarda), xom kalit/{0}/undefined/NaN, JS xatolari, 5xx.
// Ishga tushirish: npm run build && npx tsx e2e/audit.ts  [AUDIT_SHOTS=1 — skrinshotlar] [AUDIT_LANGS=uz,ru] [AUDIT_ONLY=#/pricing]
// Natija: e2e/.audit/report.json va konsolda qisqa ro'yxat. Haqiqiy pul/AI ishlatilmaydi (server test rejimida, AI kaliti yo'q).
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
const PROBE = readFileSync('e2e/audit-probe.js', 'utf8').replace(/^\/\/.*\n/, '');
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readingTests } from '../src/content/readingTests';
import { listeningTests } from '../src/content/listeningTests';
import { COURSES, lessonsOf } from '../src/content/course';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright') as typeof import('playwright');
if (!existsSync('dist/index.html')) throw new Error('dist/ yo‘q — avval `npm run build`');

const OUT = 'e2e/.audit'; mkdirSync(OUT + '/shots', { recursive: true });
const dir = mkdtempSync(join(tmpdir(), 'sz-audit-'));
const PORT = 36000 + Math.floor(Math.random() * 2000);
const env: NodeJS.ProcessEnv = {};
for (const [k, v] of Object.entries(process.env)) if (!/KEY|TOKEN|SECRET|HAMYON|TELEGRAM|^AI_|GEMINI|ELEVEN|S3|ADMIN|PUBLIC_URL|PRICE|PAY_DEMO/i.test(k)) env[k] = v;
Object.assign(env, { PORT: String(PORT), HOST: '127.0.0.1', DB_PATH: join(dir, 'a.sqlite'), BACKUP_DISABLED: '1', NODE_ENV: 'test', API_RATE_PER_MIN: '100000', ADMIN_NICKNAMES: 'Audit Admin', ...(process.env.AUDIT_PAY ? { HAMYON_SHOP_ID: '77', HAMYON_SHOP_KEY: 'audit-key', HAMYON_BASE_URL: 'http://127.0.0.1:9' } : {}) });
const srv = spawn(process.execPath, ['--import', 'tsx', 'server/index.ts'], { env, stdio: ['ignore', 'pipe', 'pipe'] });
let log = ''; srv.stdout.on('data', (c) => (log += c)); srv.stderr.on('data', (c) => (log += c));
const base = `http://127.0.0.1:${PORT}`;
const api = async (path: string, body?: unknown, token?: string) => {
  const r = await fetch(base + path, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json', ...(token ? { 'x-token': token } : {}) }, body: body ? JSON.stringify(body) : undefined });
  return await r.json().catch(() => ({})) as Record<string, unknown>;
};
for (let i = 0; ; i++) {
  try { if ((await fetch(`${base}/api/health`)).ok) break; } catch { /* kutamiz */ }
  if (i > 150 || srv.exitCode !== null) throw new Error('server ishga tushmadi:\n' + log);
  await new Promise((r) => setTimeout(r, 200));
}

const admin = String((await api('/api/join', { nickname: 'Audit Admin' })).token);
const learner = String((await api('/api/join', { nickname: 'Audit Learner' })).token);
const vip = String((await api('/api/join', { nickname: 'Audit Vip' })).token);
await api('/api/staff/grant', { nickname: 'Audit Vip', track: 'premium', days: 30, reason: 'audit' }, admin);
// AUDIT_PAY=1: to'lov yoqilgan (soxta Hamyon) + 2 kunlik aksiya oynasi — pass banneri va taymer ko'rinishi uchun
if (process.env.AUDIT_PAY) await fetch(base + '/api/admin/pass-promo', { method: 'PUT', headers: { 'content-type': 'application/json', 'x-token': admin }, body: JSON.stringify({ startsAt: Date.now() - 60_000, endsAt: Date.now() + 2 * 86_400_000 }) });

const ROUTES = [
  '#/', '#/welcome', '#/learn', '#/grammar', '#/games', '#/games/rush', '#/games/pairs', '#/games/spell', '#/coach', '#/exam', '#/ielts', '#/sat', '#/cefr',
  '#/exam/writing', '#/exam/speaking', '#/mocks', '#/mocks/full', '#/mocks/reading', '#/mocks/listening', `#/mocks/reading/${readingTests[0]!.id}`, `#/mocks/listening/${listeningTests[0]!.id}`,
  '#/results', '#/tools', '#/practice', '#/mistakes', '#/shadow', '#/homework', '#/league', '#/duel', '#/challenge', '#/skills', '#/profile', '#/certificates', '#/pricing',
  '#/ilova', '#/placement', '#/start', '#/groups', '#/login', '#/learn/a1-u1-l1', '#/learn/b1-u1-l1',
  '#/til', ...Object.values(COURSES).flatMap((c) => [`#/til/${c.id}`, `#/til/${c.id}/${lessonsOf(c)[0]!.id}`, `#/til/${c.id}/${lessonsOf(c)[8]!.id}`]),
];
const ADMIN_ROUTES = ['#/admin', '#/studio', '#/creator', '#/leads'];
const LANGS = (process.env.AUDIT_LANGS ?? 'uz,en,ru,kk,ky,tg').split(',');
const VIEWS = [{ id: 'm', width: 360, height: 780, mobile: true }, { id: 'd', width: 1280, height: 800, mobile: false }];
type Who = 'guest' | 'learner' | 'vip' | 'admin';
const seedFor = (who: Who): Record<string, string> => {
  const tok = { guest: '', learner, vip, admin }[who];
  if (!tok) return {};
  return { 'bandly.account.v1': JSON.stringify({ token: tok, nickname: who === 'admin' ? 'Audit Admin' : who === 'vip' ? 'Audit Vip' : 'Audit Learner' }), 'bandly.onboard.v1': JSON.stringify({ goal: 'ielts', minutes: 20 }), 'bandly.profile.v1': JSON.stringify({ level: 'B1', xp: 120 }) };
};

interface Issue { kind: string; route: string; lang: string; view: string; who: Who; detail: string }
const issues: Issue[] = [];
const browser = await chromium.launch();

async function audit(route: string, lang: string, view: typeof VIEWS[number], who: Who): Promise<void> {
  const ctx = await browser.newContext({ viewport: { width: view.width, height: view.height }, isMobile: view.mobile, hasTouch: view.mobile, locale: 'uz-UZ' });
  const seed = { ...seedFor(who), 'bandly.lang': lang, 'bandly.install.dismissed': '1' };
  await ctx.addInitScript(([s]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); } }, [seed]);
  const p = await ctx.newPage();
  const add = (kind: string, detail: string) => issues.push({ kind, route, lang, view: view.id, who, detail });
  p.on('pageerror', (e) => add('js', e.message.slice(0, 200)));
  p.on('response', (r) => { if (r.url().startsWith(base) && r.status() >= 500) add('http5xx', `${r.status()} ${r.url().slice(base.length)}`); });
  try {
    await p.goto(base + '/' + route, { waitUntil: 'networkidle', timeout: 20000 });
    await p.waitForTimeout(700);
    // AUDIT_CLICK='main .btn.primary' — shu tugmani bosib, keyingi ekranni tekshirish (masalan, dars ichidagi tushuntirish)
    for (const sel of (process.env.AUDIT_CLICK ?? '').split('||').filter(Boolean)) { const b = p.locator(sel).first(); if (await b.count()) { await b.click().catch(() => undefined); await p.waitForTimeout(900); } }
    const found = await p.evaluate(`(${PROBE})(${JSON.stringify(lang)})`) as { res: [string, string][]; links: string[] };
    for (const [k, d] of found.res) add(k, d);
    if (process.env.AUDIT_SHOTS) await p.screenshot({ path: `${OUT}/shots/${who}_${lang}_${view.id}_${route.replace(/[^\w]+/g, '_') || 'home'}.png`, fullPage: true });
    return void found.links;
  } catch (e) { add('load', (e as Error).message.slice(0, 160)); } finally { await ctx.close(); }
}

// Topilgan havolalar ham ro'yxatga qo'shiladi (har shakldan bittadan): hech bir sahifa tushib qolmasin
const only = process.env.AUDIT_ONLY?.split(',');
const jobs: [string, string, typeof VIEWS[number], Who][] = [];
for (const lang of LANGS) for (const view of VIEWS) {
  for (const r of ROUTES) if (!only || only.includes(r)) {
    const guestOk = ['#/', '#/welcome', '#/pricing', '#/placement', '#/login', '#/ilova', '#/mocks', '#/mocks/full', '#/til'].includes(r);
    if (guestOk) jobs.push([r, lang, view, 'guest']);
    jobs.push([r, lang, view, r === '#/pricing' || r === '#/coach' ? 'vip' : 'learner']);
    if (r === '#/pricing' || r === '#/profile') jobs.push([r, lang, view, 'vip']);
  }
  for (const r of ADMIN_ROUTES) if (!only || only.includes(r)) jobs.push([r, lang, view, 'admin']);
}
let done = 0;
const N = Number(process.env.AUDIT_PAR ?? 4);
await Promise.all(Array.from({ length: N }, async () => { for (let j = jobs.shift(); j; j = jobs.shift()) { await audit(...j); if (++done % 50 === 0) console.log(`  ${done} ta sahifa…`); } }));
await browser.close(); srv.kill();

// Qisqa hisobot: bir xil muammo bitta qatorga (qaysi til/ekranda uchragani bilan)
const groups = new Map<string, Set<string>>();
for (const i of issues) { const k = `${i.kind} | ${i.route} | ${i.detail.replace(/\d+px|\d+>\d+/g, '#')}`; if (!groups.has(k)) groups.set(k, new Set()); groups.get(k)!.add(`${i.lang}/${i.view}/${i.who}`); }
writeFileSync(`${OUT}/report.json`, JSON.stringify(issues, null, 1));
const lines = [...groups].map(([k, v]) => `${k}   [${[...v].slice(0, 6).join(' ')}${v.size > 6 ? ` +${v.size - 6}` : ''}]`).sort();
writeFileSync(`${OUT}/report.txt`, lines.join('\n'));
console.log(`sahifa: ${done}, muammo: ${issues.length}, guruh: ${groups.size}`);
const byKind: Record<string, number> = {}; for (const i of issues) byKind[i.kind] = (byKind[i.kind] ?? 0) + 1; console.log(byKind);
