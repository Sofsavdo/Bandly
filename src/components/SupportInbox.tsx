// Admin: yozishmalar pochta qutisi. Har o'quvchi — alohida suhbat; «javob kutmoqda» yuqorida (eng eskisi birinchi), javob berilganlari pastda.
import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Paperclip, RotateCcw, Send } from 'lucide-react';
import { getAccount } from '../lib/account';
import { L } from '../i18n';

interface Thread { playerId: number; nickname: string; tg: boolean; last: { text: string; kind: string; dir: 'in' | 'out'; at: number }; waiting: number; done: boolean; lastAt: number; tgFail?: number }
interface Msg { id: number; dir: 'in' | 'out'; kind: 'text' | 'photo' | 'file'; text: string; fileName: string | null; hasFile: boolean; at: number }
type Filter = 'waiting' | 'all' | 'done';

const hdr = (): Record<string, string> => ({ 'x-token': getAccount()?.token ?? '' });
async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const r = await fetch(`/api/admin/support${path}`, { ...init, headers: { ...hdr(), ...(init?.headers ?? {}) } });
  const j = (await r.json().catch(() => ({}))) as T & { error?: string };
  if (!r.ok) throw new Error(j.error ?? L('Xatolik yuz berdi'));
  return j;
}
const ago = (t: number): string => { const m = Math.max(0, Math.round((Date.now() - t) / 60000)); return m < 60 ? `${m} ${L('daq.')}` : m < 1440 ? `${Math.round(m / 60)} ${L('soat')}` : `${Math.round(m / 1440)} ${L('kun')}`; };

function Attach({ pid, m }: { pid: number; m: Msg }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!m.hasFile) return;
    let dead = false; let u = '';
    fetch(`/api/admin/support/thread/${pid}/file/${m.id}`, { headers: hdr() }).then((r) => (r.ok ? r.blob() : null)).then((b) => { if (b && !dead) { u = URL.createObjectURL(b); setUrl(u); } }).catch(() => undefined);
    return () => { dead = true; if (u) URL.revokeObjectURL(u); };
  }, [pid, m.id, m.hasFile]);
  if (!url) return <small className="muted">{m.kind === 'photo' ? L('Rasm') : L('Fayl')}…</small>;
  return m.kind === 'photo' ? <a href={url} target="_blank" rel="noreferrer"><img src={url} alt="" style={{ maxWidth: '100%', maxHeight: 240, borderRadius: 10, display: 'block' }} /></a> : <a className="btn sm" href={url} download={m.fileName ?? 'fayl'}><Paperclip size={14} aria-hidden="true" /> {m.fileName ?? L('Fayl')}</a>;
}

