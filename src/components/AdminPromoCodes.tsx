// Admin → Limitlar: promo kodlar. Instagram/Telegram shartini bajarganlarga kodni qo'lda berasiz; kod bepul General English ochadi.
import { useEffect, useState } from 'react';
import { getAccount } from '../lib/account';
import { L } from '../i18n';

interface Code { code: string; days: number; voiceMin: number; maxUses: number | null; used: number; expiresAt: number | null; active: boolean; note: string; percent: number; claimHours: number }
const hdr = () => ({ 'x-token': getAccount()?.token ?? '', 'content-type': 'application/json' });
const input = { padding: 8, borderRadius: 10, border: '1.5px solid var(--line)', minWidth: 0 } as const;
const EXAMPLE = 'INSTA30';
const fmt = (ms: number | null): string => (ms ? new Date(ms).toLocaleString('uz-UZ', { dateStyle: 'short', timeStyle: 'short' }) : '—');

export function PromoCodesPanel() {
  const [codes, setCodes] = useState<Code[] | null>(null);
  const [f, setF] = useState({ kind: 'days', code: '', days: '30', percent: '80', claimHours: '24', maxUses: '100', expires: '', expiresHours: '', note: '' });
  const [msg, setMsg] = useState('');
  const call = async (path: string, init?: RequestInit): Promise<{ codes: Code[]; created?: string }> => {
    const r = await fetch(path, { ...init, headers: hdr() });
    const j = (await r.json().catch(() => ({}))) as { codes?: Code[]; created?: string; error?: string };
    if (!r.ok) throw new Error(j.error ?? L('Xato {0}', [r.status]));
    return { codes: j.codes ?? [], created: j.created };
  };
  useEffect(() => { void call('/api/admin/promo-codes').then((j) => setCodes(j.codes)).catch((e: Error) => setMsg(e.message)); }, []);
  const create = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg('');
    try {
      const disc = f.kind === 'percent';
      const body = { code: f.code, ...(disc ? { percent: Number(f.percent), claimHours: Number(f.claimHours) } : { days: Number(f.days) }), maxUses: f.maxUses === '' ? null : Number(f.maxUses), ...(f.expiresHours ? { expiresInHours: Number(f.expiresHours) } : { expiresAt: f.expires ? new Date(`${f.expires}T23:59:59`).getTime() : null }), note: f.note };
      const j = await call('/api/admin/promo-codes', { method: 'POST', body: JSON.stringify(body) });
      setCodes(j.codes); setMsg(`${L('Promo kod')}: ${j.created ?? ''}`); setF({ ...f, code: '', note: '' });
    } catch (x) { setMsg((x as Error).message); }
  };
  const toggle = async (c: Code) => { try { setCodes((await call(`/api/admin/promo-codes/${c.code}/active`, { method: 'POST', body: JSON.stringify({ active: !c.active }) })).codes); } catch (x) { setMsg((x as Error).message); } };
  return (
    <section className="card" style={{ marginTop: 14 }}>
      <h3 style={{ marginTop: 0 }}>{L('Promo kodlar')}</h3>
      <p className="muted" style={{ fontSize: 13 }}>{L('Kod bepul Starter ochadi (Sellzen ovozli suhbatsiz) yoki istalgan tarifga chegirma beradi. Bir hisob bir kodni bir marta ishlatadi.')}</p>
      <form onSubmit={(e) => void create(e)} style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'end' }}>
        <label>{L('Promo kod')}<br /><input style={{ ...input, textTransform: 'uppercase', width: 150 }} maxLength={20} value={f.code} onChange={(e) => setF({ ...f, code: e.target.value })} placeholder={EXAMPLE} /></label>
        <label>{L('Kod turi')}<br /><select style={input} value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })}><option value="days">{L('Bepul kunlar')}</option><option value="percent">{L('Tarifga chegirma (%)')}</option></select></label>
        {f.kind === 'percent' ? <>
          <label>{L('Chegirma, %')}<br /><input style={{ ...input, width: 80 }} inputMode="numeric" value={f.percent} onChange={(e) => setF({ ...f, percent: e.target.value })} /></label>
          <label>{L('Faollashgach to‘lash muddati, soat')}<br /><input style={{ ...input, width: 110 }} inputMode="numeric" value={f.claimHours} onChange={(e) => setF({ ...f, claimHours: e.target.value })} /></label>
        </> : <label>{L('Kunlar')}<br /><input style={{ ...input, width: 80 }} inputMode="numeric" value={f.days} onChange={(e) => setF({ ...f, days: e.target.value })} /></label>}
        <label>{L('Limit')}<br /><input style={{ ...input, width: 100 }} inputMode="numeric" value={f.maxUses} onChange={(e) => setF({ ...f, maxUses: e.target.value })} /></label>
        <label>{L('Tugash')}<br /><input style={input} type="date" value={f.expires} onChange={(e) => setF({ ...f, expires: e.target.value })} /></label>
        <label>{L('Yoki kod amal qilish muddati, soat')}<br /><input style={{ ...input, width: 110 }} inputMode="numeric" value={f.expiresHours} onChange={(e) => setF({ ...f, expiresHours: e.target.value })} placeholder="24" /></label>
        <label>{L('Izoh (ixtiyoriy)')}<br /><input style={{ ...input, width: 160 }} maxLength={120} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} /></label>
        <button className="btn primary" type="submit">{L('Yaratish')}</button>
      </form>
      <p className="muted" style={{ fontSize: 12.5 }}>{L('Kod maydoni bo‘sh bo‘lsa o‘zi yaratiladi.')}</p>
      {msg && <p className="notice" role="status">{msg}</p>}
      {!!codes?.length && (
        <div className="table-scroll"><table className="data wrap">
          <thead><tr><th>{L('Promo kod')}</th><th>{L('Kunlar')} / %</th><th>{L('Foydalanuvchilar')}</th><th>{L('Tugash')}</th><th>{L('Holat')}</th><th /></tr></thead>
          <tbody>{codes.map((c) => (
            <tr key={c.code}>
              <td><b>{c.code}</b>{c.note && <><br /><small className="muted">{c.note}</small></>}</td>
              <td>{c.percent > 0 ? `−${c.percent}% · ${c.claimHours} ${L('soat')}` : c.days}</td>
              <td>{c.used}{c.maxUses ? ` / ${c.maxUses}` : ''}</td>
              <td>{fmt(c.expiresAt)}</td>
              <td>{c.active ? L('Faol') : L('O‘chiq')}</td>
              <td><button className="btn sm" onClick={() => void toggle(c)}>{c.active ? L('O‘chirish') : L('Yoqish')}</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      )}
    </section>
  );
}
