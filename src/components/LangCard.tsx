import { ArrowRight } from 'lucide-react';
import { L } from '../i18n';

/** Bosh sahifadagi kichik taklif: ingliz tilidan tashqari yangi kurs (koreys, beta). Yengil: kurs kodi alohida bo'lakda, bosilganda yuklanadi. */
export function LangCard() {
  return (
    <a className="card lang-promo" href="#/til" aria-label={L('Koreys tili kursi')}>
      <span className="lp-flag" lang="ko" aria-hidden="true">한</span>
      <span className="lp-txt"><b>{L('Yangi: Koreys tili')}</b><small>{L('Hangul’dan B1 gacha va EPS-TOPIK mashqi — kuniga 10 daqiqa')}</small></span>
      <ArrowRight size={18} aria-hidden="true" />
    </a>
  );
}
