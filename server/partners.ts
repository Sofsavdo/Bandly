// Hamkorlik (blogerlar, o'qituvchilar, faol o'quvchilar): ommaviy ariza va ochiq shartlar.
// Egasi (2026-11-26): "hamkorlik uchun deb qo'yishimiz yaxshimi? blogerlar, blog yurituvchi o'quvchilar bo'lishi mumkin".
// Mukofot: video uchun to'lov shartlari (egasi 2026-11-26 belgilagan, admin tahrirlaydi — videoPay.ts) va admin yoqqan hamkor qoidalari ko'rsatiladi.
// Ariza adminga tushadi, u hamkor rolini beradi.
import type { DatabaseSync } from 'node:sqlite';
import { ApiError, tx } from './db';
import { audit } from './certificates';
import { selfSetProfile } from './creatorOps';
import { listRules } from './creatorLedger';
import { refCodeOf, refPlanDays, refXp } from './referral';
import { videoTerms, type VideoTerms } from './videoPay';
import { bindElchi, elchiByCode, elchiNickOfApp, ensureElchiTables } from './elchi';

// elchi — video qilmaydi, blogerlarni olib keladi (elchi.ts)
export const PARTNER_KINDS = ['blogger', 'teacher', 'learner', 'elchi'] as const;
/** Egasi (2026-11-26): video qiladigan hamkor (bloger, o'quvchi-bloger) — kamida 1 000 obunachi. */
export const MIN_AUDIENCE_KINDS = ['blogger', 'learner'];
export const AUDIENCES = ['<1k', '1k-10k', '10k-100k', '100k+'] as const;
export const APP_STATUSES = ['new', 'contacted', 'approved', 'rejected'] as const;
export type AppStatus = (typeof APP_STATUSES)[number];

export function ensurePartnersTable(db: DatabaseSync): void {
  ensureElchiTables(db); // elchi orqali kelgan arizalar (elchi.ts)
  db.exec(`CREATE TABLE IF NOT EXISTS partner_applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, name TEXT NOT NULL, link TEXT NOT NULL, audience TEXT NOT NULL,
    contact TEXT NOT NULL, note TEXT, player_id INTEGER, status TEXT NOT NULL DEFAULT 'new', admin_note TEXT,
    created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`);
}

const clean = (v: unknown, n: number): string => (typeof v === 'string' ? v.replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n) : '');

