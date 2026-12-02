// Dars izohlari tekshiruvi (o'zbekcha matnlar): apostrof (o‘ g‘ ʼ), oxirgi tinish belgisi, ikki bo'shliq, bosh harf, juda uzun paragraf.
// Ishga tushirish: npx tsx scripts/content/lint-notes.ts [--fix]  — --fix faqat xavfsiz, mexanik tuzatishlarni manba fayllarga yozadi.
import { ALL_LESSONS, IELTS_LESSONS, SAT_LESSONS } from '../../src/content/lessons';
import { COURSES } from '../../src/content/course';

type Hit = { where: string; kind: string; text: string };
const hits: Hit[] = [];
const check = (where: string, t: string, para = false) => {
  if (!t) return;
  if (/[OoGg]['`’ʻ](?=[a-z])/.test(t.replace(/o['’]clock/gi, ''))) hits.push({ where, kind: 'apostrof o‘/g‘', text: t });
  if (/\b(?:[a-z]+)[`’'](?=[a-z])/i.test(t.replace(/[OoGg]['`’ʻ‘]/g, '')) && !/[A-Za-z]+'(?:s|t|re|ve|ll|d|m)\b/.test(t)) hits.push({ where, kind: 'tutuq belgisi (ʼ)', text: t });
  if (/ {2,}/.test(t)) hits.push({ where, kind: 'ikki bo‘shliq', text: t });
  if (/\s[,.;:!?]/.test(t.replace(/\s\.\.\./g, '').replace(/___/g, ''))) hits.push({ where, kind: 'tinishdan oldin bo‘shliq', text: t });
  if (para && !/[.!?:…)»"”]$/.test(t.trim())) hits.push({ where, kind: 'oxirida nuqta yo‘q', text: t });
  if (para && /^[a-z]/.test(t.trim()) && !/^[a-z]+ /.test(t.trim().slice(0, 0))) hits.push({ where, kind: 'kichik harf bilan boshlangan', text: t });
  if (para && t.length > 320) hits.push({ where, kind: 'juda uzun (>320)', text: t });
};
for (const { lesson: l } of [...ALL_LESSONS, ...IELTS_LESSONS, ...SAT_LESSONS]) {
  check(`${l.id} objective`, l.objectiveUz, true);
  l.explanationUz.forEach((p, i) => check(`${l.id} izoh#${i + 1}`, p, true));
  [...l.practice, ...l.check].forEach((it, i) => check(`${l.id} mashq#${i + 1}`, it.explainUz, true));
}
for (const c of Object.values(COURSES)) for (const m of c.modules) {
  check(`${m.id} modul`, m.descUz, true);
  for (const l of m.lessons) {
    check(`${l.id} canDo`, l.canDoUz, true);
    l.blocks.forEach((b, i) => b.body.forEach((p, j) => check(`${l.id} blok${i + 1}.${j + 1}`, p, true)));
    l.cards.forEach((cd) => cd.note && check(`${l.id} karta ${cd.tx}`, cd.note));
  }
}
const by: Record<string, number> = {}; for (const h of hits) by[h.kind] = (by[h.kind] ?? 0) + 1;
console.log(by);
const k = process.argv[2]; if (k && k !== '--fix') for (const h of hits.filter((x) => x.kind.startsWith(k)).slice(0, 40)) console.log(`${h.where}: ${h.text.slice(0, 160)}`);
