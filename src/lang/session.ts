// Kunlik sessiya: darsdagi kartalardan HAR SAFAR yangi mashqlar hosil qiladi (qat'iy savol banki emas — yodlab bo'lmaydi),
// takrorlash (SRS) bilan aralashtiradi va javoblarni deterministik tekshiradi. Sof funksiyalar: tasodifiylik tashqaridan beriladi (testlanadi).
import { isDue } from '../lib/srs';
import { decompose, normalizeKo, readSyllable } from './hangul';
import type { Card, Exercise, LangCourse, LangLesson, LangProgress, PickMode } from './types';

export type Rnd = () => number;
/** Test uchun barqaror tasodifiy son generatori. */
export function seeded(seed: number): Rnd { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function shuffle<T>(xs: readonly T[], rnd: Rnd): T[] { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j]!, a[i]!]; } return a; }

export const PASS_PCT = 60;          // keyingi darsni ochish uchun eng kam aniqlik
export const SESSION_MAX = 24;       // bir sessiyadagi mashqlar (≈ 8–12 daqiqa)

const SYL_PREFIX = 'ko.syl.';
/** Hangul bo'g'ini uchun SRS id (alohida karta emas: faqat takrorlash hisobi uchun). */
export const sylId = (tx: string): string => `${SYL_PREFIX}${tx}`;

const sylCard = (tx: string): Card => ({ id: sylId(tx), tx, read: readSyllable(tx), uz: readSyllable(tx), kind: 'syllable' });

/** Karta turiga qarab: mashq javob variantlari nimadan iborat. */
function answerOf(mode: PickMode, c: Card): string {
  if (mode === 'back') return c.tx;
  if (mode === 'hear') return c.kind === 'letter' || c.kind === 'syllable' ? c.tx : c.uz;
  if (mode === 'see') return c.kind === 'letter' || c.kind === 'syllable' ? c.read : c.uz;
  return c.read; // read
}
const promptOf = (mode: PickMode, c: Card): string => (mode === 'hear' ? '' : mode === 'back' ? c.uz : c.tx);

function distractors(card: Card, mode: PickMode, pool: Card[], rnd: Rnd, n: number): string[] {
  const correct = answerOf(mode, card);
  const seen = new Set<string>([correct]);
  const sameKind = shuffle(pool.filter((p) => p.id !== card.id && p.kind === card.kind), rnd);
  const rest = shuffle(pool.filter((p) => p.id !== card.id && p.kind !== card.kind), rnd);
  // Bo'g'in o'qishda eng foydali chalg'ituvchi: bir xil undosh yoki bir xil unlili bo'g'inlar
  const near = card.kind === 'syllable' ? shuffle(pool.filter((p) => { const a = decompose(card.tx), b = decompose(p.tx); return p.id !== card.id && !!a && !!b && (a.cho === b.cho || a.jung === b.jung); }), rnd) : [];
  const out: string[] = [];
  for (const p of [...near, ...sameKind, ...rest]) { const v = answerOf(mode, p); if (!seen.has(v) && v) { seen.add(v); out.push(v); if (out.length >= n) break; } }
  return out;
}

export function makePick(card: Card, mode: PickMode, pool: Card[], rnd: Rnd): Exercise | null {
  const wrong = distractors(card, mode, pool, rnd, 3);
  if (wrong.length < 1) return null;
  const correct = answerOf(mode, card);
  const options = shuffle([correct, ...wrong], rnd);
  return { kind: 'pick', mode, cardId: card.id, prompt: promptOf(mode, card), say: card.say ?? card.tx, options, answer: options.indexOf(correct) };
}

const MODES: Record<Card['kind'], PickMode[]> = {
  letter: ['hear', 'see'], syllable: ['read', 'hear'], word: ['see', 'hear', 'back', 'read'], phrase: ['hear', 'back'],
};
const isHangulOnly = (s: string): boolean => [...s.replace(/\s/g, '')].every((c) => !!decompose(c));

export interface BuildOptions { course: LangCourse; lesson: LangLesson; progress: LangProgress; now: number; rnd: Rnd; max?: number; /** Gapirish mashqlari (hisob + mikrofon + server tanishi kerak) */ speak?: boolean }

