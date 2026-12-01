// Til kursi progressi: kartalar (SRS) va o'tilgan darslar. Bitta kalit — hisobga avtomatik sinxronlanadi (progressMerge.ts).
import { review } from '../lib/srs';
import { emptyProgress } from './session';
import type { LangId, LangProgress, Skill, SkillStats } from './types';

export const COURSE_KEY = 'bandly.course.v1';
type All = Partial<Record<LangId, LangProgress>>;

const readAll = (): All => { try { const j = JSON.parse(localStorage.getItem(COURSE_KEY) ?? '{}') as All; return j && typeof j === 'object' ? j : {}; } catch { return {}; } };
export function loadProgress(lang: LangId): LangProgress {
  const p = readAll()[lang];
  return { srs: p?.srs ?? {}, done: p?.done ?? {}, ...(p?.skills ? { skills: p.skills } : {}) };
}
export function saveProgress(lang: LangId, p: LangProgress): void {
  try { localStorage.setItem(COURSE_KEY, JSON.stringify({ ...readAll(), [lang]: p })); } catch { /* xotira to'la yoki yopiq */ }
}

/** Sessiya natijasini progressga qo'shadi (sof funksiya). `results` — har bir kartaning birinchi urinishdagi natijasi. */
export const SKILLS: Skill[] = ['listen', 'read', 'write', 'speak'];
export const emptySkills = (): SkillStats => ({ listen: { ok: 0, n: 0 }, read: { ok: 0, n: 0 }, write: { ok: 0, n: 0 }, speak: { ok: 0, n: 0 } });
/** Ko'nikma hisobi: so'nggi natijalar muhimroq — yig'indi 60 dan oshsa eskirgani 20% ga kamayadi. */
export function addSkills(cur: SkillStats | undefined, delta: Partial<Record<Skill, { ok: number; n: number }>>): SkillStats {
  const out = emptySkills();
  for (const k of SKILLS) {
    let ok = (cur?.[k]?.ok ?? 0) + (delta[k]?.ok ?? 0), n = (cur?.[k]?.n ?? 0) + (delta[k]?.n ?? 0);
    if (n > 60) { ok *= 0.8; n *= 0.8; }
    out[k] = { ok: Math.round(ok * 10) / 10, n: Math.round(n * 10) / 10 };
  }
  return out;
}
/** Ko'nikma foizi (0–100) yoki hali ma'lumot yo'q bo'lsa null. */
export const skillPct = (s: SkillStats | undefined, k: Skill): number | null => (s && s[k].n >= 3 ? Math.round((100 * s[k].ok) / s[k].n) : null);

export function applyResults(p: LangProgress, lessonId: string, results: { id: string; ok: boolean }[], pct: number, now: number, skills?: Partial<Record<Skill, { ok: number; n: number }>>): LangProgress {
  const srs = { ...p.srs };
  const seen = new Set<string>();
  for (const r of results) { if (seen.has(r.id)) continue; seen.add(r.id); srs[r.id] = review(srs[r.id], r.ok, now); }
  const prev = p.done[lessonId];
  return { srs, done: { ...p.done, [lessonId]: { n: (prev?.n ?? 0) + 1, best: Math.max(prev?.best ?? 0, Math.round(pct)), at: now } }, ...(skills || p.skills ? { skills: addSkills(p.skills, skills ?? {}) } : {}) };
}
/** Tayyor bilganlar uchun: berilgan darslarni "o'tilgan" deb belgilaydi (Hangul tekshiruvi). */
export function markDone(p: LangProgress, lessonIds: string[], pct: number, now: number): LangProgress {
  const done = { ...p.done };
  for (const id of lessonIds) done[id] = { n: done[id]?.n ?? 0, best: Math.max(done[id]?.best ?? 0, Math.round(pct)), at: now };
  return { ...p, done };
}
export { emptyProgress };
