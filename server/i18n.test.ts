import assert from 'node:assert/strict';
import { createDb } from './db';
import { __setCatalog, coverage, dictFor, listTranslations, setTranslation, translateBatch, translateMissing, trServer } from './i18n';
import type { AiConfig } from './ai';

const db = createDb();
__setCatalog(['Darslar', '{0} ta dars', 'Topilmadi', 'Mashq qiling']);
const cfg: AiConfig = { provider: 'anthropic', key: 'k', model: 'm', baseUrl: 'http://fake' };
let calls = 0;
const fakeAi = (map: (s: string) => string) => async (_u: string, init?: { body?: string }) => {
  calls++;
  const user = (JSON.parse(String(init?.body)) as { messages: { content: string }[] }).messages[0]!.content;
  const items = JSON.parse(user.match(/\[[\s\S]*\]/)![0]) as string[];
  return new Response(JSON.stringify({ content: [{ text: JSON.stringify(items.map(map)) }] }), { status: 200 });
};

// To'liq tarjima, {o'rinlar} saqlanadi
const RU: Record<string, string> = { Darslar: 'Уроки (ИИ)', '{0} ta dars': '{0} уроков', Topilmadi: 'Не найдено', 'Mashq qiling': 'Тренируйтесь' };
const r = await translateMissing(db, cfg, 'ru', { call: { fetchImpl: fakeAi((s) => RU[s]!) as never } });
assert.deepEqual(r, { added: 4, remaining: 0, rejected: 0 });
assert.equal(dictFor(db, 'ru').dict['{0} ta dars'], '{0} уроков');

// Sifat darvozasi: kirilldagi o'zbekcha va lotinda qolgan o'zbekcha bazaga yozilmaydi
assert.equal(await translateBatch(db, cfg, 'ky', ['Mashq qiling'], { fetchImpl: fakeAi(() => 'Машқ қилинг') as never }), 0);
assert.equal(await translateBatch(db, cfg, 'ky', ['Mashq qiling'], { fetchImpl: fakeAi(() => 'Mashq qiling') as never }), 0);
assert.equal(coverage(db).ru.done, 4);

// {o'rin} yo'qolgan tarjima rad etiladi
const bad = await translateBatch(db, cfg, 'kk', ['{0} ta dars'], { fetchImpl: fakeAi(() => 'сабақ') as never });
assert.equal(bad, 0);

// Qo'lda tuzatilgani AI tomonidan qayta yozilmaydi
setTranslation(db, 'ru', 'Darslar', 'Уроки', 'human');
await translateBatch(db, cfg, 'ru', ['Darslar'], { fetchImpl: fakeAi(() => 'AI урок') as never });
assert.equal(dictFor(db, 'ru').dict.Darslar, 'Уроки');
assert.equal(listTranslations(db, 'ru', 'уро')[0]!.by, 'human');

// Server xabarlari: aniq va shablon orqali
assert.equal(trServer(db, 'ru', 'Topilmadi'), 'Не найдено');
assert.equal(trServer(db, 'ru', '5 ta dars'), '5 уроков');
assert.equal(trServer(db, 'uz', 'Topilmadi'), 'Topilmadi');
assert.equal(trServer(db, undefined, 'Topilmadi'), 'Topilmadi');
// Lug'at versiyasi o'zgarishda yangilanadi
const v1 = dictFor(db, 'ru').v; setTranslation(db, 'ru', 'Mashq qiling', 'Занимайтесь', 'human'); assert.notEqual(dictFor(db, 'ru').v, v1);
assert.ok(calls >= 3);

// Til kurslari (repo'dagi qo'lda tarjimalarga to'qnashmasligi uchun sun'iy matnlar): alohida katalog va lug'at; umumiy lug'atga tushmaydi; AI navbati (pool: course) faqat kurs matnlari
{
  const { __setCourseCatalog, courseDictFor, courseCoverage } = await import('./i18n');
  __setCourseCatalog({ de: ['Qqsinov salomlashuv', 'qqsinov ertalab', 'Darslar'], ko: ['qqsinov ertalab', 'Darslar'] });
  const before = Object.keys(dictFor(db, 'ru').dict).length;
  const CR: Record<string, string> = { 'Qqsinov salomlashuv': 'Приветствие', 'qqsinov ertalab': 'утром' };
  const r2 = await translateMissing(db, cfg, 'ru', { pool: 'course', call: { fetchImpl: fakeAi((s) => CR[s]!) as never } });
  assert.deepEqual(r2, { added: 2, remaining: 0, rejected: 0 }, '«Darslar» umumiy lug\'atda bor — qayta tarjima qilinmaydi');
  assert.equal(Object.keys(dictFor(db, 'ru').dict).length, before, 'kurs matnlari umumiy lug\'atni kattalashtirmaydi');
  const d = courseDictFor(db, 'ru', 'de')!;
  assert.deepEqual(d.dict, { 'Qqsinov salomlashuv': 'Приветствие', 'qqsinov ertalab': 'утром', Darslar: dictFor(db, 'ru').dict.Darslar });
  assert.equal(courseDictFor(db, 'ru', 'xx'), null);
  setTranslation(db, 'ru', 'qqsinov ertalab', 'по утрам', 'human');
  assert.equal(courseDictFor(db, 'ru', 'de')!.dict['qqsinov ertalab'], 'по утрам', 'qo\'lda tuzatilgani ustun, kesh yangilanadi');
  assert.notEqual(courseDictFor(db, 'ru', 'de')!.v, d.v);
  assert.deepEqual(courseCoverage(db).ru, { done: 3, total: 3 });
}
{
  const { __setCourseCatalog, __setCourseRepo, courseDictFor } = await import('./i18n');
  __setCourseCatalog({ de: ['Qqsinov fallback'] });
  __setCourseRepo('ru', { 'Qqsinov fallback': 'Запасной вариант' });
  assert.equal(courseDictFor(db, 'tg', 'de')!.dict['Qqsinov fallback'], 'Запасной вариант', 'tojik: o\'z tarjimasi yo\'q bo\'lsa ruscha');
  __setCourseRepo('tg', { 'Qqsinov fallback': 'Вариант' });
  assert.equal(courseDictFor(db, 'tg', 'de')!.dict['Qqsinov fallback'], 'Вариант', 'o\'z tarjimasi ustun');
  assert.equal(courseDictFor(db, 'en', 'de')!.dict['Qqsinov fallback'], undefined);
}
console.log('i18n server: OK');
