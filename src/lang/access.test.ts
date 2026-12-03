// Til ochish darajalari: boshlanish bepul, A1 — do'st/bir martalik to'lov, A2+ — do'st/oylik to'lov (har til alohida), tarif — hammasi.
import assert from 'node:assert/strict';
import { COURSES } from '../content/course';
import { isLangLocked, isModuleLocked, isPaidLesson, isPaidModule, NO_ACCESS, paidLessonCount, tierLessonCount, tierOf, tierOfLesson } from './access';
import { emptyProgress } from './session';

for (const id of ['ko', 'de', 'ru'] as const) { // turk: A2 qo'shilgach shu ro'yxatga kiradi (A1 darajalari tr.test.ts da)
  const c = COURSES[id];
  const first = c.modules[0]!.lessons[0]!.id;
  const unit1 = c.modules[1]!.lessons[0]!.id;
  const a1Mod = c.modules.find((m, i) => i >= 2 && m.level === 'A1')!;
  const a2Mod = c.modules.find((m) => m.level === 'A2' && !m.optional)!;
  const a1 = a1Mod.lessons[0]!.id, a2 = a2Mod.lessons[0]!.id;
  // Darajalar: birinchi 2 modul (alifbo/tovushlar + 1-unit) — bepul; qolgan A1 — a1; A2 — a2
  assert.equal(tierOfLesson(c, first, 2), 'free'); assert.equal(tierOfLesson(c, unit1, 2), 'free');
  assert.equal(tierOf(c, a1Mod, 2), 'a1', `${id}: 3-modul A1`); assert.equal(tierOf(c, a2Mod, 2), 'a2');
  assert.ok(tierLessonCount(c, 'a1', 2) > 0 && tierLessonCount(c, 'a2', 2) > 0 && tierLessonCount(c, 'free', 2) > 0);
  assert.ok(isPaidModule(a2Mod) && !isPaidModule(a1Mod)); assert.equal(isPaidLesson(c, first), false); assert.ok(paidLessonCount(c) > 0);
  const p0 = emptyProgress();
  // Qulf o'chiq (0) va faqat ogohlantirish (1): hech narsa qulflanmaydi
  for (const pw of [0, 1]) for (const l of [a1, a2]) assert.equal(isLangLocked(c, l, p0, NO_ACCESS, pw, 2), false, `${id}: paywall ${pw} qulflamaydi`);
  // Yoqilgan (2): boshlanish ochiq, A1 va A2 qulf
  assert.equal(isLangLocked(c, first, p0, NO_ACCESS, 2, 2), false, `${id}: boshlanish bepul`);
  assert.equal(isLangLocked(c, unit1, p0, NO_ACCESS, 2, 2), false, `${id}: 1-unit bepul`);
  assert.equal(isLangLocked(c, a1, p0, NO_ACCESS, 2, 2), true, `${id}: A1 qulf`);
  assert.equal(isLangLocked(c, a2, p0, NO_ACCESS, 2, 2), true, `${id}: A2 qulf`);
  // A1 ochilgan (do'st yoki to'lov) — A1 ochiq, A2 hali qulf; A2 ochilgan — A2 ochiq (A1 alohida shart)
  assert.equal(isLangLocked(c, a1, p0, { full: false, a1: true, a2: false }, 2, 2), false);
  assert.equal(isLangLocked(c, a2, p0, { full: false, a1: true, a2: false }, 2, 2), true);
  assert.equal(isLangLocked(c, a2, p0, { full: false, a1: false, a2: true }, 2, 2), false);
  // Tarif (Tillar / All Access) — hammasi ochiq; eski `true` chaqiruvi ham
  assert.equal(isLangLocked(c, a2, p0, { full: true, a1: false, a2: false }, 2, 2), false);
  assert.equal(isLangLocked(c, a2, p0, true, 2, 2), false);
  // Nazorat (unit testi) — modul darajasi bilan
  assert.equal(isModuleLocked(c, a2Mod, NO_ACCESS, 2, 2), true); assert.equal(isModuleLocked(c, a1Mod, { full: false, a1: true, a2: false }, 2, 2), false);
  assert.equal(isModuleLocked(c, c.modules[1]!, NO_ACCESS, 2, 2), false);
  // O'tilgan dars takrorlash uchun ochiq qoladi
  const done = { ...p0, done: { [a2]: { n: 1, best: 90, at: 1 } } };
  assert.equal(isLangLocked(c, a2, done, NO_ACCESS, 2, 2), false, `${id}: o'tilgan dars ochiq`);
  // Bepul modullar soni admin'dan: 0 — birinchi dars ham A1 shartiga kiradi
  assert.equal(isLangLocked(c, first, p0, NO_ACCESS, 2, 0), true);
}
// Nemis kasb modullari — a2 darajasi
const kasb = COURSES.de.modules.filter((m) => m.optional);
assert.ok(kasb.length >= 4 && kasb.every((m) => tierOf(COURSES.de, m, 2) === 'a2'));
console.log('access.test ok');
