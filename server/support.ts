// «Adminga yozish»: o'quvchi saytdagi chatdan yozadi (matn, rasm, fayl) → xabar adminlarning Telegramiga boradi (bot orqali);
// admin Telegramda o'sha xabarga «reply» qilib javob beradi → javob o'quvchining sayt chatida ko'rinadi (va Telegram bog'langan bo'lsa, bot xabar beradi).
// Fayllar bazada saqlanmaydi: Telegram file_id saqlanadi, o'quvchiga server orqali (faqat o'ziniki) uzatiladi.
import type { DatabaseSync } from 'node:sqlite';
import { ApiError, roleOf } from './db';

export const TEXT_MAX = 2000;
export const FILE_MAX = 3 * 1024 * 1024; // 3 MB (base64 bilan ~4 MB so'rov)
export const HOURLY_MAX = 30;
const IMG = /^image\/(png|jpe?g|webp|gif)$/i;
const DOC = /^(application\/(pdf|msword|vnd\.openxmlformats-officedocument\.[\w.]+|vnd\.ms-[\w.]+|zip)|text\/plain)$/i;

export type MsgKind = 'text' | 'photo' | 'file';
export interface SupportMsg { id: number; dir: 'in' | 'out'; kind: MsgKind; text: string; fileName: string | null; hasFile: boolean; at: number }

export function ensureSupportTables(db: DatabaseSync): void {
  db.exec(`CREATE TABLE IF NOT EXISTS support_msgs (
    id INTEGER PRIMARY KEY AUTOINCREMENT, player_id INTEGER NOT NULL REFERENCES players(id),
    dir TEXT NOT NULL, kind TEXT NOT NULL, text TEXT NOT NULL DEFAULT '', file_id TEXT, file_name TEXT,
    admin_chat INTEGER, admin_msg INTEGER, seen INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL)`);
  db.exec('CREATE INDEX IF NOT EXISTS support_player ON support_msgs (player_id, id)');
  db.exec('CREATE INDEX IF NOT EXISTS support_admin ON support_msgs (admin_chat, admin_msg)');
}

/** Xabar yuboriladigan Telegram chatlar: admin roli bor va Telegram bog'langan hisoblar (+ ixtiyoriy SUPPORT_TG_CHAT_ID). */
export function adminChats(db: DatabaseSync, env: NodeJS.ProcessEnv = process.env): number[] {
  const out = new Set<number>();
  const extra = Number((env.SUPPORT_TG_CHAT_ID ?? '').trim());
  if (Number.isFinite(extra) && extra !== 0) out.add(extra);
  try {
    const rows = db.prepare('SELECT id, tg_id FROM players WHERE tg_id IS NOT NULL').all() as { id: number; tg_id: number }[];
    for (const r of rows) if (roleOf(db, r.id, env) === 'admin') out.add(r.tg_id);
  } catch { /* */ }
  return [...out];
}

export const supportUsername = (env: NodeJS.ProcessEnv = process.env): string | null => {
  const u = (env.SUPPORT_TG_USERNAME ?? '').trim().replace(/^@/, '');
  return /^[A-Za-z0-9_]{4,32}$/.test(u) ? u : null;
};

const row2msg = (r: { id: number; dir: string; kind: string; text: string; file_id: string | null; file_name: string | null; created_at: number }): SupportMsg =>
  ({ id: r.id, dir: r.dir === 'out' ? 'out' : 'in', kind: r.kind as MsgKind, text: r.text, fileName: r.file_name, hasFile: !!r.file_id, at: r.created_at });

/** Chat tarixi (afterId dan keyingilari). Adminning javoblari «o'qildi» deb belgilanadi. */
export function listMessages(db: DatabaseSync, playerId: number, afterId = 0): SupportMsg[] {
  const rows = db.prepare('SELECT id, dir, kind, text, file_id, file_name, created_at FROM support_msgs WHERE player_id = ? AND id > ? AND dir IN (\'in\', \'out\') ORDER BY id LIMIT 200').all(playerId, afterId) as Parameters<typeof row2msg>[0][];
  db.prepare("UPDATE support_msgs SET seen = 1 WHERE player_id = ? AND dir = 'out' AND seen = 0").run(playerId);
  return rows.map(row2msg);
}
export const unreadCount = (db: DatabaseSync, playerId: number): number =>
  Number((db.prepare("SELECT COUNT(*) AS n FROM support_msgs WHERE player_id = ? AND dir = 'out' AND seen = 0").get(playerId) as { n: number }).n);

