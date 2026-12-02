// Rus kursi: yaxlitlik va o'quv invariantlari (koreys/nemis testlari bilan bir xil qoidalar) + rus G2P, urg'u, javob normalizatsiyasi, gapirish solishtiruvi.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { COURSES, lessonsOf } from '../content/course';
import { READ_FIX, rd } from '../content/course/ru/make';
import { audioTexts } from './audioTexts';
import { normalizeAnswer } from './answer';
import { plainRu, pronounceRu, stressIndex } from './ru/pronounce';
import { compareWords } from './speakCheck';
import { answerOf, audioOf, buildSession, emptyProgress, grade, seeded, splitSession } from './session';
import type { Card } from './types';

const ru = COURSES.ru;
const lessons = lessonsOf(ru);
assert.ok(lessons.length >= 11, 'rus kursida kamida 11 ta dars');

const CYR = /^[А-Яа-яЁё́ ,.!?-]+$/;
const words = (s: string): string[] => s.match(/[А-Яа-яЁё́]+/g) ?? [];
const vowels = (w: string): number => (plainRu(w).toLowerCase().match(/[аеёиоуыэюя]/g) ?? []).length;

// 1) Tuzilma: id'lar noyob, har darsda tushuntirish, kartalar, gap, suhbat, yozish; o'qilishi G2P bilan bir xil; urg'u belgilangan
const ids = new Set<string>();
const noStress: string[] = [];
const checkStress = (where: string, tx: string) => { for (const w of words(tx)) if (vowels(w) > 1 && stressIndex(w.toLowerCase()) < 0) noStress.push(`${where}: ${w}`); };
for (const l of lessons) {
  assert.ok(l.id.startsWith('ru.') && l.titleUz && l.canDoUz && l.blocks.length > 0 && l.cards.length >= 8 && l.cards.length <= 16, `${l.id}: tuzilma (${l.cards.length} karta)`);
  assert.ok(l.sentences && l.sentences.length >= 1 && l.dialog && l.dialog.length >= 3 && l.writing && l.writing.length >= 1, `${l.id}: gap, suhbat va yozish bor bo'lishi kerak`);
  for (const c of l.cards) {
    assert.ok(!ids.has(c.id), `id takror ${c.id}`); ids.add(c.id); assert.ok(c.tx && c.uz && c.read, `${c.id}: to'liq emas`);
    assert.ok(CYR.test(c.tx), `${c.id}: kirill bo'lmagan belgi «${c.tx}»`);
    if (c.kind === 'letter') { assert.ok(c.say, `${c.id}: harf ovozi (bo'g'in)`); continue; }
    assert.equal(c.read, rd(c.tx), `${c.id}: o'qilishi`); checkStress(c.id, c.tx);
  }
  for (const s of l.sentences!) { assert.equal(s.parts.join(' '), s.tx, `${s.id}: bo'laklar gapga teng emas`); assert.ok(!ids.has(s.id)); ids.add(s.id); assert.equal(s.read, rd(s.tx)); checkStress(s.id, s.tx); }
  for (const d of l.dialog!) { assert.equal(d.read, rd(d.tx), `${l.id}: suhbat o'qilishi`); checkStress(l.id, d.tx); }
  for (const w of l.writing!) for (const a of w.accept) { assert.ok(CYR.test(a), `${w.id}: «${a}»`); assert.ok(!a.includes('́'), `${w.id}: yozish javobida urg'u belgisi bo'lmasligi kerak`); }
}
assert.deepEqual(noStress, [], 'ko‘p bo‘g‘inli so‘zlarda urg‘u (´ yoki ё) belgilanishi shart');

// 2) Alifbo: 31 ta harf kartasi (Ь va Ъ — tushuntirishda va so'zlarda), hammasi alifbo modulida
const letters = ru.modules[0]!.lessons.flatMap((l) => l.cards).filter((c) => c.kind === 'letter').map((c) => c.tx[0]!);
for (const ch of 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЫЭЮЯ') assert.ok(letters.includes(ch), `harf o'rgatilmagan: ${ch}`);
assert.equal(new Set(letters).size, letters.length, 'harf ikki marta o‘rgatilmaydi');

// 3) Lug'at auditi: gaplar, suhbatlar va yozish javoblaridagi har bir so'z shu yoki oldingi darslardagi kartalarda uchragan
const tok = (s: string): string[] => (plainRu(s).toLowerCase().replace(/ё/g, 'е').match(/[а-я]+/g) ?? []);
const known = new Set<string>();
const REVIEWED = new Set<string>(['азиз', 'анна']); // ismlar — ongli istisno
for (const l of lessons) {
  for (const c of l.cards) tok(c.tx).forEach((t) => known.add(t));
  const unknown = (txt: string): string[] => tok(txt).filter((t) => !known.has(t) && !REVIEWED.has(t));
  for (const s of l.sentences!) assert.deepEqual(unknown(s.tx), [], `${l.id}: gapda tanishtirilmagan so'z «${s.tx}»`);
  for (const d of l.dialog!) assert.deepEqual(unknown(d.tx), [], `${l.id}: suhbatda tanishtirilmagan so'z «${d.tx}»`);
  for (const w of l.writing!) for (const a of w.accept) assert.deepEqual(unknown(a), [], `${l.id}: yozish javobida tanishtirilmagan so'z «${a}»`);
}

