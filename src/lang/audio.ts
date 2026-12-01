// Til kursi ovozi: oldindan yaratilgan fayllar (public/audio/<til>/<kalit>.mp3). Fayl yo'q bo'lsa — jim (brauzer ovozi ishlatilmaydi).
import { clipKey } from '../lib/clipHash';
import type { LangId } from './types';

let manifest: Promise<Set<string> | null> | null = null;
let loaded: { lang: string; set: Set<string> } | null = null;
const load = (lang: LangId): Promise<Set<string> | null> => (manifest ??= fetch(`/audio/${lang}/manifest.json`, { signal: AbortSignal.timeout(15_000) })
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error('manifest'))))
  .then((j: { clips: string[] }) => { const set = new Set(j.clips); loaded = { lang, set }; return set; })
  .catch(() => { manifest = null; return null; }));

export const preloadAudio = (lang: LangId): void => { void load(lang); };
/** Matn uchun fayl bormi: manifest hali yuklanmagan bo'lsa null (tugma ko'rsatishda kutmaymiz). */
export const hasAudio = (lang: LangId, text: string): boolean | null => (loaded && loaded.lang === lang ? loaded.set.has(clipKey(text)) : null);

let current: HTMLAudioElement | null = null;
export const stopAudio = (): void => { if (current) { current.pause(); current = null; } };

/** Chalish: bosish (user gesture) ichida SINXRON boshlanadi. Natija: chalindi (true) yoki fayl yo'q (false). */
export function playAudio(lang: LangId, text: string, rate = 1): Promise<boolean> {
  stopAudio();
  const a = new Audio(`/audio/${lang}/${clipKey(text)}.mp3`);
  a.playbackRate = rate;
  current = a;
  return new Promise((resolve) => {
    a.onended = () => resolve(true);
    a.onerror = () => resolve(false);
    a.play().catch(() => resolve(false));
  });
}
