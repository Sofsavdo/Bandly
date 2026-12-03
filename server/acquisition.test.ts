// Jalb qilish manbasi: bot /start parametri, mijoz teginishi, birinchi/oxirgi teginish va manba bo'yicha voronka.
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { byToken, createDb, join, loginTelegram } from './db';
import { TOUCH_DEDUP_MS, parseStartPayload, recordTouch, sanitizeTouch, sourceFunnel } from './acquisition';
import { touchFrom } from '../src/lib/acquisition';
import { cohortFunnel } from './analytics';

assert.deepEqual(parseStartPayload('src-instagram-reel01'), { source: 'instagram', campaign: 'reel01', medium: 'telegram' });
assert.deepEqual(parseStartPayload('src_tiktok'), { source: 'tiktok', campaign: undefined, medium: 'telegram' });
assert.equal(parseStartPayload('ref_abc234'), null, 'do‘st taklifi — manba emas');
assert.equal(parseStartPayload('reset'), null);
assert.equal(parseStartPayload(undefined), null);
assert.equal(sanitizeTouch({ source: '' }), null);
assert.deepEqual(sanitizeTouch({ source: 'Insta<script>', campaign: 'Reel 1!' }), { source: 'instascript', medium: undefined, campaign: 'reel1', content: undefined });

// Mijoz: utm (search va hash ichida), tashqi referrer, ichki o'tish
assert.equal(touchFrom('https://sellzen.uz/?utm_source=instagram&utm_campaign=r1', '', 1)?.source, 'instagram');
assert.equal(touchFrom('https://sellzen.uz/#/mocks?utm_source=tg&utm_medium=post', '', 1)?.medium, 'post');
assert.equal(touchFrom('https://sellzen.uz/', 'https://l.instagram.com/?u=x', 1)?.source, 'instagram');
assert.equal(touchFrom('https://sellzen.uz/', 'https://www.google.com/', 1)?.source, 'google');
assert.equal(touchFrom('https://sellzen.uz/#/learn', 'https://sellzen.uz/#/', 1), null, 'ichki o‘tish — teginish emas');

const db: DatabaseSync = createDb();
const T0 = Date.UTC(2026, 11, 1);
const mk = (nick: string, tg: number | null): number => (tg ? byToken(db, loginTelegram(db, tg, nick, undefined, T0 + 1000).token) : byToken(db, join(db, nick, T0 + 1000).token)).id;
// Telegram orqali: avval /start (hisob hali yo'q), keyin hisob ochiladi
recordTouch(db, { tgId: 501 }, parseStartPayload('src-instagram-reel01')!, T0);
recordTouch(db, { tgId: 501 }, parseStartPayload('src-instagram-reel02')!, T0 + 500); // oxirgi teginish yangilanadi, birinchisi qoladi
const a = mk('Anick', 501);
// Sayt orqali: hisobga bog'langan teginish
const b = mk('Bnick', null); recordTouch(db, { playerId: b }, { source: 'google', medium: 'referral' }, T0 + 2000);
mk('Cnick', null); // manbasiz
db.prepare("INSERT INTO xp_events (player_id, event_id, source, claimed, accepted, ts) VALUES (?, 'e1', 'placement', 10, 10, ?)").run(a, T0 + 3000);
db.prepare("INSERT INTO payments (id, player_id, track, days, amount, status, created_at) VALUES ('p1', ?, 'general', 30, 69000, 'success', ?)").run(a, T0 + 4000);
const rows = sourceFunnel(db, T0, T0 + 86_400_000);
const ig = rows.find((r) => r.source === 'instagram')!;
assert.equal(ig.campaign, 'reel01', 'birinchi teginish kampaniyasi');
assert.deepEqual([ig.signups, ig.leveled, ig.payers, ig.revenue], [1, 1, 1, 69000]);
assert.equal(rows.find((r) => r.source === 'google')?.signups, 1);
assert.equal(rows.find((r) => r.source === '(unknown)')?.signups, 1);
assert.equal(rows.reduce((n, r) => n + r.signups, 0), 3, 'har hisob bir marta sanaladi');

