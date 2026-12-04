import { ArrowRight, Volume2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { GRAMMAR, type GrammarPoint } from '../../content/course/ko/grammar';
import { L } from '../../i18n';
import { playAudio, preloadAudio } from '../audio';
import { pronounce } from '../pronounce';
import { isDone } from '../session';
import { loadProgress } from '../store';
import type { CefrLevel, LangCourse } from '../types';

const LANG = 'ko' as const;
const LIMIT = 60;
type Tab = 'grammar' | 'words';
const LEVELS: CefrLevel[] = ['A1', 'A2', 'B1', 'B2'];

const Play = ({ text }: { text: string }) => (
  <button type="button" className="speak-btn ref-play" onClick={() => void playAudio(LANG, text)} aria-label={L('Tinglash')}><Volume2 size={18} aria-hidden="true" /></button>
);

/** Ma'lumotnoma: grammatika qoliplari (misol + audio + darsga havola) va lug'at (qidiruv, o'tilgan so'zlar). */
export function Reference({ course, onGo }: { course: LangCourse; onGo: (hash: string) => void }) {
  const [tab, setTab] = useState<Tab>('grammar');
  const [q, setQ] = useState('');
  const [onlyDone, setOnlyDone] = useState(true);
  const [more, setMore] = useState(LIMIT);
  const p = useMemo(() => loadProgress(course.id), [course]);
  useMemo(() => preloadAudio(LANG), []);

  const words = useMemo(() => {
    const out: { id: string; tx: string; read: string; uz: string; lesson: string; done: boolean }[] = [];
    const seen = new Set<string>();
    for (const m of course.modules) for (const l of m.lessons) for (const c of l.cards) {
      if (c.kind === 'letter' || c.kind === 'syllable' || seen.has(c.tx)) continue; seen.add(c.tx);
      out.push({ id: c.id, tx: c.tx, read: c.read, uz: c.uz, lesson: l.id, done: isDone(p, l.id) });
    }
    return out;
  }, [course, p]);
  const needle = q.trim().toLowerCase();
  const shown = words.filter((w) => (!onlyDone || w.done) && (!needle || w.tx.includes(needle) || w.read.toLowerCase().includes(needle) || w.uz.toLowerCase().includes(needle)));
  const lessonTitle = (id: string) => course.modules.flatMap((m) => m.lessons).find((l) => l.id === id)?.titleUz ?? '';
  const doneOf = (g: GrammarPoint) => isDone(p, g.lesson);

  return (
    <div className="lang-ref">
      <section className="card page-head">
        <h2>{L('Ma’lumotnoma')}</h2>
        <p className="muted">{L('Grammatika qoliplari va lug‘at: bir joyda, audio bilan. Kerakli qolipni topib, shu darsga qaytishingiz mumkin.')}</p>
        <div className="ref-tabs" role="tablist" aria-label={L('Ma’lumotnoma bo‘limlari')}>
          <button type="button" role="tab" aria-selected={tab === 'grammar'} className={`btn${tab === 'grammar' ? ' primary' : ''}`} onClick={() => setTab('grammar')}>{L('Grammatika')} ({GRAMMAR.length})</button>
          <button type="button" role="tab" aria-selected={tab === 'words'} className={`btn${tab === 'words' ? ' primary' : ''}`} onClick={() => setTab('words')}>{L('Lug‘at')} ({words.length})</button>
        </div>
      </section>

      {tab === 'grammar' && LEVELS.map((lv) => {
        const items = GRAMMAR.filter((g) => g.level === lv);
        if (!items.length) return null;
        return (
          <section key={lv} className="card" aria-labelledby={`gr-${lv}`}>
            <h3 id={`gr-${lv}`}>{lv}</h3>
            <ul className="ref-list">
              {items.map((g) => (
                <li key={g.id} className={`ref-item${doneOf(g) ? ' done' : ''}`}>
                  <b>{g.titleUz}</b>
                  <span className="muted">{g.formulaUz}</span>
                  <span className="ref-ex"><span lang="ko">{g.ex}</span> <Play text={g.ex} /> <span className="ann">({pronounce(g.ex)})</span> <span className="muted">— {g.exUz}</span></span>
                  <button type="button" className="link-btn" onClick={() => onGo('#/til/ko/' + g.lesson)}>{lessonTitle(g.lesson)} <ArrowRight size={14} aria-hidden="true" /></button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {tab === 'words' && (
        <section className="card" aria-labelledby="wd-h">
          <h3 id="wd-h">{L('Lug‘at')}</h3>
          <div className="ref-filter">
            <input type="search" className="ref-search" value={q} onChange={(e) => { setQ(e.target.value); setMore(LIMIT); }} placeholder={L('Qidiring: so‘z, o‘qilishi yoki tarjimasi')} aria-label={L('Lug‘atdan qidirish')} />
            <label className="ref-check"><input type="checkbox" checked={onlyDone} onChange={(e) => { setOnlyDone(e.target.checked); setMore(LIMIT); }} /> {L('Faqat o‘tilgan darslardan')}</label>
          </div>
          {shown.length === 0 ? <p className="muted">{onlyDone && !words.some((w) => w.done) ? L('Hali o‘tilgan dars yo‘q: birinchi darsdan boshlang yoki yuqoridagi belgini o‘chiring.') : L('Hech narsa topilmadi.')}</p> : (
            <ul className="ref-list words">
              {shown.slice(0, more).map((w) => (
                <li key={w.id} className="ref-word">
                  <span className="rw-tx" lang="ko">{w.tx}</span>
                  <span className="rw-read muted">{w.read}</span>
                  <span className="rw-uz">{w.uz}</span>
                  <Play text={w.tx} />
                </li>
              ))}
            </ul>
          )}
          {shown.length > more && <button type="button" className="btn" onClick={() => setMore((n) => n + LIMIT)}>{L('Ko‘proq ko‘rsatish')} ({shown.length - more})</button>}
        </section>
      )}
    </div>
  );
}