/** Ijtimoiy tarmoq havolasi: http(s) manzil yoki @username (Telegram/Instagram). */
export function normLink(v: unknown): string | null {
  const s = clean(v, 200);
  if (/^@[A-Za-z0-9_.]{3,40}$/.test(s)) return s;
  try { const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`); return /\./.test(u.hostname) && u.hostname.length <= 100 ? u.toString().slice(0, 200) : null; } catch { return null; }
}
/** Aloqa: Telegram @username yoki telefon (+998…). */
export function normContact(v: unknown): string | null {
  const s = clean(v, 60);
  if (/^@[A-Za-z0-9_]{4,32}$/.test(s)) return s;
  const d = s.replace(/[^\d+]/g, '');
  return /^\+?\d{9,15}$/.test(d) ? d : null;
}

const recent = new Map<string, number[]>();
/** Bir manzildan soatiga 5 tadan ko'p ariza qabul qilinmaydi (spam). */
function allowIp(ip: string, now: number): boolean {
  const a = (recent.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (a.length >= 5) return false;
  a.push(now); recent.set(ip, a); return true;
}

export function submitApplication(db: DatabaseSync, b: Record<string, unknown>, o: { ip: string; playerId?: number | null; fp?: string | null }, now = Date.now()): { id: number; duplicate: boolean; elchi: boolean } {
  if (b.consent !== true) throw new ApiError(400, 'Ma’lumotlaringizni ko‘rib chiqishimizga rozilik bering');
  const kind = PARTNER_KINDS.includes(b.kind as never) ? (b.kind as string) : null;
  if (!kind) throw new ApiError(400, 'Kim ekaningizni tanlang');
  const name = clean(b.name, 60); if (name.length < 2) throw new ApiError(400, 'Ismingizni yozing');
  const link = normLink(b.link); if (!link) throw new ApiError(400, 'Sahifangiz havolasini yozing (masalan, instagram.com/… yoki @kanal)');
  const audience = kind === 'elchi' ? (AUDIENCES.includes(b.audience as never) ? (b.audience as string) : '-') : AUDIENCES.includes(b.audience as never) ? (b.audience as string) : null;
  if (!audience) throw new ApiError(400, 'Auditoriya hajmini tanlang');
  if (MIN_AUDIENCE_KINDS.includes(kind) && audience === '<1k') throw new ApiError(400, 'Video uchun hamkorlikka kamida 1 000 obunachi kerak. Video qilmasangiz — elchi bo‘lib blogerlarni olib keling.');
  // Elchi havolasi orqali kelgan bo'lsa — bog'lash uchun hisob kerak (aks holda bloger kimligi noma'lum)
  const elchiId = kind !== 'elchi' && b.elchi !== undefined && b.elchi !== null && b.elchi !== '' ? elchiByCode(db, b.elchi) : null;
  if (elchiId !== null && !o.playerId) throw new ApiError(401, 'Elchi havolasi bilan ariza yuborish uchun avval hisobingizga kiring');
  const contact = normContact(b.contact); if (!contact) throw new ApiError(400, 'Telegram (@username) yoki telefon raqamingizni yozing');
  const note = clean(b.note, 500) || null;
  // Bir xil aloqa bilan ochiq ariza bo'lsa — yangisi yaratilmaydi (takroriy bosish)
  const dup = db.prepare("SELECT id, player_id, audience, kind FROM partner_applications WHERE contact = ? AND status IN ('new', 'contacted')").get(contact) as { id: number; player_id: number | null; audience: string; kind: string } | undefined;
  // Takroriy ariza: elchiga faqat o'sha o'quvchining o'z arizasi, saqlangan auditoriyasi va turi bilan bog'lanadi (boshqa birovning aloqasi bilan emas)
  if (dup) return { id: dup.id, duplicate: true, elchi: elchiId !== null && dup.player_id === o.playerId && dup.kind !== 'elchi' && bindElchi(db, elchiId, o.playerId!, dup.id, dup.audience, o.fp ?? null, now) };
  if (!allowIp(o.ip, now)) throw new ApiError(429, 'Juda ko‘p ariza — birozdan keyin urinib ko‘ring');
  const r = db.prepare('INSERT INTO partner_applications (kind, name, link, audience, contact, note, player_id, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .run(kind, name, link, audience, contact, note, o.playerId ?? null, 'new', now, now);
  const id = Number(r.lastInsertRowid);
  return { id, duplicate: false, elchi: elchiId !== null && bindElchi(db, elchiId, o.playerId!, id, audience, o.fp ?? null, now) };
}

export interface PartnerApp { elchi: string | null; id: number; kind: string; name: string; link: string; audience: string; contact: string; note: string | null; playerId: number | null; nickname: string | null; status: AppStatus; adminNote: string | null; createdAt: number }
export function listApplications(db: DatabaseSync, status?: string | null): PartnerApp[] {
  const st = status && APP_STATUSES.includes(status as AppStatus) ? status : null;
  const rows = db.prepare(`SELECT a.*, p.nickname FROM partner_applications a LEFT JOIN players p ON p.id = a.player_id ${st ? 'WHERE a.status = ?' : ''} ORDER BY a.id DESC LIMIT 300`).all(...(st ? [st] : [])) as Record<string, unknown>[];
  return rows.map((r) => ({ elchi: elchiNickOfApp(db, Number(r.id)), id: Number(r.id), kind: String(r.kind), name: String(r.name), link: String(r.link), audience: String(r.audience), contact: String(r.contact), note: (r.note as string) ?? null, playerId: r.player_id === null ? null : Number(r.player_id), nickname: (r.nickname as string) ?? null, status: r.status as AppStatus, adminNote: (r.admin_note as string) ?? null, createdAt: Number(r.created_at) }));
}
export function setApplicationStatus(db: DatabaseSync, id: number, status: unknown, adminNote: unknown, now = Date.now()): void {
  if (!APP_STATUSES.includes(status as AppStatus)) throw new ApiError(400, 'Holat noto‘g‘ri');
  const r = db.prepare('UPDATE partner_applications SET status = ?, admin_note = ?, updated_at = ? WHERE id = ?').run(status as string, clean(adminNote, 300) || null, now, id);
  if (!r.changes) throw new ApiError(404, 'Ariza topilmadi');
}

/** Ochiq shartlar (sahifada ko'rsatiladi): video uchun to'lov (egasi belgilagan, admin tahrirlaydi), yoqilgan hamkor qoidalari + do'st taklif mukofoti. Summalar so'mda. */
/** elchiOk — so'rovdagi elchi kodi haqiqiy (sahifa mehmondan kirishni faqat haqiqiy kod uchun so'raydi) */
export interface PublicTerms { elchiOk?: boolean; rules: { kind: string; pct: number | null; som: number | null; holdDays: number }[]; invite: { xp: number; days: number }; video: Omit<VideoTerms, 'updatedAt' | 'enabled' | 'elchiSom' | 'elchiTiers'> | null; elchi: { som: number; tiers: { min: number; som: number }[]; payDays: number } | null }
export function publicTerms(db: DatabaseSync, now = Date.now(), env: NodeJS.ProcessEnv = process.env): PublicTerms {
  const rules = listRules(db)
    .filter((r) => r.enabled && r.approvedAt !== null && r.campaignId === null && (r.startsAt === null || r.startsAt <= now) && (r.endsAt === null || r.endsAt > now))
    .map((r) => ({ kind: r.kind, pct: r.kind === 'paid_pct' ? r.pct : null, som: r.kind === 'paid_pct' || r.amountMinor === null ? null : Math.round(r.amountMinor / 100), holdDays: r.holdDays }));
  const v = videoTerms(db);
  return { rules, invite: { xp: refXp(env), days: refPlanDays(env) }, video: v.enabled ? { baseSom: v.baseSom, windowDays: v.windowDays, payDays: v.payDays, viewTiers: v.viewTiers, learnerTiers: v.learnerTiers, instagram: v.instagram } : null, elchi: v.enabled && v.elchiSom > 0 ? { som: v.elchiSom, tiers: v.elchiTiers, payDays: v.payDays } : null };
}

// ---------------- Tasdiqsiz boshlash (egasi, 2026-11-28) ----------------
// "Hamma bloger yoki elchi bo'lishi, do'stini taklif qilishi mumkin" — ariza va admin roli kerak emas: kirgan har bir foydalanuvchi bir bosishda
// hamkor bo'ladi (rol creator, shaxsiy havola). Tekshiruv KEYIN — daromadni tasdiqlash paytida: admin videoni tasdiqlaydi, tahrirga qaytaradi yoki rad etadi,
// hisobni tasdiqlaydi yoki rad etadi. Admin istalgan hamkorni to'xtata oladi (creator_profiles.status = paused/rejected) — shundan keyin qayta qo'shila olmaydi.
export const JOIN_KINDS = ['blogger', 'elchi'] as const;
const joins = new Map<string, number[]>();
/** Bir manzildan soatiga 20 tadan ko'p yangi hamkor qo'shilmaydi (ommaviy hisoblar ochib, havola yig'ishdan himoya). */
function allowJoin(ip: string, now: number): boolean {
  const a = (joins.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (a.length >= 20) return false;
  a.push(now); joins.set(ip, a); return true;
}

export interface JoinResult { kind: string; role: 'creator' | 'admin'; code: string; elchiBound: boolean; created: boolean }
/** Kirgan foydalanuvchini bloger yoki elchi qiladi. Ixtiyoriy: sahifa havolasi, aloqa, auditoriya, elchi kodi (blogerni elchiga bog'lash). Takroriy chaqiruv xavfsiz. */
export function joinPartner(db: DatabaseSync, playerId: number, b: Record<string, unknown>, o: { ip: string; fp?: string | null }, now = Date.now()): JoinResult {
  const kind = (JOIN_KINDS as readonly string[]).includes(String(b.kind)) ? String(b.kind) : null;
  if (!kind) throw new ApiError(400, 'Bloger yoki elchi bo‘lishni tanlang');
  const p = db.prepare('SELECT nickname, role FROM players WHERE id = ?').get(playerId) as { nickname: string; role: string | null } | undefined;
  if (!p) throw new ApiError(404, 'Foydalanuvchi topilmadi');
  if (p.role && p.role !== 'creator' && p.role !== 'admin') throw new ApiError(409, 'Hisobingizda boshqa rol bor (o‘qituvchi, metodist yoki operator). Hamkor bo‘lish uchun boshqa hisob oching.');
  const prof = db.prepare('SELECT status FROM creator_profiles WHERE player_id = ?').get(playerId) as { status: string } | undefined;
  if (prof && (prof.status === 'paused' || prof.status === 'rejected')) throw new ApiError(403, 'Hamkorlik hisobingiz administrator tomonidan to‘xtatilgan');
  const link = b.link === undefined || b.link === null || String(b.link).trim() === '' ? '-' : normLink(b.link);
  if (!link) throw new ApiError(400, 'Sahifangiz havolasi noto‘g‘ri (masalan, instagram.com/… yoki @kanal) — yoki bo‘sh qoldiring');
  const contact = b.contact === undefined || b.contact === null || String(b.contact).trim() === '' ? '-' : normContact(b.contact);
  if (!contact) throw new ApiError(400, 'Aloqa noto‘g‘ri: Telegram (@username) yoki telefon raqam — yoki bo‘sh qoldiring');
  const audience = AUDIENCES.includes(b.audience as never) ? String(b.audience) : '-';
  const already = p.role === 'creator' || p.role === 'admin';
  if (!already && !allowJoin(o.ip, now)) throw new ApiError(429, 'Juda ko‘p urinish — birozdan keyin qayta urinib ko‘ring');
  return tx(db, () => {
    // Ariza yozuvi — admin ro'yxatida "kim va qachon qo'shilgan" ko'rinishi uchun (holat: tasdiqlangan, avtomatik)
    const prev = db.prepare("SELECT id FROM partner_applications WHERE player_id = ? AND kind = ? AND admin_note LIKE 'avto%'").get(playerId, kind) as { id: number } | undefined;
    let appId: number;
    if (prev) { appId = prev.id; db.prepare('UPDATE partner_applications SET name = ?, link = CASE WHEN ? = \'-\' THEN link ELSE ? END, contact = CASE WHEN ? = \'-\' THEN contact ELSE ? END, audience = CASE WHEN ? = \'-\' THEN audience ELSE ? END, updated_at = ? WHERE id = ?').run(p.nickname, link, link, contact, contact, audience, audience, now, appId); }
    else appId = Number(db.prepare("INSERT INTO partner_applications (kind, name, link, audience, contact, note, player_id, status, admin_note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, NULL, ?, 'approved', 'avto: tasdiqsiz qo‘shildi', ?, ?)").run(kind, p.nickname, link, audience, contact, playerId, now, now).lastInsertRowid);
    // Elchi orqali kelgan bloger: rol berilishidan OLDIN bog'lanadi (avvaldan hamkor bo'lganlar bog'lanmaydi)
    const elchiId = kind === 'blogger' && b.elchi !== undefined && b.elchi !== null && b.elchi !== '' ? elchiByCode(db, b.elchi) : null;
    const elchiBound = elchiId !== null && !already && bindElchi(db, elchiId, playerId, appId, audience, o.fp ?? null, now);
    let created = false;
    if (!p.role) { db.prepare("UPDATE players SET role = 'creator' WHERE id = ? AND role IS NULL").run(playerId); created = true; }
    selfSetProfile(db, playerId, { ...(link !== '-' ? { social: link } : {}), platforms: kind === 'elchi' ? 'elchi' : 'video' }, now);
    if (created) audit(db, null, 'partner.join', p.nickname, { kind, elchiBound }, now);
    return { kind, role: (p.role === 'admin' ? 'admin' : 'creator') as 'creator' | 'admin', code: refCodeOf(db, playerId), elchiBound, created };
  });
}
