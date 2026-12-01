import { ArrowRight, Check, Mic, Snail, Square, Volume2, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { confetti, sfx } from '../../lib/fx';
import { dayKey } from '../../lib/game';
import { getAccount } from '../../lib/account';
import { addXp } from '../../lib/store';
import { SttError, parkMic, recordTurn, recorderSupported, transcribeTurn } from '../../lib/voiceTurn';
import { SpeechError } from '../../lib/speech';
import { track } from '../../lib/track';
import { L } from '../../i18n';
import { playAudio, preloadAudio, stopAudio } from '../audio';
import { composeJamo } from '../hangul';
import { buildSession, grade, PASS_PCT, shuffle, type Answer } from '../session';
import { compareKo, type SpeakResult } from '../speakCheck';
import { applyResults, loadProgress, saveProgress } from '../store';
import type { Card, Exercise, LangCourse, LangLesson } from '../types';
import { JamoKeyboard } from './Keyboard';

const LANG = 'ko' as const;

function Speak({ text, label }: { text: string; label?: string }) {
  return (
    <span className="speak-row">
      <button type="button" className="speak-btn" onClick={() => void playAudio(LANG, text)} aria-label={label ?? L('Tinglash')}><Volume2 size={22} aria-hidden="true" /></button>
      <button type="button" className="speak-btn slow" onClick={() => void playAudio(LANG, text, 0.7)} aria-label={L('Sekinroq tinglash')}><Snail size={20} aria-hidden="true" /></button>
    </span>
  );
}

function LearnView({ card, onNext }: { card: Card; onNext: () => void }) {
  const say = card.say ?? card.tx;
  useEffect(() => { void playAudio(LANG, say); }, [say]);
  return (
    <div className="ex ex-learn">
      <div className="ex-tag">{L('Yangi')}</div>
      <div className="big-tx" lang="ko">{card.tx}</div>
      <div className="read-line">{card.read}</div>
      {!(card.kind === 'letter' && card.uz.startsWith(card.read)) && <div className="uz-line">{card.uz}</div>}
      {card.note && <p className="note-line">{card.note}</p>}
      <Speak text={say} />
      <button type="button" className="btn primary lg ex-next" onClick={onNext}>{L('Davom etish')} <ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  );
}

function PickView({ ex, onDone }: { ex: Extract<Exercise, { kind: 'pick' }>; onDone: (ok: boolean, answer: string) => void }) {
  const [chosen, setChosen] = useState<number | null>(null);
  useEffect(() => { setChosen(null); if (ex.mode === 'hear' && ex.say) void playAudio(LANG, ex.say); }, [ex]);
  const hearToTx = ex.options.some((o) => /[ᄀ-ᇿ㄰-㆏가-힣]/.test(o));
  const q = ex.mode === 'hear' ? L('Nimani eshitdingiz?') : ex.mode === 'back' ? L('Koreyscha qaysi?') : ex.mode === 'read' ? L('Qanday o‘qiladi?') : L('Bu nima?');
  return (
    <div className="ex">
      <div className="ex-q">{q}</div>
      {ex.mode === 'hear' ? <div className="ex-hear"><Speak text={ex.say ?? ''} /></div>
        : <div className={ex.mode === 'back' ? 'uz-big' : 'big-tx'} lang={ex.mode === 'back' ? undefined : 'ko'}>{ex.prompt}{ex.mode !== 'back' && ex.say && <Speak text={ex.say} />}</div>}
      <div className="opts" role="group" aria-label={L('Javob variantlari')}>
        {ex.options.map((o, i) => {
          const state = chosen === null ? '' : i === ex.answer ? ' ok' : i === chosen ? ' bad' : '';
          return <button key={o} type="button" className={`opt${state}${hearToTx && ex.mode !== 'back' ? ' ko' : ''}${ex.mode === 'back' ? ' ko' : ''}`} disabled={chosen !== null} lang={ex.mode === 'back' || (ex.mode === 'hear' && hearToTx) ? 'ko' : undefined}
            onClick={() => { setChosen(i); onDone(i === ex.answer, ex.options[ex.answer]!); }}>{o}</button>;
        })}
      </div>
    </div>
  );
}

function BuildView({ ex, onDone }: { ex: Extract<Exercise, { kind: 'build' }>; onDone: (ok: boolean, answer: string) => void }) {
  const [used, setUsed] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);
  useEffect(() => { setUsed([]); setLocked(false); }, [ex]);
  const picked = used.map((i) => ex.tiles[i]!);
  const check = () => { setLocked(true); onDone(grade(ex, { tiles: picked }), ex.answer); };
  return (
    <div className="ex">
      <div className="ex-q">{L('Gapni koreyscha tuzing')}</div>
      <div className="uz-big">{ex.promptUz}</div>
      <div className="build-line" lang="ko" aria-live="polite">{picked.length ? picked.map((t, k) => <button key={k} type="button" className="tile on" disabled={locked} onClick={() => setUsed(used.filter((_, j) => j !== k))}>{t}</button>) : <span className="jamo-ph">{L('So‘zlarni tanlang')}</span>}</div>
      <div className="tiles" lang="ko">{ex.tiles.map((t, i) => <button key={i} type="button" className="tile" disabled={locked || used.includes(i)} onClick={() => setUsed([...used, i])}>{t}</button>)}</div>
      <button type="button" className="btn primary lg ex-next" disabled={locked || picked.length === 0} onClick={check}>{L('Tekshirish')}</button>
    </div>
  );
}

