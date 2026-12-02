// Til ochish ekrani: qulflangan darajaga kirganda — ogohlantirish emas, harakat sahifasi:
// 1) do'st taklif qilish (shaxsiy havola shu yerda: nusxalash, Telegram, ulashish; progress va do'stlar holati), 2) bitta tilni to'lov bilan ochish,
// 3) «Tillar» tarifi (hamma tillar). Do'st faol bo'lishi yoki to'lov tushishi 8 soniyada o'zi ko'rinadi.
import { ArrowRight, Check, Copy, Crown, Gift, Lock, Send, Share2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LANG_INFO, LANG_PLAN } from '../../config';
import { getAccount } from '../../lib/account';
import { fmtSum, startPurchase, type PayTrack } from '../../lib/pay';
import { track, trackUser } from '../../lib/track';
import { L } from '../../i18n';
import { JoinForm } from '../../components/JoinForm';
import { tierLessonCount, type Tier } from '../access';
import type { LangCourse, LangLesson } from '../types';
import { inviteLink, unlockWithFriends, useUnlock } from '../unlock';
import { LANG_TEXT } from './langText';

const go = (h: string) => { window.location.hash = h; };

export function LangUnlock({ course, lesson, tier }: { course: LangCourse; lesson?: LangLesson; tier: Exclude<Tier, 'free'> }) {
  const acc = getAccount();
  const [, setAcc] = useState(0);
  const { s, refresh } = useUnlock(true);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { track('lang_paywall_view'); }, []);
  const name = LANG_TEXT[course.id].name();
  const a1 = tier === 'a1';
  const cost = s?.costs[tier] ?? (a1 ? LANG_INFO.a1Friends : LANG_INFO.a2Friends);
  const price = s?.prices[tier] ?? (a1 ? LANG_INFO.a1Price : LANG_INFO.a2Price);
  const have = Math.min(cost, s?.available ?? 0);
  const ready = (s?.available ?? 0) >= cost;
  const n = tierLessonCount(course, tier);
  const link = s ? inviteLink(s.code, course.id) : '';
  const text = L('Men Sellzen’da {0}ni o‘rganyapman — birga o‘rganamiz! Havola orqali kiring:', [name.toLowerCase()]);

  const copy = async () => { try { await navigator.clipboard.writeText(link); setMsg(L('Havola nusxalandi')); } catch { setMsg(link); } trackUser('referral_share'); };
  const share = async () => {
    trackUser('referral_share');
    try { if (navigator.share) { await navigator.share({ title: 'Sellzen', text, url: link }); return; } } catch { /* bekor qilindi */ }
    await copy();
  };
  const tg = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`;
  const open = async () => {
    setBusy(true); setMsg('');
    try { await unlockWithFriends(course.id, tier); track('lang_unlock_invite'); } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  };
  const buy = () => { track('lang_paywall_click'); startPurchase(`lang_${tier}_${course.id}` as PayTrack, 30); };

  return (
    <div className="lang-unlock">
      <section className="card lang-paywall">
        <span className="pw-ico" aria-hidden="true">{a1 ? <Lock size={26} /> : <Crown size={28} />}</span>
        <h2>{a1 ? L('{0}: A1 ni oching', [name]) : L('{0}: A2 va undan yuqorini oching', [name])}</h2>
        {lesson && <p className="muted"><b>{lesson.titleUz}</b></p>}
        <p>{a1 ? L('Boshlanish darslari bepul edi. Keyingi {0} ta A1 darsini ochish uchun do‘st taklif qiling yoki bir marta to‘lang.', [n]) : L('A2 darajasi va undan yuqori ({0} ta dars): do‘stlar bilan yoki oylik to‘lov bilan ochiladi.', [n])}</p>
      </section>

      <section className="card unlock-way invite" aria-labelledby="uw-inv">
        <h3 id="uw-inv"><Gift size={20} aria-hidden="true" /> {L('{0} ta do‘st taklif qiling — bepul oching', [cost])}</h3>
        <p className="muted">{L('Do‘stingiz havolangiz orqali kirib, birinchi darsni tugatsa va Telegram yoki telefon bilan bog‘lansa — hisoblanadi. Ochilgan daraja doimiy qoladi.')}</p>
        {!acc ? (
          <JoinForm title={L('Shaxsiy havolangizni olish uchun kiring')} text={L('Havola hisobingizga bog‘lanadi: do‘stlaringiz shu hisobga yoziladi.')} onJoined={() => { setAcc((x) => x + 1); void refresh(); }} />
        ) : (
          <>
            <div className="invite-bar" role="progressbar" aria-valuemin={0} aria-valuemax={cost} aria-valuenow={have} aria-label={L('Faol do‘stlar')}><i style={{ width: `${(100 * have) / cost}%` }} /></div>
            <p className="unlock-count"><b>{have} / {cost}</b> {L('faol do‘st')}{s && s.pending > 0 ? ` · ${L('{0} tasi hali birinchi darsni tugatmagan', [s.pending])}` : ''}</p>
            {ready ? (
              <button type="button" className="btn primary lg" disabled={busy} onClick={() => void open()}><Check size={18} aria-hidden="true" /> {L('Do‘stlar bilan ochish')}</button>
            ) : s ? (
              <>
                <div className="invite-link"><code>{link.replace(/^https?:\/\//, '')}</code><button type="button" className="icon-btn sm" aria-label={L('Nusxalash')} onClick={() => void copy()}><Copy size={16} /></button></div>
                <div className="row unlock-share">
                  <a className="btn primary" href={tg} target="_blank" rel="noopener noreferrer" onClick={() => trackUser('referral_share')}><Send size={16} aria-hidden="true" /> {L('Telegram’da yuborish')}</a>
                  <button type="button" className="btn" onClick={() => void share()}><Share2 size={16} aria-hidden="true" /> {L('Ulashish')}</button>
                </div>
                <p className="muted small">{L('Yana {0} ta faol do‘st kerak.', [cost - have])}</p>
              </>
            ) : <p className="muted">{L('Yuklanmoqda…')}</p>}
          </>
        )}
        {msg && <p className="evidence" role="status">{msg}</p>}
      </section>

      {price > 0 && (
        <section className="card unlock-way pay" aria-labelledby="uw-pay">
          <h3 id="uw-pay">{L('Yoki to‘lov bilan darhol oching')}</h3>
          <p className="muted">{a1 ? L('Faqat {0}: A1 darslari. Bir martalik to‘lov, obuna emas.', [name]) : L('Faqat {0}: A2 va undan yuqori. 30 kun, keyin xohlasangiz uzaytirasiz.', [name])}</p>
          <button type="button" className="btn primary lg" onClick={buy}>{fmtSum(price)} {L('so‘m')}{a1 ? ` · ${L('bir marta')}` : ` / ${L('oy')}`} <ArrowRight size={18} aria-hidden="true" /></button>
        </section>
      )}

      <section className="card unlock-way plan" aria-labelledby="uw-plan">
        <h3 id="uw-plan"><Crown size={18} aria-hidden="true" /> {L('Barcha tillar shartsiz: «{0}» tarifi', [LANG_PLAN.title])}</h3>
        <p className="muted">{L('Nemis, koreys, rus — barcha darajalar va kasb modullari. All Access va Premium ichida ham bor.')}</p>
        <button type="button" className="btn" onClick={() => { track('lang_paywall_click'); go('#/pricing'); }}>{fmtSum(LANG_PLAN.monthlyUzs)} {L('so‘m')} / {L('oy')}</button>
      </section>

      <button type="button" className="btn ghost" onClick={() => go('#/til/' + course.id)}>{L('Xaritaga qaytish')}</button>
    </div>
  );
}
