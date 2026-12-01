import { Check, CheckCircle2, Copy, Download, EllipsisVertical, ExternalLink, Maximize, RefreshCw, Share, Smartphone, SquarePlus, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getAccount } from '../lib/account';
import { inTelegram } from '../lib/telegram';
import { installMode, isInstalledMarked, promptInstall, useInstallEnv, type InstallMode } from '../lib/install';
import { track } from '../lib/track';
import { L } from '../i18n';

const HOME_URL = 'https://sellzen.uz/ilova';

/** Havolani tashqi brauzerda ochadi: Telegram ichida — Telegram'ning o'z usuli, boshqa joyda — yangi oyna. */
async function openExternal(url: string): Promise<void> {
  // Kirgan o'quvchi uchun bir martalik kod qo'shiladi: tashqi brauzerda qayta kirish talab qilinmaydi
  const tok = getAccount()?.token;
  if (tok && url === HOME_URL) {
    try {
      const r = await fetch('/api/auth/handoff', { method: 'POST', headers: { 'x-token': tok } });
      if (r.ok) { const { code } = await r.json() as { code: string }; url = `https://sellzen.uz/?h=${encodeURIComponent(code)}#/ilova`; }
    } catch { /* oddiy havola — brauzerda qayta kiradi */ }
  }
  const wa = window.Telegram?.WebApp;
  if (wa?.openLink) { try { wa.openLink(url); return; } catch { /* quyida oddiy usul */ } }
  window.open(url, '_blank', 'noopener');
}

function CopyLink({ url }: { url: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    track('install_copy_link');
    try { await navigator.clipboard.writeText(url); }
    catch { const t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch { /* qo'lda nusxalaydi */ } t.remove(); }
    setDone(true); setTimeout(() => setDone(false), 2500);
  };
  return <button type="button" className="btn" onClick={() => void copy()}>{done ? <Check size={16} /> : <Copy size={16} />}  {done ? L('Nusxalandi') : L('Havolani nusxalash')}</button>;
}

function Qr({ url }: { url: string }) {
  const [src, setSrc] = useState('');
  useEffect(() => { let on = true; void import('qrcode-generator').then((m) => { const q = m.default(0, 'M'); q.addData(url); q.make(); if (on) setSrc(q.createDataURL(6, 3)); }).catch(() => undefined); return () => { on = false; }; }, [url]);
  return src ? <img className="install-qr" src={src} width={180} height={180} alt={L('Ilovani telefonda ochish uchun QR kod')} /> : <div className="install-qr skel" aria-hidden="true" />;
}

function Steps({ items }: { items: { icon: React.ReactNode; text: string }[] }) {
  return (
    <ol className="install-steps">
      {items.map((s, i) => <li key={i}><b>{i + 1}</b><span className="install-ic" aria-hidden="true">{s.icon}</span><span>{s.text}</span></li>)}
    </ol>
  );
}

