import { ArrowRight, Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import { track } from '../../lib/track';
import { L } from '../../i18n';
import { hangulCheck, MINUTES_OPTIONS, placementItems, placementOutcome, planSummary, PLACE_HANGUL_PCT, PLACE_MODULE_PCT } from '../session';
import { savePlan } from '../store';
import type { Exercise, Goal, LangCourse, LangLesson } from '../types';
import { Player } from './Player';

type Know = 'no' | 'some' | 'yes';
type Stage = { kind: 'know' } | { kind: 'test'; module: number } | { kind: 'goal' } | { kind: 'minutes' } | { kind: 'result' };

const GOAL_LABEL: Record<Goal, () => string> = {
  work: () => L('Koreyada ishlash (EPS-TOPIK)'), study: () => L('Koreyada o‘qish'), daily: () => L('Kundalik muloqot va sayohat'), fun: () => L('Qiziqish: K-drama, K-pop'),
};
const GOAL_TIP: Record<Goal, () => string> = {
  work: () => L('Ish uchun eng muhimi — eshitib tushunish va o‘qish. Ish joyi so‘zlari keyingi bo‘limlarda.'),
  study: () => L('O‘qish uchun to‘rt ko‘nikma ham kerak: yozish va gapirishga alohida e’tibor beramiz.'),
  daily: () => L('Kundalik hayot uchun gapirish va tinglash birinchi o‘rinda.'),
  fun: () => L('Qiziqish uchun tinglash va o‘qishdan boshlaymiz — qo‘shiq va serial tushunarli bo‘ladi.'),
};

/** Daraja testi (3–4 daqiqa) + maqsad + kunlik vaqt → shaxsiy reja. Jim test: javoblar ko'rsatilmaydi, XP berilmaydi. Noldan boshlovchi testsiz boshlaydi. */
export function Placement({ course, onDone }: { course: LangCourse; onDone: (to: string) => void }) {
  const [stage, setStage] = useState<Stage>({ kind: 'know' });
  const [know, setKnow] = useState<Know | null>(null);
  const [passed, setPassed] = useState<string[]>([]);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [minutes, setMinutes] = useState<number | null>(null);
  const [result, setResult] = useState<{ startId: string | null; days: number; remaining: number; perDay: number; tested: boolean } | null>(null);
  const probe: LangLesson = useMemo(() => ({ id: `${course.id}.placement`, titleUz: L('Daraja testi'), canDoUz: '', minutes: 4, blocks: [], cards: [] }), [course]);
  const mods = course.modules;

  const after = (nextPassed: string[], i: number) => {
    // keyingi modul testi yoki natija: Hangul'dan keyingi modullar ketma-ket tekshiriladi, birinchi o'tolmagan joyda to'xtaydi
    if (i + 1 < mods.length) setStage({ kind: 'test', module: i + 1 }); else { setPassed(nextPassed); setStage({ kind: 'goal' }); }
    setPassed(nextPassed);
  };
  const finish = (g: Goal, m: number) => {
    const out = placementOutcome(course, passed);
    const now = Date.now();
    const plan = { goal: g, minutes: m, at: now, startLesson: out.start?.id ?? null, tested: know !== 'no' };
    const p = savePlan(course.id, plan, { lessonIds: out.doneIds, pct: 80 }, now);
    const s = planSummary(course, p, m);
    setResult({ startId: out.start?.id ?? null, days: s.days, remaining: s.remaining, perDay: s.perDay, tested: plan.tested });
    track('lang_plan_ko');
    setStage({ kind: 'result' });
  };

  if (stage.kind === 'know') {
    return (
      <div className="card lang-q">
        <h2>{L('Koreys yozuvini (Hangul) bilasizmi?')}</h2>
        <p className="muted">{L('Sizga mos joydan boshlaymiz. Test 3–4 daqiqa, javoblar ko‘rsatilmaydi — xato qilishdan qo‘rqmang.')}</p>
        <div className="q-opts">
          {([['no', L('Yo‘q, noldan boshlayman')], ['some', L('Ba’zi harflarni bilaman')], ['yes', L('Ha, o‘qiy olaman')]] as [Know, string][]).map(([k, t]) => (
            <button key={k} type="button" className="opt" onClick={() => { setKnow(k); if (k === 'no') setStage({ kind: 'goal' }); else setStage({ kind: 'test', module: 0 }); }}>{t}</button>
          ))}
        </div>
      </div>
    );
  }
  if (stage.kind === 'test') {
    const i = stage.module;
    const mod = mods[i]!;
    const build = (): Exercise[] => (i === 0 ? hangulCheck(course, Math.random, 10) : placementItems(course, mod, Math.random, 4));
    return <Player key={`t${i}`} course={course} lesson={probe} build={build} quiet passPct={i === 0 ? PLACE_HANGUL_PCT : PLACE_MODULE_PCT} onExit={() => setStage({ kind: 'know' })}
      onFinished={(r) => { if (r.passed) after([...passed, mod.id], i); else { setStage({ kind: 'goal' }); } }} />;
  }
  if (stage.kind === 'goal') {
    return (
      <div className="card lang-q">
        <h2>{L('Koreys tilini nima uchun o‘rganasiz?')}</h2>
        <div className="q-opts">
          {(Object.keys(GOAL_LABEL) as Goal[]).map((g) => <button key={g} type="button" className="opt" onClick={() => { setGoal(g); setStage({ kind: 'minutes' }); }}>{GOAL_LABEL[g]()}</button>)}
        </div>
      </div>
    );
  }
  if (stage.kind === 'minutes') {
    return (
      <div className="card lang-q">
        <h2>{L('Kuniga necha daqiqa ajrata olasiz?')}</h2>
        <p className="muted">{L('Kam, lekin har kuni — katta, lekin ba’zan emas, deganidan yaxshiroq. Kamida 10 daqiqa tavsiya etamiz.')}</p>
        <div className="q-opts">
          {MINUTES_OPTIONS.map((m) => <button key={m} type="button" className="opt" onClick={() => { setMinutes(m); finish(goal!, m); }}>{m} {L('daqiqa')}</button>)}
        </div>
      </div>
    );
  }
  const start = result?.startId ? mods.flatMap((m) => m.lessons).find((l) => l.id === result.startId) : null;
  return (
    <div className="card lang-done">
      <div className="done-ring ok"><Check size={44} aria-hidden="true" /></div>
      <h2>{L('Shaxsiy rejangiz tayyor')}</h2>
      {start ? <p>{L('Boshlanish nuqtasi')}: <b>{start.titleUz}</b></p> : <p>{L('Siz mavjud darslarni allaqachon bilasiz — takrorlash bilan mustahkamlang.')}</p>}
      <ul className="plan-list">
        <li>{L('Kuniga {0} daqiqa', [minutes ?? 0])} · {result?.perDay} {L('dars/kun')}</li>
        {!!result?.remaining && <li>{L('Mavjud {0} ta darsni taxminan {1} kunda tugatasiz', [result.remaining, result.days])}</li>}
        {goal && <li>{GOAL_TIP[goal]()}</li>}
      </ul>
      <button type="button" className="btn primary lg" onClick={() => onDone('#/til/ko')}>{L('Boshlash')} <ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  );
}
