import { Logo } from './Logo';
import { BRAND } from '../brand';
import { useT } from '../i18n';
import { L, getLang } from '../i18n';
import { articlesHref } from '../lib/articles';

/** Ixcham pastki qism: barcha sahifalar menyuda guruhlangan, bu yerda faqat asosiy havolalar. Footer faqat kompyuterda ko'rinadi (telefonda yashirin) — maqolalar havolasi ham shu yerda. */
export function Footer() {
  const t = useT();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-row">
          <a className="logo" href="#/" aria-label={BRAND.name}><Logo size={30} /></a>
          <nav className="footer-links" aria-label={L('Pastki havolalar')}>
            <a href="#/learn">{t('nav.learn')}</a><a href="#/exam">{t('nav.exam')}</a><a href="#/mocks">{t('nav.mocks')}</a><a href="#/pricing">{t('nav.pricing')}</a><a href="#/partners">{L('Hamkorlik')}</a><a href="/vositalar/">{L('Bepul vositalar')}</a><a href={articlesHref(getLang())}>{L('Maqolalar')}</a><a href="/shartlar">{L('Foydalanish shartlari')}</a><a href="/maxfiylik">{L('Maxfiylik siyosati')}</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
