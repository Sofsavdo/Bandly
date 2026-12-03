// Til kurslarini ochish: do'stlar (har til alohida, sarflanadi), to'lov (A1 doimiy, A2 — 30 kun), «Tillar» tarifi bo'lsa to'lov kerak emas.
import assert from 'node:assert/strict';
import { byToken, createDb, join, loginTelegram } from './db';
import { attachReferral, maybeRewardReferral, refCodeOf } from './referral';
import { awardXp } from './xp';
import { activeUnlocks, grantUnlockPayment, parseUnlockTrack, unlockStatus, unlockTrack, unlockWithFriends } from './langUnlock';
import { applyResult, createPayment, extend } from './payments';
import type { HamyonApi } from './hamyon';

const db = createDb();
const T = Date.UTC(2026, 11, 2, 8);
const DAY = 86_400_000;
const host = byToken(db, join(db, 'Taklifchi', T).token);
const code = refCodeOf(db, host.id);

// Faol do'st: havola orqali kelgan, Telegram bilan bog'langan, birinchi darsni o'tgan
let tg = 9000;
const friend = (active = true) => {
  const f = byToken(db, loginTelegram(db, ++tg, `Do'st ${tg}`, undefined, T).token);
  attachReferral(db, f.id, code);
  if (active) { awardXp(db, f.id, `lesson-${tg}`, 'lesson', 30, T); maybeRewardReferral(db, f.id, T); }
  return f;
};

// Standart narx va shartlar (admin sozlamasi): A1 — 2 do'st / 15 000; A2 — 5 do'st / 49 000 oyiga
let st = unlockStatus(db, host.id, T, {});
assert.deepEqual([st.costs, st.prices], [{ a1: 2, a2: 5 }, { a1: 15_000, a2: 49_000 }]);
assert.deepEqual(st.unlocks.ru, { a1: false, a2: false });

// Do'st yetarli emas — 409; nofaol do'st hisoblanmaydi
friend(); friend(false);
st = unlockStatus(db, host.id, T, {});
assert.deepEqual([st.friends, st.available, st.invited, st.pending], [1, 1, 2, 1]);
assert.throws(() => unlockWithFriends(db, host.id, 'ru', 'a1', T, {}), /Yana 1 ta faol do‘st/);
friend();
st = unlockWithFriends(db, host.id, 'ru', 'a1', T, {});
assert.equal(st.unlocks.ru.a1, null, 'rus A1 doimiy ochildi'); assert.equal(st.available, 0, 'do‘stlar sarflandi');
assert.equal(st.unlocks.de.a1, false, 'boshqa til alohida');
// Qayta ochish — do'st sarflanmaydi
friend(); friend();
st = unlockWithFriends(db, host.id, 'ru', 'a1', T, {}); assert.equal(st.available, 2);
// Nemis A1 — yana 2 do'st
st = unlockWithFriends(db, host.id, 'de', 'a1', T, {}); assert.deepEqual([st.unlocks.de.a1, st.available], [null, 0]);
// A2 — 5 do'st
assert.throws(() => unlockWithFriends(db, host.id, 'ru', 'a2', T, {}), /Yana 5 ta/);
for (let i = 0; i < 5; i++) friend();
st = unlockWithFriends(db, host.id, 'ru', 'a2', T, {}); assert.equal(st.unlocks.ru.a2, null, 'rus A2 do‘stlar bilan doimiy');
assert.throws(() => unlockWithFriends(db, host.id, 'xx', 'a1', T, {}), /Noma’lum/);
assert.throws(() => unlockWithFriends(db, host.id, 'ru', 'b9', T, {}), /Noma’lum/);

// To'lov turi nomlari
assert.equal(unlockTrack('ko', 'a2'), 'lang_a2_ko'); assert.deepEqual(parseUnlockTrack('lang_a1_ru'), { lang: 'ru', level: 'a1' });
assert.deepEqual(parseUnlockTrack('lang_a2_tr'), { lang: 'tr', level: 'a2' }, 'turk tili: boshqa tillar kabi'); assert.equal(parseUnlockTrack('lang_a1_xx'), null); assert.equal(parseUnlockTrack('lang'), null);

// To'lov: A1 — doimiy, A2 — 30 kun, qayta to'lov muddatni uzaytiradi
const buyer = byToken(db, join(db, 'Xaridor', T).token);
assert.equal(grantUnlockPayment(db, buyer.id, 'lang_a1_ko', T), true);
assert.equal(activeUnlocks(db, buyer.id, T).ko.a1, null);
grantUnlockPayment(db, buyer.id, 'lang_a2_ko', T);
assert.equal(activeUnlocks(db, buyer.id, T).ko.a2, T + 30 * DAY);
grantUnlockPayment(db, buyer.id, 'lang_a2_ko', T + DAY);
assert.equal(activeUnlocks(db, buyer.id, T).ko.a2, T + 60 * DAY, 'muddat uzaytirildi');
assert.equal(activeUnlocks(db, buyer.id, T + 61 * DAY).ko.a2, false, 'muddat tugadi');
assert.equal(grantUnlockPayment(db, buyer.id, 'all', T), false, 'oddiy tarif bu yerda ishlanmaydi');

// To'lov oqimi: narx serverda, A1 — days 0, A2 — 30; yetkazilgach ochiladi; «Tillar» bo'lsa — 409
const api: HamyonApi = { create: async (_id: string, amount: number) => ({ payment_id: `h${Math.random()}`, amount, card: '8600', expire_at: Math.floor(T / 1000) + 300 }), status: async () => ({ status: 'pending' }), cancel: async () => undefined } as unknown as HamyonApi;
const payTok = join(db, 'Tolovchi', T).token; const pay = byToken(db, payTok);
const v1 = await createPayment(db, api, payTok, 'lang_a1_ru', 30, T, {});
assert.deepEqual([v1.amount, v1.days], [15_000, 0]);
assert.equal(applyResult(db, v1.id, 'paid', {}, T), 'delivered');
assert.equal(activeUnlocks(db, pay.id, T).ru.a1, null, 'to‘lovdan keyin rus A1 ochiq');
await assert.rejects(createPayment(db, api, payTok, 'lang_a1_ru', 30, T, {}), /allaqachon ochiq/);
const v2 = await createPayment(db, api, payTok, 'lang_a2_ru', 90, T, {});
assert.deepEqual([v2.amount, v2.days], [49_000, 30], 'A2 — har doim 30 kun, narx serverda');
await assert.rejects(createPayment(db, api, payTok, 'lang_a1_ru', 30, T, { LANG_A1_PRICE: '0' }), /Noma’lum tarif/, 'narx 0 — o‘chiq');
const fullTok = join(db, 'Tarifli', T).token; const full = byToken(db, fullTok);
extend(db, full.id, 'lang', 30, T);
await assert.rejects(createPayment(db, api, fullTok, 'lang_a2_de', 30, T, {}), /allaqachon ochiq/);
console.log('langUnlock.test: OK');
