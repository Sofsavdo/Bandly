// To'liq imtihon (Listening → Reading → Writing → Speaking) holati qurilmada; natijalar esa SERVER sessiyasiga bog'lanadi.
// Bo'lim sahifalari baholash so'roviga examSessionId qo'shadi — server sessiya, test va bo'lim turini o'zi tekshiradi.
export const FULL_KEY = 'bandly.fullexam.v1';
export interface FullState { startedAt: number; listeningId: string; readingId: string; writingDone: boolean; /** serverdagi sessiya: natija faqat shu sessiyadan yig'iladi */ sessionId?: string }

export const loadFull = (): FullState | null => { try { const j = localStorage.getItem(FULL_KEY); return j ? (JSON.parse(j) as FullState) : null; } catch { return null; } };
export const saveFull = (s: FullState | null): void => { try { if (s) localStorage.setItem(FULL_KEY, JSON.stringify(s)); else localStorage.removeItem(FULL_KEY); } catch { /* saqlash yo'q */ } };

/** Shu bo'lim to'liq imtihonning qismimi: ha bo'lsa — sessiya ID (server baribir tekshiradi). */
export function examSessionFor(kind: 'listening' | 'reading' | 'writing' | 'speaking', testId?: string): string | undefined {
  const s = loadFull();
  if (!s?.sessionId) return undefined;
  if (kind === 'listening' && testId !== s.listeningId) return undefined;
  if (kind === 'reading' && testId !== s.readingId) return undefined;
  return s.sessionId;
}
