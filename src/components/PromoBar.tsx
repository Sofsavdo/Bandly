// Kun/Hafta pass banneri (bosh sahifa, darslar): obunasiz o'quvchiga eng arzon kirish — 1 kun.
// Admin aksiya tugash vaqtini qo'ysa — orqaga sanovchi taymer. Pass o'chiq (narx 0), aksiya oynasi yopiq yoki tarifi bor bo'lsa — ko'rinmaydi.
import { Timer, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { L } from '../i18n';
import { fmtSum, hasPaidPlan, payConfig, startPurchase, type PayConfig } from '../lib/pay';
import { fmtLeft, usePromo } from './PassOffer';

export function PromoBar() {
  const [cfg, setCfg] = useState<PayConfig | null>(null);
  useEffect(() => { void payConfig().then(setCfg).catch(() => undefined); }, []);
  const promo = usePromo(cfg);
  const day = cfg?.enabled && promo.open ? cfg.limits?.passes?.day : undefined;
  const week = cfg?.enabled && promo.open ? cfg.limits?.passes?.week : undefined;
  if ((!day?.price && !week?.price) || hasPaidPlan()) return null;
  const timed = promo.endsIn !== null && promo.endsIn > 0;
  return (
    <section className={`promo-bar${timed ? ' timed' : ''}`} aria-label={L('Aksiya')}>
      <div className="pb-text">
        <b><Zap size={16} aria-hidden="true" /> {timed ? L('Aksiya') : L('Obunasiz ochish')}</b>
        <span>{L('Hammasi cheksiz, o‘zi yangilanmaydi')}</span>
        {timed && <span className="pb-timer" role="timer"><Timer size={14} aria-hidden="true" /> {L('Tugashiga: {0}', [fmtLeft(promo.endsIn!)])}</span>}
      </div>
      <div className="pb-btns">
        {!!day?.price && <button type="button" className="btn primary sm" onClick={() => startPurchase('pass_day', 1)}>{L('1 kun — {0} so‘m', [fmtSum(day.price)])}</button>}
        {!!week?.price && <button type="button" className="btn sm" onClick={() => startPurchase('pass_week', 7)}>{L('7 kun — {0} so‘m', [fmtSum(week.price)])}</button>}
      </div>
    </section>
  );
}
