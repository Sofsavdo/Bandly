// Jalb qilish manbasi (UTM / bot start parametri): birinchi va oxirgi teginish. Ro'yxatdan o'tishlarning asosiy qismi Telegram orqali,
// shuning uchun bot havolasi asosiy kanal: t.me/<bot>?start=src-instagram-reel01 (manba-kampaniya). Saytda: ?utm_source=…&utm_campaign=….
// Saqlash: Telegram ID bo'yicha (hisob hali ochilmagan bo'lishi mumkin) yoki hisob bo'yicha. Hisobot — birinchi teginish manbasi bo'yicha voronka.
// Shaxsiy ma'lumot saqlanmaydi: faqat manba, vosita, kampaniya va vaqt.
import type { DatabaseSync } from 'node:sqlite';

export interface Touch { source: string; medium?: string; campaign?: string; content?: string }
const clean = (s: unknown, n = 40): string => String(s ?? '').toLowerCase().replace(/[^a-z0-9_.-]+/g, '').slice(0, n);

export function ensureAcquisition(db: DatabaseSync): void {
  db.exec(`CREATE TABLE IF NOT EXISTS acquisition (
    key TEXT PRIMARY KEY,           -- 'p:<player_id>' yoki 't:<tg_id>'
    player_id INTEGER, tg_id INTEGER,
    first_source TEXT NOT NULL, first_medium TEXT, first_campaign TEXT, first_content TEXT, first_ts INTEGER NOT NULL,
    last_source TEXT NOT NULL, last_medium TEXT, last_campaign TEXT, last_content TEXT, last_ts INTEGER NOT NULL)`);
  db.exec('CREATE INDEX IF NOT EXISTS acquisition_player ON acquisition (player_id)');
  db.exec('CREATE INDEX IF NOT EXISTS acquisition_tg ON acquisition (tg_id)');
}

/** Telegram /start parametri: «src-instagram-reel01» → { source: instagram, campaign: reel01 }. Boshqa parametrlar (ref_, reset) — null. */
export function parseStartPayload(p: string | undefined): Touch | null {
  const m = String(p ?? '').match(/^src[-_]([a-z0-9]{2,20})(?:[-_]([a-z0-9_-]{1,40}))?$/i);
  return m ? { source: clean(m[1], 20), campaign: m[2] ? clean(m[2]) : undefined, medium: 'telegram' } : null;
}

/** Mijozdan kelgan teginishni tozalaydi: manbasiz yoki bo'sh — null. */
export function sanitizeTouch(t: unknown): Touch | null {
  if (!t || typeof t !== 'object') return null;
  const o = t as Record<string, unknown>;
  const source = clean(o.source, 30);
  if (!source) return null;
  return { source, medium: clean(o.medium) || undefined, campaign: clean(o.campaign) || undefined, content: clean(o.content) || undefined };
}

/** Teginishni yozadi: birinchisi o'zgarmaydi, oxirgisi yangilanadi. */
export function recordTouch(db: DatabaseSync, who: { playerId?: number; tgId?: number }, t: Touch, now = Date.now(), first?: Touch): void {
  const key = who.playerId ? `p:${who.playerId}` : who.tgId ? `t:${who.tgId}` : null;
  if (!key) return;
  const f = first ?? t;
  db.prepare(`INSERT INTO acquisition (key, player_id, tg_id, first_source, first_medium, first_campaign, first_content, first_ts, last_source, last_medium, last_campaign, last_content, last_ts)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET last_source = excluded.last_source, last_medium = excluded.last_medium, last_campaign = excluded.last_campaign, last_content = excluded.last_content, last_ts = excluded.last_ts,
      player_id = COALESCE(acquisition.player_id, excluded.player_id), tg_id = COALESCE(acquisition.tg_id, excluded.tg_id)`)
    .run(key, who.playerId ?? null, who.tgId ?? null, f.source, f.medium ?? null, f.campaign ?? null, f.content ?? null, now, t.source, t.medium ?? null, t.campaign ?? null, t.content ?? null, now);
}

export interface SourceRow { source: string; campaign: string | null; signups: number; leveled: number; lessoned: number; mocked: number; payers: number; revenue: number }

/** Birinchi teginish manbasi bo'yicha voronka (davrda ro'yxatdan o'tganlar). Manbasiz hisoblar — «(unknown)». Bir hisob bitta qatorda. */
export function sourceFunnel(db: DatabaseSync, from: number, to: number): SourceRow[] {
  const rows = db.prepare(`
    WITH acq AS (
      SELECT p.id AS pid, COALESCE(a.first_source, b.first_source) AS src, COALESCE(a.first_campaign, b.first_campaign) AS camp
      FROM players p
      LEFT JOIN acquisition a ON a.key = 'p:' || p.id
      LEFT JOIN acquisition b ON a.key IS NULL AND p.tg_id IS NOT NULL AND b.key = 't:' || p.tg_id
      WHERE p.created_at >= ? AND p.created_at < ?)
    SELECT COALESCE(src, '(unknown)') AS source, camp AS campaign, COUNT(*) AS signups,
      SUM(EXISTS (SELECT 1 FROM xp_events x WHERE x.player_id = acq.pid AND x.source = 'placement' AND x.accepted > 0)) AS leveled,
      SUM(EXISTS (SELECT 1 FROM xp_events x WHERE x.player_id = acq.pid AND x.source = 'lesson' AND x.accepted > 0)) AS lessoned,
      SUM(EXISTS (SELECT 1 FROM xp_events x WHERE x.player_id = acq.pid AND x.source = 'mock' AND x.accepted > 0)) AS mocked,
      SUM(EXISTS (SELECT 1 FROM payments y WHERE y.player_id = acq.pid AND y.status = 'success')) AS payers,
      COALESCE(SUM((SELECT SUM(y.amount) FROM payments y WHERE y.player_id = acq.pid AND y.status = 'success')), 0) AS revenue
    FROM acq GROUP BY source, campaign ORDER BY signups DESC LIMIT 50`).all(from, to) as unknown as SourceRow[];
  return rows.map((r) => ({ ...r, signups: Number(r.signups), leveled: Number(r.leveled), lessoned: Number(r.lessoned), mocked: Number(r.mocked), payers: Number(r.payers), revenue: Number(r.revenue) }));
}
