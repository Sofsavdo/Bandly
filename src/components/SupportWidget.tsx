// Suzuvchi yordamchi: dumaloq tugma → chat oynasi. «AI» sahifasi umumiy savollarga javob beradi, «Admin» sahifasi adminga yozish (alohida suhbat).
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { SupportAvatar } from './SupportAvatar';
import { getAccount } from '../lib/account';
import { L } from '../i18n';

const AdminChat = lazy(() => import('../pages/Support'));
interface AiMsg { role: 'user' | 'ai'; text: string; needAdmin?: boolean }
const KEY = 'sellzen.help.v1';
// Diqqat talab qiladigan sahifalarda (imtihon, duel, bossfight, test) tugma chiqmaydi
const HIDE = /^#\/(exam|mock|placement|skillcheck|duel|boss|login|support|admin|studio|coach|welcome)(\/|\?|$)|^#\/(ielts|cefr|sat)\/(mock|test|exam)|^#\/test/;

const load = (): AiMsg[] => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]') as AiMsg[]; return Array.isArray(v) ? v.slice(-20) : []; } catch { return []; } };
const save = (m: AiMsg[]) => { try { localStorage.setItem(KEY, JSON.stringify(m.slice(-20))); } catch { /* ixtiyoriy */ } };

export function SupportWidget({ hash }: { hash: string }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'ai' | 'admin'>('ai');
  const [msgs, setMsgs] = useState<AiMsg[]>(load);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [unread, setUnread] = useState(0);
  const end = useRef<HTMLDivElement>(null);
  const acc = getAccount();

  useEffect(() => {
    if (!acc) return;
    const poll = () => { if (document.hidden || open && tab === 'admin') return; fetch('/api/support/unread', { headers: { 'x-token': acc.token } }).then((r) => (r.ok ? r.json() : null)).then((j: { unread?: number } | null) => { if (j) setUnread(j.unread ?? 0); }).catch(() => undefined); };
    poll(); const t = setInterval(poll, 30000); return () => clearInterval(t);
  }, [acc?.token, open, tab]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [msgs.length, busy, open, tab]);
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [open]);

  if (!acc || HIDE.test(hash)) return null;

  const ask = async () => {
    const q = text.trim();
    if (!q || busy) return;
    const next = [...msgs, { role: 'user' as const, text: q }];
    setMsgs(next); setText(''); setBusy(true); setErr('');
    try {
      const r = await fetch('/api/support/ask', { method: 'POST', headers: { 'content-type': 'application/json', 'x-token': acc.token, 'x-lang': document.documentElement.lang || '' }, body: JSON.stringify({ text: q, history: msgs.slice(-6).map(({ role, text: t }) => ({ role, text: t })) }) });
      const j = (await r.json().catch(() => ({}))) as { reply?: string; needAdmin?: boolean; error?: string };
      if (!r.ok || !j.reply) throw new Error(j.error ?? L('Xatolik yuz berdi'));
      const out = [...next, { role: 'ai' as const, text: j.reply, needAdmin: j.needAdmin }]; setMsgs(out); save(out);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  };

  return (
    <>
      {!open && (
        <button type="button" className="support-fab" aria-label={L('Yordamchi')} onClick={() => setOpen(true)}>
          <SupportAvatar size={58} /><span className="support-online" aria-hidden="true" />
          {unread > 0 && <span className="support-badge" aria-label={`${unread}`}>{unread > 9 ? '9+' : unread}</span>}
        </button>
      )}
      {open && (
        <section className="support-win" role="dialog" aria-label={L('Yordamchi')}>
          <header className="support-head">
            <div className="support-tabs" role="tablist">
              <button type="button" role="tab" aria-selected={tab === 'ai'} className={tab === 'ai' ? 'on' : ''} onClick={() => setTab('ai')}><Bot size={15} aria-hidden="true" /> {L('AI yordamchi')}</button>
              <button type="button" role="tab" aria-selected={tab === 'admin'} className={tab === 'admin' ? 'on' : ''} onClick={() => setTab('admin')}><MessageCircle size={15} aria-hidden="true" /> {L('Admin')}{unread > 0 && tab !== 'admin' ? ` (${unread})` : ''}</button>
            </div>
            <button type="button" className="icon-btn sm" aria-label={L('Yopish')} onClick={() => setOpen(false)}><X size={18} /></button>
          </header>
          <div className="support-body">
            {tab === 'admin' ? <Suspense fallback={<p className="muted">…</p>}><AdminChat embedded onSeen={() => setUnread(0)} /></Suspense> : (
              <>
                <div role="log" aria-live="polite" className="support-log">
                  {msgs.length === 0 && <p className="muted" style={{ margin: 'auto', textAlign: 'center' }}>{L('Salom! Sellzen yoki til o‘rganish bo‘yicha savol bering.')}</p>}
                  {msgs.map((m, i) => (
                    <div key={i} className={`support-msg ${m.role}`}>
                      <div style={{ whiteSpace: 'pre-wrap' }}>{m.text}</div>
                      {m.needAdmin && <button type="button" className="btn sm" style={{ marginTop: 6 }} onClick={() => setTab('admin')}><MessageCircle size={14} aria-hidden="true" /> {L('Adminga yozish')}</button>}
                    </div>
                  ))}
                  {busy && <div className="support-msg ai muted">…</div>}
                  <div ref={end} />
                </div>
                {err && <p role="alert" className="bad" style={{ margin: '4px 0' }}>{err}</p>}
                <p style={{ margin: '4px 0' }}><button type="button" className="btn sm" onClick={() => setTab('admin')}><MessageCircle size={14} aria-hidden="true" /> {L('Adminni chaqirish')}</button></p>
                <div className="row" style={{ alignItems: 'flex-end', gap: 8 }}>
                  <textarea value={text} rows={2} maxLength={500} placeholder={L('Savolingiz…')} aria-label={L('Savolingiz…')} style={{ flex: 1, minWidth: 0, resize: 'none' }}
                    onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); void ask(); } }} />
                  <button type="button" className="btn primary" disabled={busy || !text.trim()} aria-label={L('Yuborish')} onClick={() => void ask()}><Send size={16} aria-hidden="true" /></button>
                </div>
              </>
            )}
          </div>
        </section>
      )}
    </>
  );
}
