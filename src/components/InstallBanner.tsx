import { Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import { dismissBanner, promptInstall, readBannerState, shouldShowBanner, useInstallEnv } from '../lib/install';
import { inTelegram } from '../lib/telegram';
import { track } from '../lib/track';
import { L } from '../i18n';

/** Bosh sahifadagi tasma: telefonda, ikkinchi kirishdan boshlab, ilova o'rnatilmagan bo'lsa. Rad etilsa 7 kun ko'rinmaydi.
 *  Android'da brauzer tayyor bo'lsa — bir bosishda o'rnatish oynasi; boshqa hollarda — ko'rsatma sahifasi. */
export function InstallBanner() {
  const env = useInstallEnv(inTelegram());
  const [hidden, setHidden] = useState(false);
  const s = readBannerState();
  if (hidden || !shouldShowBanner({ platform: env.platform, standalone: env.standalone, installed: s.installed, visits: s.visits, dismissedAt: s.dismissedAt, now: Date.now() })) return null;
  const go = () => { track('install_banner_click'); if (env.hasPrompt && !env.inApp) void promptInstall(); else window.location.hash = '#/ilova'; };
  const close = () => { track('install_banner_dismiss'); dismissBanner(); setHidden(true); };
  return (
    <section className="card install-banner" aria-label={L('Ilovani o‘rnatish')}>
      <span className="blob"><Smartphone /></span>
      <div className="install-banner-txt"><b>{L('Sellzen — telefoningizda ilova')}</b><small>{L('Bosh ekranda ikonka: bir bosishda ochiladi')}</small></div>
      <button type="button" className="btn sm primary" onClick={go}>{L('O‘rnatish')}</button>
      <button type="button" className="icon-btn sm" aria-label={L('Yopish')} onClick={close}><X size={16} /></button>
    </section>
  );
}
