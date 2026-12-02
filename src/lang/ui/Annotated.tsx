import { Fragment, type ReactNode } from 'react';
import { pronounce } from '../pronounce';

const RUN = /[가-힣]+/g;
const KEY = 'bandly.ko.ann';
/** O'qilishini ko'rsatish: sozlama (qurilmada saqlanadi, standart — yoqilgan). */
export const readAnn = (): boolean => { try { return localStorage.getItem(KEY) !== '0'; } catch { return true; } };
export const writeAnn = (on: boolean): void => { try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* xotira yopiq */ } };

/** Matn ichidagi har bir koreyscha bo'lak yoniga o'zbekcha o'qilishini qo'yadi: «학생 (haksseng)». Boshlovchi tushuntirishdagi misollarni o'qiy olishi uchun. */
export function Annotated({ text, show }: { text: string; show: boolean }): ReactNode {
  if (!show) return text;
  const parts: ReactNode[] = []; let last = 0; let k = 0;
  for (const m of text.matchAll(RUN)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    parts.push(<Fragment key={k++}><span lang="ko">{m[0]}</span><span className="ann"> ({pronounce(m[0])})</span></Fragment>);
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
