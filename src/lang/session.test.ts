import assert from 'node:assert/strict';
import { COURSES, lessonsOf } from '../content/course';
import { mergeSnapshot } from '../lib/progressMerge';
import { decompose, readSyllable } from './hangul';
import { buildSession, cardIdsOf, emptyProgress, grade, isDone, isUnlocked, nextLesson, seeded } from './session';
import { applyResults, markDone } from './store';
import type { Exercise } from './types';

const ko = COURSES.ko;
const lessons = lessonsOf(ko);
const rnd0 = () => seeded(42);
let p = emptyProgress();

// 1) Har bir dars uchun sessiya tuziladi: o'rgatish bilan boshlanadi, hajmi chegarada, har bir pick'da to'g'ri javob variantlar ichida va takrorlanmaydi
for (const l of lessons) {
  const s = buildSession({ course: ko, lesson: l, progress: p, now: 1e12, rnd: rnd0() });
  assert.ok(s.length >= 8 && s.length <= 30, `${l.id}: hajm ${s.length}`);
  assert.equal(s[0]!.kind, 'learn', `${l.id}: yangi dars o'rgatishdan boshlanadi`);
  for (const e of s) {
    if (e.kind === 'pick') {
      assert.ok(e.options.length >= 2 && e.options.length <= 4, `${l.id}: variantlar soni`);
      assert.equal(new Set(e.options).size, e.options.length, `${l.id}: variantlar takrorlanmaydi (${e.options})`);
      assert.ok(e.answer >= 0 && e.answer < e.options.length);
    }
    if (e.kind === 'build') { assert.equal(grade(e, { tiles: e.answer.split(' ') }), true); assert.ok(e.tiles.length >= 2); }
    if (e.kind === 'match') assert.ok(e.pairs.length >= 3);
  }
}

// 2) Variantlik: bir xil dars ikki xil urug'da turli mashqlar beradi (yodlab bo'lmaydi)
const l3 = lessons[2]!;
const a = JSON.stringify(buildSession({ course: ko, lesson: l3, progress: p, now: 1, rnd: seeded(1) }));
const b = JSON.stringify(buildSession({ course: ko, lesson: l3, progress: p, now: 1, rnd: seeded(2) }));
assert.notEqual(a, b);
assert.equal(a, JSON.stringify(buildSession({ course: ko, lesson: l3, progress: p, now: 1, rnd: seeded(1) })), 'bir xil urug\' — bir xil natija');

// 3) Tekshirish
const pick = buildSession({ course: ko, lesson: lessons[0]!, progress: p, now: 1, rnd: rnd0() }).find((e): e is Extract<Exercise, { kind: 'pick' }> => e.kind === 'pick')!;
assert.equal(grade(pick, { pick: pick.answer }), true); assert.equal(grade(pick, { pick: (pick.answer + 1) % pick.options.length }), false);
const type: Exercise = { kind: 'type', cardId: 'x', promptUz: 'ona', answer: '어머니' };
assert.equal(grade(type, { text: ' 어머니 ' }), true); assert.equal(grade(type, { text: '어머이' }), false);
const build: Exercise = { kind: 'build', id: 'b', promptUz: 'Men talabaman', tiles: ['입니다', '저', '학생', '는'], answer: '저는 학생입니다' };
assert.equal(grade(build, { tiles: ['저', '는', '학생', '입니다'] }), true); assert.equal(grade(build, { tiles: ['학생', '저', '는', '입니다'] }), false);
assert.equal(grade({ kind: 'match', pairs: [{ id: '1', a: 'a', b: 'b' }, { id: '2', a: 'c', b: 'd' }] }, { matched: 2, mistakes: 0 }), true);
assert.equal(grade({ kind: 'match', pairs: [{ id: '1', a: 'a', b: 'b' }, { id: '2', a: 'c', b: 'd' }] }, { matched: 2, mistakes: 1 }), false);

