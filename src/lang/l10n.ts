// Til kurslari (koreys, nemis, turk, rus) ichidagi o'zbekcha tushuntirishlarni interfeys tiliga o'girish.
// Manba matnlar — kontentdagi o'zbekcha maydonlar; tarjimalar serverda (/api/i18n/<til>/course/<kurs>), brauzerda keshlanadi.
// Maqsad tilidagi yozuv (tx, parts, accept, say, read) o'zgarmaydi — faqat ma'no va izohlar tarjima qilinadi.
import type { Block, LangCourse, LangLesson, LangModule } from './types';

type Tr = (s: string) => string;
const norm = (s: string): string => s.replace(/\s+/g, ' ').trim();

/** Kursdagi barcha tarjima qilinadigan o'zbekcha matnlar (takrorlanmaydi, tartib barqaror). */
export function courseStrings(c: LangCourse): string[] {
  const out = new Set<string>();
  const add = (s?: string) => { const t = s ? norm(s) : ''; if (t && /\p{L}/u.test(t)) out.add(t); };
  add(c.titleUz);
  for (const m of c.modules) {
    add(m.titleUz); add(m.descUz);
    for (const l of m.lessons) {
      add(l.titleUz); add(l.canDoUz);
      for (const b of l.blocks) { add(b.title); b.body.forEach(add); (b.table ?? []).forEach((r) => { add(r.b); add(r.c); }); }
      for (const k of l.cards) { add(k.uz); add(k.note); }
      (l.sentences ?? []).forEach((s) => add(s.uz));
      (l.dialog ?? []).forEach((d) => add(d.uz));
      (l.writing ?? []).forEach((w) => { add(w.promptUz); add(w.hintUz); });
      (l.passages ?? []).forEach((p) => { add(p.uz); add(p.q); p.options.forEach(add); });
    }
  }
  return [...out];
}

/** Kursning interfeys tilidagi nusxasi: o'zbekcha maydonlar tr() orqali o'giriladi (tarjima bo'lmasa — o'zbekcha qoladi). */
export function localizeCourse(c: LangCourse, tr: Tr): LangCourse {
  const t = (s: string): string => { const n = norm(s); const r = tr(n); return r === n ? s : r; };
  const o = <T extends string | undefined>(s: T): T => (s === undefined ? s : (t(s) as T));
  const block = (b: Block): Block => ({ ...b, ...(b.title !== undefined ? { title: t(b.title) } : {}), body: b.body.map(t), ...(b.table ? { table: b.table.map((r) => ({ ...r, b: t(r.b), ...(r.c !== undefined ? { c: t(r.c) } : {}) })) } : {}) });
  const lesson = (l: LangLesson): LangLesson => ({
    ...l, titleUz: t(l.titleUz), canDoUz: t(l.canDoUz), blocks: l.blocks.map(block),
    cards: l.cards.map((k) => ({ ...k, uz: t(k.uz), ...(k.note !== undefined ? { note: o(k.note) } : {}) })),
    ...(l.sentences ? { sentences: l.sentences.map((s) => ({ ...s, uz: t(s.uz) })) } : {}),
    ...(l.dialog ? { dialog: l.dialog.map((d) => ({ ...d, uz: t(d.uz) })) } : {}),
    ...(l.writing ? { writing: l.writing.map((w) => ({ ...w, promptUz: t(w.promptUz), ...(w.hintUz !== undefined ? { hintUz: o(w.hintUz) } : {}) })) } : {}),
    ...(l.passages ? { passages: l.passages.map((p) => ({ ...p, uz: t(p.uz), q: t(p.q), options: p.options.map(t) })) } : {}),
  });
  const mod = (m: LangModule): LangModule => ({ ...m, titleUz: t(m.titleUz), descUz: t(m.descUz), lessons: m.lessons.map(lesson) });
  return { ...c, titleUz: t(c.titleUz), modules: c.modules.map(mod) };
}
