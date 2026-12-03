import { L } from '../../i18n';
import type { LangId } from '../types';

/** Tilga bog'liq interfeys matnlari (har biri alohida L() — tarjima katalogiga tushadi). */
export const LANG_TEXT: Record<LangId, { name: () => string; which: () => string; build: () => string; write: () => string; ann: () => string }> = {
  ko: { name: () => L('Koreys tili'), which: () => L('Koreyscha qaysi?'), build: () => L('Gapni koreyscha tuzing'), write: () => L('Koreyscha yozing'), ann: () => L('Koreyscha so‘zlar yonida o‘qilishini ko‘rsatish') },
  de: { name: () => L('Nemis tili'), which: () => L('Nemischa qaysi?'), build: () => L('Gapni nemischa tuzing'), write: () => L('Nemischa yozing'), ann: () => L('Nemischa so‘zlar yonida o‘qilishini ko‘rsatish') },
  tr: { name: () => L('Turk tili'), which: () => L('Turkcha qaysi?'), build: () => L('Gapni turkcha tuzing'), write: () => L('Turkcha yozing'), ann: () => L('Turkcha so‘zlar yonida o‘qilishini ko‘rsatish') },
  ru: { name: () => L('Rus tili'), which: () => L('Ruscha qaysi?'), build: () => L('Gapni ruscha tuzing'), write: () => L('Ruscha yozing'), ann: () => L('Ruscha so‘zlar yonida o‘qilishini ko‘rsatish') },
};
