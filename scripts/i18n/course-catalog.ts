// Til kurslari tarjima katalogi: src/i18n/catalog-course.json = { <kurs>: [o'zbekcha matnlar] }.
// Server shu fayldan kurs lug'atini va AI tarjima navbatini tuzadi. `--check` — fayl kontent bilan mosligini tekshiradi (i18n:check).
import { readFileSync, writeFileSync } from 'node:fs';
import { COURSES } from '../../src/content/course';
import { courseStrings } from '../../src/lang/l10n';
import { geStrings } from '../../src/lang/geStrings';
import { courseVocab } from '../../src/lang/l10n';

const out: Record<string, string[]> = {};
for (const [id, c] of Object.entries(COURSES)) out[id] = courseStrings(c);
out.ge = geStrings();
const json = JSON.stringify(out, null, 0) + '\n';
const path = 'src/i18n/catalog-course.json';
// O'rganilayotgan til so'zlari (lotin va kirill): tarjima sifati darvozasi ularni «qolib ketgan o'zbekcha» deb rad etmasligi uchun
const vocabJson = JSON.stringify(courseVocab(Object.values(COURSES))) + '\n';
const vocabPath = 'src/i18n/course-vocab.json';
if (process.argv.includes('--check')) {
  let cur = ''; try { cur = readFileSync(path, 'utf8'); } catch { /* yo'q */ }
  if (cur !== json) { console.error('catalog-course.json eskirgan: npx tsx scripts/i18n/course-catalog.ts'); process.exit(1); }
  let curV = ''; try { curV = readFileSync(vocabPath, 'utf8'); } catch { /* yo'q */ }
  if (curV !== vocabJson) { console.error('course-vocab.json eskirgan: npx tsx scripts/i18n/course-catalog.ts'); process.exit(1); }
  console.log('course catalog: OK');
} else {
  writeFileSync(path, json); writeFileSync(vocabPath, vocabJson);
  console.log('course catalog:', Object.entries(out).map(([k, v]) => `${k} ${v.length}`).join(', '));
}
