import { createContext, useContext } from 'react';
import type { LangId } from '../types';

/** Pleyer ichidagi hamma ko'rinishlar uchun joriy til (audio yo'li, `lang` atributi, klaviatura turi). */
export const LangCtx = createContext<LangId>('ko');
export const useLang = (): LangId => useContext(LangCtx);
