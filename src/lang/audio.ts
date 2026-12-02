// Til kursi ovozi: oldindan yaratilgan fayllar (public/audio/<til>/<kalit>.mp3). Fayl yo'q bo'lsa — jim (brauzer ovozi ishlatilmaydi).
//
// Ishonchlilik (ovoz «ba'zan chiqmaydi» shikoyatiga javob):
//  1) BITTA umumiy <audio> elementi: u birinchi bosishda (unlockAudio) «ochiladi» — iPhone/Safari avtomatik (bosishsiz) chalishga shundan keyin ruxsat beradi.
//     Har safar yangi `new Audio()` yaratilsa, Safari uni bosishsiz chalishni rad etardi.
//  2) Sessiyadagi fayllar oldindan yuklanadi (prefetchAudio) va xotirada (blob) turadi: sekin internetda ham mashq paytida kechikish bo'lmaydi.
//  3) Holat (yuklanmoqda / yuklanmadi / brauzer to'sdi) foydalanuvchiga ko'rsatiladi va «Qayta urinish» bor: jim qolmaydi.
import { clipKey } from '../lib/clipHash';
import type { LangId } from './types';

export type AudioState = 'idle' | 'loading' | 'failed' | 'blocked';

let manifest: Promise<Set<string> | null> | null = null;
let loaded: { lang: string; set: Set<string> } | null = null;
const load = (lang: LangId): Promise<Set<string> | null> => (manifest ??= fetch(`/audio/${lang}/manifest.json`, { signal: AbortSignal.timeout(15_000) })
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error('manifest'))))
  .then((j: { clips: string[] }) => { const set = new Set(j.clips); loaded = { lang, set }; setTimeout(notify, 0); return set; })
  .catch(() => { manifest = null; return null; }));

export const preloadAudio = (lang: LangId): void => { void load(lang); };
/** Matn uchun fayl bormi: manifest hali yuklanmagan bo'lsa null (tugma ko'rsatishda kutmaymiz). */
export const hasAudio = (lang: LangId, text: string): boolean | null => (loaded && loaded.lang === lang ? loaded.set.has(clipKey(text)) : null);

// ---- holat (React tashqarisida; interfeys obuna bo'ladi) ----
let state: AudioState = 'idle';
const listeners = new Set<() => void>();
let ver = 0;
function notify(): void { ver++; listeners.forEach((f) => f()); }
const setState = (s: AudioState): void => { if (state !== s) { state = s; notify(); } };
export const audioState = (): AudioState => state;
/** Manifest yuklanganda ham o'zgaradi: «bu so'zni tinglash mumkinmi» ko'rsatkichlari yangilansin. */
export const audioSnapshot = (): string => `${state}|${ver}`;
export const subscribeAudio = (f: () => void): (() => void) => { listeners.add(f); return () => { listeners.delete(f); }; };

// ---- umumiy element + ochish ----
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
let el: HTMLAudioElement | null = null;
const shared = (): HTMLAudioElement => { if (!el) { el = new Audio(); el.preload = 'auto'; } return el; };
let unlocked = false;
/** Foydalanuvchi bosishi ichida chaqiriladi (masalan «Boshlash»): elementni «ochadi», keyingi avtomatik chalish ishlaydi. */
export function unlockAudio(): void {
  if (unlocked || typeof Audio === 'undefined') return;
  unlocked = true;
  try { const a = shared(); a.src = SILENT; void a.play().catch(() => { unlocked = false; }); } catch { unlocked = false; }
}

// ---- xotira (blob) ----
const urlOf = (lang: LangId, text: string): string => `/audio/${lang}/${clipKey(text)}.mp3`;
const blobs = new Map<string, string>();
const inflight = new Map<string, Promise<string | null>>();
/** Faylni yuklab xotiraga qo'yadi: 2 marta urinadi; kontent turi audio bo'lmasa (SPA 200 qaytargan HTML) — xato. */
function fetchClip(lang: LangId, text: string): Promise<string | null> {
  const u = urlOf(lang, text);
  const have = blobs.get(u); if (have) return Promise.resolve(have);
  const run = inflight.get(u);
  if (run) return run;
  const p = (async (): Promise<string | null> => {
    for (let n = 0; n < 2; n++) {
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(12_000) });
        if (r.ok && /audio|octet/i.test(r.headers.get('content-type') ?? '')) { const url = URL.createObjectURL(await r.blob()); blobs.set(u, url); return url; }
        if (r.status === 404) return null;
      } catch { /* tarmoq: yana bir marta */ }
    }
    return null;
  })().finally(() => { inflight.delete(u); });
  inflight.set(u, p);
  return p;
}

/** Sessiya matnlarini oldindan yuklaydi (tartib bilan, 3 tadan): birinchi mashqlar tayyor bo'ladi. Manifestda yo'qlari o'tkazib yuboriladi. */
export function prefetchAudio(lang: LangId, texts: string[]): void {
  void load(lang).then((set) => {
    const todo = [...new Set(texts.map((t) => t.trim()).filter(Boolean))].filter((t) => !set || set.has(clipKey(t)));
    let k = 0;
    const worker = async (): Promise<void> => { while (k < todo.length) { const t = todo[k++]!; await fetchClip(lang, t); } };
    for (let w = 0; w < 3; w++) void worker();
  });
}

let token = 0;
let last: { lang: LangId; text: string; rate: number } | null = null;
export const stopAudio = (): void => { token++; if (el) { try { el.pause(); } catch { /* element yo'q */ } } };

/** Chalish. Natija: true — chalindi; false — fayl yo'q yoki chalinmadi (holat audioState orqali ko'rsatiladi). */
export async function playAudio(lang: LangId, text: string, rate = 1): Promise<boolean> {
  stopAudio();
  const my = token;
  last = { lang, text, rate };
  const set = loaded && loaded.lang === lang ? loaded.set : null;
  if (set && !set.has(clipKey(text))) { setState('idle'); return false; } // bu matn ovozlashtirilmagan: jim (interfeys buni tugma bilan yashirishi mumkin)
  const a = shared();
  const direct = urlOf(lang, text);
  let src = blobs.get(direct) ?? null;
  if (!src) {
    const slow = setTimeout(() => { if (my === token) setState('loading'); }, 350); // tez kelsa «yuklanmoqda» ko'rinmaydi
    src = await fetchClip(lang, text);
    clearTimeout(slow);
    if (my !== token) return false; // boshqa narsa chalinayotgan: bu eskirgan
    if (!src) { setState('failed'); return false; }
  }
  setState('idle');
  return new Promise<boolean>((resolve) => {
    a.onended = () => resolve(true);
    a.onerror = () => { if (my === token) setState('failed'); resolve(false); };
    a.src = src!; a.playbackRate = rate; a.currentTime = 0;
    a.play().then(() => undefined, (e: unknown) => {
      if (my === token) setState((e as { name?: string })?.name === 'NotAllowedError' ? 'blocked' : 'failed');
      resolve(false);
    });
  });
}

/** «Qayta urinish» tugmasi (bosish ichida): oxirgi so'ralgan ovozni yana chaladi. */
export function retryAudio(): void {
  unlocked = false; unlockAudio();
  if (last) void playAudio(last.lang, last.text, last.rate);
}
