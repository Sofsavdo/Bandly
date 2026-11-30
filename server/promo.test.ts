import assert from 'node:assert/strict';
import { ApiError, byToken, createDb, join, loginTelegram } from './db';
import { entitlements } from './payments';
import { addCall, voiceLeft } from './callMinutes';
import { createCode, listCodes, redeemCode, setCodeActive } from './promo';
import { attachReferral, maybeRewardReferral, qualifiedFriends, refCodeOf } from './referral';
import { awardXp } from './xp';

const DAY = 86_400_000;
const T0 = Date.UTC(2026, 10, 30);
const db = createDb(':memory:');
const mk = (nick: string) => { const j = join(db, nick, T0); return { id: byToken(db, j.token).id, token: j.token }; };

// ---- Promo kod yaratish: tekshiruvlar ----
assert.throws(() => createCode(db, { days: 0 }, T0), (e: ApiError) => e.status === 400);
assert.throws(() => createCode(db, { days: 30, code: 'a b' }, T0), (e: ApiError) => e.status === 400);
assert.throws(() => createCode(db, { days: 30, expiresAt: T0 - 1 }, T0), (e: ApiError) => e.status === 400, 'muddat o‘tgan');
const auto = createCode(db, { days: 30 }, T0);
assert.match(auto.code, /^[A-Z2-9]{8}$/, 'avtomatik kod');
const c = createCode(db, { code: 'instagram-30', days: 30, maxUses: 2, expiresAt: T0 + 10 * DAY, note: 'IG aksiya' }, T0);
assert.equal(c.code, 'INSTAGRAM30', 'katta harf, defissiz');
assert.throws(() => createCode(db, { code: 'INSTAGRAM30', days: 5 }, T0), (e: ApiError) => e.status === 409, 'takror kod');

// ---- Kiritish: bepul General English, Sellzen ovozisiz ----
const A = mk('Ali Promo'), B = mk('Vali Promo'), D = mk('Lola Promo');
const a = A.id, b = B.id, d = D.id;
const r = redeemCode(db, a, ' instagram-30 ', T0 + 1000);
assert.equal(r.days, 30); assert.equal(r.voiceMin, 0);
const tokenA = A.token;
const ent = entitlements(db, tokenA, T0 + 2000);
assert.equal(ent.plan, 'general', 'bo‘limlar ochildi');
assert.ok(ent.subs.grammar! >= T0 + 29 * DAY, '30 kun');
assert.equal(voiceLeft(db, a, 'general', T0 + 2000), 0, 'ovozli daqiqa yo‘q (xarajatsiz)');
addCall(db, a, 60, T0 + 3000); assert.equal(voiceLeft(db, a, 'general', T0 + 4000), 0);
assert.equal(entitlements(db, tokenA, T0 + 31 * DAY).plan, null, '30 kundan keyin yopiladi');

// ---- Qoidalar: bir hisobga bir marta, limit, muddat, o'chirish ----
assert.throws(() => redeemCode(db, a, 'INSTAGRAM30', T0 + 5000), (e: ApiError) => e.status === 409, 'ikkinchi marta');
redeemCode(db, b, 'INSTAGRAM30', T0 + 6000);
assert.throws(() => redeemCode(db, d, 'INSTAGRAM30', T0 + 7000), (e: ApiError) => e.status === 409, 'limit tugadi (2 ta)');
assert.equal(listCodes(db).find((x) => x.code === 'INSTAGRAM30')!.used, 2);
assert.throws(() => redeemCode(db, d, 'YOQKOD123', T0), (e: ApiError) => e.status === 404, 'noma’lum kod');
const c3 = createCode(db, { code: 'SHORT7', days: 7, expiresAt: T0 + DAY }, T0);
assert.throws(() => redeemCode(db, d, c3.code, T0 + 2 * DAY), (e: ApiError) => e.status === 404, 'muddati o‘tgan');
setCodeActive(db, auto.code, false);
assert.throws(() => redeemCode(db, d, auto.code, T0), (e: ApiError) => e.status === 404, 'o‘chirilgan kod');
setCodeActive(db, auto.code, true);
assert.equal(redeemCode(db, d, auto.code, T0).days, 30);

// ---- Taklif aksiyasi: 3 ta faol do'st → 30 kun General English (ovozisiz) ----
const hj = join(db, 'Taklifchi', T0); const host = byToken(db, hj.token);
const code = refCodeOf(db, host.id);
const friend = (n: number, withTg: boolean) => {
  const p = withTg ? byToken(db, loginTelegram(db, 9000 + n, `Do'st ${n}`, undefined, T0).token) : byToken(db, join(db, `Mehmon ${n}`, T0).token);
  assert.equal(attachReferral(db, p.id, code), true);
  awardXp(db, p.id, `lesson-f${n}`, 'lesson', 30, T0);
  maybeRewardReferral(db, p.id, T0 + n * 1000);
  return p.id;
};
const hostToken = hj.token;
friend(1, true); friend(2, true);
assert.equal(qualifiedFriends(db, host.id), 2);
assert.equal(entitlements(db, hostToken, T0 + 10_000).plan, null, '2 ta — hali mukofot yo‘q');
friend(3, false); // Telegram/telefonsiz hisob hisobga olinmaydi
assert.equal(qualifiedFriends(db, host.id), 2, 'bog‘lanmagan hisob sanalmaydi');
assert.equal(entitlements(db, hostToken, T0 + 11_000).plan, null);
friend(4, true);
assert.equal(qualifiedFriends(db, host.id), 3);
const e2 = entitlements(db, hostToken, T0 + 20_000);
assert.equal(e2.plan, 'general', '3 ta faol do‘st — General English');
assert.ok(e2.subs.grammar! >= T0 + 29 * DAY);
assert.equal(voiceLeft(db, host.id, 'general', T0 + 20_000), 0, 'AI ustozsiz');
friend(5, true); friend(6, true);
assert.equal(qualifiedFriends(db, host.id), 5);
assert.equal((db.prepare('SELECT COUNT(*) AS n FROM invite_rewards WHERE inviter_id = ?').get(host.id) as { n: number }).n, 1, '5 ta — hali bitta partiya');
friend(7, true);
assert.equal((db.prepare('SELECT COUNT(*) AS n FROM invite_rewards WHERE inviter_id = ?').get(host.id) as { n: number }).n, 2, '6 ta — ikkinchi oy');
console.log('promo.test: OK');
