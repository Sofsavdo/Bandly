import { useRef } from 'react';
import { L } from '../../i18n';

/** Lotin yozuvli tillar (nemis) uchun kiritish: oddiy klaviatura + telefonda yo'q harflar (ä ö ü ß) tugmalari. */
export function LatinInput({ value, onChange, disabled, extra = ['ä', 'ö', 'ü', 'ß'], lang, onEnter }: { value: string; onChange: (v: string) => void; disabled?: boolean; extra?: string[]; lang: string; onEnter?: () => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const add = (ch: string) => {
    const el = ref.current; const a = el?.selectionStart ?? value.length; const b = el?.selectionEnd ?? value.length;
    onChange(value.slice(0, a) + ch + value.slice(b));
    requestAnimationFrame(() => { el?.focus(); el?.setSelectionRange(a + ch.length, a + ch.length); });
  };
  return (
    <div className="latin-in">
      <input ref={ref} className="latin-field" type="text" lang={lang} value={value} disabled={disabled} autoCapitalize="off" autoCorrect="off" spellCheck={false} autoComplete="off" aria-label={L('Javobingizni yozing')}
        onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && value.trim() && onEnter) onEnter(); }} />
      <div className="latin-keys" role="group" aria-label={L('Maxsus harflar')}>
        {extra.map((k) => <button key={k} type="button" className="jamo-key" disabled={disabled} onClick={() => add(k)} lang={lang}>{k}</button>)}
      </div>
    </div>
  );
}
