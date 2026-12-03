// Jalb qilish manbasi: bot /start parametri, mijoz teginishi, birinchi/oxirgi teginish va manba bo'yicha voronka.
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { byToken, createDb, join, loginTelegram } from './db';
import { parseStartPayload, recordTouch, sanitizeTouch, sourceFunnel } from './acquisition';
import { touchFrom } from '../src/lib/acquisition';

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
console.log('acquisition.test: OK');
