// Nemis darslarini yozish yordamchisi (koreys `ko/make.ts` bilan bir xil shakl): o'qilishi (`read`) yozilishdan AVTOMATIK hosil bo'ladi (src/lang/de/pronounce.ts).
import { pronounceDe } from '../../../lang/de/pronounce';
import type { Card, CardKind, LangLesson, Passage } from '../../../lang/types';
import type { CardT, DlgT, LessonIn, PassT, SentT, WriteT } from '../ko/make';

/** G2P qamramagan so'zlar uchun qo'lda tuzatish (bitta manba; content.test shuni tekshiradi). Kalit — kichik harfli so'z/ibora. */
export const READ_FIX: Record<string, string> = {
  entschuldigung: 'entshuldigung', familie: 'familiye', 'auf wiedersehen': 'auf vidazeen', wiedersehen: 'vidazeen',
  frühstück: 'früshtük', tschüss: 'chüs', woher: 'voher', verstehe: 'fershtee', verstehen: 'fershteen', telefonnummer: 'telefonnuma', der: 'der', er: 'er', cent: 'sent', aufstehen: 'aufshteen', 
  lkw: 'el-ka-ve', patient: 'patsient', patientin: 'patsientin', station: 'shtatsion', rezeption: 'retseptsion', route: 'rute', reservieren: 'rezerviren', reserviert: 'rezervirt', handy: 'hendi', wer: 'ver', sehr: 'zer', mehr: 'mer', buchstabe: 'buxshtabe', buchstabieren: 'buxshtabiren', toilette: 'toalete', chef: 'shef', restaurant: 'restoran', haltestelle: 'halteshtele', frühstücken: 'früshtüken', frühstücke: 'früshtüke',
  kaution: 'kautsion',
  job: 'dzhop',
  idee: 'idee',
  funktionieren: 'funktsioniren',
  funktioniert: 'funktsionirt',
  computer: 'kompyuta',
  laptop: 'leptop',
  tablet: 'teblet',
  wlan: 've-el-an',
  app: 'ep',
  unterricht: 'unterriht',
};
/** Ibora ichida so'zma-so'z tuzatish */
const fixWords = (tx: string): string => tx.toLowerCase().replace(/[a-zäöüß]+/g, (w) => READ_FIX[w] ?? pronounceDe(w));
export const rd = (tx: string): string => READ_FIX[tx.toLowerCase()] ?? fixWords(tx);

/** «der Bruder» — artikl + ot: bu so'z (ibora emas): savollarda so'z kabi o'rganiladi. */
export const kindOf = (tx: string): CardKind => (/^(der|die|das) \S+$/.test(tx) ? 'word' : /\s|[?.!]/.test(tx) ? 'phrase' : 'word');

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
