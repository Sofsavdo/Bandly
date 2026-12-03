import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readingTests } from '../src/content/readingTests';
import { listeningTests } from '../src/content/listeningTests';
import { ApiError, byToken, createDb, join as joinPlayer } from './db';
import { gradeRequest } from './mockGrade';
import {
  CERT_ID_RE, VALID_MS, auditLog, claimAll, composeFullSession, sessionForPart, sessionStatus, startFullSession, FULL_SESSION_MS, FULL_SESSIONS_PER_DAY, imageKind, issueFor, myCertificates, newCertId, publicCertificate, recordResult,
  revokeCertificate, rules, savePhoto, searchCertificates, setFullName, setRule, setSettings, settings,
} from './certificates';

const media = mkdtempSync(join(tmpdir(), 'sellzen-cert-'));
const db = createDb();
const T = Date.UTC(2026, 10, 18, 8);
const a = joinPlayer(db, 'Certchi', T), b = joinPlayer(db, 'Boshqa', T);
const pa = byToken(db, a.token).id, pb = byToken(db, b.token).id;
const JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1]), Buffer.alloc(200, 7)]);
const fails = (f: () => unknown, status: number, m: string) => assert.throws(f, (e: ApiError) => e.status === status, m);
const key = (q: { type: string; answer?: unknown; answers?: string[] }) => (q.type === 'fill' ? q.answers![0]! : q.answer) as string | number;
const rt = readingTests.find((x) => x.exam !== 'cefr' && x.level === 'C1')!;
const lt = listeningTests.find((x) => x.exam !== 'cefr')!;
const all = <Q extends { id: number; type: string }>(qs: Q[]) => Object.fromEntries(qs.map((q) => [q.id, key(q as never)]));
const half = <Q extends { id: number; type: string }>(qs: Q[]) => Object.fromEntries(qs.slice(0, Math.ceil(qs.length / 2)).map((q) => [q.id, key(q as never)]));

/** To'liq imtihon: server sessiyasi ochiladi, L va R serverda baholanadi, W va S — AI natijasi (server yozadi), hammasi sessiyaga bog'lanadi, so'ng server to'rttasini yig'adi. */
const sessW = (pid: number, sid: string, at: number, band: number, tag: string) =>
  recordResult(db, pid, { module: 'ai', kind: 'writing', testId: 'ai-writing', title: 'Writing', attemptKey: `ai:writing:${tag}`, band, examSessionId: sessionForPart(db, pid, sid, 'writing', 'ai-writing', at) }, at);
const sessS = (pid: number, sid: string, at: number, band: number, tag: string) =>
  recordResult(db, pid, { module: 'ai', kind: 'speaking', testId: 'ai-speaking', title: 'Speaking', attemptKey: `ai:speaking:${tag}`, band, examSessionId: sessionForPart(db, pid, sid, 'speaking', 'ai-speaking', at) }, at);
function fullExam(token: string, pid: number, start: number, w: number, s: number, rAnswers = all(rt.questions), tag = String(start)) {
  const sid = startFullSession(db, pid, lt.id, rt.id, start).id;
  gradeRequest(db, token, { kind: 'listening', testId: lt.id, answers: all(lt.questions), attemptId: `att-l-${tag}`, examSessionId: sid }, [], start + 100, media);
  gradeRequest(db, token, { kind: 'reading', testId: rt.id, answers: rAnswers, attemptId: `att-r-${tag}`, examSessionId: sid }, [], start + 200, media);
  sessW(pid, sid, start + 300, w, tag); sessS(pid, sid, start + 400, s, tag);
  return Object.assign(composeFullSession(db, pid, sid, start + 1000), { sid });
}

// ID: format, yagona, taxmin qilib bo'lmaydigan (60 bit)
const ids = new Set(Array.from({ length: 5000 }, newCertId));
assert.equal(ids.size, 5000, 'ID takrorlanmaydi');
assert.ok([...ids].every((x) => CERT_ID_RE.test(x)), 'ID formati SZ-XXXX-XXXX-XXXX');

// Bitta bo'limli test uchun sertifikat berilmaydi (rasm va ism bo'lsa ham)
setFullName(db, pa, 'Aziza Karimova'); savePhoto(db, pa, JPG, media);
const single = gradeRequest(db, a.token, { kind: 'reading', testId: rt.id, answers: all(rt.questions), attemptId: 'att-single-01' }, [], T, media);
assert.ok(single.resultId); assert.deepEqual(single.certificates, [], 'bitta ball bilan sertifikat berilmaydi');
assert.deepEqual(issueFor(db, pa, single.resultId!, media).issued, []);

