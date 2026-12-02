// Til ochish ekrani. Faqat o'quvchi bepul qismni (A1 uchun) yoki A1 ni (A2 uchun) TUGATIB, navbatdagi darsga kelganda chiqadi — undan oldin shart va narx ko'rsatilmaydi.
// Qisqa: tabrik + bitta gapda shart + shaxsiy havola (nusxalash, Telegram, ulashish) + to'lov tugmasi. Do'stlar yetarli bo'lsa — o'zi ochiladi.
// Tarifi borlarga (Tillar / All Access / Premium) bu ekran umuman chiqmaydi (isLangLocked).
import { ArrowRight, Copy, Gift, Send, Share2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LANG_INFO, SALE_PLANS } from '../../config';
import { getAccount } from '../../lib/account';
import { fmtSum, startPurchase, type PayTrack } from '../../lib/pay';
import { track, trackUser } from '../../lib/track';
import { L } from '../../i18n';
import { JoinForm } from '../../components/JoinForm';
import type { Tier } from '../access';
import type { LangCourse } from '../types';
import { inviteLink, unlockWithFriends, useUnlock } from '../unlock';
import { LANG_TEXT } from './langText';

const go = (h: string) => { window.location.hash = h; };

export function LangUnlock({ course, tier }: { course: LangCourse; tier: Exclude<Tier, 'free'> }) {
  const acc = getAccount();
  const [, setAcc] = useState(0);
  const { s, refresh } = useUnlock(true);
  const [msg, setMsg] = useState('');
  const tried = useRef(false);
  useEffect(() => { track('lang_paywall_view'); }, []);
  const a1 = tier === 'a1';
  const cost = s?.costs[tier] ?? (a1 ? LANG_INFO.a1Friends : LANG_INFO.a2Friends);
  const price = s?.prices[tier] ?? (a1 ? LANG_INFO.a1Price : LANG_INFO.a2Price);
  const have = Math.min(cost, s?.available ?? 0);
  // Do'stlar yetarli bo'lishi bilan — o'zi ochiladi (tugma bosish shart emas)
  useEffect(() => {
    if (!s || tried.current || s.available < cost) return;
    tried.current = true;
    void unlockWithFriends(course.id, tier).then(() => track('lang_unlock_invite')).catch((e: Error) => { tried.current = false; setMsg(e.message); });
  }, [s, cost, course.id, tier]);
  const link = s ? inviteLink(s.code, course.id) : '';
  const text = L('Men Sellzen’da {0}ni o‘rganyapman — birga o‘rganamiz! Havola orqali kiring:', [LANG_TEXT[course.id].name().toLowerCase()]);
  const copy = async () => { trackUser('referral_share'); try { await navigator.clipboard.writeText(link); setMsg(L('Havola nusxalandi')); } catch { setMsg(link); } };
  const share = async () => {
    trackUser('referral_share');
    try { if (navigator.share) { await navigator.share({ title: 'Sellzen', text, url: link }); return; } } catch { /* bekor qilindi */ }
    await copy();
  };
  const tg = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`;
  const buy = () => { track('lang_paywall_click'); startPurchase(`lang_${tier}_${course.id}` as PayTrack, 30); };

  return (
    <div className="lang-unlock">
      <section className="card lang-paywall">
        <span className="pw-ico" aria-hidden="true"><Gift size={28} /></span>
        <h2>{a1 ? L('Birinchi unit tugadi — barakalla!') : L('A1 tugadi — barakalla!')}</h2>
        <p>{a1
          ? L('Davom etish uchun {0} ta do‘stingizni taklif qiling — keyingi darslar bepul ochiladi. Yoki bir martalik {1} so‘m to‘lang.', [cost, fmtSum(price)])
          : L('A2 darajasini ochish uchun {0} ta do‘stingizni taklif qiling yoki oyiga {1} so‘m to‘lang.', [cost, fmtSum(price)])}</p>
      </section>

      <section className="card unlock-way invite" aria-label={L('Shaxsiy havolangiz')}>
        {!acc ? (
          <JoinForm title={L('Shaxsiy havolangizni olish uchun kiring')} text={L('Havola hisobingizga bog‘lanadi: do‘stlaringiz shu hisobga yoziladi.')} onJoined={() => { setAcc((x) => x + 1); void refresh(); }} />
        ) : s ? (
          <>
            <div className="invite-link"><code>{link.replace(/^https?:\/\//, '')}</code><button type="button" className="icon-btn sm" aria-label={L('Nusxalash')} onClick={() => void copy()}><Copy size={16} /></button></div>
            <div className="row unlock-share">
              <a className="btn primary" href={tg} target="_blank" rel="noopener noreferrer" onClick={() => trackUser('referral_share')}><Send size={16} aria-hidden="true" /> {L('Telegram’da yuborish')}</a>
              <button type="button" className="btn" onClick={() => void share()}><Share2 size={16} aria-hidden="true" /> {L('Ulashish')}</button>
            </div>
            <p className="unlock-count muted">{L('Do‘stlar: {0} / {1}', [have, cost])} · {L('do‘st birinchi darsini tugatsa hisoblanadi')}</p>
          </>
        ) : <p className="muted">{L('Yuklanmoqda…')}</p>}
        {msg && <p className="evidence" role="status">{msg}</p>}
      </section>

      {price > 0 && (
        <section className="card unlock-way pay">
          <button type="button" className="btn primary lg" onClick={buy}>{a1 ? L('{0} so‘m — bir martalik', [fmtSum(price)]) : L('{0} so‘m / oy', [fmtSum(price)])} <ArrowRight size={18} aria-hidden="true" /></button>
          {!a1 && <button type="button" className="link-btn unlock-plan" onClick={() => { track('lang_paywall_click'); go('#/pricing'); }}>{L('Barcha tillar bir tarifda: «{0}»', [SALE_PLANS[0]!.title])}</button>}
        </section>
      )}

      <button type="button" className="btn ghost" onClick={() => go('#/til/' + course.id)}>{L('Xaritaga qaytish')}</button>
    </div>
  );
}
