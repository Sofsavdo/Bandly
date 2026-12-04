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
// O'qilishi interfeys yozuvida: kirill tillarida o'z harflari bilan, inglizchada o'zbekka xos belgilar yo'q, o'zbekchada o'zgarmaydi
{
  const { readFor } = await import('./readScript');
  assert.equal(readFor('annyonghaseyo‘', 'uz', 'ko'), 'annyonghaseyo‘');
  assert.equal(readFor('annyonghaseyo‘', 'ru', 'ko'), 'аннёнгхасейо');
  assert.equal(readFor('annyonghaseyo‘', 'ky', 'ko'), 'аннёңхасейө');
  assert.equal(readFor('jweso‘nghamnida', 'ru', 'ko'), 'джвесонгхамнида');
  assert.equal(readFor('vi hayst du?', 'tg', 'de'), 'ви ҳайст ду?');
  assert.equal(readFor('teshekkürler', 'kk', 'tr'), 'тешеккүрлер');
  assert.equal(readFor('yo‘q', 'tg', 'tr'), 'йӯқ');
  assert.equal(readFor('minya zavut', 'ky', 'ru'), 'миня завут');
  assert.equal(readFor('go‘mapssïmnida', 'en', 'ko'), 'gomapssïmnida');
  for (const l of ['ru', 'kk', 'ky', 'tg']) assert.doesNotMatch(readFor('o‘g‘il shaxar qanday', l, 'tr'), /[a-z‘]/, `${l}: lotin harfi qolmaydi`);
  const c = COURSES.ko; const loc = localizeCourse(c, (s) => s, (r) => readFor(r, 'ru', 'ko'));
  const k = loc.modules[1]!.lessons[0]!.cards[0]!;
  assert.match(k.read, /^[а-яё ]+$/, `kartaning o'qilishi kirillda: ${k.read}`);
  assert.equal(loc.modules[1]!.lessons[0]!.dialog![0]!.read, readFor(c.modules[1]!.lessons[0]!.dialog![0]!.read, 'ru', 'ko'));
}
console.log('l10n.test: OK');