// 4) Rus G2P: urg'u va qisqarish (akanye), jarangsizlanish, maxsus qoidalar
const acc = (s: string) => s.replace(/([аеиоуыэюя])'/g, '$1́');
const P: [string, string][] = [["молоко'", 'malako'], ["хорошо'", 'xarasho'], ["вода'", 'vada'], ['хлеб', 'xlep'], ['всё', 'fsyo'], ["ло'жка", 'loshka'], ["вокза'л", 'vagzal'], ["сестра'", 'sistra'], ["его'", 'yivo'], ["учи'ться", 'uchitsa'], ['мать', 'matʼ'], ['чёрный', 'chorniy'], ["семья'", 'simya'], ["приве'т", 'privet'], ['кот', 'kot'], ["ма'ма", 'mama'], ["кла'сс", 'klas']];
for (const [w, r] of P) assert.equal(pronounceRu(acc(w)), r, `G2P: ${w}`);
assert.equal(rd(acc("Здра'вствуйте!")), 'zdrastvuyte!'); assert.equal(rd(acc("пожа'луйста")), 'pajalusta'); assert.equal(rd(acc("Что э'то?")), 'shto eta?');
for (const k of Object.keys(READ_FIX)) assert.equal(k, plainRu(k).toLowerCase(), `READ_FIX kaliti urg'usiz va kichik harfda: ${k}`);
assert.equal(stressIndex('кот'), 1); assert.equal(stressIndex(acc("ма'ма")), 1); assert.equal(stressIndex('мама'), -1); assert.equal(stressIndex('всё'), 2);

// 5) Javobni tekshirish: urg'u belgisi, ё/е, katta-kichik harf va tinish belgisi e'tiborsiz; harf xatosi — xato
assert.equal(normalizeAnswer(acc("Приве'т!")), normalizeAnswer('привет')); assert.equal(normalizeAnswer('Всё'), normalizeAnswer('все'));
assert.equal(normalizeAnswer(acc("Меня' зову'т Ази'з.")), normalizeAnswer('меня зовут азиз')); assert.notEqual(normalizeAnswer('моя дом'), normalizeAnswer('мой дом'));
assert.equal(normalizeAnswer('Straße'), normalizeAnswer('strasse'), 'nemis normalizatsiyasi buzilmagan'); assert.equal(normalizeAnswer('안녕하세요.'), '안녕하세요', 'koreys matni o‘zgarmaydi');

// 6) Gapirish solishtiruvi (so'z darajasida)
let r = compareWords(acc("Меня' зову'т Ази'з."), 'Меня зовут Азиз', normalizeAnswer); assert.equal(r.pct, 100); assert.ok(r.ok); assert.deepEqual(r.diff.map((d) => d.state), ['ok', 'ok', 'ok']);
r = compareWords(acc("Я не понима'ю."), 'Я не понимаю', normalizeAnswer); assert.equal(r.pct, 100);
r = compareWords(acc("Я не понима'ю."), 'Я понимаю', normalizeAnswer); assert.ok(!r.ok || r.pct < 100); assert.equal(r.diff[1]!.state, 'miss', 'tushib qolgan so‘z');
r = compareWords(acc("Спаси'бо."), 'Спосибо', normalizeAnswer); assert.equal(r.diff[0]!.state, 'near');
r = compareWords('Guten Tag!', 'guten tag', normalizeAnswer); assert.equal(r.pct, 100, 'nemis gapi ham solishtiriladi');
r = compareWords(acc("Приве'т!"), '', normalizeAnswer); assert.equal(r.pct, 0);

// 7) Sessiyalar: ENG MUHIM QOIDA (tanishtirilmasdan savol yo'q), variantlar noyob, hajm, ikkiga bo'linish, audio matnlari kursdan
const audioKeys = new Set(audioTexts(ru).map((x) => `${x.voice}:${x.text}`));
let typed = 0;
for (const l of lessons) for (let sd = 1; sd <= 4; sd++) {
  const idx = lessons.findIndex((x) => x.id === l.id);
  const shown = new Map<string, Card>(lessons.slice(0, idx).flatMap((x) => x.cards).map((c) => [c.id, c]));
  const ses = buildSession({ course: ru, lesson: l, progress: emptyProgress(), now: 1, rnd: seeded(sd), speak: true });
  assert.ok(ses.length >= 14 && ses.length <= 60, `${l.id}: sessiya hajmi ${ses.length}`);
  if (idx === 0) assert.equal(ses[0]!.kind, 'learn');
  ses.forEach((e, i) => {
    if (e.kind === 'learn') { shown.set(e.card.id, e.card); return; }
    if ((e.kind === 'pick' && e.mode !== 'comp') || e.kind === 'type' || e.kind === 'speak') assert.ok(shown.has(e.cardId), `${l.id} (urug' ${sd}): «${e.cardId}» tanishtirilmasdan savol (${i}-qadam)`);
    if (e.kind === 'match') for (const pr of e.pairs) assert.ok(shown.has(pr.id), `${l.id}: juftlashda tanishtirilmagan ${pr.id}`);
    if (e.kind === 'pick' && e.mode !== 'comp') {
      assert.equal(new Set(e.options).size, e.options.length, `${l.id}: variantlar noyob`);
      const nz = (t: string): string => t.replace(/[.!?…]+$/u, '').toLocaleLowerCase();
      const ok = new Set([...shown.values()].map((c) => nz(answerOf(e.mode, c))));
      assert.ok(e.options.every((o) => ok.has(nz(o))), `${l.id} (urug' ${sd}): ${i}-qadamda tanishtirilmagan variant`);
      assert.equal(grade(e, { pick: e.answer }), true);
    }
    if (e.kind === 'type') { typed++; assert.equal(grade(e, { text: plainRu(e.answer) }), true, 'urg‘u belgisisiz yozilgan javob to‘g‘ri'); assert.equal(grade(e, { text: plainRu(e.answer).toUpperCase().replace(/Ё/g, 'Е') }), true); assert.match(plainRu(e.answer), /^[А-Яа-яЁё]+$/); }
    if (e.kind === 'write') assert.equal(grade(e, { text: e.accept[0]! }), true);
    if (e.kind === 'trace') assert.fail('rus darsida qo‘lda chizish yo‘q');
    for (const t of audioOf(e)) assert.ok(audioKeys.has(`${t.voice}:${t.text}`), `${l.id}: «${t.text}» (${t.voice}) audio ro'yxatida yo'q`);
  });
  const [a, b] = splitSession(ses);
  assert.deepEqual([...a, ...b], ses); assert.ok(a.length >= 8 && b.length >= 8, `${l.id}: qismlar (${a.length}/${b.length})`);
}
assert.ok(typed > 0, 'kirill yozuvida yozish mashqlari bor');

// 8) Suhbat ovozlari: A rol — birinchi ovoz, B rol — ikkinchi ovoz
{
  const items = audioTexts(ru);
  for (const l of lessons) for (const d of l.dialog ?? []) assert.ok(items.some((x) => x.text === d.tx.trim() && x.voice === (d.who === 'B' ? 'b' : 'a')), `${l.id}: «${d.tx}» ${d.who}-ovozi yo'q`);
}

// 9) Audio: har bir matn uchun fayl va manifest yozuvi (yaratish: NODE_USE_ENV_PROXY=1 npx tsx scripts/lang/audio.ts ru --verify)
assert.ok(ru.voices.a && ru.voices.b && ru.voices.a !== ru.voices.b, 'rus kursi uchun ikki xil ovoz tanlangan');
const man = JSON.parse(existsSync('public/audio/ru/manifest.json') ? readFileSync('public/audio/ru/manifest.json', 'utf8') : '{"clips":[]}') as { clips: string[] };
const have = new Set(man.clips);
const miss = audioTexts(ru).filter((x) => !have.has(x.key) || !existsSync(`public/audio/ru/${x.key}.mp3`));
assert.deepEqual(miss.map((m) => m.text), [], 'audio yo‘q: NODE_USE_ENV_PROXY=1 npx tsx scripts/lang/audio.ts ru');
console.log(`ru.test: OK (${lessons.length} dars, ${lessons.flatMap((l) => l.cards).length} karta, ${audioTexts(ru).length} audio)`);