function TypeView({ ex, onDone }: { ex: Extract<Exercise, { kind: 'type' }>; onDone: (ok: boolean, answer: string) => void }) {
  const [raw, setRaw] = useState('');
  const [locked, setLocked] = useState(false);
  useEffect(() => { setRaw(''); setLocked(false); }, [ex]);
  const check = () => { setLocked(true); onDone(grade(ex, { text: composeJamo(raw) }), ex.answer); };
  return (
    <div className="ex">
      <div className="ex-q">{L('Koreyscha yozing')}</div>
      <div className="uz-big">{ex.promptUz}{ex.say && <Speak text={ex.say} />}</div>
      <JamoKeyboard value={raw} onChange={setRaw} disabled={locked} />
      <button type="button" className="btn primary lg ex-next" disabled={locked || !raw} onClick={check}>{L('Tekshirish')}</button>
    </div>
  );
}

/** Gapirish: eshiting → takrorlab ayting → server koreyscha taniydi → bo'g'in va jamo darajasida solishtiriladi. Bir necha urinish bepul; eng yaxshisi hisobga olinadi. */
function SpeakView({ ex, onDone, onSkip }: { ex: Extract<Exercise, { kind: 'speak' }>; onDone: (ok: boolean, correct: string, silent?: boolean) => void; onSkip: () => void }) {
  const [phase, setPhase] = useState<'idle' | 'rec' | 'proc' | 'res'>('idle');
  const [lvl, setLvl] = useState(0);
  const [res, setRes] = useState<SpeakResult | null>(null);
  const [best, setBest] = useState<SpeakResult | null>(null);
  const [err, setErr] = useState('');
  const [tries, setTries] = useState(0);
  const endRef = useRef<(() => void) | null>(null);
  const sig = useRef({ cancelled: false });
  useEffect(() => { void playAudio(LANG, ex.say); return () => { sig.current.cancelled = true; endRef.current?.(); parkMic(); }; }, [ex]);

  const start = async () => {
    stopAudio(); setErr(''); setPhase('rec'); setLvl(0); sig.current = { cancelled: false };
    try {
      const rec = await recordTurn({ silenceMs: 1300, maxMs: 12_000, noSpeechMs: 6000, endRef, signal: sig.current, onLevel: setLvl });
      if (!rec.blob) { setErr(rec.heard === false ? L('Mikrofondan ovoz kelmadi. Telefonni og‘izga yaqinroq tuting, mikrofon ruxsatini tekshiring va yana bosing.') : L('Gapingiz tanilmadi. Sekinroq va aniqroq ayting, yana bosing.')); setPhase('idle'); return; }
      setPhase('proc');
      const t = await transcribeTurn(rec, 'ko');
      if (!t.text.trim()) { setErr(L('Gapingiz tanilmadi. Sekinroq va aniqroq ayting, yana bosing.')); setPhase('idle'); return; }
      const r = compareKo(ex.tx, t.text);
      setRes(r); setBest((b) => (!b || r.pct > b.pct ? r : b)); setTries((n) => n + 1); setPhase('res'); track('lang_speak_ko');
    } catch (e) {
      setErr(e instanceof SttError ? e.message : e instanceof SpeechError ? (e.code === 'denied' ? L('Mikrofonga ruxsat berilmagan. Brauzer sozlamalarida ruxsat bering.') : e.code === 'nomic' ? L('Mikrofon topilmadi.') : L('Gapingiz tanilmadi. Sekinroq va aniqroq ayting, yana bosing.')) : L('Gapingiz tanilmadi. Sekinroq va aniqroq ayting, yana bosing.'));
      setPhase('idle');
    }
  };

  return (
    <div className="ex ex-speak">
      <div className="ex-q">{L('Eshiting va takrorlab ayting')}</div>
      <div className="big-tx" lang="ko">{ex.tx}</div>
      <div className="read-line">{ex.read}</div>
      <div className="uz-line">{ex.uz}</div>
      <Speak text={ex.say} />
      {phase === 'rec' ? (
        <div className="mic-live" role="status">
          <span className="mic-meter" aria-hidden="true" style={{ '--lvl': lvl } as CSSProperties}><i /></span>
          <span className="muted">{L('Tinglayapman…')}</span>
          <button type="button" className="btn primary lg" onClick={() => endRef.current?.()}><Square size={16} aria-hidden="true" /> {L('Tugatdim')}</button>
        </div>
      ) : phase === 'proc' ? <p className="muted" role="status">{L('Tekshirilmoqda…')}</p>
        : <button type="button" className={`btn lg${phase === 'res' ? '' : ' primary'}`} onClick={() => void start()}><Mic size={18} aria-hidden="true" /> {phase === 'res' ? L('Qayta aytish') : L('Aytish')}</button>}
      {err && <p className="bad" role="alert">{err}</p>}
      {res && phase === 'res' && (
        <div className={`sp-res ${res.ok ? 'ok' : 'bad'}`} role="status">
          <b>{res.ok ? L('Aniq aytdingiz!') : L('Yana bir urinib ko‘ring')} · {L('Mos kelish: {0}%', [res.pct])}</b>
          <div className="sp-diff" lang="ko" aria-label={L('Bo‘g‘inlar bo‘yicha')}>{res.diff.map((d, k) => <span key={k} className={d.state}>{d.t}</span>)}</div>
          <small className="muted">{L('Siz aytdingiz')}: <span lang="ko">{res.heard}</span></small>
          {res.tips.map((t) => <p key={t} className="sp-tip">{t}</p>)}
        </div>
      )}
      <div className="sp-actions">
        {best && phase === 'res' && <button type="button" className="btn primary lg" onClick={() => onDone(best.ok, '', true)}>{L('Davom etish')} <ArrowRight size={18} aria-hidden="true" /></button>}
        {phase !== 'rec' && phase !== 'proc' && !best && tries === 0 && <button type="button" className="link-btn" onClick={onSkip}>{L('O‘tkazib yuborish')}</button>}
        {phase !== 'rec' && phase !== 'proc' && !!err && !best && <button type="button" className="link-btn" onClick={onSkip}>{L('O‘tkazib yuborish')}</button>}
      </div>
    </div>
  );
}

