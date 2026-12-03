import { Rich } from './Accent';
import { Clock, Target, TrendingUp } from 'lucide-react';
import { gain, lastDays, skillBands, studyPlan } from '../lib/progress';
import { loadResults } from '../lib/storage';
import { useProfile } from '../lib/store';
import { L } from '../i18n';

const SKILL: Record<string, string> = { reading: 'Reading', listening: 'Listening', speaking: 'Speaking' };

/** Boshlang'ich → hozirgi → maqsad: o'sish va keyingi qadam. Hammasi TAXMINIY (qurilmadagi natijalardan). */
export function ProgressCard() {
  const p = useProfile();
  if (!p.level || p.baselineBand === null) return null;
  const results = loadResults();
  const g = gain(p, results);
  const sb = skillBands(results);
  const plan = studyPlan(p, results);
  const days = lastDays(p.activity, 14);
  const max = Math.max(20, ...days.map((d) => d.xp));
  const base = p.baselineBand, cur = g.current ?? base, tgt = Math.max(p.target, cur);
  const pct = (v: number) => `${Math.min(100, Math.max(0, ((v - base) / Math.max(0.5, tgt - base)) * 100))}%`;
  const delta = g.delta ?? 0;
  return (
    <section className="card progress-card">
      <div className="myplan-head">
        <div>
          <span className="eyebrow"><TrendingUp size={15} />  {L('Sizning o‘sishingiz')}</span>
          <h2 style={{ margin: '4px 0' }}>{base.toFixed(1)} → <span className="lvl-inline">{cur.toFixed(1)}</span> → {p.target.toFixed(1)}</h2>
          <p className="evidence">
            {delta > 0 ? <b className="ok">+{delta.toFixed(1)}  {L('band o‘sdi.')}</b> : delta < 0 ? L('Hozircha pasayish: yana mashq qiling.') : L('Mashq qilgan sari o‘sish shu yerda ko‘rinadi.')}
          </p>
        </div>
        <div className="gainbadge" title={L('Hozirgi band')}>{cur.toFixed(1)}</div>
      </div>
      <div className="journey" aria-label={L('Maqsad sari yo‘l')}>
        <div className="bar"><i style={{ width: pct(cur) }} /></div>
        <div className="journey-marks"><span>{base.toFixed(1)}</span><span>{tgt.toFixed(1)}</span></div>
      </div>
      <div className="skills">
        {(['reading', 'listening', 'speaking'] as const).map((k) => (
          <div key={k} className="skill"><span>{SKILL[k]}</span><b>{sb[k] !== undefined ? (sb[k] as number).toFixed(1) : '—'}</b></div>
        ))}
      </div>
      <div className="plan-note">
        <p><Target size={15} style={{ verticalAlign: -2 }} />  <Rich text={L('Maqsadgacha *{0} soat* mashq.', [plan.hours])} /> {p.examDate && plan.daysLeft !== null ? <Rich text={L('Imtihongacha *{0} kun*: kuniga *~{1} daqiqa*.', [plan.daysLeft, plan.minutesPerDay])} /> : <Rich text={L('Kuniga *{0} daqiqa* bilan *~{1} hafta*.', [plan.minutesPerDay, plan.weeksNeeded])} />}</p>
        {!plan.realistic && <p className="warn">{L('Muddat qisqa — maqsad yoki sanani o‘zgartiring.')}</p>}
        {plan.hours > 0 && <p><Clock size={15} style={{ verticalAlign: -2 }} />  <Rich text={L('Birinchi navbatda: *{0}* (eng pasti birinchi).', [plan.focus.map((k) => SKILL[k]).join(' → ')])} /></p>}
      </div>
      <div className="spark" aria-label={L('Oxirgi 14 kun faolligi')}>
        {days.map((d) => <i key={d.day} title={`${d.day}: ${d.xp} XP`} style={{ height: `${Math.max(6, (d.xp / max) * 44)}px`, opacity: d.xp ? 1 : 0.25 }} />)}
      </div>
    </section>
  );
}
