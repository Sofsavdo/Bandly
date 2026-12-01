// Profil: do'stlarni taklif qilish — shaxsiy havola (sayt va Telegram), ulashish, statistika.
import { Copy, Gift, Share2 } from 'lucide-react';
import { trackUser } from '../lib/track';
import { useState } from 'react';
import { useCached } from '../lib/cached';
import { getAccount } from '../lib/account';
import { L } from '../i18n';

interface Ref { code: string; invited: number; activated: number; xpEach: number; planDays?: number; qualified?: number; inviteTarget?: number; inviteDays?: number; bot: string | null }

export function InviteCard() {
  const acc = getAccount();
  const [r] = useCached<Ref>('referral', acc?.token ?? '', acc ? () => fetch('/api/referral', { headers: { 'x-token': acc.token } }).then((x) => (x.ok ? (x.json() as Promise<Ref>) : null)) : null);
  const [msg, setMsg] = useState('');
  if (!acc) return null;
  if (!r) return <section className="card invite-skel" aria-hidden="true" />; // birinchi ochilish: joy oldindan band
  const link = r.bot ? `https://t.me/${r.bot}?start=ref_${r.code}` : `${location.origin}/?ref=${r.code}`;
  const text = L('Men Sellzen’da ingliz tilini o‘rganyapman — sen ham qo‘shil:');
  const share = async () => {
    trackUser('referral_share');
    try { if (navigator.share) { await navigator.share({ title: 'Sellzen', text, url: link }); return; } } catch { /* bekor qilindi */ }
    await navigator.clipboard?.writeText(`${text} ${link}`).catch(() => undefined); setMsg(L('Havola nusxalandi'));
  };
  return (
    <section className="card invite">
      <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
        <span className="blob orange"><Gift /></span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ margin: 0 }}>{L('Do‘stlarni taklif qiling')}</h3>
          <p className="muted" style={{ margin: '2px 0 10px' }}>{r.planDays ? L('Do‘stingiz birinchi darsni tugatsa — ikkalangizga +{0} kun All Access va +{1} XP.', [r.planDays, r.xpEach]) : L('Do‘stingiz birinchi darsni tugatsa — ikkalangizga +{0} XP.', [r.xpEach])}</p>
        </div>
      </div>
      {!!r.inviteDays && !!r.inviteTarget && (
        <div className="invite-goal">
          <p><b>{L('{0} ta do‘st taklif qiling — {1} kun General English bepul (Sellzen ovozli suhbatsiz).', [r.inviteTarget, r.inviteDays])}</b></p>
          <div className="invite-bar" role="progressbar" aria-valuemin={0} aria-valuemax={r.inviteTarget} aria-valuenow={(r.qualified ?? 0) % r.inviteTarget} aria-label={L('Taklif qilingan do‘stlar')}><i style={{ width: `${(((r.qualified ?? 0) % r.inviteTarget) / r.inviteTarget) * 100}%` }} /></div>
          <small className="muted">{L('Hisobga olingan do‘stlar: {0} / {1}', [(r.qualified ?? 0) % r.inviteTarget, r.inviteTarget])}</small>
        </div>
      )}
      <div className="invite-link"><code>{link.replace(/^https?:\/\//, '')}</code><button className="icon-btn sm" aria-label={L('Nusxalash')} onClick={() => { void navigator.clipboard?.writeText(link).then(() => setMsg(L('Havola nusxalandi'))); }}><Copy size={16} /></button></div>
      <div className="row" style={{ marginTop: 10, justifyContent: 'space-between' }}>
        <span className="muted">{L('Taklif qilinganlar: {0} · faol: {1}', [r.invited, r.activated])}</span>
        <button className="btn primary sm" onClick={() => void share()}><Share2 size={15} /> {L('Ulashish')}</button>
      </div>
      {msg && <p className="evidence">{msg}</p>}
    </section>
  );
}
