// Talaffuzni solishtirish (koreys): o'quvchi aytganini server tanigan matn bilan maqsad matnni bo'g'in va jamo darajasida taqqoslaydi.
// Eslatma: bu "tanish mosligi" — tanish tizimi sizni tushundimi. Aniq akustik baho emas; farq qilgan joyni ko'rsatib, aniq maslahat beradi.
import { TIPS, patchimTip } from '../content/course/ko/speakTips';
import { decompose } from './hangul';

export interface SyllableDiff { t: string; state: 'ok' | 'near' | 'miss' }
export interface SpeakResult { pct: number; ok: boolean; heard: string; diff: SyllableDiff[]; tips: string[] }
export const SPEAK_PASS = 75;

const onlySyllables = (s: string): string[] => [...s.normalize('NFC')].filter((c) => !!decompose(c));
const slots = (ch: string) => { const d = decompose(ch)!; return [d.cho, d.jung, d.jong]; };
/** Ikki bo'g'in orasidagi farq: farq qiluvchi jamo soni / 3 (0 = bir xil, 1 = butunlay boshqa) */
const subCost = (a: string, b: string): number => { const x = slots(a), y = slots(b); return x.reduce((n, v, i) => n + (v === y[i] ? 0 : 1), 0) / 3; };

const tipFor = (a: string, b: string): string | undefined => TIPS[[a, b].sort().join('')] ?? TIPS[[b, a].sort().join('')];

export function compareKo(target: string, heardRaw: string): SpeakResult {
  const T = onlySyllables(target), H = onlySyllables(heardRaw);
  const heard = heardRaw.trim();
  if (!T.length) return { pct: 0, ok: false, heard, diff: [], tips: [] };
  if (!H.length) return { pct: 0, ok: false, heard, diff: T.map((t) => ({ t, state: 'miss' })), tips: [] };
  // Bo'g'in darajasida tekislash (Levenshtein: o'rniga qo'yish narxi jamo farqiga qarab 0..1, qo'shish/tushirish = 1)
  const n = T.length, m = H.length;
  const d: number[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + subCost(T[i - 1]!, H[j - 1]!));
  const diff: SyllableDiff[] = new Array(n); const tips: string[] = [];
  let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && Math.abs(d[i]![j]! - (d[i - 1]![j - 1]! + subCost(T[i - 1]!, H[j - 1]!))) < 1e-9) {
      const c = subCost(T[i - 1]!, H[j - 1]!);
      diff[i - 1] = { t: T[i - 1]!, state: c === 0 ? 'ok' : c < 1 ? 'near' : 'miss' };
      if (c > 0) { const x = slots(T[i - 1]!), y = slots(H[j - 1]!); for (let k = 0; k < 3; k++) if (x[k] !== y[k]) { const tip = tipFor(x[k]!, y[k]!); if (tip && !tips.includes(tip)) tips.push(tip); else if (k === 2 && x[2] && !y[2]) { const t2 = patchimTip(T[i - 1]!, x[2]!); if (!tips.includes(t2)) tips.push(t2); } } }
      i--; j--;
    } else if (i > 0 && Math.abs(d[i]![j]! - (d[i - 1]![j]! + 1)) < 1e-9) { diff[i - 1] = { t: T[i - 1]!, state: 'miss' }; i--; }
    else j--; // ortiqcha eshitilgan bo'g'in
  }
  const pct = Math.max(0, Math.min(100, Math.round(100 * (1 - d[n]![m]! / n))));
  return { pct, ok: pct >= SPEAK_PASS, heard, diff, tips: tips.slice(0, 2) };
}

// ---------------- Lotin va kirill yozuvli tillar (nemis, rus): so'z darajasida solishtirish ----------------
const lev = (a: string, b: string): number => {
  const A = [...a], B = [...b]; let prev = Array.from({ length: B.length + 1 }, (_, j) => j);
  for (let i = 1; i <= A.length; i++) { const cur = [i]; for (let j = 1; j <= B.length; j++) cur[j] = Math.min(prev[j]! + 1, cur[j - 1]! + 1, prev[j - 1]! + (A[i - 1] === B[j - 1] ? 0 : 1)); prev = cur; }
  return prev[B.length]!;
};
/** So'zlar (asl ko'rinishda, ko'rsatish uchun) va solishtirish shakli (normalizeAnswer: urg'u, ё/е, umlaut, katta-kichik harf farqsiz). */
const wordsOf = (s: string, norm: (w: string) => string): { t: string; n: string }[] => s.split(/\s+/).map((t) => ({ t: t.replace(/^[«"„(]+|[.,!?;:»"”)]+$/g, ''), n: norm(t) })).filter((w) => w.n);

/** Maqsad gap va eshitilgan matnni so'zma-so'z tekislaydi: so'z ichidagi harf farqi «near» (yaqin), butunlay boshqa yoki tushib qolgan so'z «miss». */
export function compareWords(target: string, heardRaw: string, norm: (w: string) => string): SpeakResult {
  const T = wordsOf(target, norm), H = wordsOf(heardRaw, norm);
  const heard = heardRaw.trim();
  if (!T.length) return { pct: 0, ok: false, heard, diff: [], tips: [] };
  if (!H.length) return { pct: 0, ok: false, heard, diff: T.map((w) => ({ t: w.t, state: 'miss' })), tips: [] };
  const cost = (a: string, b: string): number => Math.min(1, lev(a, b) / Math.max([...a].length, [...b].length));
  const n = T.length, m = H.length;
  const d: number[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + cost(T[i - 1]!.n, H[j - 1]!.n));
  const diff: SyllableDiff[] = new Array(n);
  let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && Math.abs(d[i]![j]! - (d[i - 1]![j - 1]! + cost(T[i - 1]!.n, H[j - 1]!.n))) < 1e-9) { const c = cost(T[i - 1]!.n, H[j - 1]!.n); diff[i - 1] = { t: T[i - 1]!.t, state: c === 0 ? 'ok' : c <= 0.34 ? 'near' : 'miss' }; i--; j--; }
    else if (i > 0 && Math.abs(d[i]![j]! - (d[i - 1]![j]! + 1)) < 1e-9) { diff[i - 1] = { t: T[i - 1]!.t, state: 'miss' }; i--; }
    else j--;
  }
  // Ball: harf darajasida (bitta harf adashsa butun so'z yo'qolmaydi), ortiqcha so'zlar ham hisobga olinadi
  const a = T.map((w) => w.n).join(' '), b = H.map((w) => w.n).join(' ');
  const pct = Math.max(0, Math.min(100, Math.round(100 * (1 - lev(a, b) / Math.max([...a].length, 1)))));
  return { pct, ok: pct >= SPEAK_PASS, heard, diff, tips: [] };
}