/** «Ilovani o'rnatish» sahifasi: qurilmaga qarab bitta aniq ko'rsatma (Android — tugma, iPhone — 3 qadam, Telegram ichida — brauzerda ochish, kompyuterda — QR). */
export default function Install() {
  const env = useInstallEnv(inTelegram());
  const mode: InstallMode = installMode(env);
  useEffect(() => { track(env.inApp ? 'install_view_inapp' : env.platform === 'ios' ? 'install_view_ios' : env.platform === 'android' ? 'install_view_android' : 'install_view_desktop'); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const [busy, setBusy] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [guide, setGuide] = useState(false); // «o'rnatilgan» belgisi eskirgan bo'lishi mumkin (ilova o'chirilgan): ko'rsatmani qayta ochish
  const install = async () => { setBusy(true); const ok = await promptInstall(); setBusy(false); if (!ok) setDeclined(true); else setGuide(false); };
  const justInstalled = mode !== 'installed' && !guide && isInstalledMarked();

  return (
    <div className="install">
      <section className="card install-hero">
        <span className="install-appicon" aria-hidden="true"><Smartphone size={30} /></span>
        <h1 style={{ margin: '6px 0 4px' }}>{L('Sellzen ilovasi')}</h1>
        <p className="muted" style={{ margin: 0 }}>{L('Telefoningizning bosh ekraniga o‘rnating: bot ham, brauzer ham qidirmaysiz — bir bosishda ochiladi.')}</p>
      </section>

      <ul className="install-benefits">
        <li><Maximize size={18} aria-hidden="true" /><span>{L('To‘liq ekran, brauzer satrisiz')}</span></li>
        <li><Zap size={18} aria-hidden="true" /><span>{L('Tezroq ochiladi, ikonka bosh ekranda')}</span></li>
        <li><RefreshCw size={18} aria-hidden="true" /><span>{L('Yangilanishlar o‘zi keladi — qayta o‘rnatish shart emas')}</span></li>
      </ul>

      {justInstalled && (
        <section className="card install-card ok" data-testid="install-done">
          <h2><CheckCircle2 size={22} aria-hidden="true" /> {L('Ilova o‘rnatildi')}</h2>
          <p>{L('Bosh ekranda Sellzen ikonkasini toping va shu yerdan oching.')}</p>
          <button type="button" className="btn" onClick={() => setGuide(true)}>{L('Ko‘rsatmani qayta ko‘rsatish')}</button>
        </section>
      )}

      {!justInstalled && mode === 'installed' && (
        <section className="card install-card ok">
          <h2><CheckCircle2 size={22} aria-hidden="true" /> {L('Ilova o‘rnatilgan')}</h2>
          <p>{L('Siz hozir Sellzen ilovasidan foydalanyapsiz. Yangilanishlar o‘zi keladi.')}</p>
          <a className="btn primary lg" href="#/">{L('Darslarga o‘tish')}</a>
        </section>
      )}

      {!justInstalled && mode === 'in-app' && (
        <section className="card install-card warn">
          <h2>{L('Bu yerda o‘rnatib bo‘lmaydi')}</h2>
          <p>{L('Telegram yoki boshqa ilova ichidagi brauzerda «bosh ekranga qo‘shish» ishlamaydi. Havolani telefoningiz brauzerida (Chrome yoki Safari) oching:')}</p>
          <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn primary lg" onClick={() => void openExternal(HOME_URL)}><ExternalLink size={18} />  {L('Brauzerda ochish')}</button>
            <CopyLink url={HOME_URL} />
          </div>
          <p className="muted" style={{ marginTop: 14 }}>{env.platform === 'ios' ? L('Tugma ishlamasa: pastdagi yoki yuqoridagi «⋯»/ulashish tugmasini bosib «Safari’da ochish» ni tanlang.') : L('Tugma ishlamasa: yuqori o‘ng burchakdagi «⋮» ni bosib «Chrome’da ochish» (yoki «Brauzerda ochish») ni tanlang.')}</p>
        </section>
      )}

      {!justInstalled && (mode === 'prompt' || mode === 'desktop-prompt') && (
        <section className="card install-card">
          <h2>{L('Bir bosishda o‘rnating')}</h2>
          <button type="button" className="btn primary lg" disabled={busy} onClick={() => void install()}><Download size={18} />  {L('Ilovani o‘rnatish')}</button>
          {declined && <p className="muted" style={{ marginTop: 10 }}>{L('Keyinroq ham o‘rnatishingiz mumkin: bu sahifani qayta oching yoki brauzer menyusidan «Ilovani o‘rnatish» ni tanlang.')}</p>}
        </section>
      )}

      {!justInstalled && mode === 'android-manual' && (
        <section className="card install-card">
          <h2>{L('Ilovani o‘rnatish — 2 qadam')}</h2>
          <Steps items={[
            { icon: <EllipsisVertical size={18} />, text: L('Brauzer menyusini oching (yuqori o‘ng burchakdagi «⋮»)') },
            { icon: <Download size={18} />, text: L('«Ilovani o‘rnatish» yoki «Bosh ekranga qo‘shish» ni tanlang va tasdiqlang') },
          ]} />
          <p className="muted">{L('Eng yaxshi natija Chrome brauzerida.')}</p>
        </section>
      )}

      {!justInstalled && mode === 'ios-other' && (
        <section className="card install-card warn">
          <h2>{L('iPhone’da Safari kerak')}</h2>
          <p>{L('Ilovani o‘rnatish uchun bu sahifani Safari brauzerida oching.')}</p>
          <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}><button type="button" className="btn primary lg" onClick={() => void openExternal(HOME_URL)}><ExternalLink size={18} />  {L('Safari’da ochish')}</button><CopyLink url={HOME_URL} /></div>
        </section>
      )}

      {!justInstalled && (mode === 'ios-safari' || mode === 'ios-other') && (
        <section className="card install-card">
          <h2>{L('iPhone’da o‘rnatish — 3 qadam')}</h2>
          <Steps items={[
            { icon: <Share size={18} />, text: L('Safari pastidagi «Ulashish» tugmasini bosing') },
            { icon: <SquarePlus size={18} />, text: L('Ro‘yxatdan «Bosh ekranga qo‘shish» ni tanlang') },
            { icon: <Check size={18} />, text: L('Yuqoridagi «Qo‘shish» ni bosing — Sellzen ikonkasi bosh ekranda paydo bo‘ladi') },
          ]} />
          <p className="muted">{L('iPhone’da ilovaga birinchi kirishda hisobingizga bir marta qayta kirasiz.')}</p>
        </section>
      )}

      {!justInstalled && mode === 'desktop-qr' && (
        <section className="card install-card">
          <h2>{L('Telefoningizda oching')}</h2>
          <p>{L('Telefon kamerasi bilan QR kodni skanerlang, so‘ng ko‘rsatma bo‘yicha o‘rnating.')}</p>
          <Qr url={`${HOME_URL}?src=qr`} />
          <div style={{ marginTop: 12 }}><CopyLink url={HOME_URL} /></div>
        </section>
      )}

      <p className="muted install-foot">{L('Ilova Sellzen saytining o‘zi: hisobingiz, progress va obunangiz o‘sha-o‘sha qoladi.')}</p>
    </div>
  );
}
