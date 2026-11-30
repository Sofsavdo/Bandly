import { Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { L } from '../i18n';
import { fmtSum, hasPaidPlan, payConfig, startPurchase, type PayConfig } from '../lib/pay';

type Kind = 'day' | 'week';
const TRACK: Record<Kind, 'pass_day' | 'pass_week'> = { day: 'pass_day', week: 'pass_week' };

/** Aksiya: Kun pass / Hafta pass — qisqa muddatli ruxsat (admin → Limitlar → narxlar; narx 0 bo'lsa ko'rinmaydi). Faol obunasi borlarga ko'rsatilmaydi. */
export function PassOffer({ compact = false }: { compact?: boolean }) {
  const [cfg, setCfg] = useState<PayConfig | null>(null);
  useEffect(() => { void payConfig().then(setCfg); }, []);
  const passes = cfg?.enabled ? cfg.limits?.passes : undefined;
  if (!passes || hasPaidPlan()) return null;
  const items = (['day', 'week'] as Kind[]).filter((k) => passes[k]?.price > 0);
  if (!items.length) return null;
  return (
    <section className={`pass-offer ${compact ? 'compact' : ''}`} aria-label={L('Aksiya')}>
      {!compact && <h3><Zap size={18} aria-hidden="true" /> {L('Aksiya')}</h3>}
      <div className="pass-grid">
        {items.map((k) => (
          <div className="pass-card" key={k}>
            <b>{k === 'day' ? L('Kun pass') : L('Hafta pass')}</b>
            <div className="price">{fmtSum(passes[k].price)} {L('so‘m')}</div>
            {!compact && <p className="muted">{L('Darslar va mock cheklovsiz, Sellzen bilan {0} daqiqa ovozli suhbat', [passes[k].voiceMin])}</p>}
            <button className={`btn ${k === 'day' ? 'primary' : ''}`} onClick={() => startPurchase(TRACK[k], k === 'day' ? 1 : 7)}>{L('Sotib olish')}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
