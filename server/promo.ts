import type { DatabaseSync } from 'node:sqlite';
import { randomBytes } from 'node:crypto';
import { ApiError, tx } from './db';
import { grantFree } from './passes';

// Promo kodlar: admin yaratadi (kun, limit, muddat), foydalanuvchi kiritadi → bepul General English (Sellzen ovozisiz, agar admin daqiqa bermasa).
// Instagram/Telegram shartini bajarganlarga egasi kodni qo'lda beradi; har kod bir hisobga bir marta, umumiy limit bilan.
export interface PromoCode { code: string; days: number; voiceMin: number; maxUses: number | null; used: number; expiresAt: number | null; active: boolean; note: string; createdAt: number }
const ALPH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const CODE_RE = /^[A-Z0-9]{4,20}$/;
const norm = (c: unknown): string => String(c ?? '').toUpperCase().replace(/[\s-]/g, '');

const view = (r: Record<string, unknown>): PromoCode => ({ code: String(r.code), days: Number(r.days), voiceMin: Number(r.voice_min), maxUses: r.max_uses === null ? null : Number(r.max_uses), used: Number(r.used), expiresAt: r.expires_at === null ? null : Number(r.expires_at), active: Number(r.active) === 1, note: String(r.note ?? ''), createdAt: Number(r.created_at) });

export function listCodes(db: DatabaseSync): PromoCode[] {
  return (db.prepare('SELECT * FROM promo_codes ORDER BY created_at DESC LIMIT 200').all() as Record<string, unknown>[]).map(view);
}

export function createCode(db: DatabaseSync, b: Record<string, unknown>, now = Date.now()): PromoCode {
  const days = Number(b.days), voiceMin = b.voiceMin === undefined || b.voiceMin === '' ? 0 : Number(b.voiceMin);
  if (!Number.isInteger(days) || days < 1 || days > 365) throw new ApiError(400, 'Kunlar 1–365 oralig‘ida bo‘lsin');
  if (!Number.isInteger(voiceMin) || voiceMin < 0 || voiceMin > 600) throw new ApiError(400, 'Ovozli suhbat 0–600 daqiqa');
  const maxUses = b.maxUses === undefined || b.maxUses === null || b.maxUses === '' ? null : Number(b.maxUses);
  if (maxUses !== null && (!Number.isInteger(maxUses) || maxUses < 1 || maxUses > 10_000_000)) throw new ApiError(400, 'Limit noto‘g‘ri');
  const expiresAt = b.expiresAt === undefined || b.expiresAt === null || b.expiresAt === '' ? null : Number(b.expiresAt);
  if (expiresAt !== null && (!Number.isFinite(expiresAt) || expiresAt <= now)) throw new ApiError(400, 'Muddat kelajakda bo‘lsin');
  let code = norm(b.code);
  if (code) { if (!CODE_RE.test(code)) throw new ApiError(400, 'Kod 4–20 ta lotin harf yoki raqam'); }
  else code = [...randomBytes(8)].map((x) => ALPH[x % ALPH.length]).join('');
  if (db.prepare('SELECT 1 FROM promo_codes WHERE code = ?').get(code)) throw new ApiError(409, 'Bu kod allaqachon bor');
  db.prepare('INSERT INTO promo_codes (code, days, voice_min, max_uses, expires_at, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)').run(code, days, voiceMin, maxUses, expiresAt, String(b.note ?? '').slice(0, 120), now);
  return view(db.prepare('SELECT * FROM promo_codes WHERE code = ?').get(code) as Record<string, unknown>);
}

export function setCodeActive(db: DatabaseSync, code: string, active: boolean): void {
  if (Number(db.prepare('UPDATE promo_codes SET active = ? WHERE code = ?').run(active ? 1 : 0, norm(code)).changes) === 0) throw new ApiError(404, 'Kod topilmadi');
}

/** Foydalanuvchi kodni kiritadi. Noto'g'ri/o'chirilgan/muddati o'tgan — bir xil xabar (kodlarni topib bo'lmasin). */
export function redeemCode(db: DatabaseSync, playerId: number, raw: unknown, now = Date.now()): { days: number; voiceMin: number; until: number } {
  const code = norm(raw);
  if (!CODE_RE.test(code)) throw new ApiError(404, 'Promo kod topilmadi yoki muddati tugagan.');
  return tx(db, () => {
    const r = db.prepare('SELECT * FROM promo_codes WHERE code = ?').get(code) as Record<string, unknown> | undefined;
    const c = r ? view(r) : null;
    if (!c || !c.active || (c.expiresAt !== null && now >= c.expiresAt)) throw new ApiError(404, 'Promo kod topilmadi yoki muddati tugagan.');
    if (db.prepare('SELECT 1 FROM promo_redeems WHERE code = ? AND player_id = ?').get(code, playerId)) throw new ApiError(409, 'Bu promo kod allaqachon ishlatilgan.');
    if (c.maxUses !== null && c.used >= c.maxUses) throw new ApiError(409, 'Promo kod limiti tugadi.');
    db.prepare('INSERT INTO promo_redeems (code, player_id, at) VALUES (?, ?, ?)').run(code, playerId, now);
    db.prepare('UPDATE promo_codes SET used = used + 1 WHERE code = ?').run(code);
    return { days: c.days, voiceMin: c.voiceMin, until: grantFree(db, playerId, c.days, c.voiceMin, 'promo', now) };
  });
}
