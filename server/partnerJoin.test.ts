// Tasdiqsiz boshlash: kirgan har bir foydalanuvchi bir bosishda bloger/elchi bo'ladi; tekshiruv — daromadni tasdiqlashda (admin: tasdiqlash / tahrirga qaytarish / rad etish).
import assert from 'node:assert/strict';
import { byToken, createDb, join, roleOf, setRole } from './db';
import { creatorOk } from './creatorLedger';
import { createLink } from './creatorLinks';
import { adminSetProfile, reviewPost, savePost } from './creatorOps';
import { elchiByCode } from './elchi';
import { ensurePartnersTable, joinPartner, listApplications } from './partners';
import { returnVideoForEdit, settleVideo, videoQueue } from './videoPay';
import { refCodeOf } from './referral';
import { adminLedger } from './creatorLedger';

const DAY = 86_400_000, POSTED = '2026-11-01', T0 = Date.parse(`${POSTED}T00:00:00Z`), T = T0 + 3_600_000;
const db = createDb(); ensurePartnersTable(db);
const pl = (n: string) => byToken(db, join(db, n, T).token).id;
const o = (ip = '1.1.1.1') => ({ ip });

// ---- Bloger bo'lish: ariza va admin roli kerak emas ----
const ali = pl('Ali Bloger');
assert.equal(roleOf(db, ali), null);
const r1 = joinPartner(db, ali, { kind: 'blogger' }, o(), T);
assert.equal(r1.role, 'creator'); assert.equal(r1.created, true); assert.equal(r1.kind, 'blogger');
assert.equal(roleOf(db, ali), 'creator', 'rol avtomatik berildi');
assert.equal(creatorOk(db, ali), true, 'darhol faol hamkor');
assert.equal(r1.code, refCodeOf(db, ali), 'shaxsiy havola kodi bor');
const apps = listApplications(db);
assert.equal(apps.length, 1); assert.equal(apps[0]!.status, 'approved'); assert.equal(apps[0]!.kind, 'blogger'); assert.equal(apps[0]!.nickname, 'Ali Bloger');
// takroriy chaqiruv xavfsiz: yangi rol/yozuv yaratmaydi
const r1b = joinPartner(db, ali, { kind: 'blogger', link: 'instagram.com/ali' }, o(), T + 1000);
assert.equal(r1b.created, false); assert.equal(r1b.code, r1.code);
assert.equal(listApplications(db).length, 1, 'bitta avto-ariza'); assert.equal(listApplications(db)[0]!.link, 'https://instagram.com/ali', 'keyin to‘ldirilgan havola saqlanadi');
// elchi bo'lish: bir xil rol, boshqa yozuv; bir hisob ikkalasi ham
const r1c = joinPartner(db, ali, { kind: 'elchi' }, o(), T + 2000);
assert.equal(r1c.created, false); assert.equal(listApplications(db).length, 2);

// ---- Ixtiyoriy maydonlar tekshiriladi, majburiy emas ----
const vali = pl('Vali Elchi');
assert.throws(() => joinPartner(db, vali, { kind: 'boss' }, o(), T), /tanlang/);
assert.throws(() => joinPartner(db, vali, { kind: 'elchi', link: 'x' }, o(), T), /havolasi/);
assert.throws(() => joinPartner(db, vali, { kind: 'elchi', contact: '12' }, o(), T), /Aloqa/);
assert.equal(roleOf(db, vali), null, 'xato bo‘lsa rol berilmaydi');
const rv = joinPartner(db, vali, { kind: 'elchi', link: '@vali_blog', contact: '+998 90 123-45-67', audience: '1k-10k' }, o(), T);
assert.equal(rv.created, true);
assert.equal(elchiByCode(db, rv.code), vali, 'elchi kodi ishlaydi (darhol)');

// ---- Elchi orqali kelgan bloger: rol berilishidan oldin bog'lanadi ----
const nodira = pl('Nodira Bloger');
const rn = joinPartner(db, nodira, { kind: 'blogger', elchi: rv.code }, o(), T);
assert.equal(rn.elchiBound, true, 'elchiga bog‘landi (auditoriya ko‘rsatilmagan bo‘lsa ham)');
assert.equal((db.prepare('SELECT elchi_id FROM elchi_bloggers WHERE blogger_id = ?').get(nodira) as { elchi_id: number }).elchi_id, vali);
assert.equal(joinPartner(db, nodira, { kind: 'blogger', elchi: rv.code }, o(), T + 1).elchiBound, false, 'ikkinchi marta qayta bog‘lanmaydi');
assert.equal(joinPartner(db, ali, { kind: 'blogger', elchi: rv.code }, o(), T).elchiBound, false, 'avvaldan hamkor bo‘lgan elchi blogeri hisoblanmaydi');
const kichik = pl('Kichik Bloger');
assert.equal(joinPartner(db, kichik, { kind: 'blogger', elchi: rv.code, audience: '<1k' }, o(), T).elchiBound, false, 'aniq 1 000 dan kam — bog‘lanmaydi');
const o2 = pl('Self Elchi'); const rs = joinPartner(db, o2, { kind: 'elchi' }, o(), T);
assert.equal(joinPartner(db, o2, { kind: 'blogger', elchi: rs.code }, o(), T).elchiBound, false, 'o‘zini o‘zi olib kelmaydi');
assert.equal(joinPartner(db, pl('Notogri Kod'), { kind: 'blogger', elchi: 'zzzzzz' }, o(), T).elchiBound, false, 'noma’lum kod e’tiborsiz, bloger bo‘ladi');

