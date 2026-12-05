// Til ochish holati (serverdan: /api/lang/status): do'stlar, ochilgan darajalar, shaxsiy taklif kodi. Qurilmada keshlanadi (tezkor ko'rsatish uchun),
// lekin haqiqat — server (to'lov va do'stlar u yerda hisoblanadi).
import { useCallback, useEffect, useState } from 'react';
import { getAccount } from '../lib/account';
import type { LangId } from './types';

export interface UnlockStatus {
  friends: number; spent: number; available: number; invited: number; pending: number;
  costs: { a1: number; a2: number }; prices: { a1: number; a2: number };
  unlocks: Record<string, { a1: number | null | false; a2: number | null | false }>;
  full: boolean; code: string; bot: string | null;
}
const KEY = 'bandly.langunlock.v1';
const EVT = 'sellzen:langunlock';

export const readCached = (): UnlockStatus | null => { try { return JSON.parse(localStorage.getItem(KEY) ?? 'null') as UnlockStatus | null; } catch { return null; } };
const save = (s: UnlockStatus): void => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* xotira yopiq */ } window.dispatchEvent(new Event(EVT)); };

let inflight: Promise<UnlockStatus | null> | null = null;
/** Bir vaqtdagi so'rovlar bitta bo'ladi: kurs xaritasida har bir modul qatori useUnlock chaqiradi (~70 ta), serverga esa bitta so'rov ketadi. */
export function fetchUnlock(): Promise<UnlockStatus | null> {
  const a = getAccount();
  if (!a) return Promise.resolve(null);
  if (inflight) return inflight;
  inflight = (async () => {
    try {
      const r = await fetch('/api/lang/status', { headers: { 'x-token': a.token } });
      if (!r.ok) return readCached();
      const s = (await r.json()) as UnlockStatus; save(s); return s;
    } catch { return readCached(); } finally { inflight = null; }
  })();
  return inflight;
}

/** Do'stlar evaziga ochish. Xato bo'lsa — server matni (masalan «Yana 1 ta faol do'st kerak»). */
export async function unlockWithFriends(lang: LangId, level: 'a1' | 'a2'): Promise<UnlockStatus> {
  const a = getAccount();
  if (!a) throw new Error('account');
  const r = await fetch('/api/lang/unlock', { method: 'POST', headers: { 'x-token': a.token, 'content-type': 'application/json' }, body: JSON.stringify({ lang, level }) });
  const j = (await r.json().catch(() => ({}))) as UnlockStatus & { error?: string };
  if (!r.ok) throw new Error(j.error ?? 'error');
  const s = { ...readCached(), ...j } as UnlockStatus; save(s); return s;
}

/** Holat (kesh + serverdan yangilash). poll — qulf ekranida har 8 soniyada (do'st faol bo'lishi yoki to'lov tushishini darhol ko'rsatish uchun). */
export function useUnlock(poll = false): { s: UnlockStatus | null; refresh: () => Promise<void> } {
  const [s, setS] = useState<UnlockStatus | null>(() => (getAccount() ? readCached() : null));
  const refresh = useCallback(async () => { const v = await fetchUnlock(); if (v) setS(v); }, []);
  useEffect(() => {
    const on = () => setS(readCached());
    window.addEventListener(EVT, on);
    void refresh();
    const t = poll ? setInterval(() => { if (document.visibilityState === 'visible') void refresh(); }, 8000) : null;
    const vis = () => { if (document.visibilityState === 'visible') void refresh(); };
    document.addEventListener('visibilitychange', vis);
    return () => { window.removeEventListener(EVT, on); if (t) clearInterval(t); document.removeEventListener('visibilitychange', vis); };
  }, [poll, refresh]);
  return { s, refresh };
}

export const isOpen = (s: UnlockStatus | null, lang: LangId, level: 'a1' | 'a2'): boolean => !!s && s.unlocks[lang]?.[level] !== false && s.unlocks[lang]?.[level] !== undefined;

/** Do'st uchun havola: to'g'ridan-to'g'ri shu til kursiga (sayt). Telegram bot bo'lsa ham sayt havolasi — kurs sahifasi aniq ochiladi. */
export const inviteLink = (code: string, lang: LangId): string => location.origin + '/?ref=' + code + '#/til/' + lang;
