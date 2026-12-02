import assert from 'node:assert/strict';
import { COURSES } from '../content/course';
import { isLangLocked, isModuleLocked, isPaidLesson, isPaidModule, paidLessonCount } from './access';
import { emptyProgress } from './session';

for (const id of ['ko', 'de', 'ru'] as const) {
  const c = COURSES[id];
  const first = c.modules[0]!.lessons[0]!.id;
  const a1 = c.modules.filter((m) => m.level === 'A1');
  const a2 = c.modules.filter((m) => m.level === 'A2' && !m.optional);
  assert.ok(a1.length > 0 && a2.length > 0, `${id}: A1 va A2 bor`);
  assert.ok(a1.every((m) => !isPaidModule(m)), `${id}: A1 bepul`);
  assert.ok(a2.every(isPaidModule), `${id}: A2 pullik`);
  assert.equal(isPaidLesson(c, first), false, `${id}: birinchi dars bepul`);
  const p0 = emptyProgress();
  const paid = a2[0]!.lessons[0]!.id;
  // to'lov o'chiq (0) va faqat ogohlantirish (1): hech narsa qulflanmaydi
  for (const pw of [0, 1]) assert.equal(isLangLocked(c, paid, p0, false, pw), false, `${id}: paywall ${pw} qulflamaydi`);
  // yoqilgan (2): A2 qulf, A1 ochiq, huquq bor — ochiq
  assert.equal(isLangLocked(c, paid, p0, false, 2), true, `${id}: A2 qulf`);
  assert.equal(isLangLocked(c, first, p0, false, 2), false, `${id}: A1 ochiq`);
  assert.equal(isLangLocked(c, paid, p0, true, 2), false, `${id}: obunachiga ochiq`);
  assert.equal(isModuleLocked(a2[0]!, false, 2), true);
  assert.equal(isModuleLocked(a1[0]!, false, 2), false);
  // o'tilgan pullik dars (to'lov yoqilishidan oldin) takrorlash uchun ochiq qoladi
  const done = { ...p0, done: { [paid]: { n: 1, best: 90, at: 1 } } };
  assert.equal(isLangLocked(c, paid, done, false, 2), false, `${id}: o'tilgan dars ochiq`);
  assert.ok(paidLessonCount(c) > 0);
}
// nemis kasb modullari — pullik
const kasb = COURSES.de.modules.filter((m) => m.optional);
assert.ok(kasb.length >= 4 && kasb.every(isPaidModule));
console.log('access.test ok');
