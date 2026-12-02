// Kursdagi hamma ovozlashtiriladigan matnlar (generator va tekshiruv uchun). Brauzer ovozi HECH QACHON ishlatilmaydi: faqat oldindan yaratilgan fayllar.
import { voiceKey, type Voice } from '../lib/clipHash';
import type { LangCourse } from './types';

export interface AudioItem { text: string; voice: Voice; key: string }

export function audioTexts(course: LangCourse): AudioItem[] {
  const m = new Map<string, AudioItem>();
  const add = (text: string, voice: Voice = 'a') => { const t = text.trim(); if (!t) return; const key = voiceKey(t, voice); if (!m.has(key)) m.set(key, { text: t, voice, key }); };
  for (const l of course.modules.flatMap((x) => x.lessons)) {
    for (const c of l.cards) add(c.say ?? c.tx);
    for (const s of l.syllables ?? []) add(s);
    for (const s of l.sentences ?? []) add(s.say ?? s.tx);
    for (const d of l.dialog ?? []) add(d.tx, d.who === 'A' ? 'a' : 'b');
    for (const ps of l.passages ?? []) add(ps.tx);
  }
  return [...m.values()];
}
