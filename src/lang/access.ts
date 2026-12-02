// Til kurslarini ochish (egasi qarori, 2026-12-02). Har til ALOHIDA:
//  - «boshlanish» (birinchi LANG_INFO.freeModules modul: alifbo/tovushlar + 1-unit) — shartsiz bepul;
//  - A1 ning qolgani — do'stlar (LANG_INFO.a1Friends) yoki bir martalik to'lov;
//  - A2 va undan yuqori, kasb modullari — do'stlar (LANG_INFO.a2Friends) yoki oylik to'lov;
//  - «Tillar» tarifi, All Access, Premium — hamma tillar shartsiz ochiq (full).
// Qulf faqat LANG_INFO.paywall === 2 bo'lganda ishlaydi (admin: LANG_PAYWALL). 1 — faqat ogohlantirish, 0 — hammasi ochiq.
// O'tilgan darslar har doim ochiq qoladi (qulf yoqilishidan oldin o'qiganlar yo'qotmaydi). Server ham shu qoidani biladi (server/langUnlock.ts).
import { LANG_INFO } from '../config';
import { isDone } from './session';
import type { LangCourse, LangModule, LangProgress } from './types';

export type Tier = 'free' | 'a1' | 'a2';
/** Foydalanuvchining shu tildagi huquqi: full — tarif (hamma tillar), a1/a2 — shu til uchun ochilgan daraja. `true` — full (eski chaqiruvlar uchun). */
export interface LangAccess { full: boolean; a1: boolean; a2: boolean }
export const NO_ACCESS: LangAccess = { full: false, a1: false, a2: false };
const norm = (a: LangAccess | boolean): LangAccess => (typeof a === 'boolean' ? { full: a, a1: a, a2: a } : a);

/** Modul darajasi: kasb moduli va A1 dan yuqori — a2; kursning birinchi `freeModules` ta A1 moduli — free; qolgan A1 — a1. */
export function tierOf(course: LangCourse, mod: LangModule, freeModules: number = LANG_INFO.freeModules): Tier {
  if (mod.optional || (!!mod.level && mod.level !== 'A1')) return 'a2';
  const idx = course.modules.indexOf(mod);
  return idx >= 0 && idx < freeModules ? 'free' : 'a1';
}
/** Eski nom: modul pullikmi (A2+ yoki kasb moduli). */
export const isPaidModule = (mod: LangModule): boolean => !!mod.optional || (!!mod.level && mod.level !== 'A1');

export const moduleOfLesson = (course: LangCourse, lessonId: string): LangModule | undefined => course.modules.find((m) => m.lessons.some((l) => l.id === lessonId));
export const tierOfLesson = (course: LangCourse, lessonId: string, freeModules: number = LANG_INFO.freeModules): Tier => { const m = moduleOfLesson(course, lessonId); return m ? tierOf(course, m, freeModules) : 'free'; };
export const isPaidLesson = (course: LangCourse, lessonId: string): boolean => { const m = moduleOfLesson(course, lessonId); return !!m && isPaidModule(m); };

const tierOpen = (tier: Tier, a: LangAccess): boolean => tier === 'free' || a.full || (tier === 'a1' ? a.a1 : a.a2);

/** Qulflanganmi: qulf yoqilgan (2), darajasi ochilmagan va dars hali o'tilmagan. */
export function isLangLocked(course: LangCourse, lessonId: string, progress: LangProgress, access: LangAccess | boolean, paywall: number = LANG_INFO.paywall, freeModules: number = LANG_INFO.freeModules): boolean {
  if (paywall !== 2) return false;
  if (tierOpen(tierOfLesson(course, lessonId, freeModules), norm(access))) return false;
  return !isDone(progress, lessonId);
}

/** Modul nazorati (unit testi) — modul darajasi bilan birga ochiladi. */
export const isModuleLocked = (course: LangCourse, mod: LangModule, access: LangAccess | boolean, paywall: number = LANG_INFO.paywall, freeModules: number = LANG_INFO.freeModules): boolean =>
  paywall === 2 && !tierOpen(tierOf(course, mod, freeModules), norm(access));

/** Darajadagi darslar soni (qulf kartasi uchun). */
export const tierLessonCount = (course: LangCourse, tier: Tier, freeModules: number = LANG_INFO.freeModules): number => course.modules.filter((m) => tierOf(course, m, freeModules) === tier).reduce((n, m) => n + m.lessons.length, 0);
/** Eski nom: A2+ darslar soni. */
export const paidLessonCount = (course: LangCourse): number => course.modules.filter(isPaidModule).reduce((n, m) => n + m.lessons.length, 0);
