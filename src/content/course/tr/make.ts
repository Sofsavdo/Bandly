// Turk darslarini yozish yordamchisi (nemis `de/make.ts` bilan bir xil shakl). Turk yozuvi lotin va o'zbekchaga juda yaqin:
// o'qilishi (`read`) yozilishdan AVTOMATIK hosil bo'ladi — faqat o'zbekchadan farqli harflar almashadi (c → j, ç → ch, ş → sh, ğ → cho'zish/y).
// ı, ö, ü o'zbek yozuvida yo'q: ular o'zgarishsiz qoladi (alifbo darslarida qanday o'qilishi o'rgatiladi).
import type { Card, CardKind, LangLesson, Passage } from '../../../lang/types';
import type { CardT, DlgT, LessonIn, PassT, SentT, WriteT } from '../ko/make';

const FRONT = /[eiöü]/;
/** Bitta so'z: turkcha kichik harfga o'tkaziladi (I → ı, İ → i), so'ng o'zbekcha o'qilishiga. */
export function pronounceTr(word: string): string {
  const w = word.toLocaleLowerCase('tr');
  let out = '';
  for (let i = 0; i < w.length; i++) {
    const ch = w[i]!; const prev = w[i - 1] ?? ''; const next = w[i + 1] ?? '';
    if (ch === 'c') out += 'j';
    else if (ch === 'ç') out += 'ch';
    else if (ch === 'ş') out += 'sh';
    else if (ch === 'ğ') out += FRONT.test(prev) && /[aeıioöuü]/.test(next) ? 'y' : ''; // yumshoq g: o'qilmaydi (oldingi unli cho'ziladi), ingichka unlilar orasida — «y»
    else if (ch === 'â') out += 'a';
    else if (ch === 'î') out += 'i';
    else if (ch === 'û') out += 'u';
    else out += ch;
  }
  return out;
}
/** G2P qamramagan so'zlar uchun qo'lda tuzatish (kalit — turkcha kichik harfli so'z). */
export const READ_FIX: Record<string, string> = {};
export const rd = (tx: string): string => tx.replace(/[A-Za-zÇĞİÖŞÜÂÎÛçğıöşüâîû]+/g, (w) => READ_FIX[w.toLocaleLowerCase('tr')] ?? pronounceTr(w));

/** Bo'sh joy yoki tinish belgisi bo'lsa — ibora, aks holda so'z. */
export const kindOf = (tx: string): CardKind => (/\s|[?.!]/.test(tx) ? 'phrase' : 'word');

export type { CardT, DlgT, LessonIn, PassT, SentT, WriteT };
export function mk(o: LessonIn): LangLesson {
  const cards: Card[] = o.cards.map(([tx, uz, note], i) => ({ id: `${o.id}.c${i + 1}`, tx, uz, read: rd(tx), kind: kindOf(tx), ...(note ? { note } : {}) }));
  return {
    id: o.id, titleUz: o.titleUz, canDoUz: o.canDoUz, minutes: o.minutes ?? 9, typing: o.typing ?? true, blocks: o.blocks, cards,
    ...(o.sentences ? { sentences: o.sentences.map(([tx, parts, uz], i) => ({ id: `${o.id}.s${i + 1}`, tx, parts, uz, read: rd(tx) })) } : {}),
    ...(o.dialog ? { dialog: o.dialog.map(([who, tx, uz]) => ({ who, tx, uz, read: rd(tx) })) } : {}),
    ...(o.passages ? { passages: o.passages.map(([tx, uz, q, options, answer], i): Passage => ({ id: `${o.id}.p${i + 1}`, tx, uz, q, options: [...options], answer })) } : {}),
    ...(o.writing ? { writing: o.writing.map(([promptUz, accept, hintUz], i) => ({ id: `${o.id}.w${i + 1}`, promptUz, accept: Array.isArray(accept) ? accept : [accept], ...(hintUz ? { hintUz } : {}) })) } : {}),
  };
}