export function SupportInbox() {
  const [filter, setFilter] = useState<Filter>('waiting');
  const [threads, setThreads] = useState<Thread[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [data, setData] = useState<{ player: { id: number; nickname: string; tg: boolean } | null; done: boolean; messages: Msg[] } | null>(null);
  const [text, setText] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  const loadList = useCallback(() => api<{ threads: Thread[] }>(`?filter=${filter}`).then((r) => setThreads(r.threads)).catch((e: Error) => setErr(e.message)), [filter]);
  const loadThread = useCallback((id: number) => api<NonNullable<typeof data>>(`/thread/${id}`).then(setData).catch((e: Error) => setErr(e.message)), []);
  useEffect(() => { void loadList(); const t = setInterval(() => { if (!document.hidden) { void loadList(); if (open) void loadThread(open); } }, 10000); return () => clearInterval(t); }, [loadList, loadThread, open]);
  useEffect(() => { if (open) void loadThread(open); else setData(null); }, [open, loadThread]);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [data?.messages.length]);

  const reply = async () => {
    if (!open || !text.trim() || busy) return;
    setBusy(true); setErr('');
    try { await api(`/thread/${open}/reply`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text: text.trim() }) }); setText(''); await loadThread(open); void loadList(); }
    catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  };
  const done = async (v: boolean) => { if (!open) return; await api(`/thread/${open}/done`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ done: v }) }).catch((e: Error) => setErr(e.message)); await loadThread(open); void loadList(); };

  const resend = async () => { if (!open) return; try { const r = (await api(`/thread/${open}/resend`, { method: 'POST' })) as { sent: number; failed: number }; setErr(r.failed ? L('Telegramga yetmadi: guruh yoki bot sozlamasini tekshiring (botda /support).') : L('Telegramga yuborildi: {0}', [r.sent])); } catch (e) { setErr((e as Error).message); } void loadList(); };
  const waitingTotal = threads.filter((t) => t.waiting > 0).length;
  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>{L('Yozishmalar')}{filter === 'waiting' && waitingTotal > 0 ? ` (${waitingTotal})` : ''}</h3>
      <p className="muted" style={{ marginTop: 0 }}>{L('Har bir o‘quvchi alohida suhbat. Javob kutayotganlar yuqorida (eng eskisi birinchi).')}</p>
      <div className="row" role="tablist" style={{ gap: 6, marginBottom: 10 }}>
        {(['waiting', 'all', 'done'] as Filter[]).map((f) => <button key={f} type="button" role="tab" aria-selected={filter === f} className={`btn sm${filter === f ? ' primary' : ''}`} onClick={() => { setFilter(f); setOpen(null); }}>{f === 'waiting' ? L('Javob kutmoqda') : f === 'all' ? L('Hammasi') : L('Yopilgan')}</button>)}
      </div>
      {err && <p role="alert" className="bad">{err}</p>}
      <div style={{ display: 'grid', gridTemplateColumns: open ? 'minmax(0, 1fr) minmax(0, 1.6fr)' : '1fr', gap: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: '65vh', overflowY: 'auto' }}>
          {threads.length === 0 && <p className="muted">{L('Suhbat yo‘q.')}</p>}
          {threads.map((t) => (
            <button key={t.playerId} type="button" onClick={() => setOpen(t.playerId)} style={{ textAlign: 'left', padding: '8px 10px', borderRadius: 12, border: '1px solid rgba(128,128,128,.3)', background: open === t.playerId ? 'var(--accent-soft, #e8f0ff)' : 'transparent', color: 'inherit', cursor: 'pointer' }}>
              <strong>{t.nickname}</strong> <small className="muted">#{t.playerId}{t.tg ? ' · TG' : ''}</small>
              {!!t.tgFail && <span className="pill" style={{ marginLeft: 6, background: '#b45309', color: '#fff' }} title={L('Telegram guruhiga yetib bormagan')}>{'TG ✕'}</span>}
              {t.waiting > 0 && <span className="pill" style={{ marginLeft: 6, background: '#e5384f', color: '#fff' }}>{t.waiting} · {ago(t.lastAt)}</span>}
              <div className="muted" style={{ fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.last.dir === 'out' ? '↩ ' : ''}{t.last.text || (t.last.kind === 'photo' ? '📷' : '📎')}</div>
            </button>
          ))}
        </div>
        {open && data && (
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
              <strong>{data.player?.nickname ?? `#${open}`}</strong>
              {!!threads.find((t) => t.playerId === open)?.tgFail && <button type="button" className="btn sm" onClick={() => void resend()}>{L('Telegramga qayta yuborish')}</button>}
              <button type="button" className="btn sm" onClick={() => void done(!data.done)}>{data.done ? <><RotateCcw size={14} aria-hidden="true" /> {L('Qayta ochish')}</> : <><Check size={14} aria-hidden="true" /> {L('Yopish')}</>}</button>
            </div>
            <div role="log" style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: '45vh', overflowY: 'auto', padding: '4px 2px' }}>
              {data.messages.map((m) => (
                <div key={m.id} style={{ alignSelf: m.dir === 'out' ? 'flex-end' : 'flex-start', maxWidth: '88%', padding: '8px 12px', borderRadius: 14, background: m.dir === 'out' ? 'var(--accent-soft, #e8f0ff)' : 'var(--surface-2, #f2f2f2)', overflowWrap: 'anywhere' }}>
                  {m.kind !== 'text' && <Attach pid={open} m={m} />}
                  {m.text && <div style={{ whiteSpace: 'pre-wrap' }}>{m.text}</div>}
                  <small className="muted" style={{ display: 'block', textAlign: 'right' }}>{new Date(m.at).toLocaleString([], { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</small>
                </div>
              ))}
              <div ref={end} />
            </div>
            <div className="row" style={{ alignItems: 'flex-end', gap: 8, marginTop: 8 }}>
              <textarea value={text} rows={2} maxLength={2000} placeholder={L('Javobingiz…')} aria-label={L('Javobingiz…')} style={{ flex: 1, minWidth: 0 }} onChange={(e) => setText(e.target.value)} />
              <button type="button" className="btn primary" disabled={busy || !text.trim()} onClick={() => void reply()}><Send size={16} aria-hidden="true" /> {L('Yuborish')}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
