import type { DatabaseSync } from 'node:sqlite';
import { tzDayStart } from './day';

/** Botda o'quvchiga mos xabar uchun qisqa holat: daraja, seriya, bugun mashq qildimi. Telegram'ga ulanmagan bo'lsa — null. */
export interface BotProfile { level: string | null; streak: number; doneToday: boolean }

export function botProfile(db: DatabaseSync, tgId: number, now = Date.now()): BotProfile | null {
  const p = db.prepare('SELECT id, streak FROM players WHERE tg_id = ?').get(tgId) as { id: number; streak: number } | undefined;
  if (!p) return null;
  let level: string | null = null;
  try {
    const r = db.prepare('SELECT data FROM progress WHERE player_id = ?').get(p.id) as { data: string } | undefined;
    const raw = r ? (JSON.parse(r.data) as Record<string, string>)['bandly.profile.v1'] : undefined;
    const l = raw ? (JSON.parse(raw) as { level?: unknown }).level : null;
    level = typeof l === 'string' && /^(A1|A2|B1|B2|C1|C2)$/.test(l) ? l : null;
  } catch { level = null; }
  let doneToday = false;
  try { doneToday = !!db.prepare('SELECT 1 FROM xp_events WHERE player_id = ? AND ts >= ? AND accepted > 0').get(p.id, tzDayStart(now)); } catch { /* jadval hali yaratilmagan: hech kim XP olmagan */ }
  return { level, streak: Math.max(0, Number(p.streak) || 0), doneToday };
}

/** Qaytgan o'quvchi: darajasi bor yoki seriyasi bor (yangi emas). */
export const isReturning = (p: BotProfile | null | undefined): p is BotProfile => !!p && (!!p.level || p.streak > 0);