function MatchView({ ex, onDone }: { ex: Extract<Exercise, { kind: 'match' }>; onDone: (ok: boolean, answer: string) => void }) {
  const left = useMemo(() => ex.pairs.map((p) => ({ id: p.id, t: p.a })), [ex]);
  const right = useMemo(() => shuffle(ex.pairs.map((p) => ({ id: p.id, t: p.b })), Math.random), [ex]);
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [miss, setMiss] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);
  useEffect(() => { setSel(null); setDone([]); setMiss(0); }, [ex]);
  const tapRight = (id: string) => {
    if (!sel) return;
    if (sel === id) { const nd = [...done, id]; setDone(nd); setSel(null); sfx('ok'); if (nd.length === ex.pairs.length) onDone(miss === 0, ''); }
    else { setMiss(miss + 1); setFlash(id); setTimeout(() => setFlash(null), 450); sfx('bad'); }
  };
  return (
    <div className="ex">
      <div className="ex-q">{L('Juftini toping')}</div>
      <div className="match">
        <div className="match-col" lang="ko">{left.map((l) => <button key={l.id} type="button" className={`opt ko${sel === l.id ? ' sel' : ''}${done.includes(l.id) ? ' ok' : ''}`} disabled={done.includes(l.id)} onClick={() => { setSel(l.id); { const pr = ex.pairs.find((p) => p.id === l.id)!; void playAudio(LANG, pr.say ?? pr.a); }; }}>{l.t}</button>)}</div>
        <div className="match-col">{right.map((r) => <button key={r.id} type="button" className={`opt${done.includes(r.id) ? ' ok' : ''}${flash === r.id ? ' bad' : ''}`} disabled={done.includes(r.id)} onClick={() => tapRight(r.id)}>{r.t}</button>)}</div>
      </div>
    </div>
  );
}

const cardOf = (course: LangCourse, id: string): Card | undefined => course.modules.flatMap((m) => m.lessons).flatMap((l) => l.cards).find((c) => c.id === id);

