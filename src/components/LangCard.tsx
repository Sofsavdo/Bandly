import { ArrowRight } from 'lucide-react';
import { L } from '../i18n';

/** Chet tillari kartochkasi (bosh sahifa va landing): ingliz tilidan tashqari kurslarga bir bosishda o'tish. Kurs kodi alohida bo'lakda, bosilganda yuklanadi. */
const TILES = [
  { code: 'de', flag: 'DE', name: () => L('Nemis tili'), sub: () => L('Ish va Ausbildung uchun') },
  { code: 'ko', flag: '한', name: () => L('Koreys tili'), sub: () => L('EPS-TOPIK va kundalik') },
  { code: 'ru', flag: 'РУ', name: () => L('Rus tili'), sub: () => L('Erkin gapirish') },
] as const;

export function LangCard() {
  return (
    <section className="card lang-strip" aria-labelledby="ls-h">
      <div className="ls-head"><h3 id="ls-h">{L('Chet tillari')}</h3><a href="#/til">{L('Hammasi')} <ArrowRight size={14} aria-hidden="true" /></a></div>
      <div className="ls-row">
        {TILES.map((t) => (
          <a key={t.code} className="ls-tile" href={`#/til/${t.code}`}>
            <span className="lp-flag" aria-hidden="true">{t.flag}</span>
            <b>{t.name()}</b>
            <small>{t.sub()}</small>
          </a>
        ))}
      </div>
      <p className="ls-note muted">{L('Beta: hozircha bepul. Har kuni 10 daqiqa, o‘zbekcha tushuntirish bilan.')}</p>
    </section>
  );
}