export const fileOf = (db: DatabaseSync, playerId: number, id: number): { fileId: string; name: string | null; kind: MsgKind } | null => {
  const r = db.prepare('SELECT file_id, file_name, kind FROM support_msgs WHERE id = ? AND player_id = ? AND file_id IS NOT NULL').get(id, playerId) as { file_id: string; file_name: string | null; kind: MsgKind } | undefined;
  return r ? { fileId: r.file_id, name: r.file_name, kind: r.kind } : null;
};

export interface SupportDeps {
  /** Telegram Bot API chaqiruvi (sendMessage va h.k.) */
  api: (method: string, body: Record<string, unknown>) => Promise<unknown>;
  /** Fayl bilan yuborish (sendPhoto / sendDocument) */
  upload: (method: string, fields: Record<string, unknown>, file: { field: string; bytes: Uint8Array; name: string; type: string }) => Promise<unknown>;
  chats: () => number[];
  publicUrl?: string | null;
}

export interface Incoming { text?: string; file?: { name: string; type: string; bytes: Uint8Array } }

const header = (p: { id: number; nickname: string; tg_id: number | null }): string => `👤 ${p.nickname} · #u${p.id}${p.tg_id ? ' · TG' : ''}`;

/** O'quvchidan admin(lar)ga: Telegramga yuboradi, tarixga yozadi. Telegram xabar id'lari saqlanadi (javob «reply» uchun). */
export async function sendToAdmins(db: DatabaseSync, d: SupportDeps, playerId: number, inc: Incoming, now = Date.now()): Promise<SupportMsg> {
  const text = (inc.text ?? '').trim().slice(0, TEXT_MAX);
  if (!text && !inc.file) throw new ApiError(400, 'Xabar bo‘sh');
  if (inc.file) {
    if (inc.file.bytes.length > FILE_MAX) throw new ApiError(413, 'Fayl juda katta (3 MB gacha)');
    if (!IMG.test(inc.file.type) && !DOC.test(inc.file.type)) throw new ApiError(400, 'Bu turdagi fayl qabul qilinmaydi (rasm, PDF yoki hujjat yuboring)');
  }
  const since = now - 3_600_000;
  const n = Number((db.prepare("SELECT COUNT(*) AS n FROM support_msgs WHERE player_id = ? AND dir = 'in' AND created_at > ?").get(playerId, since) as { n: number }).n);
  if (n >= HOURLY_MAX) throw new ApiError(429, 'Juda ko‘p xabar. Birozdan keyin yozing');
  const p = db.prepare('SELECT id, nickname, tg_id FROM players WHERE id = ?').get(playerId) as { id: number; nickname: string; tg_id: number | null } | undefined;
  if (!p) throw new ApiError(404, 'Topilmadi');
  const kind: MsgKind = inc.file ? (IMG.test(inc.file.type) ? 'photo' : 'file') : 'text';
  const cap = `${header(p)}\n${text}`.trim().slice(0, 1000);
  const chats = d.chats();
  let fileId: string | null = null; let first: { chat: number; msg: number } | null = null; let delivered = 0;
  const maps: { chat: number; msg: number }[] = [];
  for (const chat of chats) {
    try {
      let sent: { message_id?: number; photo?: { file_id: string }[]; document?: { file_id: string } };
      if (inc.file) sent = await d.upload(kind === 'photo' ? 'sendPhoto' : 'sendDocument', { chat_id: chat, caption: cap }, { field: kind === 'photo' ? 'photo' : 'document', bytes: inc.file.bytes, name: inc.file.name, type: inc.file.type }) as typeof sent;
      else sent = await d.api('sendMessage', { chat_id: chat, text: cap }) as typeof sent;
      delivered++;
      if (sent?.message_id) { maps.push({ chat, msg: sent.message_id }); first ??= { chat, msg: sent.message_id }; }
      fileId ??= sent?.photo?.[sent.photo.length - 1]?.file_id ?? sent?.document?.file_id ?? null;
    } catch (e) { console.error('[support] adminga yuborilmadi:', (e as Error).message); }
  }
  const id = Number(db.prepare('INSERT INTO support_msgs (player_id, dir, kind, text, file_id, file_name, admin_chat, admin_msg, seen, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?)')
    .run(playerId, 'in', kind, text, fileId, inc.file?.name ?? null, first?.chat ?? null, first?.msg ?? null, now).lastInsertRowid);
  // Har bir adminning xabar id'si alohida saqlanadi: istalgan admin reply qilsa, o'quvchi aniqlanadi
  for (const m of maps.slice(first ? 1 : 0)) db.prepare('INSERT INTO support_msgs (player_id, dir, kind, text, admin_chat, admin_msg, seen, created_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?)').run(playerId, 'map', 'text', '', m.chat, m.msg, now);
  if (!delivered) console.error('[support] no admin chat reached: link the admin Telegram account and check the bot');
  return { id, dir: 'in', kind, text, fileName: inc.file?.name ?? null, hasFile: !!fileId, at: now };
}

