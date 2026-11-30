import type { DatabaseSync } from 'node:sqlite';
import { ApiError } from './db';
import { settingValue } from './settings';

// Kun pass / Hafta pass (aksiya): qisqa muddatli ruxsat — General English bo'limlari (grammar, mocks) + CHEKLANGAN ovozli suhbat daqiqasi.
// Narx va daqiqa admin panelda (PASS_*); narx 0 = o'chiq. Ovoz daqiqasi cheklangani uchun xarajat narxdan oshmaydi.
export type PassKind = 'day' | 'week';
export const PASS_TRACK: Record<PassKind, string> = { day: 'pass_day', week: 'pass_week' };
export const PASS_DAYS: Record<PassKind, number> = { day: 1, week: 7 };
const DAY = 86_400_000;

export const isPassTrack = (t: string): boolean => t === 'pass_day' || t === 'pass_week';
export const passKindOf = (t: string): PassKind | null => (t === 'pass_day' ? 'day' : t === 'pass_week' ? 'week' : null);

export function passInfo(kind: PassKind, env: NodeJS.ProcessEnv = process.env): { price: number; voiceMin: number; days: number } {
  const K = kind.toUpperCase();
  return { price: settingValue(`PASS_${K}_PRICE`, env), voiceMin: settingValue(`PASS_${K}_VOICE_MIN`, env), days: PASS_DAYS[kind] };
}
/** Faqat yoqilgan (narxi > 0) passlar. */
export function activePasses(env: NodeJS.ProcessEnv = process.env): { kind: PassKind; price: number; voiceMin: number; days: number }[] {
  return (['day', 'week'] as PassKind[]).map((kind) => ({ kind, ...passInfo(kind, env) })).filter((p) => p.price > 0);
}

export function ensurePassTable(db: DatabaseSync): void {
  db.exec('CREATE TABLE IF NOT EXISTS pass_promo (id INTEGER PRIMARY KEY CHECK (id = 1), starts_at INTEGER, ends_at INTEGER)');
  db.exec('CREATE TABLE IF NOT EXISTS passes (id INTEGER PRIMARY KEY AUTOINCREMENT, player_id INTEGER NOT NULL, kind TEXT NOT NULL, starts_at INTEGER NOT NULL, until INTEGER NOT NULL, voice_sec REAL NOT NULL, used_sec REAL NOT NULL DEFAULT 0, payment_id TEXT UNIQUE)');
  db.exec('CREATE INDEX IF NOT EXISTS passes_player ON passes (player_id, until)');
}

/** To'lov yetkazilganda chaqiriladi (payments.applyResult tranzaksiyasi ichida). Voice daqiqasi to'lov paytidagi sozlamadan. */
export function grantPass(db: DatabaseSync, playerId: number, kind: PassKind, paymentId: string, now: number, env: NodeJS.ProcessEnv = process.env): void {
  const info = passInfo(kind, env);
  const last = (db.prepare('SELECT MAX(until) AS u FROM passes WHERE player_id = ?').get(playerId) as { u: number | null }).u ?? 0;
  const start = Math.max(now, last);
  db.prepare('INSERT OR IGNORE INTO passes (player_id, kind, starts_at, until, voice_sec, payment_id) VALUES (?, ?, ?, ?, ?, ?)').run(playerId, kind, start, start + info.days * DAY, info.voiceMin * 60, paymentId);
}

export function activePassRows(db: DatabaseSync, playerId: number, now: number): { id: number; until: number; voice_sec: number; used_sec: number }[] {
  return db.prepare('SELECT id, until, voice_sec, used_sec FROM passes WHERE player_id = ? AND until > ? AND starts_at <= ? ORDER BY until').all(playerId, now, now) as { id: number; until: number; voice_sec: number; used_sec: number }[];
}
export const hasActivePass = (db: DatabaseSync, playerId: number, now: number): boolean => !!db.prepare('SELECT 1 FROM passes WHERE player_id = ? AND until > ? LIMIT 1').get(playerId, now);

/** Oylik (30+ kun) to'langan obuna hozir amalda bo'lsa. */
export function hasMonthlySub(db: DatabaseSync, playerId: number, now: number): boolean {
  return !!db.prepare("SELECT 1 FROM payments WHERE player_id = ? AND status = 'success' AND days >= 30 AND paid_at IS NOT NULL AND paid_at + days * 86400000 > ? LIMIT 1").get(playerId, now);
}
/** Faqat pass bor (oylik obuna yo'q): ovozli daqiqa passniki. */
export const isPassOnly = (db: DatabaseSync, playerId: number, now: number): boolean => hasActivePass(db, playerId, now) && !hasMonthlySub(db, playerId, now);

export function passVoice(db: DatabaseSync, playerId: number, now: number): { total: number; left: number } {
  const rows = activePassRows(db, playerId, now);
  return { total: rows.reduce((s, r) => s + r.voice_sec, 0), left: rows.reduce((s, r) => s + Math.max(0, r.voice_sec - r.used_sec), 0) };
}
/** Sarflangan soniyalarni eng erta tugaydigan passga yozadi (ortig'i keyingisiga o'tadi). */
export function spendPass(db: DatabaseSync, playerId: number, seconds: number, now: number): void {
  let rest = seconds;
  for (const r of activePassRows(db, playerId, now)) {
    if (rest <= 0) break;
    const take = Math.min(rest, Math.max(0, r.voice_sec - r.used_sec));
    if (take > 0) { db.prepare('UPDATE passes SET used_sec = used_sec + ? WHERE id = ?').run(take, r.id); rest -= take; }
  }
}

// ---- Aksiya oynasi (admin): bo'sh = doim yoqiq; faqat tugash sanasi ham bo'lishi mumkin ----
export interface PromoWindow { startsAt: number | null; endsAt: number | null }
export function getPromo(db: DatabaseSync): PromoWindow {
  const r = db.prepare('SELECT starts_at AS s, ends_at AS e FROM pass_promo WHERE id = 1').get() as { s: number | null; e: number | null } | undefined;
  return { startsAt: r?.s ?? null, endsAt: r?.e ?? null };
}
export function setPromo(db: DatabaseSync, startsAt: unknown, endsAt: unknown): PromoWindow {
  const num = (v: unknown): number | null => (v === null || v === undefined || v === '' ? null : Number.isFinite(Number(v)) && Number(v) > 0 ? Math.floor(Number(v)) : NaN);
  const s = num(startsAt), e = num(endsAt);
  if ((s !== null && Number.isNaN(s)) || (e !== null && Number.isNaN(e))) throw new ApiError(400, 'Sana noto‘g‘ri');
  if (s !== null && e !== null && e <= s) throw new ApiError(400, 'Tugash sanasi boshlanishdan keyin bo‘lsin');
  db.prepare('INSERT INTO pass_promo (id, starts_at, ends_at) VALUES (1, ?, ?) ON CONFLICT(id) DO UPDATE SET starts_at = excluded.starts_at, ends_at = excluded.ends_at').run(s, e);
  return getPromo(db);
}
/** Aksiya hozir yoqiqmi (oyna sozlanmagan bo'lsa — har doim). */
export function promoOpen(db: DatabaseSync, now: number): boolean {
  const w = getPromo(db);
  return (w.startsAt === null || now >= w.startsAt) && (w.endsAt === null || now < w.endsAt);
}
