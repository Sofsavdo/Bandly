import { ArrowRight, CheckCircle2, Circle, ClipboardCheck, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { listeningTests, readingTests } from '../content/mockTests';
import { levelIndex } from '../lib/levels';
import { recordMock } from '../lib/history';
import { syncMock } from '../lib/bands';
import { loadResults, type ResultRecord } from '../lib/storage';
import { setLevelFromExam, useProfile } from '../lib/store';
import { Illo } from '../components/Illo';
import { CertNotice } from '../components/CertNotice';
import { getAccount } from '../lib/account';
import { L } from '../i18n';

import { loadFull, saveFull, type FullState as State } from '../lib/fullExam';

type Kind = 'listening' | 'reading' | 'writing' | 'speaking';
const headers = () => ({ 'content-type': 'application/json', 'x-token': getAccount()?.token ?? '' });
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Serverda sessiya ochish: tarmoq/server xatosida 3 marta urinadi (0,6 s → 1,8 s); 4xx (limit, test xato) — qayta urinmaydi. */
async function openSession(listeningId: string, readingId: string): Promise<{ id: string; startedAt: number }> {
  let last = L('Internet aloqasini tekshiring va qayta urinib ko‘ring');
  for (let i = 0; i < 3; i++) {
    if (i) await wait(600 * 3 ** (i - 1));
    try {
      const x = await fetch('/api/exam/full/start', { method: 'POST', headers: headers(), body: JSON.stringify({ listeningId, readingId }), signal: AbortSignal.timeout(10_000) });
      const j = await x.json().catch(() => ({})) as { id?: string; startedAt?: number; error?: string };
      if (x.ok && j.id) return { id: j.id, startedAt: Number(j.startedAt) };
      if (x.status < 500) throw Object.assign(new Error(j.error ?? String(x.status)), { final: true });
      last = j.error ?? last;
    } catch (e) { if ((e as { final?: boolean }).final) throw e; }
  }
  throw new Error(last);
}

/** Server tasdiqlagan bo'limlar (sessiyaga bog'langan). Sahifaga qaytilganda yangilanadi. */
function useServerParts(sessionId?: string): Kind[] | null {
  const [done, setDone] = useState<Kind[] | null>(null);
  useEffect(() => {
    if (!sessionId) return;
    const load = () => void fetch(`/api/exam/full/${sessionId}`, { headers: headers() }).then((x) => (x.ok ? x.json() : null)).then((j: { done?: Kind[] } | null) => { if (j?.done) setDone(j.done); }).catch(() => undefined);
    load();
    const vis = () => { if (document.visibilityState === 'visible') load(); };
    document.addEventListener('visibilitychange', vis); window.addEventListener('focus', load);
    return () => { document.removeEventListener('visibilitychange', vis); window.removeEventListener('focus', load); };
  }, [sessionId]);
  return done;
}

const nearest = <T extends { level: Parameters<typeof levelIndex>[0] }>(list: T[], level: Parameters<typeof levelIndex>[0]): T =>
  [...list].sort((a, b) => Math.abs(levelIndex(a.level) - levelIndex(level)) - Math.abs(levelIndex(b.level) - levelIndex(level)))[0];

const since = (results: ResultRecord[], t0: number, pred: (r: ResultRecord) => boolean) => results.find((r) => Date.parse(r.date) >= t0 && pred(r));

/** Natija qurilmaga va (hisob bo'lsa) serverga yoziladi — o'sishni boshlang'ichdan o'lchash uchun. Bir xil natija qayta yozilmaydi. */
function RecordMock({ entry, final }: { entry: Parameters<typeof recordMock>[0]; final: boolean }) {
  const key = JSON.stringify(entry);
  useEffect(() => { recordMock(entry); syncMock(entry); }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  // 4 bo'lim tugagach daraja shu natijadan yangilanadi (daraja testini qayta topshirish shart emas)
  useEffect(() => { if (final) setLevelFromExam(entry.overall, entry.at); }, [final, key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/** 4 bo'lim tugagach: server o'z natijalaridan to'liq imtihon natijasini yig'adi va sertifikat beradi (bir imtihon — bir marta). */
function FullCert({ st }: { st: State }) {
  const [r, setR] = useState<{ issued: { id: string; type: string }[]; missing: string[] } | null>(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    void fetch('/api/exam/full', { method: 'POST', headers: headers(), body: JSON.stringify({ sessionId: st.sessionId }) })
      .then(async (x) => { const j = await x.json().catch(() => ({})) as { certificates?: { id: string; type: string }[]; certMissing?: string[]; error?: string }; if (!x.ok) throw new Error(j.error ?? String(x.status)); setR({ issued: j.certificates ?? [], missing: j.certMissing ?? [] }); })
      .catch((e: Error) => setErr(e.message));
  }, [st.sessionId]);
  if (err) return <p className="notice">{err}</p>;
  return r ? <CertNotice issued={r.issued} missing={r.missing} /> : null;
}

export default function FullExam() {
  const p = useProfile();
  const [st, setSt] = useState<State | null>(loadFull());
  const results = loadResults();

  const [busy, setBusy] = useState(false);
  const [startErr, setStartErr] = useState('');
  const start = async () => {
    // To'liq IELTS testlaridan o'quvchi hali topshirmagani (natijalar tarixida nomi yo'q); hammasi topshirilgan bo'lsa — eng uzoq vaqt oldin topshirilgani
    const pick = <T extends { id: string; title: string; exam?: string; sections?: unknown[] }>(list: T[], kind: 'reading' | 'listening'): T | undefined => {
      const full = list.filter((t) => t.sections?.length && t.exam !== 'cefr');
      const done = results.filter((r) => r.kind === kind);
      return full.find((t) => !done.some((r) => r.title === t.title)) ?? [...full].sort((x, y) => Date.parse(done.find((r) => r.title === x.title)?.date ?? '0') - Date.parse(done.find((r) => r.title === y.title)?.date ?? '0'))[0];
    };
    const s: State = { startedAt: Date.now(), listeningId: (pick(listeningTests, 'listening') ?? nearest(listeningTests, p.level ?? 'B1')).id, readingId: (pick(readingTests, 'reading') ?? nearest(readingTests, p.level ?? 'B1')).id, writingDone: false };
    // Hisob bo'lsa: imtihon FAQAT serverda sessiya ochilgach boshlanadi — natija va sertifikat shu sessiyadan yig'iladi
    if (getAccount()?.token) {
      setBusy(true); setStartErr('');
      try { const j = await openSession(s.listeningId, s.readingId); s.sessionId = j.id; s.startedAt = Math.min(s.startedAt, j.startedAt || s.startedAt); }
      catch (e) { setStartErr((e as Error).message); return; }
      finally { setBusy(false); }
    }
    saveFull(s); setSt(s);
  };
  const reset = () => { saveFull(null); setSt(null); };
  const server = useServerParts(st?.sessionId);
  // Eski (sessiyasiz) imtihon — hisobli o'quvchida natija serverda yig'ilmaydi: qaytadan boshlash kerak
  const legacy = !!st && !st.sessionId && !!getAccount()?.token;

  if (!st) {
    return (
      <div className="stage">
        <div className="stage-center">
          <span className="eyebrow"><ClipboardCheck size={15} />  {L('Imtihon simulyatsiyasi')}</span>
          <h2 className="say">{L('IELTS tartibida bir o‘tirishda')}</h2>
          <p className="lead" style={{ maxWidth: 620 }}><b>{L('Listening → Reading → Writing → Speaking')}</b>{L('. Taymer bilan, oxirida umumiy band.')}</p>
          <ul className="rules">
            <li>{L('Telefonni o‘chiring, naushnik taqing va to‘xtamasdan bajaring.')}</li>
            <li>{L('Listening va Reading bepul. Writing va Speaking’ni AI baholashi tarifingizga kiradi.')}</li>
          </ul>
          {levelIndex(p.level) < levelIndex('B2') && (
            <p className="notice" style={{ maxWidth: 620 }}>{L('IELTS qiyinligidagi imtihon. {0} darajada past natija — normal boshlanish.', [p.level ?? 'A2'])} <a href="#/mocks/reading">{L('o‘z pog‘onangizdagi testlar')}</a>{L('dan foydalaning.')}</p>
          )}
          {startErr && <p className="notice" style={{ maxWidth: 620 }}>{startErr}</p>}
          <button className="btn primary lg" onClick={() => void start()} disabled={busy}>{busy ? L('Tayyorlanmoqda…') : startErr ? L('Qayta urinish') : L('Imtihonni boshlash')} {!busy && <ArrowRight size={18} />}</button>
        </div>
      </div>
    );
  }

  const LT = listeningTests.find((t) => t.id === st.listeningId)!;
  const R = readingTests.find((t) => t.id === st.readingId)!;
  const rl = since(results, st.startedAt, (r) => r.kind === 'listening' && r.title === LT.title);
  const rr = since(results, st.startedAt, (r) => r.kind === 'reading' && r.title === R.title);
  const rw = since(results, st.startedAt, (r) => r.kind === 'writing' && typeof r.band === 'number');
  const rs = since(results, st.startedAt, (r) => r.kind === 'speaking');
  const parts = [
    { name: 'Listening', sub: L('{0} · {1} daqiqa', [LT.title.replace(/^Listening mini-test \d+: /, ''), LT.minutes]), res: rl, href: `#/mocks/listening/${LT.id}`, done: !!rl || !!server?.includes('listening') },
    { name: 'Reading', sub: L('{0} · {1} daqiqa', [R.title.replace(/^Reading mini-test \d+: /, ''), R.minutes]), res: rr, href: `#/mocks/reading/${R.id}`, done: !!rr || !!server?.includes('reading') },
    { name: 'Writing', sub: L('Task 2 insho: yozing va “AI baholash”ni bosing — 4 mezon bo‘yicha band chiqadi'), res: rw, href: '#/exam/writing', done: st.writingDone || !!rw || !!server?.includes('writing') },
    { name: 'Speaking', sub: L('Ustoz bilan jonli suhbat (Part 1–3)'), res: rs, href: '#/exam/speaking', done: !!rs || !!server?.includes('speaking') },
  ];
  const bands = [rl?.band, rr?.band, rw?.band, rs?.band].filter((b): b is number => typeof b === 'number');
  const doneN = parts.filter((x) => x.done).length;
  // IELTS yaxlitlash (server bilan bir xil): o'rtacha .25 → .5, .75 → butun
  const overall = bands.length ? Math.floor((bands.reduce((a, b) => a + b, 0) / bands.length) * 2 + 0.5) / 2 : null;
  const all = doneN === 4;
  // Sessiyali imtihonda yakuniy natija faqat server tasdiqlagan 4 bo'limdan; mahalliy belgi yetarli emas
  const unbound = st.sessionId && server ? parts.filter((x) => x.done && !server.includes(x.name.toLowerCase() as Kind)).map((x) => x.name) : [];
  const serverAll = !st.sessionId || (server?.length ?? 0) >= 4;
  const entry = overall !== null && bands.length >= 2 && doneN >= 3 ? { at: st.startedAt, overall, listening: rl?.band, reading: rr?.band, writing: rw?.band, speaking: rs?.band } : null;
  const nextIdx = parts.findIndex((x) => !x.done);

  return (
    <div>
      <div className="card page-head with-illo t-butter">
        <h2><ClipboardCheck size={22} style={{ verticalAlign: -4 }} />  {L('To‘liq imtihon (')}{doneN}/4)</h2><Illo kind="clock" size={124} />
        <div className="bar" style={{ margin: '10px 0' }}><i style={{ width: `${(doneN / 4) * 100}%` }} /></div>
        <div className="exam-steps">
          {parts.map((x, i) => (
            <div key={x.name} className={`exam-step ${x.done ? 'done' : i === nextIdx ? 'now' : ''}`}>
              <span className="ico">{x.done ? <CheckCircle2 size={22} /> : <Circle size={22} />}</span>
              <div className="grow">
                <b>{i + 1}. {x.name}</b>
                <p className="evidence" style={{ margin: 0 }}>{x.sub}</p>
                {x.res && <p className="ok" style={{ margin: '2px 0 0' }}>{x.res.kind === 'speaking' || x.res.kind === 'writing' ? L('Bajarildi') : `${x.res.correct}/${x.res.total}`}{typeof x.res.band === 'number' ? ` · ${L('band')} ${x.res.band.toFixed(1)}` : ''}</p>}
              </div>
              {x.name === 'Writing' && !x.done && !st.sessionId && <button className="btn sm" onClick={() => { const n = { ...st, writingDone: true }; saveFull(n); setSt(n); }}>{L('Bajardim')}</button>}
              {!x.done && i === nextIdx && <a className="btn primary sm" href={x.href}>{L('Boshlash')}</a>}
              {!x.done && i !== nextIdx && x.name !== 'Writing' && <a className="btn sm" href={x.href}>{L('Ochish')}</a>}
              {x.name === 'Writing' && !x.done && i !== nextIdx && <a className="btn sm" href={x.href}>{L('Ochish')}</a>}
            </div>
          ))}
        </div>
      </div>

      {overall !== null && (
        <div className="stage">
          <div className="stage-center">
            <p className="evidence">{all ? L('Imtihon yakunlandi') : L('Hozirgacha {0} ta bo‘lim bo‘yicha', [bands.length])}</p>
            <div className="score">{overall.toFixed(1)}</div>
            <p className="lead">{L('Umumiy band')}</p>
            {all && p.level && <p className="evidence">{L('Darajangiz shu natija bo‘yicha yangilandi: {0}', [p.level])}</p>}
            {p.baselineBand !== null && <p>{overall > p.baselineBand ? <b className="ok">{L('Boshlang‘ich {0} dan +{1} yuqori.', [p.baselineBand.toFixed(1), (overall - p.baselineBand).toFixed(1)])}</b> : overall === p.baselineBand ? L('Boshlang‘ich natijangiz bilan teng.') : L('Boshlang‘ich bahodan past: yana mashq kerak.')}</p>}
          </div>
        </div>
      )}
      {legacy && <p className="notice">{L('Imtihon yangilandi: to‘liq imtihonni qaytadan boshlang')} <button className="btn sm" onClick={reset}>{L('Yangi imtihon')}</button></p>}
      {!!unbound.length && <p className="notice">{L('Bu bo‘limlar imtihon sessiyasiga yozilmadi: {0}. Ularni shu sahifadagi tugma orqali qayta topshiring.', [unbound.join(', ')])}</p>}
      {all && st.sessionId && serverAll && <FullCert st={st} />}
      {entry && <RecordMock entry={entry} final={all} />}
      <div className="row"><button className="btn" onClick={reset}><RotateCcw size={16} />  {L('Yangi imtihon')}</button></div>
    </div>
  );
}