// Rasm tekshiruvi
fails(() => savePhoto(db, pa, Buffer.from('<svg onload=alert(1)>'), media), 415, 'SVG/HTML rasm sifatida qabul qilinmaydi');
fails(() => savePhoto(db, pa, Buffer.concat([JPG, Buffer.alloc(2 * 1024 * 1024)]), media), 413, '2 MB dan katta rasm rad etiladi');
assert.equal(imageKind(JPG), 'jpg');
fails(() => setFullName(db, pa, 'A'), 400, 'qisqa ism rad etiladi');
fails(() => setFullName(db, pa, '<script>x</script> y'), 400, 'belgilar bilan ism rad etiladi');

// Rasmsiz o'quvchi: to'liq imtihondan keyin ham sertifikat yo'q, rasm yuklagach beriladi
const fb = fullExam(b.token, pb, T + 10_000, 7, 7.5, all(rt.questions), 'b1');
const nb = issueFor(db, pb, fb.id, media, T + 11_000);
assert.deepEqual(nb.issued, []); assert.deepEqual(nb.missing.sort(), ['name', 'photo'], 'profil rasmi va ism majburiy');
setFullName(db, pb, 'Jasur Abdullayev'); savePhoto(db, pb, JPG, media);
assert.ok(claimAll(db, pb, media, T + 12_000).some((c) => c.type === 'participation'), 'rasm yuklangach sertifikat beriladi');

// To'liq imtihon: 4 bo'lim ham server natijasi bo'lishi shart
const start = T + 20_000;
const empty = startFullSession(db, pa, lt.id, rt.id, start - 1);
fails(() => composeFullSession(db, pa, empty.id, start), 409, 'bo‘limlar yo‘q — to‘liq natija yo‘q');
const full = fullExam(a.token, pa, start, 7, 7.5);
assert.deepEqual(Object.keys(full.skills).sort(), ['listening', 'reading', 'speaking', 'writing']);
assert.equal(composeFullSession(db, pa, full.sid, start + 2000).id, full.id, 'bir sessiya — bitta natija (qayta chaqirilsa o‘shasi)');
const fi = issueFor(db, pa, full.id, media, start + 3000);
assert.deepEqual(fi.issued.map((c) => c.type).sort(), ['achievement', 'participation'], 'yuqori natija — ikkala sertifikat');
assert.deepEqual(issueFor(db, pa, full.id, media, start + 4000).issued, [], 'takror sertifikat yaratilmaydi');
const ach = myCertificates(db, pa).find((c) => c.type === 'achievement')!;
assert.equal(ach.data.name, 'Aziza Karimova');
assert.ok(existsSync(join(media, ach.data.photo)) && ach.data.photo.startsWith('cert-'), 'profil rasmi nusxasi sertifikatda');
assert.deepEqual(Object.keys(ach.data.skills).sort(), ['listening', 'reading', 'speaking', 'writing'], '4 ko‘nikma balli');
assert.ok(typeof ach.data.overall === 'number' && ach.data.cefr, 'Overall va CEFR');
assert.ok(ach.data.examName.startsWith('Sellzen Full Mock Exam · IELTS format'));
assert.equal(ach.verifyUrl, `https://sellzen.uz/certificate/${ach.id}`);
assert.equal(ach.validUntil, ach.issuedAt + VALID_MS, 'amal qilish muddati — 1 yil');
assert.ok(!/not official|unofficial|estimated|taxminiy|rasmiy emas/i.test(JSON.stringify(myCertificates(db, pa))), 'salbiy/ishonchsiz iboralar yo‘q');

// Past natija: faqat participation (minimal ball talab qilinmaydi); javob berilmagan Reading — sertifikat yo'q
const low = fullExam(a.token, pa, T + 40_000, 4, 4, Object.fromEntries(rt.questions.map((q) => [q.id, 'zzz'])), 'low');
assert.deepEqual(issueFor(db, pa, low.id, media, T + 41_000).issued.map((c) => c.type), ['participation']);
const part = fullExam(a.token, pa, T + 60_000, 7, 7, half(rt.questions), 'part');
assert.deepEqual(issueFor(db, pa, part.id, media, T + 61_000).issued, [], 'test to‘liq yakunlanmagan — sertifikat yo‘q');

// Begona natija, alohida AI mashqi
fails(() => issueFor(db, pb, full.id, media), 404, 'boshqa o‘quvchining natijasi bilan sertifikat olinmaydi');
const ai = recordResult(db, pa, { module: 'ai', kind: 'writing', testId: 'ai-writing', title: 'Writing', attemptKey: 'ai:writing:x1', band: 9 }, T);
assert.deepEqual(issueFor(db, pa, ai.result.id, media).issued, [], 'alohida AI mashqi uchun sertifikat yo‘q');
fails(() => composeFullSession(db, pb, full.sid, start + 1000), 404, 'boshqa o‘quvchi birovning sessiyasini yig‘a olmaydi');

