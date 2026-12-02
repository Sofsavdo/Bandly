import { Fragment, useSyncExternalStore, type ReactNode } from 'react';
import { audioSnapshot, hasAudio, playAudio, subscribeAudio } from '../audio';
import { pronounce } from '../pronounce';

const RUN = /[가-힣]+/g;
const KEY = 'bandly.ko.ann';
/** O'qilishini ko'rsatish: sozlama (qurilmada saqlanadi, standart — yoqilgan). */
export const readAnn = (): boolean => { try { return localStorage.getItem(KEY) !== '0'; } catch { return true; } };
export const writeAnn = (on: boolean): void => { try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* xotira yopiq */ } };

/** Matn ichidagi har bir koreyscha bo'lak yoniga o'zbekcha o'qilishini qo'yadi: «학생 (haksseng)». Ovozi bor so'zni bosib eshitish mumkin. */
export function Annotated({ text, show }: { text: string; show: boolean }): ReactNode {
  useSyncExternalStore(subscribeAudio, audioSnapshot, audioSnapshot); // manifest yuklangach «bosib eshitish» belgisi chiqadi
  if (!show) return text;
  const parts: ReactNode[] = []; let last = 0; let k = 0;
  for (const m of text.matchAll(RUN)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    const w = m[0];
    parts.push(<Fragment key={k++}>{hasAudio('ko', w) ? <button type="button" className="ann-say" lang="ko" onClick={() => void playAudio('ko', w)}>{w}</button> : <span lang="ko">{w}</span>}<span className="ann"> ({pronounce(w)})</span></Fragment>);
    last = i + w.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
