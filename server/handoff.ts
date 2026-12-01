import { randomBytes } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { ApiError, newSession, playerIdOf } from './db';

// «Brauzerga o'tkazish»: Telegram ichki brauzerida kirgan o'quvchi ilovani o'rnatish uchun Chrome/Safari'ni ochganda u yerda
// hisobi bo'lmaydi (xotira alohida). Shuning uchun qisqa muddatli, BIR martalik kod beriladi: yangi brauzer uni almashtirib,
// o'z sessiyasini oladi. Kod xotirada (10 daqiqa), qayta ishga tushganda yo'qoladi — zararsiz.
const TTL_MS = 10 * 60_000;
const MAX = 2000;
const codes = new Map<string, { pid: number; exp: number }>();
const CODE_RE = /^[A-Za-z0-9_-]{22}$/;

export function createHandoff(db: DatabaseSync, token: string | undefined, now = Date.now()): string {
  const pid = playerIdOf(db, token, now);
  if (pid === null) throw new ApiError(401, 'Avval hisobga kiring');
  for (const [k, v] of codes) if (v.exp < now) codes.delete(k);
  if (codes.size >= MAX) throw new ApiError(429, 'Birozdan keyin urinib ko‘ring');
  const code = randomBytes(16).toString('base64url');
  codes.set(code, { pid, exp: now + TTL_MS });
  return code;
}

export function redeemHandoff(db: DatabaseSync, code: unknown, now = Date.now()): { token: string; nickname: string; tg: boolean; photo: string | null } {
  if (typeof code !== 'string' || !CODE_RE.test(code)) throw new ApiError(400, 'Havola yaroqsiz');
  const c = codes.get(code);
  codes.delete(code); // bir martalik: muvaffaqiyatsiz urinishdan keyin ham yoqiladi
  if (!c || c.exp < now) throw new ApiError(410, 'Havola eskirgan — ilovadan qaytadan oching');
  const p = db.prepare('SELECT nickname, tg_id, photo_url FROM players WHERE id = ?').get(c.pid) as { nickname: string; tg_id: number | null; photo_url: string | null } | undefined;
  if (!p) throw new ApiError(404, 'Hisob topilmadi');
  return { token: newSession(db, c.pid, now), nickname: p.nickname, tg: p.tg_id !== null, photo: p.photo_url };
}