// ---- Boshqa rollar va admin to'xtatgan hamkorlar ----
const teacher = pl('Ustoz'); setRole(db, 'Ustoz', 'teacher');
assert.throws(() => joinPartner(db, teacher, { kind: 'blogger' }, o(), T), /boshqa rol/);
assert.equal(roleOf(db, teacher), 'teacher', 'o‘qituvchi roli buzilmaydi');
const admin = pl('Admin Bosh'); setRole(db, 'Admin Bosh', 'admin');
assert.equal(joinPartner(db, admin, { kind: 'elchi' }, o(), T).role, 'admin'); assert.equal(roleOf(db, admin), 'admin', 'admin roli o‘zgarmaydi');
adminSetProfile(db, admin, 'Kichik Bloger', { status: 'paused' }, T);
assert.throws(() => joinPartner(db, kichik, { kind: 'blogger' }, o(), T), /to‘xtatilgan/, 'to‘xtatilgan hamkor qayta qo‘shila olmaydi');
assert.equal(creatorOk(db, kichik), false, 'to‘xtatilgan hamkorning daromadi yozilmaydi');

// ---- Bir manzildan soatiga 20 tagacha yangi hamkor ----
for (let i = 0; i < 20; i++) joinPartner(db, pl(`Ommaviy ${i}`), { kind: 'blogger' }, o('9.9.9.9'), T + 5000 + i);
assert.throws(() => joinPartner(db, pl('Ommaviy 21'), { kind: 'blogger' }, o('9.9.9.9'), T + 6000), /Juda ko‘p/);
assert.equal(joinPartner(db, pl('Boshqa IP'), { kind: 'blogger' }, o('8.8.8.8'), T + 6000).created, true, 'boshqa manzildan ishlaydi');

// ---- Daromadni tasdiqlashda tekshiruv: tahrirga qaytarish ----
{
  const cid = ali; const link = createLink(db, cid, { kind: 'reel', label: 'Reel 1' }, T);
  const post = savePost(db, cid, { platform: 'instagram', url: 'https://www.instagram.com/reel/VID777/', lang: 'uz', postedOn: POSTED, caption: 'Sellzen #reklama', linkCode: link.code, claimedViews: 50_000, submit: true }, T);
  assert.throws(() => returnVideoForEdit(db, admin, post.id, '', T), /Izoh majburiy/);
  // 1) hali ko'rib chiqilmagan video → tahrirga qaytariladi
  returnVideoForEdit(db, admin, post.id, 'Havola bio’da yo‘q', T + 1000);
  let p = (db.prepare('SELECT status, admin_note FROM creator_posts WHERE id = ?').get(post.id) as { status: string; admin_note: string });
  assert.equal(p.status, 'needs_changes'); assert.match(p.admin_note, /bio/);
  // 2) bloger tuzatib qayta topshiradi → admin tasdiqlaydi → 15-kundan keyin hisob → kutilayotgan hisob
  savePost(db, cid, { id: post.id, platform: 'instagram', url: 'https://www.instagram.com/reel/VID777/', lang: 'uz', postedOn: POSTED, caption: 'Sellzen #reklama (bio’ga havola qo‘shildi)', linkCode: link.code, claimedViews: 50_000, submit: true }, T + 2000);
  reviewPost(db, admin, post.id, { decision: 'approved', note: 'ok' }, T + 3000);
  const at = T0 + 15 * DAY + 3_600_000;
  const e1 = settleVideo(db, admin, post.id, { views: 50_000, bio: true, comment: true, tag: true }, at);
  assert.equal(e1.status, 'pending');
  // 3) hisobni tasdiqlashda xato topildi → tahrirga qaytariladi: hisob bekor, video qayta tuzatiladi
  returnVideoForEdit(db, admin, post.id, 'Ko‘rishlar soni skrinshotda boshqacha — tuzating', at + 1000);
  const led = adminLedger(db).find((x) => x.id === e1.id)!;
  assert.equal(led.status, 'rejected', 'qaytarilgan hisob bekor qilinadi');
  p = (db.prepare('SELECT status, admin_note FROM creator_posts WHERE id = ?').get(post.id) as { status: string; admin_note: string });
  assert.equal(p.status, 'needs_changes'); assert.match(p.admin_note, /skrinshot/);
  assert.equal(videoQueue(db, at + 2000).find((v) => v.postId === post.id), undefined, 'tahrir kutilayotgan video admin navbatida emas');
  // 4) qayta topshirildi → tasdiqlandi → hisob QAYTA qilinadi (bekor qilingan yozuv bloklamaydi); har bir video baribir bir marta
  savePost(db, cid, { id: post.id, platform: 'instagram', url: 'https://www.instagram.com/reel/VID777/', lang: 'uz', postedOn: POSTED, caption: 'Sellzen #reklama', linkCode: link.code, claimedViews: 41_000, submit: true }, at + 3000);
  reviewPost(db, admin, post.id, { decision: 'approved', note: 'ok' }, at + 4000);
  const e2 = settleVideo(db, admin, post.id, { views: 41_000, bio: true, comment: true, tag: true }, at + 5000);
  assert.equal(e2.status, 'pending'); assert.notEqual(e2.id, e1.id);
  assert.throws(() => settleVideo(db, admin, post.id, { views: 41_000, bio: true, comment: true, tag: true }, at + 6000), /bir marta/, 'qayta hisob ham bir martalik');
  // 5) tasdiqlangan hisobni qaytarib bo'lmaydi
  db.prepare("UPDATE creator_ledger SET status = 'approved' WHERE id = ?").run(e2.id);
  assert.throws(() => returnVideoForEdit(db, admin, post.id, 'kech', at + 7000), /qaytarib bo‘lmaydi/);
  assert.throws(() => returnVideoForEdit(db, admin, 999999, 'x', at), /topilmadi/);
}

console.log('partnerJoin.test: OK');