interface TgFile { file_id: string; file_name?: string }
export interface AdminTgMsg {
  message_id: number; chat: { id: number }; from?: { id: number; first_name?: string }; text?: string; caption?: string;
  reply_to_message?: { message_id: number; chat?: { id: number } }; photo?: TgFile[]; document?: TgFile;
}

/** Admin Telegramda «reply» qilganda: javob o'quvchi chatiga tushadi. true — xabar qayta ishlandi. */
export async function handleAdminReply(db: DatabaseSync, d: SupportDeps, m: AdminTgMsg, now = Date.now()): Promise<boolean> {
  const replyTo = m.reply_to_message?.message_id;
  if (!replyTo) return false;
  const link = db.prepare('SELECT player_id FROM support_msgs WHERE admin_chat = ? AND admin_msg = ? LIMIT 1').get(m.chat.id, replyTo) as { player_id: number } | undefined;
  if (!link) return false;
  const text = (m.text ?? m.caption ?? '').trim().slice(0, TEXT_MAX);
  const photo = m.photo?.[m.photo.length - 1]; const doc = m.document;
  if (!text && !photo && !doc) return false;
  const kind: MsgKind = photo ? 'photo' : doc ? 'file' : 'text';
  db.prepare("INSERT INTO support_msgs (player_id, dir, kind, text, file_id, file_name, seen, created_at) VALUES (?, 'out', ?, ?, ?, ?, 0, ?)")
    .run(link.player_id, kind, text, photo?.file_id ?? doc?.file_id ?? null, doc?.file_name ?? null, now);
  await d.api('sendMessage', { chat_id: m.chat.id, text: '✅ Javob yuborildi', reply_to_message_id: m.message_id }).catch(() => undefined);
  // Telegram bog'langan o'quvchiga bot orqali bildirishnoma (bog'lanmagan bo'lsa — saytga kirganda chatda ko'radi)
  const pl = db.prepare('SELECT tg_id FROM players WHERE id = ?').get(link.player_id) as { tg_id: number | null } | undefined;
  if (pl?.tg_id && d.publicUrl) {
    const prev = text ? text.slice(0, 200) : kind === 'photo' ? '📷' : '📎';
    await d.api('sendMessage', { chat_id: pl.tg_id, text: `💬 Sellzen admini:\n${prev}`, reply_markup: { inline_keyboard: [[{ text: '💬 Chatni ochish', web_app: { url: `${d.publicUrl}/?tg=1&r=${encodeURIComponent('/support')}` } }]] } }).catch(() => undefined);
  }
  return true;
}
