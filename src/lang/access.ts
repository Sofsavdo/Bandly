// «Tillar» tarifi: A1 hammaga bepul; A2 va undan yuqori darslar, kasb modullari va ularning nazoratlari — «Tillar» obunasi bilan (yoki All Access / Premium).
// Qulf faqat LANG_INFO.paywall === 2 bo'lganda ishlaydi (admin: LANG_PAYWALL). 1 — faqat ogohlantirish, 0 — hammasi ochiq.
import { LANG_INFO } from '../config';
import { isDone } from './session';
import type { LangCourse, LangModule, LangProgress } from './types';

/** Modul pullikmi: A1 dan yuqori daraja yoki kasb moduli. Daraja ko'rsatilmagan modul bepul hisoblanadi. */
export const isPaidModule = (mod: LangModule): boolean => !!mod.optional || (!!mod.level && mod.level !== 'A1');

export const moduleOfLesson = (course: LangCourse, lessonId: string): LangModule | undefined => course.modules.find((m) => m.lessons.some((l) => l.id === lessonId));

export const isPaidLesson = (course: LangCourse, lessonId: string): boolean => { const m = moduleOfLesson(course, lessonId); return !!m && isPaidModule(m); };

/** Qulflanganmi: to'lov yoqilgan (2), foydalanuvchida «Tillar» huquqi yo'q, dars pullik va hali o'tilmagan.
 *  O'tilgan darslar takrorlash uchun ochiq qoladi — to'lov yoqilishidan oldin o'qiganlar yo'qotmaydi. */
export function isLangLocked(course: LangCourse, lessonId: string, progress: LangProgress, hasAccess: boolean, paywall: number = LANG_INFO.paywall): boolean {
  if (paywall !== 2 || hasAccess) return false;
  if (!isPaidLesson(course, lessonId)) return false;
  return !isDone(progress, lessonId);
}

/** Modul nazorati (unit testi) pullik modulda ham pullik. */
export const isModuleLocked = (mod: LangModule, hasAccess: boolean, paywall: number = LANG_INFO.paywall): boolean => paywall === 2 && !hasAccess && isPaidModule(mod);

/** Kurs bo'yicha nechta pullik dars bor (paywall kartasi uchun). */
export const paidLessonCount = (course: LangCourse): number => course.modules.filter(isPaidModule).reduce((n, m) => n + m.lessons.length, 0);