// 4) Progress: natija SRS ga yoziladi; ochilish; takrorlash keyingi sessiyaga qo'shiladi
const first = lessons[0]!;
const ids = first.cards.map((c) => c.id);
p = applyResults(p, first.id, ids.map((id, i) => ({ id, ok: i % 2 === 0 })), 80, 1000);
assert.equal(p.done[first.id]!.best, 80); assert.equal(isDone(p, first.id), true);
assert.equal(p.srs[ids[0]!]!.box, 1); assert.equal(p.srs[ids[1]!]!.box, 0);
assert.equal(isUnlocked(ko, p, lessons[1]!.id), true); assert.equal(isUnlocked(ko, p, lessons[2]!.id), false);
assert.equal(nextLesson(ko, p)!.id, lessons[1]!.id);
const later = 1000 + 3 * 86_400_000;
const s2 = buildSession({ course: ko, lesson: lessons[1]!, progress: p, now: later, rnd: rnd0() });
assert.ok(s2.some((e) => e.kind === 'pick' && ids.includes(e.cardId)), 'oldingi darsdagi muddati kelgan karta takrorlanadi');
// past aniqlik: dars o'tilmaydi
const q = applyResults(emptyProgress(), first.id, [{ id: ids[0]!, ok: false }], 40, 5);
assert.equal(isDone(q, first.id), false); assert.equal(isUnlocked(ko, q, lessons[1]!.id), false);
// Hangul tekshiruvi orqali o'tkazib yuborish
const skipped = markDone(emptyProgress(), lessons.slice(0, 8).map((l) => l.id), 90, 1);
assert.equal(nextLesson(ko, skipped)!.id, 'ko.u1l1');

// 5) Qurilmalar o'rtasida birlashtirish: o'tilgan dars va ko'proq ko'rilgan karta yo'qolmaydi
const A = JSON.stringify({ ko: p }), B = JSON.stringify({ ko: applyResults(emptyProgress(), lessons[1]!.id, [{ id: lessons[1]!.cards[0]!.id, ok: true }], 70, 2000) });
const m = JSON.parse(mergeSnapshot({ 'bandly.course.v1': A }, { 'bandly.course.v1': B })['bandly.course.v1']!).ko;
assert.ok(m.done[first.id] && m.done[lessons[1]!.id]);

// 6) cardIdsOf
assert.deepEqual(cardIdsOf(pick), [pick.cardId]);
// 7) bo'g'inlar o'qilishi: har bir mashq bo'g'ini haqiqiy Hangul
for (const l of lessons) for (const s of l.syllables ?? []) { assert.ok(decompose(s), `${l.id}: ${s}`); assert.ok(readSyllable(s).length > 0); }
console.log('session.test: OK');
// Hangul tekshiruvi
import { hangulCheck } from './session';
const hc = hangulCheck(ko, seeded(7));
assert.ok(hc.length >= 12 && hc.every((e) => e.kind === 'pick' && e.mode === 'read'), 'Hangul tekshiruvi: faqat o‘qish savollari');
console.log('session.test (hangulCheck): OK');

// Gapirish mashqlari: faqat speak yoqilganda, faqat so'z/ibora kartalaridan
const noSpeak = buildSession({ course: ko, lesson: lessons[2]!, progress: emptyProgress(), now: 1, rnd: seeded(3) });
assert.ok(!noSpeak.some((e) => e.kind === 'speak'));
const withSpeak = buildSession({ course: ko, lesson: lessons[2]!, progress: emptyProgress(), now: 1, rnd: seeded(3), speak: true });
const sp = withSpeak.filter((e): e is Extract<Exercise, { kind: 'speak' }> => e.kind === 'speak');
assert.equal(sp.length, 2); for (const e of sp) assert.ok([...e.tx].length >= 2 && e.say);
assert.equal(grade(sp[0]!, { text: sp[0]!.tx }), false, 'speak interfeysda baholanadi');
console.log('session.test (speak): OK');