// Oxirgi teginish modeli: instagram hisobi oxirgi marta reel02 dan kelgan
const lastRows = sourceFunnel(db, T0, T0 + 86_400_000, 'last');
assert.equal(lastRows.find((r) => r.source === 'instagram')?.campaign, 'reel02', 'oxirgi teginish kampaniyasi');
assert.equal(lastRows.reduce((n, r) => n + r.signups, 0), 3, 'oxirgi modelda ham har hisob bir marta');
assert.equal(lastRows.reduce((n, r) => n + r.payers, 0), 1, 'to‘lovchi ikki marta sanalmaydi');
assert.equal(lastRows.reduce((n, r) => n + r.revenue, 0), 69000, 'tushum ikki marta sanalmaydi');

// Telegram (t:) + sayt (p:) bir hisobda: birinchi — eng erta, oxirgi — eng kech; hisob bir marta sanaladi
recordTouch(db, { tgId: 777 }, { source: 'tiktok', campaign: 'v1' }, T0 + 100);
const d = mk('Dnick', 777);
recordTouch(db, { playerId: d }, { source: 'google', medium: 'cpc' }, T0 + 5000);
const f2 = sourceFunnel(db, T0, T0 + 86_400_000, 'first'), l2 = sourceFunnel(db, T0, T0 + 86_400_000, 'last');
assert.equal(f2.find((r) => r.source === 'tiktok')?.signups, 1, 'birinchi teginish — Telegram (erta)');
assert.equal(l2.find((r) => r.source === 'google')?.signups, 2, 'oxirgi teginish — sayt (kech): b + d');
const cf = cohortFunnel(db, T0, T0 + 86_400_000);
assert.equal(f2.reduce((n, r) => n + r.signups, 0), cf.signups, 'manba voronkasi = kohorta (ro‘yxat)');
assert.equal(f2.reduce((n, r) => n + r.payers, 0), cf.paid, 'manba voronkasi = kohorta (to‘lovchi)');
assert.equal(f2.reduce((n, r) => n + r.signups, 0), 4); assert.equal(l2.reduce((n, r) => n + r.signups, 0), 4);

// Takror yuborish / sahifa yangilash: bir xil teginish 30 daqiqa ichida yozilmaydi; birinchi teginishni mijoz o'zgartira olmaydi
const row = (k: string) => db.prepare('SELECT * FROM acquisition WHERE key = ?').get(k) as { first_source: string; first_ts: number; last_source: string; last_ts: number; last_campaign: string | null };
recordTouch(db, { playerId: b }, { source: 'google', medium: 'referral' }, T0 + 2000 + 60_000);
assert.equal(row(`p:${b}`).last_ts, T0 + 2000, 'yangilash — yangi teginish emas');
recordTouch(db, { playerId: b }, { source: 'google', medium: 'referral' }, T0 + 2000 + TOUCH_DEDUP_MS + 1);
assert.equal(row(`p:${b}`).last_ts, T0 + 2000 + TOUCH_DEDUP_MS + 1, '30 daqiqadan keyin — yangi tashrif');
recordTouch(db, { playerId: b }, { source: 'fake' }, T0 + 9e6, { source: 'spoofed', ts: 0 });
assert.equal(row(`p:${b}`).first_source, 'google', 'mavjud birinchi teginish o‘zgarmaydi');
assert.equal(row(`p:${b}`).last_source, 'fake');
// Yangi yozuvda mijoz birinchi vaqti: oraliqda bo'lsa qabul, kelajak/juda eski — server vaqti
const e = mk('Enick', null);
recordTouch(db, { playerId: e }, { source: 'youtube' }, T0 + 10_000, { source: 'instagram', ts: T0 + 500 });
assert.deepEqual([row(`p:${e}`).first_source, row(`p:${e}`).first_ts], ['instagram', T0 + 500]);
const g2 = mk('Gnick', null);
recordTouch(db, { playerId: g2 }, { source: 'youtube' }, T0 + 10_000, { source: 'instagram', ts: T0 + 99e9 });
assert.equal(row(`p:${g2}`).first_ts, T0 + 10_000, 'kelajak vaqti qabul qilinmaydi');
// Telegram /start takrori: oxirgi faqat o'zgarsa
recordTouch(db, { tgId: 501 }, parseStartPayload('src-instagram-reel02')!, T0 + 600);
assert.equal(row('t:501').last_ts, T0 + 500, 'takror /start — yozilmaydi');
console.log('acquisition.test: OK');
