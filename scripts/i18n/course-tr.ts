// Til kurslari tarjimasi (qo'lda): navbatdagi tarjima qilinmagan matnlarni chiqaradi va tarjimalarni tekshirib repoga qo'shadi.
//   npx tsx scripts/i18n/course-tr.ts todo <til> <tur> <soni> > todo.json   — tur: title|cando|block|card|sent|dialog|write|table|pass|note|all
//   npx tsx scripts/i18n/course-tr.ts add <til> todo.json tr.json            — tr.json: todo bilan bir xil uzunlikdagi massiv
//   npx tsx scripts/i18n/course-tr.ts stat
import { readFileSync, writeFileSync } from 'node:fs';
import { COURSES } from '../../src/content/course';
import { rejectReason, type QLang } from '../../server/i18nQuality';

const LANGS = ['ru', 'en', 'kk', 'ky', 'tg'] as const;
const norm = (s?: string) => (s ?? '').replace(/\s+/g, ' ').trim();
const kinds = new Map<string, string>();
const put = (k: string, s?: string) => { const t = norm(s); if (t && /\p{L}/u.test(t) && !kinds.has(t)) kinds.set(t, k); };
for (const c of Object.values(COURSES)) for (const m of c.modules) {
  put('title', m.titleUz); put('title', m.descUz);
  for (const l of m.lessons) {
    put('title', l.titleUz); put('cando', l.canDoUz);
    l.blocks.forEach((b) => { put('block', b.title); b.body.forEach((x) => put('block', x)); (b.table ?? []).forEach((r) => { put('table', r.b); put('table', r.c); }); });
    l.cards.forEach((k) => { put('card', k.uz); put('note', k.note); });
    (l.sentences ?? []).forEach((x) => put('sent', x.uz)); (l.dialog ?? []).forEach((x) => put('dialog', x.uz));
    (l.writing ?? []).forEach((w) => { put('write', w.promptUz); put('write', w.hintUz); });
    (l.passages ?? []).forEach((p) => { put('pass', p.uz); put('pass', p.q); p.options.forEach((o) => put('pass', o)); });
  }
}
const file = (l: string) => `src/i18n/course/${l}.json`;
const load = (l: string) => JSON.parse(readFileSync(file(l), 'utf8')) as Record<string, string>;
const main = (l: string) => JSON.parse(readFileSync(`src/i18n/locales/${l}.json`, 'utf8')) as Record<string, string>;
const [cmd, lang, a, b] = process.argv.slice(2).filter((x) => x !== '--force');
/** --force: o'zbekcha so'zlar ataylab qoldirilgan (taqqoslash misollari) qo'lda tekshirilgan tarjimalar uchun. */
const FORCE = process.argv.includes('--force');
if (cmd === 'stat') {
  for (const l of LANGS) { const d = load(l), m = main(l); const by: Record<string, [number, number]> = {}; for (const [s, k] of kinds) { const x = (by[k] ??= [0, 0]); x[1]++; if (d[s] || m[s]) x[0]++; } console.log(l, Object.entries(by).map(([k, [d1, t]]) => `${k} ${d1}/${t}`).join(' · ')); }
} else if (cmd === 'todo') {
  const d = load(lang!), m = main(lang!); const n = Number(b ?? 200);
  const out = [...kinds].filter(([s, k]) => (a === 'all' || k === a) && !d[s] && !m[s]).slice(0, n).map(([s]) => s);
  process.stdout.write(JSON.stringify(out, null, 0));
} else if (cmd === 'add') {
  const src = JSON.parse(readFileSync(a!, 'utf8')) as string[]; const tr = JSON.parse(readFileSync(b!, 'utf8')) as string[];
  if (src.length !== tr.length) throw new Error(`uzunlik mos emas: ${src.length} != ${tr.length}`);
  const d = load(lang!); let ok = 0; const bad: string[] = [];
  src.forEach((s, i) => { const t = norm(tr[i]); const why0 = t ? rejectReason(s, t, lang as QLang) : 'bo‘sh'; const why = why0 === 'kirill harfida yozilgan o‘zbekcha' || (FORCE && why0 !== 'bo‘sh') ? null : why0 /* qo'lda tarjima: umumiy so'zlar (pochta) tufayli noto'g'ri signal */; if (why) bad.push(`${why}: ${s} → ${t}`); else { d[s] = t; ok++; } });
  const sorted = Object.fromEntries(Object.entries(d).sort(([x], [y]) => (x < y ? -1 : 1)));
  writeFileSync(file(lang!), JSON.stringify(sorted, null, 0).replace(/","/g, '",\n"') + '\n');
  console.log(`${lang}: +${ok}, rad: ${bad.length}`); bad.slice(0, 20).forEach((x) => console.log('  ' + x));
}
