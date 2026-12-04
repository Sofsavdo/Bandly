// Til kursi lug'ati (brauzer): interfeys tili o'zbekcha bo'lmasa, kurs sahifasi ochilganda serverdan olinadi va keshlanadi.
import { useSyncExternalStore } from 'react';
import { getLang, L } from '../i18n';
import { localizeCourse } from './l10n';
import { readFor } from './readScript';
import type { LangCourse } from './types';

type Dict = Record<string, string>;
const dicts = new Map<string, Dict>();
const loading = new Set<string>();
const localized = new Map<string, { ver: number; c: LangCourse }>();
let ver = 0;
const subs = new Set<() => void>();
const bump = () => { ver++; subs.forEach((f) => f()); };
const KEY = (lang: string, id: string) => `bandly.i18n.course.${lang}.${id}`;

function readCache(lang: string, id: string): { v: string; dict: Dict } | null {
  try { const j = JSON.parse(localStorage.getItem(KEY(lang, id)) ?? 'null') as { v: string; dict: Dict } | null; return j?.dict ? j : null; } catch { return null; }
}

/** Kurs lug'atini yuklaydi (bir marta). Keshdagi nusxa darhol ishlatiladi, yangisi fonda olinadi. */
export function ensureCourseDict(id: string, fetchImpl: typeof fetch = fetch): void {
  const lang = getLang();
  if (lang === 'uz') return;
  const k = `${lang}:${id}`;
  if (loading.has(k)) return;
  loading.add(k);
  const cached = readCache(lang, id);
  if (cached) { dicts.set(k, cached.dict); bump(); }
  void fetchImpl(`/api/i18n/${lang}/course/${id}?v=${encodeURIComponent(cached?.v ?? '')}`, { signal: AbortSignal.timeout(15000) })
    .then(async (r) => {
      if (r.status === 304 || !r.ok) return;
      const j = (await r.json()) as { v: string; dict: Dict };
      dicts.set(k, j.dict ?? {}); bump();
      try { localStorage.setItem(KEY(lang, id), JSON.stringify(j)); } catch { /* joy yo'q */ }
    })
    .catch(() => undefined);
}

/** Kursning interfeys tilidagi nusxasi (tarjima bo'lmagan matnlar — umumiy lug'atdan, u ham bo'lmasa o'zbekcha). */
export function localize(c: LangCourse): LangCourse {
  const lang = getLang();
  if (lang === 'uz') return c;
  const k = `${lang}:${c.id}`;
  const hit = localized.get(k);
  if (hit && hit.ver === ver) return hit.c;
  const d = dicts.get(k) ?? {};
  const out = localizeCourse(c, (s) => d[s] ?? L(s), (r) => readFor(r, lang, c.id));
  localized.set(k, { ver, c: out });
  return out;
}

/** Lug'at yuklanganda kurs sahifasi qayta chiziladi. */
export const useCourseDictVersion = (): number => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => ver, () => ver);

/** Ingliz tili kursi: dars matni (o'zbekcha manba) interfeys tiliga o'giriladi; tarjima bo'lmasa — o'zbekcha qoladi. */
const GE = 'ge';
export function useGeDict(): number {
  const v = useCourseDictVersion();
  if (getLang() !== 'uz') ensureCourseDict(GE);
  return v;
}
export function T(s: string): string;
export function T(s: string | undefined): string | undefined;
export function T(s: string | undefined): string | undefined {
  if (!s) return s;
  const lang = getLang();
  if (lang === 'uz') return s;
  const d = dicts.get(`${lang}:${GE}`);
  if (!d) return s;
  const n = s.replace(/\s+/g, ' ').trim();
  return d[n] ?? s;
}
