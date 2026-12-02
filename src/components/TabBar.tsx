import { useT } from '../i18n';
import { TABS, tabActive } from './nav';

export function TabBar({ hash }: { hash: string }) {
  const t = useT();
  return (
    <nav className="tabbar" aria-label={t('nav.quick')}>
      {TABS.map((x) => { const name = x.label === 'nav.home' ? t('nav.home.short') : x.label === 'nav.learn' ? t('nav.learn.short') : t(x.label); return <a key={x.href} href={x.href} className={tabActive(hash, x.href) ? 'active' : ''} aria-label={x.label === 'nav.learn' ? t(x.label) : name} aria-current={tabActive(hash, x.href) ? 'page' : undefined}><x.icon size={21} /><span>{name}</span></a>; })}
    </nav>
  );
}
