import { ArrowRight } from 'lucide-react';
import { L } from '../i18n';
import { Flag, type FlagCode } from './Flags';

/** Chet tillari kartochkasi (bosh sahifa va landing): ingliz tilidan tashqari kurslarga bir bosishda o'tish. Kurs kodi alohida bo'lakda, bosilganda yuklanadi. */
const TILES: { code: FlagCode; name: () => string }[] = [
  { code: 'de', name: () => L('Nemis tili') },
  { code: 'ko', name: () => L('Koreys tili') },
  { code: 'ru', name: () => L('Rus tili') },
];

export function LangCard() {
  return (
    <section className="card lang-strip" aria-labelledby="ls-h">
      <div className="ls-head"><h3 id="ls-h">{L('Chet tillari')}</h3><a href="#/til">{L('Hammasi')} <ArrowRight size={14} aria-hidden="true" /></a></div>
      <div className="ls-row">
        {TILES.map((t) => (
          <a key={t.code} className="ls-tile" href={`#/til/${t.code}`}>
            <Flag code={t.code} />
            <b>{t.name()}</b>
          </a>
        ))}
      </div>
    </section>
  );
}