/** Dars sessiyasi: mashqlar ketma-ketligi, har javobdan keyin qisqa fikr, xatolar oxirida bir marta qayta so'raladi (jazosiz). */
export function Player({ course, lesson, build, passPct = PASS_PCT, onExit, onFinished }: {
  course: LangCourse; lesson: LangLesson; build?: () => Exercise[]; passPct?: number;
  onExit: () => void; onFinished: (r: { pct: number; passed: boolean; xp: number }) => void;
}) {
  const [queue, setQueue] = useState<Exercise[]>(() => build ? build() : buildSession({ course, lesson, progress: loadProgress(LANG), now: Date.now(), rnd: Math.random, speak: !!getAccount() && recorderSupported() }));
  const [i, setI] = useState(0);
  const [fb, setFb] = useState<{ ok: boolean; correct: string; card?: Card } | null>(null);
  const results = useRef<{ id: string; ok: boolean }[]>([]);
  const firstTry = useRef(new Set<number>());
  const retried = useRef(new Set<number>());
  const scored = useRef({ ok: 0, total: 0 });
  const [finished, setFinished] = useState<{ pct: number; passed: boolean; xp: number } | null>(null);
  useEffect(() => { preloadAudio(LANG); track('lang_start_ko'); }, []);

  const ex = queue[i];
  const total = queue.length;

  const answered = (ok: boolean, correct: string, silent = false) => {
    if (!ex) return;
    if (!firstTry.current.has(i) && !retried.current.has(i)) {
      firstTry.current.add(i);
      scored.current.total++; if (ok) scored.current.ok++;
      const ids = ex.kind === 'pick' || ex.kind === 'type' ? [ex.cardId] : ex.kind === 'match' ? ex.pairs.map((p) => p.id) : [];
      for (const id of ids) results.current.push({ id, ok });
      if (!ok && ex.kind !== 'speak') { const again = queue.length; retried.current.add(again); setQueue((q) => [...q, ex]); } // xato: oxirida yana bir marta
    }
    sfx(ok ? 'ok' : 'bad');
    if (silent) { next(); return; } // gapirish: o'z natija paneli bor
    const card = ex.kind === 'pick' || ex.kind === 'type' ? cardOf(course, ex.cardId) : undefined;
    setFb({ ok, correct, card });
  };

  const next = () => {
    setFb(null);
    if (i + 1 < queue.length) { setI(i + 1); return; }
    // yakun
    const pct = scored.current.total ? Math.round((100 * scored.current.ok) / scored.current.total) : 100;
    const passed = pct >= passPct;
    const prog = applyResults(loadProgress(LANG), lesson.id, results.current, pct, Date.now());
    saveProgress(LANG, prog);
    const xp = passed ? 15 + Math.round(pct / 10) : 5;
    addXp(xp, 'lesson', `${lesson.id}:${dayKey()}`);
    if (passed) { confetti(60); sfx('level'); }
    track('lang_done_ko');
    const r = { pct, passed, xp };
    setFinished(r); onFinished(r);
  };

  if (finished) return null;
  if (!ex) return null;
  const pctBar = Math.round((i / total) * 100);

  return (
    <div className="player">
      <div className="player-top">
        <button type="button" className="icon-btn" onClick={onExit} aria-label={L('Chiqish')}><X size={20} aria-hidden="true" /></button>
        <div className="pbar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pctBar} aria-label={L('Dars bo‘yicha')}><i style={{ width: `${pctBar}%` }} /></div>
      </div>
      <div className="player-body">
        {ex.kind === 'learn' && <LearnView key={i} card={ex.card} onNext={next} />}
        {ex.kind === 'pick' && <PickView key={i} ex={ex} onDone={answered} />}
        {ex.kind === 'build' && <BuildView key={i} ex={ex} onDone={answered} />}
        {ex.kind === 'type' && <TypeView key={i} ex={ex} onDone={answered} />}
        {ex.kind === 'speak' && <SpeakView key={i} ex={ex} onDone={answered} onSkip={next} />}
        {ex.kind === 'match' && <MatchView key={i} ex={ex} onDone={answered} />}
      </div>
      {fb && (
        <div className={`fb ${fb.ok ? 'ok' : 'bad'}`} role="status">
          <div className="fb-head">{fb.ok ? <><Check size={20} aria-hidden="true" /> {L('To‘g‘ri!')}</> : <><X size={20} aria-hidden="true" /> {L('Aniq javob')}</>}</div>
          {!fb.ok && fb.correct && <div className="fb-ans" lang="ko">{fb.correct}</div>}
          {fb.card && <div className="fb-card"><span lang="ko" className="fb-ko">{fb.card.tx}</span> · {fb.card.read} · {fb.card.uz}</div>}
          <button type="button" className="btn primary lg" autoFocus onClick={next}>{L('Davom etish')} <ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      )}
    </div>
  );
}

export type { Answer };
