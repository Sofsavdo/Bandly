import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { COURSES, lessonsOf } from '../content/course';
import { courseStrings, localizeCourse } from './l10n';

// Katalog fayli kontent bilan mos (server shu fayldan kurs lug'atini tuzadi)
const cat = JSON.parse(readFileSync('src/i18n/catalog-course.json', 'utf8')) as Record<string, string[]>;
for (const c of Object.values(COURSES)) {
  const list = courseStrings(c);
  assert.ok(list.length > 3000, `${c.id}: matnlar yig'ildi (${list.length})`);
  assert.deepEqual(cat[c.id], list, `${c.id}: catalog-course.json yangilangan (npx tsx scripts/i18n/course-catalog.ts)`);
  // Tarjima: barcha o'zbekcha maydonlar almashadi, maqsad tilidagi yozuv va id'lar o'zgarmaydi
  const set = new Set(list);
  const out = localizeCourse(c, (s) => (set.has(s) ? `«${s}»` : s));
  const a = lessonsOf(c), b = lessonsOf(out);
  assert.equal(a.length, b.length);
  a.forEach((l, i) => {
    const m = b[i]!;
    assert.equal(m.id, l.id);
    assert.equal(m.titleUz, `«${l.titleUz.replace(/\s+/g, ' ').trim()}»`);
    m.cards.forEach((k, j) => { assert.equal(k.tx, l.cards[j]!.tx); assert.equal(k.id, l.cards[j]!.id); assert.ok(!/\p{L}/u.test(k.uz) || k.uz.startsWith('«'), `${l.id}: karta ma'nosi tarjima qilinadi`); });
    (m.writing ?? []).forEach((w, j) => assert.deepEqual(w.accept, l.writing![j]!.accept, 'javoblar (maqsad tili) o\'zgarmaydi'));
    (m.sentences ?? []).forEach((s, j) => { assert.equal(s.tx, l.sentences![j]!.tx); assert.deepEqual(s.parts, l.sentences![j]!.parts); });
  });
  // Tarjima yo'q bo'lsa — kurs o'zgarmaydi
  assert.deepEqual(localizeCourse(c, (s) => s), c);
}
console.log('l10n.test: OK');