// Ommaviy tekshirish: shaxsiy ma'lumotsiz; muddat; noto'g'ri ID — 404
const pub = publicCertificate(db, ach.id.toLowerCase(), ach.issuedAt + 1000);
assert.equal(pub.status, 'valid'); assert.ok(!('player_id' in pub) && !JSON.stringify(pub).includes('Certchi'), 'laqab/ID oshkor qilinmaydi');
assert.equal(publicCertificate(db, ach.id, ach.issuedAt + VALID_MS + 1000).status, 'expired', '1 yildan keyin muddati tugagan');
fails(() => publicCertificate(db, 'SZ-0000-0000-0000'), 404, 'taxmin qilingan ID topilmaydi');
fails(() => publicCertificate(db, "' OR 1=1 --"), 404, 'yaroqsiz ID');

// Bekor qilish (admin) — audit logda, tekshirish sahifasida holat
fails(() => revokeCertificate(db, pb, ach.id, ''), 400, 'sabab majburiy');
assert.equal(revokeCertificate(db, pb, ach.id, 'Test qoidasi buzilgan', start + 9000).status, 'revoked');
assert.equal(publicCertificate(db, ach.id, start + 10_000).status, 'revoked');
fails(() => revokeCertificate(db, pb, ach.id, 'yana bir bor'), 409, 'ikki marta bekor qilinmaydi');
assert.ok((auditLog(db) as { action: string }[]).some((x) => x.action === 'cert.revoke'), 'audit logga yozildi');
assert.ok(searchCertificates(db, 'Aziza').length >= 2, 'admin qidiruvi');

// Admin mezonlari: faqat to'liq imtihon moduli; chegara o'zgaradi va audit qilinadi
assert.deepEqual(rules(db).map((r) => r.module), ['ielts-full']);
setRule(db, pb, { module: 'ielts-full', minBand: 9 });
const top = fullExam(a.token, pa, T + 80_000, 7, 7, all(rt.questions), 'top');
assert.deepEqual(issueFor(db, pa, top.id, media, T + 81_000).issued.map((c) => c.type), ['participation'], 'yangi mezon qo‘llanadi');
fails(() => setRule(db, pb, { module: 'nope' as never }), 400, 'noma’lum modul');
setSettings(db, pb, { signerName: 'Sellzen Board' }); assert.equal(settings(db).signerName, 'Sellzen Board');

