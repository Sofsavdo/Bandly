import { Ticket } from 'lucide-react';
import { useState } from 'react';
import { getAccount } from '../lib/account';
import { refreshEntitlements } from '../lib/pay';
import { L } from '../i18n';

/** «Promo kodingiz bormi?» — kodni kiritsa bepul General English (admin bergan kunlarga) yoqiladi. */
export function PromoRedeem() {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const acc = getAccount();
  const go = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acc) { window.location.hash = `#/login?next=${encodeURIComponent('#/pricing')}`; return; }
    setBusy(true); setMsg(null);
    try {
      const r = await fetch('/api/promo/redeem', { method: 'POST', headers: { 'content-type': 'application/json', 'x-token': acc.token }, body: JSON.stringify({ code }) });
      const j = (await r.json().catch(() => ({}))) as { days?: number; error?: string };
      if (!r.ok) throw new Error(j.error ?? L('Xato {0}', [r.status]));
      setMsg({ ok: true, text: L('Promo kod faollashdi: {0} kun General English.', [j.days ?? 0]) }); setCode('');
      void refreshEntitlements();
    } catch (x) { setMsg({ ok: false, text: (x as Error).message }); } finally { setBusy(false); }
  };
  return (
    <form className="promo-redeem card" onSubmit={(e) => void go(e)}>
      <label htmlFor="promo-code"><Ticket size={16} aria-hidden="true" /> {L('Promo kodingiz bormi?')}</label>
      <div className="promo-row">
        <input id="promo-code" value={code} maxLength={24} autoCapitalize="characters" autoComplete="off" spellCheck={false} placeholder={L('Promo kod')} onChange={(e) => setCode(e.target.value)} />
        <button className="btn primary" type="submit" disabled={busy || code.trim().length < 4}>{L('Faollashtirish')}</button>
      </div>
      {msg && <p className={msg.ok ? 'evidence' : 'notice'} role="status" style={{ margin: '8px 0 0' }}>{msg.text}</p>}
    </form>
  );
}
