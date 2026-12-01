import { Delete } from 'lucide-react';
import { KEYBOARD_ROWS, composeJamo } from '../hangul';
import { L } from '../../i18n';

/** Ekrandagi jamo paneli: telefonda koreys klaviaturasi bo'lmasa ham yozish mumkin. Jamo ketma-ketligi bo'g'inlarga o'zi yig'iladi. */
export function JamoKeyboard({ value, onChange, disabled, space }: { value: string; onChange: (raw: string) => void; disabled?: boolean; /** gap yozishda so'zlar orasiga bo'sh joy tugmasi */ space?: boolean }) {
  const shown = composeJamo(value);
  return (
    <div className="jamo">
      <div className="jamo-out" aria-live="polite" aria-label={L('Yozilgan javob')}>{shown || <span className="jamo-ph">{L('Harflarni bosing')}</span>}</div>
      <div className="jamo-keys" role="group" aria-label={L('Koreys harflari')}>
        {KEYBOARD_ROWS.map((row, i) => (
          <div className="jamo-row" key={i}>
            {row.map((k) => <button key={k} type="button" className="jamo-key" disabled={disabled} onClick={() => onChange(value + k)} lang="ko">{k}</button>)}
            {i === KEYBOARD_ROWS.length - 1 && space && <button type="button" className="jamo-key wide" disabled={disabled} onClick={() => onChange(value + ' ')} aria-label={L('Bo‘sh joy')}>␣</button>}
            {i === KEYBOARD_ROWS.length - 1 && <button type="button" className="jamo-key wide" disabled={disabled || !value} onClick={() => onChange([...value].slice(0, -1).join(''))} aria-label={L('O‘chirish')}><Delete size={18} aria-hidden="true" /></button>}
          </div>
        ))}
      </div>
    </div>
  );
}