// Migratsiya qayta ishga tushganda xato yo'q
const { ensureCertTables } = await import('./certificates');
// Server sessiyasi: bo'limlar FAQAT examSessionId bilan va mos test bilan bog'lanadi; mashq, eski, kech, takror — kirmaydi
{
  const tS = joinPlayer(db, 'SessiyaTest', 0); const pS = byToken(db, tS.token).id;
  const T = Date.UTC(2026, 11, 3, 9);
  const ses = startFullSession(db, pS, lt.id, rt.id, T);
  // 1) sessiya ichida, lekin examSessionId'siz (oddiy mashq) — kirmaydi
  gradeRequest(db, tS.token, { kind: 'listening', testId: lt.id, answers: all(lt.questions), attemptId: 'att-l-practice' }, [], T + 10, media);
  recordResult(db, pS, { module: 'ai', kind: 'writing', testId: 'ai-writing', title: 'Writing', attemptKey: 'ai:writing:practice', band: 9 }, T + 11);
  assert.deepEqual(sessionStatus(db, pS, ses.id).done, [], 'mashq natijasi sessiyaga kirmaydi');
  // 2) boshqa test ID bilan Listening — bog'lanmaydi (natija mashq bo'lib yoziladi)
  const otherL = listeningTests.find((x) => x.exam !== 'cefr' && x.id !== lt.id)!;
  const g = gradeRequest(db, tS.token, { kind: 'listening', testId: otherL.id, answers: all(otherL.questions), attemptId: 'att-l-wrong', examSessionId: ses.id }, [], T + 20, media);
  assert.ok(g.resultId, 'noto‘g‘ri test — baholash baribir ishlaydi');
  assert.deepEqual(sessionStatus(db, pS, ses.id).done, [], 'sessiyadagi testdan boshqa test kirmaydi');
  // 3) bo'lim turi noto'g'ri (reading testini listening deb) — kirmaydi
  assert.equal(sessionForPart(db, pS, ses.id, 'listening', rt.id, T + 30), null, 'test turi mos emas');
  assert.equal(sessionForPart(db, pS, ses.id, 'full', 'x', T + 30), null, 'noma’lum bo‘lim');
  assert.equal(sessionForPart(db, pS, 'zz', 'listening', lt.id, T + 30), null, 'yaroqsiz sessiya ID');
  // 4) to'g'ri bog'lanish; takror Listening ikkinchi marta kirmaydi (birinchisi qoladi)
  gradeRequest(db, tS.token, { kind: 'listening', testId: lt.id, answers: half(lt.questions), attemptId: 'att-l-s1', examSessionId: ses.id }, [], T + 100, media);
  gradeRequest(db, tS.token, { kind: 'listening', testId: lt.id, answers: all(lt.questions), attemptId: 'att-l-s1b', examSessionId: ses.id }, [], T + 110, media);
  gradeRequest(db, tS.token, { kind: 'reading', testId: rt.id, answers: all(rt.questions), attemptId: 'att-r-s1', examSessionId: ses.id }, [], T + 200, media);
  sessW(pS, ses.id, T + 300, 6.5, 's1'); sessW(pS, ses.id, T + 310, 9, 's1-dup');
  assert.deepEqual(sessionStatus(db, pS, ses.id).done.sort(), ['listening', 'reading', 'writing'], 'server tasdiqlagan bo‘limlar');
  fails(() => composeFullSession(db, pS, ses.id, T + 350), 409, 'Speaking yo‘q — natija yo‘q');
  sessS(pS, ses.id, T + 400, 6.5, 's1');
  const r1 = composeFullSession(db, pS, ses.id, T + 600);
  assert.equal(r1.skills.writing, 6.5, 'birinchi bog‘langan Writing (takror 9 emas)');
  assert.ok((r1.skills.listening ?? 9) < 9, 'birinchi bog‘langan Listening (yarim javob)');
  assert.equal(composeFullSession(db, pS, ses.id, T + 700).id, r1.id, 'bir sessiya — bitta natija');
  assert.equal(sessionStatus(db, pS, ses.id).resultId, r1.id);
  // 5) yakunlangan sessiyaga yangi bo'lim qo'shilmaydi
  assert.equal(sessionForPart(db, pS, ses.id, 'speaking', 'ai-speaking', T + 800), null, 'yakunlangan sessiya');
  // 6) 24 soatdan keyin — bog'lanmaydi
  const late = T + FULL_SESSION_MS + 1000;
  const ses2 = startFullSession(db, pS, lt.id, rt.id, T + 1000);
  assert.equal(sessionForPart(db, pS, ses2.id, 'listening', lt.id, late + 1000), null, '24 soatdan keyin kirmaydi');
  assert.equal(sessionForPart(db, pS, ses2.id, 'listening', lt.id, T + 500), null, 'sessiyadan oldin kirmaydi');
  // 7) begona sessiya
  const other = joinPlayer(db, 'BoshqaTest', 0); const pO = byToken(db, other.token).id;
  fails(() => composeFullSession(db, pO, ses2.id, late), 404, 'begona sessiya');
  fails(() => sessionStatus(db, pO, ses2.id), 404, 'begona sessiya holati');
  assert.equal(sessionForPart(db, pO, ses2.id, 'listening', lt.id, T + 2000), null, 'begona sessiyaga bo‘lim qo‘shib bo‘lmaydi');
  // 8) test ID tekshiruvi va kunlik limit
  fails(() => startFullSession(db, pS, '../x', rt.id), 400, 'noto‘g‘ri test id');
  const cefr = readingTests.find((x) => x.exam === 'cefr');
  if (cefr) fails(() => startFullSession(db, pS, lt.id, cefr.id), 400, 'CEFR testi to‘liq IELTS imtihoniga yaroqsiz');
  const tL = joinPlayer(db, 'LimitTest', 0); const pL = byToken(db, tL.token).id;
  for (let i = 0; i < FULL_SESSIONS_PER_DAY; i++) startFullSession(db, pL, lt.id, rt.id, T + i);
  fails(() => startFullSession(db, pL, lt.id, rt.id, T + 100), 429, 'kunlik sessiya limiti');
  assert.ok(startFullSession(db, pL, lt.id, rt.id, T + 86_400_001).id, 'ertasi kuni yana mumkin');
  // 9) bir vaqtdagi takror (poyga): unique indeks — ikkinchisi oddiy mashq bo'lib yoziladi, xato yo'q
  const ses3 = startFullSession(db, pO, lt.id, rt.id, T);
  recordResult(db, pO, { module: 'ai', kind: 'writing', testId: 'ai-writing', title: 'Writing', attemptKey: 'ai:writing:race1', band: 6, examSessionId: ses3.id }, T + 1);
  const race = recordResult(db, pO, { module: 'ai', kind: 'writing', testId: 'ai-writing', title: 'Writing', attemptKey: 'ai:writing:race2', band: 8, examSessionId: ses3.id }, T + 2);
  assert.ok(race.created, 'ikkinchi baholash yo‘qolmaydi');
  assert.deepEqual(sessionStatus(db, pO, ses3.id).done, ['writing'], 'sessiyada bitta Writing');
}
ensureCertTables(db); ensureCertTables(db);
rmSync(media, { recursive: true, force: true });
console.log('certificates.test: OK');
