// Dars yozish yordamchisi: kartalar, gaplar va suhbatlar qisqa shaklda; o'qilishi (`read`) yozilishdan AVTOMATIK hosil bo'ladi (src/lang/pronounce.ts).
import { pronounce } from '../../../lang/pronounce';
import type { Block, Card, CardKind, LangLesson, Passage } from '../../../lang/types';

/** G2P (src/lang/pronounce.ts) qamramagan joylar uchun qo'lda tuzatish: so'z/ibora → o'qilishi. Faqat shu yerda (bitta manba), content.test shuni tekshiradi. */
export const READ_FIX: Record<string, string> = {
  '지금 몇 시예요?': 'jigïm myot sshiyeyo‘', // 몇 + 시: ㅅ qattiqlashadi
  '금요일': 'gïmnyo‘il', '일요일': 'illyo‘il',   // ㄴ-qo'shilishi (금+요일)
  '십 분 걸려요': 'ship ppun gollyoyo‘',          // 십 + 분: ㅂ qattiqlashadi
  '몇 살이에요?': 'myot ssarieyo‘', '열하나': 'yorana', '맛없어요': 'madopsoyo‘', '거의 안 해요': 'goi an heyo‘',
};
/** So'zlar chegarasidagi tovush o'zgarishlari (generator har so'zni alohida ishlaydi): tez-tez uchraydigan ketma-ketliklar. */
const CROSS: [RegExp, string][] = [
  [/myot sh/g, 'myot ssh'], [/aho‘p sh/g, 'aho‘p ssh'],         // 몇 시, 아홉 시: ㅅ qattiqlashadi
  [/mo‘t gayo‘/g, 'mo‘t kkayo‘'], [/mo‘t heyo‘/g, 'mo‘t teyo‘'],   // 못 가요, 못 해요
  [/mo‘t mogoyo‘/g, 'mo‘n mogoyo‘'], [/mo‘t jayo‘/g, 'mo‘t jjayo‘'], // 못 먹어요 (ㅁ oldidan ㄴ), 못 자요
  [/(l) goyeyo‘/g, '$1 kkoyeyo‘'],
  [/(l)geyo‘/g, '$1kkeyo‘'],                                     // -ㄹ게요: ㄱ qattiq (할게요 → halkkeyo‘)
  [/(l) su (isso|opsso)/g, '$1 ssu $2'],                          // -ㄹ 수 있어요/없어요
  [/(l) got gatayo‘/g, '$1 kkot kkatayo‘'],                       // -ㄹ 것 같아요
  [/myot ho‘son/g, 'myoto‘son'], [/myot sal/g, 'myot ssal'], [/myot nyon/g, 'myonnyon'], // 몇 호선 / 몇 살 / 몇 년
  [/shichongyog/g, 'shichongnyog'], [/iljui/g, 'iljjui'],        // 시청역 (ㄴ-qo'shilishi), 일주일
  [/yolshimhi/g, 'yolsshimhi'], [/butakdïrimnida/g, 'butakttïrimnida'], // 열심히, 부탁드립니다                               // -ㄹ 거예요: ㄱ qattiq
];
/** So'z/ibora o'qilishi: qo'lda tuzatish bo'lsa shu, bo'lmasa yozilishdan hosil qilinadi. So'zlar chegarasi qoidalari — `CROSS`. */
export const rd = (tx: string): string => READ_FIX[tx] ?? CROSS.reduce((t, [re, to]) => t.replace(re, to), pronounce(tx));

/** [koreyscha, o'zbekcha, izoh?] */
export type CardT = [tx: string, uz: string, note?: string];
export type SentT = [tx: string, parts: string[], uz: string];
export type DlgT = [who: 'A' | 'B', tx: string, uz: string];
/** [matn, to'liq tarjima, savol, 4 variant, to'g'ri javob indeksi] */
export type PassT = [tx: string, uz: string, q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3];
export type WriteT = [promptUz: string, accept: string | string[], hintUz?: string];

export const kindOf = (tx: string): CardKind => (/\s|[?.!]|요$|니다$|까$/.test(tx) ? 'phrase' : 'word');

export interface LessonIn {
  id: string; titleUz: string; canDoUz: string; minutes?: number; typing?: boolean; blocks: Block[];
  cards: CardT[]; sentences?: SentT[]; dialog?: DlgT[]; writing?: WriteT[]; passages?: PassT[];
}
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

/** Qo'lda yozilgan darslarda suhbat qatorlari o'qilishini yozilishdan hosil qiladi. */
export function autoRead(l: LangLesson): LangLesson {
  return l.dialog ? { ...l, dialog: l.dialog.map((d) => ({ ...d, read: d.read || rd(d.tx) })) } : l;
}
