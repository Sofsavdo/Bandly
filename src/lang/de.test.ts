// Nemis kursi: yaxlitlik va o'quv invariantlari (koreys testlari bilan bir xil qoidalar) + nemis G2P va javob normalizatsiyasi.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { COURSES, lessonsOf } from '../content/course';
import { rd } from '../content/course/de/make';
import { audioTexts } from './audioTexts';
import { normalizeAnswer } from './answer';
import { pronounceDe } from './de/pronounce';
import { answerOf, audioOf, buildSession, emptyProgress, grade, isDone, isUnlocked, nextLesson, priorLessons, readiness, seeded, splitSession } from './session';
import { markDone } from './store';
import type { Card } from './types';

const de = COURSES.de;
const lessons = lessonsOf(de);
assert.ok(lessons.length >= 9, 'nemis kursida kamida 9 ta dars');

// 1) Tuzilma: id'lar noyob, har darsda tushuntirish, kartalar, suhbat; o'qilishi G2P bilan bir xil
const ids = new Set<string>();
for (const l of lessons) {
  assert.ok(l.id.startsWith('de.') && l.titleUz && l.canDoUz && l.blocks.length > 0 && l.cards.length >= 8 && l.cards.length <= 14, `${l.id}: tuzilma (${l.cards.length} karta)`);
  assert.ok(l.sentences && l.sentences.length >= 1 && l.dialog && l.dialog.length >= 3 && l.writing && l.writing.length >= 1, `${l.id}: gap, suhbat va yozish bor bo'lishi kerak`);
  for (const c of l.cards) { assert.ok(!ids.has(c.id), `id takror ${c.id}`); ids.add(c.id); assert.equal(c.read, rd(c.tx), `${c.id}: o'qilishi`); assert.ok(c.tx && c.uz && c.read, `${c.id}: to'liq emas`); }
  for (const s of l.sentences!) { assert.equal(s.parts.join(' '), s.tx, `${s.id}: bo'laklar gapga teng emas`); assert.ok(!ids.has(s.id)); ids.add(s.id); }
  for (const d of l.dialog!) assert.equal(d.read, rd(d.tx), `${l.id}: suhbat o'qilishi`);
  for (const w of l.writing!) for (const a of w.accept) assert.ok(/^[A-Za-zäöüÄÖÜß ,-]+$/.test(a), `${w.id}: «${a}»`);
}

// 2) Lug'at auditi: gaplar, suhbatlar va yozish javoblaridagi har bir so'z shu yoki oldingi darslardagi kartalarda uchragan
const tok = (s: string): string[] => s.toLowerCase().match(/[a-zäöüß]+/g) ?? [];
const REVIEWED = new Set<string>(['anna', 'max', 'berlin', 'null']); // ism va xalqaro so'zlar kartalarda ham bor, bu ro'yxat — ongli istisno uchun
for (const l of lessons) {
  // Ixtiyoriy kasb modullari bir-biridan mustaqil: faqat asosiy kurs va o'z moduli darslaridagi so'zlar «tanish» hisoblanadi (priorLessons)
  const known = new Set<string>();
  for (const x of [...priorLessons(de, l.id), l]) for (const c of x.cards) tok(c.tx).forEach((t) => known.add(t));
  const unknown = (txt: string): string[] => tok(txt).filter((t) => !known.has(t) && !REVIEWED.has(t));
  for (const s of l.sentences!) assert.deepEqual(unknown(s.tx), [], `${l.id}: gapda tanishtirilmagan so'z «${s.tx}»`);
  for (const d of l.dialog!) assert.deepEqual(unknown(d.tx), [], `${l.id}: suhbatda tanishtirilmagan so'z «${d.tx}»`);
  for (const w of l.writing!) for (const a of w.accept) assert.deepEqual(unknown(a), [], `${l.id}: yozish javobida tanishtirilmagan so'z «${a}»`);
  for (const ps of l.passages ?? []) { assert.deepEqual(unknown(ps.tx), [], `${l.id}: matnda tanishtirilmagan so'z «${ps.tx}»`); assert.equal(ps.options.length, 4); assert.ok(ps.answer >= 0 && ps.answer < 4 && new Set(ps.options).size === 4, `${ps.id}: variantlar`); }
}

// 3) Nemis G2P: asosiy qoidalar
const P: [string, string][] = [['Wasser', 'vasa'], ['Zeit', 'tsayt'], ['Schule', 'shule'], ['Buch', 'bux'], ['ich', 'ih'], ['Straße', 'shtrase'], ['Eis', 'ays'], ['Sieben', 'ziben'], ['Freund', 'froynd'], ['Jahr', 'yar'], ['Tschüss', 'chüs'], ['sprechen', 'shprehen'], ['Hallo', 'halo']];
for (const [w, r] of P) assert.equal(pronounceDe(w), r, `G2P: ${w}`);

