// Turk kursi: yaxlitlik va o'quv invariantlari (nemis/rus testlari bilan bir xil qoidalar) + turkcha o'qilishi, javob normalizatsiyasi va ovozsiz rejim.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { COURSES, lessonsOf } from '../content/course';
import { pronounceTr, rd } from '../content/course/tr/make';
import { audioTexts } from './audioTexts';
import { normalizeAnswer } from './answer';
import { answerOf, buildReview, buildSession, emptyProgress, examItems, grade, hasExam, priorLessons, seeded, splitSession } from './session';
import { isSilent } from './silent';
import { tierOf } from './access';
import type { Card } from './types';

const tr = COURSES.tr;
const lessons = lessonsOf(tr);
assert.ok(lessons.length >= 27, `turk kursida kamida 27 ta dars (${lessons.length})`);
const LETTERS = /^[A-Za-zÇĞİÖŞÜÂÎÛçğıöşüâîû ,'-]+$/;
const lower = (s: string): string => s.toLocaleLowerCase('tr');

// 1) Tuzilma: id'lar noyob, tushuntirish, 8–14 karta, gap, suhbat, yozish; o'qilishi avtomatik (rd) bilan bir xil
const ids = new Set<string>();
for (const l of lessons) {
  assert.ok(l.id.startsWith('tr.') && l.titleUz && l.canDoUz && l.blocks.length > 0 && l.cards.length >= 8 && l.cards.length <= 14, `${l.id}: tuzilma (${l.cards.length} karta)`);
  assert.ok(l.sentences && l.sentences.length >= 1 && l.dialog && l.dialog.length >= 3 && l.writing && l.writing.length >= 1, `${l.id}: gap, suhbat va yozish bor bo'lishi kerak`);
  const tx = new Set<string>();
  for (const c of l.cards) {
    assert.ok(!ids.has(c.id), `id takror ${c.id}`); ids.add(c.id);
    assert.equal(c.read, rd(c.tx), `${c.id}: o'qilishi`); assert.ok(c.tx && c.uz && c.read, `${c.id}: to'liq emas`);
    assert.ok(!tx.has(lower(c.tx)), `${l.id}: karta takror «${c.tx}»`); tx.add(lower(c.tx));
    assert.ok(!/[‘’]/.test(c.tx), `${c.id}: turkcha matnda o'zbekcha tutuq belgisi`);
    assert.ok(!/[ʻʼ`]/.test(c.uz), `${c.id}: o'zbekcha matnda noto'g'ri belgi (‘ va ’ ishlatiladi)`);
  }
  for (const s of l.sentences!) { assert.equal(s.parts.join(' '), s.tx, `${s.id}: bo'laklar gapga teng emas`); assert.ok(s.parts.length >= 2, `${s.id}: kamida 2 bo'lak`); assert.ok(!ids.has(s.id)); ids.add(s.id); }
  for (const d of l.dialog!) assert.equal(d.read, rd(d.tx), `${l.id}: suhbat o'qilishi`);
  for (const w of l.writing!) for (const a of w.accept) assert.ok(LETTERS.test(a), `${w.id}: «${a}»`);
}

// 2) Lug'at auditi: gap, suhbat, yozish javobi va matnlardagi har bir so'z shu yoki oldingi darslar kartalarida uchragan.
//    Turk tili qo'shimchali: so'z tanish o'zak + qo'shimcha bo'lsa ham tanish (o'zak ≥ 3 harf yoki 2 harfli o'zak + qisqa qo'shimcha).
//    Fe'l o'zagi -mek/-mak dan; undosh yumshashi (p→b, ç→c, t→d, k→ğ) va -iyor oldidan unli tushishi hisobga olinadi.
const tok = (s: string): string[] => (lower(s).match(/[a-zçğıöşüâîû']+/g) ?? []).map((t) => t.split("'")[0]!).filter(Boolean);
const NAMES = new Set(['ali', 'ayşe', 'mehmet', 'fatma', 'ahmet', 'ankara', 'izmir', 'antalya', 'da', 'de']); // ismlar, shahar nomlari va «da/de» (ham) yuklamasi — 1-unitda tushuntirilgan
const roots = (t: string): string[] => {
  const out = [t];
  if (t === 'mı') out.push('mi', 'mu', 'mü'); // savol yuklamasi: unli uyg'unligi bilan 4 shakl (3-unitda tushuntirilgan)
  if (/(mek|mak)$/.test(t) && t.length > 4) out.push(t.slice(0, -3));
  if (/[ıiuü]yorum$/.test(t)) out.push(t.slice(0, -2), t.slice(0, -6)); // biliyorum → biliyor, bil
  for (const r of [...out]) {
    const soft: Record<string, string> = { p: 'b', ç: 'c', t: 'd', k: 'ğ' };
    const last = r[r.length - 1]!;
    if (soft[last]) out.push(r.slice(0, -1) + soft[last]!);
    if (/[aeıioöuü]$/.test(r) && r.length >= 4) out.push(r.slice(0, -1));
    if (/[aeıioöuü]$/.test(r) && r.length === 3 && /(mek|mak)$/.test(t)) out.push(`${r.slice(0, -1)}+`); // öde- → öd(üyor)
  }
  if (/(mek|mak)$/.test(t) && t.length <= 5) out.push(...out.filter((r) => r.length === 2).map((r) => `${r}+`)); // 2 harfli fe'l o'zagi (et-, ye-, de-): uzun qo'shimcha bilan ham
  return out;
};
const knownSet = (ls: typeof lessons): Set<string> => { const k = new Set<string>(); for (const x of ls) for (const c of x.cards) tok(c.tx).forEach((t) => roots(t).forEach((r) => k.add(r))); return k; };
const isKnown = (t: string, known: Set<string>): boolean => {
  if (known.has(t) || NAMES.has(t)) return true;
  for (let n = t.length - 1; n >= 2; n--) { const r = t.slice(0, n); if ((known.has(r) && (n >= 3 || t.length - n <= 4) && t.length - n <= (n >= 5 ? 12 : n >= 4 ? 10 : 8)) || (n === 2 && known.has(`${r}+`) && t.length - n <= 12)) return true; }
  return false;
};
for (const l of lessons) {
  const known = knownSet([...priorLessons(tr, l.id), l]);
  const unknown = (txt: string): string[] => tok(txt).filter((t) => !isKnown(t, known));
  for (const s of l.sentences!) assert.deepEqual(unknown(s.tx), [], `${l.id}: gapda tanishtirilmagan so'z «${s.tx}»`);
  for (const d of l.dialog!) assert.deepEqual(unknown(d.tx), [], `${l.id}: suhbatda tanishtirilmagan so'z «${d.tx}»`);
  for (const w of l.writing!) for (const a of w.accept) assert.deepEqual(unknown(a), [], `${l.id}: yozish javobida tanishtirilmagan so'z «${a}»`);
  for (const ps of l.passages ?? []) { assert.deepEqual(unknown(ps.tx), [], `${l.id}: matnda tanishtirilmagan so'z «${ps.tx}»`); assert.equal(ps.options.length, 4); assert.ok(ps.answer >= 0 && ps.answer < 4 && new Set(ps.options).size === 4, `${ps.id}: variantlar`); }
}

// 3) O'qilishi: o'zbekchadan farqli harflar almashadi, qolgani o'zgarmaydi
const P: [string, string][] = [['çay', 'chay'], ['şeker', 'sheker'], ['cami', 'jami'], ['dağ', 'da'], ['değil', 'deyil'], ['Merhaba', 'merhaba'], ['İyi', 'iyi'], ['IŞIK', 'ıshık'], ['göz', 'göz'], ['Teşekkürler', 'teshekkürler']];
for (const [w, r] of P) assert.equal(pronounceTr(w), r, `o'qilishi: ${w}`);
assert.equal(rd("İstanbul'da yaşıyorum."), "istanbul'da yashıyorum.");

// 4) Javobni tekshirish: katta-kichik harf (İ/i), tinish belgisi va apostrof e'tiborsiz; ı ≠ i, ş ≠ s
assert.equal(normalizeAnswer('İyi akşamlar!'), normalizeAnswer('iyi akşamlar')); assert.equal(normalizeAnswer("İstanbul'da"), normalizeAnswer('istanbulda'));
assert.notEqual(normalizeAnswer('kız'), normalizeAnswer('kiz')); assert.notEqual(normalizeAnswer('şeker'), normalizeAnswer('seker'));

// 5) Sessiyalar: tanishtirilmasdan savol yo'q, variantlar noyob; OVOZSIZ REJIM: eshitish savoli, faqat-tinglash va gapirish mashqi yo'q
assert.ok(isSilent('tr'), 'turk kursi hozircha ovozsiz (ovoz yaratilgach bu tekshiruv audio tekshiruviga almashadi)');
for (const l of lessons) for (let sd = 1; sd <= 4; sd++) {
  const idx = lessons.findIndex((x) => x.id === l.id);
  const shown = new Map<string, Card>(lessons.slice(0, idx).flatMap((x) => x.cards).map((c) => [c.id, c]));
  const ses = buildSession({ course: tr, lesson: l, progress: emptyProgress(), now: 1, rnd: seeded(sd), speak: true });
  assert.ok(ses.length >= 14 && ses.length <= 60, `${l.id}: sessiya hajmi ${ses.length}`);
  ses.forEach((e, i) => {
    if (e.kind === 'learn') { shown.set(e.card.id, e.card); return; }
    assert.ok(e.kind !== 'speak' && e.kind !== 'trace', `${l.id}: ovozsiz kursda ${e.kind} mashqi`);
    if (e.kind === 'pick') assert.ok(e.mode !== 'hear' && !e.listenOnly, `${l.id}: ovozsiz kursda eshitish savoli`);
    if ((e.kind === 'pick' && e.mode !== 'comp') || e.kind === 'type') assert.ok(shown.has(e.cardId), `${l.id} (urug' ${sd}): «${e.cardId}» tanishtirilmasdan savol (${i}-qadam)`);
    if (e.kind === 'match') for (const pr of e.pairs) assert.ok(shown.has(pr.id), `${l.id}: juftlashda tanishtirilmagan ${pr.id}`);
    if (e.kind === 'pick' && e.mode !== 'comp') {
      assert.equal(new Set(e.options).size, e.options.length, `${l.id}: variantlar noyob`);
      const nz = (t: string): string => t.replace(/[.!?…]+$/u, '').toLowerCase();
      const ok = new Set([...shown.values()].map((c) => nz(answerOf(e.mode, c))));
      assert.ok(e.options.every((o) => ok.has(nz(o))), `${l.id} (urug' ${sd}): ${i}-qadamda tanishtirilmagan variant`);
      assert.equal(grade(e, { pick: e.answer }), true);
    }
    if (e.kind === 'type') { assert.equal(grade(e, { text: e.answer }), true); assert.match(e.answer, /^[A-Za-zÇĞİÖŞÜçğıöşü]+$/); }
    if (e.kind === 'build') assert.equal(grade(e, { tiles: l.sentences!.find((s) => s.id === e.id)!.parts }), true);
  });
  const [a, b] = splitSession(ses);
  assert.deepEqual([...a, ...b], ses); assert.ok(a.length >= 8 && b.length >= 8, `${l.id}: qismlar (${a.length}/${b.length})`);
}
// Takrorlash va unit nazorati ham ovozsiz
{
  const p = emptyProgress(); for (const c of lessons.slice(0, 6).flatMap((l) => l.cards)) p.srs[c.id] = { box: 1, due: 0, seen: 1, correct: 0, wrong: 1 };
  const rev = buildReview({ course: tr, progress: p, now: 10, rnd: seeded(3), speak: true });
  assert.ok(rev.length >= 4 && rev.every((e) => e.kind !== 'speak' && !(e.kind === 'pick' && (e.mode === 'hear' || e.listenOnly))), 'takrorlash ovozsiz');
  for (const m of tr.modules.filter((x) => hasExam(tr, x))) for (const e of examItems(tr, m, seeded(2))) assert.ok(!(e.kind === 'pick' && (e.mode === 'hear' || e.listenOnly)), `${m.id}: nazoratda eshitish savoli`);
}

// Qiziqarlilik: har unitning birinchi darsida «Bilasizmi?» bloki, aniq otlarda rasm va rasmli mashq
for (const m of tr.modules.filter((x) => !x.id.startsWith('tr.r'))) assert.ok(m.lessons[0]!.blocks.some((b) => b.title === 'Bilasizmi?' && b.body[0]!.length > 60), `${m.id}: «Bilasizmi?» bloki`);
{
  const withPic = lessons.flatMap((l) => l.cards).filter((c) => c.pic);
  assert.ok(withPic.length >= 50, `rasmli kartalar: ${withPic.length}`);
  const picEx = lessons.flatMap((l) => [1, 2, 3].flatMap((sd) => buildSession({ course: tr, lesson: l, progress: emptyProgress(), now: 1, rnd: seeded(sd) }))).filter((e) => e.kind === 'pick' && e.mode === 'pic');
  assert.ok(picEx.length >= 20, `«Qaysi rasm?» mashqlari: ${picEx.length}`);
}
// 6) Darajalar: alifbo + 1-unit bepul, qolgan A1 — a1, A2 — a2
assert.equal(tierOf(tr, tr.modules[0]!, 2), 'free'); assert.equal(tierOf(tr, tr.modules[1]!, 2), 'free'); assert.equal(tierOf(tr, tr.modules[2]!, 2), 'a1');
for (const m of tr.modules) if (m.level === 'A2') assert.equal(tierOf(tr, m, 2), 'a2');

// 7) Audio: ovoz yaratilgach (til silent.ts ro'yxatidan olinadi) — har matn uchun fayl bo'lishi shart
if (!isSilent('tr')) {
  const man = JSON.parse(existsSync('public/audio/tr/manifest.json') ? readFileSync('public/audio/tr/manifest.json', 'utf8') : '{"clips":[]}') as { clips: string[] };
  const have = new Set(man.clips);
  const miss = audioTexts(tr).filter((x) => !have.has(x.key) || !existsSync(`public/audio/tr/${x.key}.mp3`));
  assert.deepEqual(miss.map((m) => m.text), [], 'audio yo‘q: NODE_USE_ENV_PROXY=1 npx tsx scripts/lang/audio.ts tr');
}
console.log(`tr.test: OK (${lessons.length} dars, ${lessons.flatMap((l) => l.cards).length} karta, ovozsiz: ${isSilent('tr')})`);