/** Darsga mos mashqlar ketma-ketligi: o'rgatish (yangi kartalar) → aralash mashq + takrorlash → juftlash → ishlab chiqarish (yozish/gap tuzish). */
export function buildSession({ course, lesson, progress, now, rnd, max = SESSION_MAX, speak = false }: BuildOptions): Exercise[] {
  const srs = progress.srs;
  const allLessons = course.modules.flatMap((m) => m.lessons);
  const idx = allLessons.findIndex((l) => l.id === lesson.id);
  const earlier = allLessons.slice(0, Math.max(0, idx));
  const pool: Card[] = [...allLessons.slice(0, idx + 1).flatMap((l) => l.cards), ...(lesson.syllables ?? []).map(sylCard)];
  const own = lesson.cards;
  const unseen = own.filter((c) => !srs[c.id]);

  // 1) O'rgatish: yangi kartalar 3 tadan: ko'rsatish → darhol eslash
  const teach: Exercise[] = [];
  for (let i = 0; i < Math.min(unseen.length, 6); i += 3) {
    const g = unseen.slice(i, i + 3);
    for (const c of g) teach.push({ kind: 'learn', card: c });
    for (const c of shuffle(g, rnd)) { const p = makePick(c, c.kind === 'letter' ? 'hear' : 'see', pool, rnd); if (p) teach.push(p); }
  }

  // 2) Aralash mashq: har kartaga 2 xil turdagi savol
  const mid: Exercise[] = [];
  for (const c of own) {
    const modes = shuffle(MODES[c.kind], rnd).slice(0, 2);
    for (const m of modes) { const p = makePick(c, m, pool, rnd); if (p) mid.push(p); }
  }
  // Hangul bo'g'inlari: o'qish (asosiy ko'nikma) va eshitib tanish
  const syls = shuffle(lesson.syllables ?? [], rnd);
  for (const s of syls.slice(0, 6)) { const p = makePick(sylCard(s), 'read', pool, rnd); if (p) mid.push(p); }
  for (const s of syls.slice(6, 9)) { const p = makePick(sylCard(s), 'hear', pool, rnd); if (p) mid.push(p); }

  // 3) Takrorlash: oldingi darslardagi muddati kelgan kartalar (kuniga bir necha dona)
  const dueOld = earlier.flatMap((l) => l.cards).filter((c) => srs[c.id] && isDue(srs[c.id], now)).sort((a, b) => srs[a.id]!.box - srs[b.id]!.box).slice(0, 4);
  const reviews: Exercise[] = [];
  for (const c of dueOld) { const p = makePick(c, shuffle(MODES[c.kind], rnd)[0]!, pool, rnd); if (p) reviews.push(p); }

  // Aralashtirish: bir xil karta ketma-ket kelmasin
  const mixed: Exercise[] = [];
  let bag = shuffle(mid, rnd);
  while (bag.length) {
    const last = mixed[mixed.length - 1];
    const i = bag.findIndex((e) => !(last && last.kind === 'pick' && e.kind === 'pick' && last.cardId === e.cardId));
    const k = i < 0 ? 0 : i;
    mixed.push(bag[k]!); bag = bag.filter((_, j) => j !== k);
  }

  // 4) Juftlash va ishlab chiqarish
  const tail: Exercise[] = [];
  const matchable = shuffle(own.filter((c) => c.kind !== 'phrase'), rnd).slice(0, 4);
  if (matchable.length >= 3) tail.push({ kind: 'match', pairs: matchable.map((c) => ({ id: c.id, a: c.tx, b: c.kind === 'letter' ? c.read : c.uz, say: c.say ?? c.tx })) });
  for (const s of shuffle(lesson.sentences ?? [], rnd).slice(0, 2)) {
    const extra = shuffle(pool.filter((c) => c.kind === 'word' && !s.parts.includes(c.tx)), rnd).slice(0, 1).map((c) => c.tx);
    tail.push({ kind: 'build', id: s.id, promptUz: s.uz, tiles: shuffle([...s.parts, ...extra], rnd), answer: s.tx, say: s.say ?? s.tx });
  }
  if (lesson.typing) {
    for (const c of shuffle(own.filter((x) => x.kind === 'word' && isHangulOnly(x.tx) && [...x.tx].length <= 5), rnd).slice(0, 2)) {
      tail.push({ kind: 'type', cardId: c.id, promptUz: c.uz, answer: c.tx, say: c.say ?? c.tx });
    }
  }

  // Gapirish: so'z/ibora kartalaridan 2 tasi (eshitib takrorlash). Faqat mikrofon va tanish bor bo'lsa
  if (speak) {
    for (const c of shuffle(own.filter((x) => (x.kind === 'word' || x.kind === 'phrase') && [...x.tx.replace(/\s/g, '')].length >= 2), rnd).slice(0, 2)) tail.push({ kind: 'speak', cardId: c.id, tx: c.tx, read: c.read, uz: c.uz, say: c.say ?? c.tx });
  }

  // Hajm: o'rgatish va ishlab chiqarish saqlanadi, o'rtadagi aralash mashq qisqartiriladi
  // Takrorlash mashqlari qisqartirishda tushib qolmaydi: o'rtadagi aralash mashqlar orasiga teng taqsimlab qo'yiladi
  const room = Math.max(4, max - teach.length - tail.length - reviews.length);
  const core = mixed.slice(0, room);
  const step = Math.max(1, Math.floor(core.length / (reviews.length + 1)));
  reviews.forEach((r, k) => core.splice(Math.min(core.length, (k + 1) * step + k), 0, r));
  return [...teach, ...core, ...tail];
}