// 4) Javobni tekshirish: umlaut klaviaturada bo'lmasa ham qabul qilinadi, katta-kichik harf va tinish belgisi e'tiborsiz
assert.equal(normalizeAnswer('Schön!'), normalizeAnswer('schoen')); assert.equal(normalizeAnswer('Straße'), normalizeAnswer('strasse'));
assert.equal(normalizeAnswer('Ich heiße Anna.'), normalizeAnswer('ich heisse anna')); assert.notEqual(normalizeAnswer('müde'), normalizeAnswer('mude'));

// 5) Sessiyalar: ENG MUHIM QOIDA (tanishtirilmasdan savol yo'q), variantlar noyob, hajm, ikkiga bo'linish, audio matnlari kursdan
const audioKeys = new Set(audioTexts(de).map((x) => `${x.voice}:${x.text}`));
for (const l of lessons) for (let sd = 1; sd <= 4; sd++) {
  const idx = lessons.findIndex((x) => x.id === l.id);
  const byId = new Map<string, Card>(lessons.flatMap((x) => x.cards).map((c) => [c.id, c]));
  const shown = new Map<string, Card>(lessons.slice(0, idx).flatMap((x) => x.cards).map((c) => [c.id, c]));
  const ses = buildSession({ course: de, lesson: l, progress: emptyProgress(), now: 1, rnd: seeded(sd), speak: true });
  assert.ok(ses.length >= 14 && ses.length <= 60, `${l.id}: sessiya hajmi ${ses.length}`);
  assert.equal(ses[0]!.kind, idx === 0 ? 'learn' : ses[0]!.kind);
  ses.forEach((e, i) => {
    if (e.kind === 'learn') { shown.set(e.card.id, e.card); return; }
    if ((e.kind === 'pick' && e.mode !== 'comp') || e.kind === 'type' || e.kind === 'speak') { const id = e.cardId; assert.ok(shown.has(id), `${l.id} (urug' ${sd}): «${id}» tanishtirilmasdan savol (${i}-qadam)`); }
    if (e.kind === 'match') for (const pr of e.pairs) assert.ok(shown.has(pr.id), `${l.id}: juftlashda tanishtirilmagan ${pr.id}`);
    if (e.kind === 'pick' && e.mode !== 'comp') {
      assert.equal(new Set(e.options).size, e.options.length, `${l.id}: variantlar noyob`);
      assert.ok(e.answer >= 0 && e.answer < e.options.length);
      const nz = (t: string): string => t.replace(/[.!?…]+$/u, '').toLocaleLowerCase();
      const ok = new Set([...shown.values()].map((c) => nz(answerOf(e.mode, c))));
      assert.ok(e.options.every((o) => ok.has(nz(o))), `${l.id} (urug' ${sd}): ${i}-qadamda tanishtirilmagan variant`);
      assert.equal(grade(e, { pick: e.answer }), true);
    }
    if (e.kind === 'type') { assert.equal(grade(e, { text: e.answer }), true); assert.equal(grade(e, { text: e.answer.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue') }), true); assert.match(e.answer, /^[A-Za-zäöüÄÖÜß]+$/); }
    if (e.kind === 'trace') assert.fail('nemis darsida qo‘lda chizish yo‘q');
    for (const t of audioOf(e)) assert.ok(audioKeys.has(`${t.voice}:${t.text}`), `${l.id}: «${t.text}» (${t.voice}) audio ro'yxatida yo'q`);
  });
  const [a, b] = splitSession(ses);
  assert.deepEqual([...a, ...b], ses); assert.ok(a.length >= 8 && b.length >= 8, `${l.id}: qismlar (${a.length}/${b.length})`);
  void byId;
}

// 6) Audio: har bir matn uchun fayl va manifest yozuvi (yaratish: NODE_USE_ENV_PROXY=1 npx tsx scripts/lang/audio.ts de)
const man = JSON.parse(existsSync('public/audio/de/manifest.json') ? readFileSync('public/audio/de/manifest.json', 'utf8') : '{"clips":[]}') as { clips: string[] };
const have = new Set(man.clips);
const miss = audioTexts(de).filter((x) => !have.has(x.key) || !existsSync(`public/audio/de/${x.key}.mp3`));
assert.deepEqual(miss.map((m) => m.text), [], 'audio yo‘q: NODE_USE_ENV_PROXY=1 npx tsx scripts/lang/audio.ts de');
console.log(`de.test: OK (${lessons.length} dars, ${lessons.flatMap((l) => l.cards).length} karta, ${audioTexts(de).length} audio)`);

// Suhbat ovozlari: A rol — birinchi ovoz, B rol — ikkinchi ovoz (matn kartada ham bo'lsa ham alohida fayl)
{
  const items = audioTexts(de);
  for (const l of lessonsOf(de)) for (const d of l.dialog ?? []) assert.ok(items.some((x) => x.text === d.tx.trim() && x.voice === (d.who === 'B' ? 'b' : 'a')), `${l.id}: «${d.tx}» ${d.who}-ovozi yo'q`);
  assert.ok(items.filter((x) => x.voice === 'b').length >= 20, 'ikkinchi ovoz qatorlari bor');
}
console.log('de.test (suhbat ovozlari): OK');

// Ixtiyoriy kasb modullari: asosiy kurs tugagach ochiladi, bir-biridan mustaqil, «keyingi dars» va daraja tayyorligiga kirmaydi
{
  const opt = de.modules.filter((m) => m.optional);
  const core = de.modules.filter((m) => !m.optional);
  assert.ok(opt.length >= 4, 'kamida 4 ta kasb moduli (hamshiralik, qurilish, haydovchi/ombor, oshxona/mehmonxona)');
  assert.ok(de.modules.indexOf(opt[0]!) > de.modules.indexOf(core[core.length - 1]!), 'kasb modullari asosiy kursdan keyin');
  // Kasb modullari (A2) asosiy kursning A1–A2 qismi tugagach ochiladi — B1 ni kutmaydi
  const coreIds = core.filter((m) => m.level === 'A1' || m.level === 'A2').flatMap((m) => m.lessons.map((l) => l.id));
  const b1Ids = core.filter((m) => m.level === 'B1').flatMap((m) => m.lessons.map((l) => l.id));
  assert.ok(b1Ids.length >= 30, `B1 darslari: ${b1Ids.length}`);
  let p = emptyProgress();
  assert.equal(isUnlocked(de, p, opt[0]!.lessons[0]!.id), false, 'asosiy kurs tugamaguncha kasb moduli yopiq');
  p = markDone(p, coreIds.slice(0, -1), 100, 1);
  assert.equal(isUnlocked(de, p, opt[0]!.lessons[0]!.id), false, 'oxirgi asosiy dars qolgan');
  p = markDone(p, coreIds, 100, 1);
  assert.equal(nextLesson(de, p)?.id, b1Ids[0], 'A2 dan keyin keyingi dars — B1 (kasb emas)');
  assert.ok(isUnlocked(de, p, b1Ids[0]!) && !isUnlocked(de, p, b1Ids[1]!), 'B1 ketma-ket ochiladi');
  for (const m of opt) { assert.equal(isUnlocked(de, p, m.lessons[0]!.id), true, `${m.id}: asosiy kurs tugagach ochiq (boshqa kasbni o'tmasdan)`); assert.equal(isUnlocked(de, p, m.lessons[1]!.id), false, `${m.id}: ichida ketma-ket`); }
  assert.equal(readiness(de, p, 'A2').lessons.total, core.filter((m) => m.level === 'A2').flatMap((m) => m.lessons).length, 'daraja tayyorligiga kasb darslari kirmaydi');
  // kasb darsida oldingi = asosiy kurs + o'z moduli (boshqa kasb modullari emas)
  const k3 = opt[2]!; const pr = priorLessons(de, k3.lessons[1]!.id).map((l) => l.id);
  assert.ok(pr.includes(k3.lessons[0]!.id) && !pr.some((id) => opt.filter((m) => m !== k3).some((m) => m.lessons.some((l) => l.id === id))), 'boshqa kasb modullari oldingi hisoblanmaydi');
  // sessiyada savol variantlari faqat o'quvchi ko'rgan kartalardan
  const seen = new Set([...pr, k3.lessons[1]!.id].flatMap((id) => de.modules.flatMap((m) => m.lessons).find((l) => l.id === id)!.cards.map((c) => c.id)));
  for (const sd of [1, 2, 3]) for (const ex of buildSession({ course: de, lesson: k3.lessons[1]!, progress: emptyProgress(), now: 1, rnd: seeded(sd) })) { if (ex.kind === 'pick' && ex.cardId.includes('.c')) assert.ok(seen.has(ex.cardId), `${ex.cardId}: ko'rilmagan kartadan savol`); }
  assert.equal(isDone(p, opt[0]!.lessons[0]!.id), false);
}
console.log('de.test (kasb modullari): OK');
