// Bo'lim ichidagi sahifalar (masalan, Imtihon: Imtihon · Mock Arena · Natijalar · Band kalkulyatori). Bo'limning barcha sahifalarida
// (dars/test o'ynash ekranlaridan tashqari) sarlavha ostida yopishib turadi: pastga aylantirilsa ham ko'rinadi; telefonda to'liq kenglikda,
// yonga aylantirmasdan — har bir sahifa teng ustun.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useT } from '../i18n';
import type { NavItem } from './nav';

export function SubNav({ items, hash, active = hash }: { items: NavItem[]; hash: string; active?: string }) {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  // Sig'dirish: 0 — oddiy; 1 — ixcham (kichikroq shrift/oraliq); 2 — baribir sig'masa, yonga suriladi (yorliq kesilmaydi). Til almashganda qayta o'lchanadi.
  const [fit, setFit] = useState(0);
  useLayoutEffect(() => {
    const box = ref.current; if (!box) return;
    const measure = () => {
      box.dataset.fit = '0';
      const over = () => Array.from(box.querySelectorAll('a span')).some((sp) => (sp as HTMLElement).scrollWidth > (sp as HTMLElement).clientWidth + 1) || box.scrollWidth > box.clientWidth + 1;
      let f = 0;
      if (over()) { box.dataset.fit = '1'; f = 1; if (over()) f = 2; }
      box.dataset.fit = String(f); setFit(f);
    };
    measure();
    void document.fonts?.ready.then(measure); // shrift yuklangach kenglik o'zgaradi
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [t, items.length]);
  // Faol yorliq ko'rinib tursin (tor ekranda ichki menyu yonga aylanadi)
  useEffect(() => { const box = ref.current; const el = box?.querySelector<HTMLElement>('a.on'); if (box && el) box.scrollLeft = Math.max(0, el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2); }, [active]);
  return (
    <nav ref={ref} className="subnav seg" data-fit={fit} aria-label={t('nav.sub')} style={{ ['--n' as string]: items.length }}>
      {items.map((n) => <a key={n.href} href={n.href} className={active === n.href ? 'on' : ''} aria-current={hash === n.href ? 'page' : undefined} title={t(n.label)}><span>{t(n.short ?? n.label)}</span></a>)}
    </nav>
  );
}