// ---------------- Tekshirish ----------------
export type Answer = { pick: number } | { tiles: string[] } | { text: string } | { matched: number; mistakes: number };

export function grade(ex: Exercise, a: Answer): boolean {
  switch (ex.kind) {
    case 'learn': return true;
    case 'pick': return 'pick' in a && a.pick === ex.answer;
    case 'build': return 'tiles' in a && normalizeKo(a.tiles.join('')) === normalizeKo(ex.answer);
    case 'type': return 'text' in a && normalizeKo(a.text) === normalizeKo(ex.answer);
    case 'match': return 'matched' in a && a.matched === ex.pairs.length && a.mistakes === 0;
    case 'speak': return false; // tekshiruv interfeysda (compareKo): serverdan matn kelgandan keyin
  }
}

/** Qaysi SRS kartalariga ta'sir qiladi (to'g'ri/noto'g'ri). */
export function cardIdsOf(ex: Exercise): string[] {
  switch (ex.kind) {
    case 'pick': case 'type': return [ex.cardId];
    case 'match': return ex.pairs.map((p) => p.id);
    default: return [];
  }
}

// ---------------- Progress / ochilish ----------------
export const emptyProgress = (): LangProgress => ({ srs: {}, done: {} });

export function isDone(p: LangProgress, lessonId: string): boolean { return (p.done[lessonId]?.best ?? -1) >= PASS_PCT; }
/** Dars ochiqmi: birinchisi doim, qolganlari oldingi dars o'tilgach (yoki Hangul tekshiruvi orqali). */
export function isUnlocked(course: LangCourse, p: LangProgress, lessonId: string): boolean {
  const all = course.modules.flatMap((m) => m.lessons);
  const i = all.findIndex((l) => l.id === lessonId);
  return i <= 0 || isDone(p, all[i - 1]!.id);
}
export function nextLesson(course: LangCourse, p: LangProgress): LangLesson | null {
  return course.modules.flatMap((m) => m.lessons).find((l) => !isDone(p, l.id)) ?? null;
}

/** Hangul tekshiruvi (bilganlar uchun): barcha Hangul darslaridagi bo'g'inlar va so'zlardan 16 ta o'qish savoli. 85% va yuqori — Hangul o'tilgan. */
export function hangulCheck(course: LangCourse, rnd: Rnd, count = 16): Exercise[] {
  const hangul = course.modules[0]!.lessons;
  const syls = [...new Set(hangul.flatMap((l) => l.syllables ?? []))];
  const words = hangul.flatMap((l) => l.cards).filter((c) => c.kind === 'word');
  const pool: Card[] = [...syls.map(sylCard), ...words];
  const out: Exercise[] = [];
  const pickSyl = shuffle(syls, rnd).slice(0, Math.ceil(count * 0.65));
  const pickWords = shuffle(words, rnd).slice(0, count - pickSyl.length);
  for (const t of shuffle([...pickSyl.map(sylCard), ...pickWords], rnd)) { const e = makePick(t, 'read', pool, rnd); if (e) out.push(e); }
  return out;
}
