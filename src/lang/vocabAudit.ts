// Lug'at qamrovi tekshiruvi: gap, suhbat, matn va yozish javoblaridagi har bir so'z shu paytgacha (oldingi va shu darsda) tanishtirilganmi.
// Taxminiy (morfologiya yo'q): so'zning boshi (2+ bo'g'in) o'rgatilgan so'zlarning boshi bilan mos kelsa — qo'shimcha/shakl o'zgargan deb qabul qilinadi.
import { decompose } from './hangul';
import type { LangCourse } from './types';

const PARTS = new Set(['는', '은', '이', '가', '을', '를', '에', '에서', '도', '로', '으로', '와', '과', '하고', '의', '께', '부터', '까지', '나', '이나', '만']);
const syllables = (w: string): string[] => [...w].filter((c) => !!decompose(c));

/** Darsma-dars: tanishtirilmagan deb gumon qilingan so'zlar (qo'lda ko'rib chiqilgan istisnolar testda). */
export function unknownWords(course: LangCourse): Record<string, string[]> {
  const known = new Set<string>(); const stems = new Set<string>(); const out: Record<string, string[]> = {};
  const learn = (tx: string) => { for (const w of tx.replace(/[.,!?]/g, '').split(/\s+/)) if (w) { known.add(w); const s = syllables(w); for (let k = 1; k <= s.length; k++) stems.add(s.slice(0, k).join('')); } };
  for (const l of course.modules.flatMap((m) => m.lessons)) {
    for (const c of l.cards) learn(c.tx);
    const texts = [...(l.sentences ?? []).map((s) => s.tx), ...(l.dialog ?? []).map((d) => d.tx), ...(l.passages ?? []).map((p) => p.tx), ...(l.writing ?? []).flatMap((w) => w.accept)];
    for (const t of texts) for (const w of t.replace(/[.,!?]/g, '').split(/\s+/)) {
      if (!w || known.has(w) || PARTS.has(w)) continue;
      const syl = syllables(w); let ok = false;
      for (let k = Math.min(syl.length, 4); k >= 1 && !ok; k--) { const pre = syl.slice(0, k).join(''); if ((k >= 2 && stems.has(pre)) || (k === 1 && stems.has(pre) && syl.length <= 2)) ok = true; }
      if (!ok) { const a = (out[l.id] ??= []); if (!a.includes(w)) a.push(w); }
    }
  }
  return out;
}
