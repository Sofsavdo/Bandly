// Til bayroqlari: yengil inline SVG (rasm fayli yo'q, tarmoqsiz ishlaydi). Faqat bezak: matn doim yoniga yoziladi.
export type FlagCode = 'en' | 'de' | 'ko' | 'ru' | 'tr' | 'ar';

const bar = (x: number, y: number, w: number, key: string) => <rect key={key} x={x} y={y} width={w} height={0.9} fill="#111" />;
/** Trigramma: 3 chiziq; `broken[i]` — o'rtasi uzilgan chiziq. */
function Tri({ broken, tx, ty, rot }: { broken: [boolean, boolean, boolean]; tx: number; ty: number; rot: number }) {
  return (
    <g transform={`translate(${tx} ${ty}) rotate(${rot})`}>
      {broken.flatMap((b, i) => (b ? [bar(-2.4, i * 1.5 - 1.5, 1.9, `a${i}`), bar(0.5, i * 1.5 - 1.5, 1.9, `b${i}`)] : [bar(-2.4, i * 1.5 - 1.5, 4.8, `c${i}`)]))}
    </g>
  );
}

export function Flag({ code, className }: { code: FlagCode; className?: string }) {
  return (
    <svg className={`cflag${className ? ` ${className}` : ''}`} viewBox="0 0 36 24" aria-hidden="true" focusable="false">
      {code === 'en' && (
        <>
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#fff" strokeWidth="4.2" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#c8102e" strokeWidth="1.6" />
          <path d="M18 0V24M0 12H36" stroke="#fff" strokeWidth="7" />
          <path d="M18 0V24M0 12H36" stroke="#c8102e" strokeWidth="4" />
        </>
      )}
      {code === 'de' && <><rect width="36" height="8" fill="#111" /><rect y="8" width="36" height="8" fill="#dd0000" /><rect y="16" width="36" height="8" fill="#ffce00" /></>}
      {code === 'ru' && <><rect width="36" height="8" fill="#fff" /><rect y="8" width="36" height="8" fill="#0039a6" /><rect y="16" width="36" height="8" fill="#d52b1e" /></>}
      {code === 'ko' && (
        <>
          <rect width="36" height="24" fill="#fff" />
          <circle cx="18" cy="12" r="5" fill="#cd2e3a" />
          <path d="M13 12a5 5 0 0 0 10 0a2.5 2.5 0 0 0-5 0a2.5 2.5 0 0 1-5 0z" fill="#0047a0" />
          <Tri broken={[false, false, false]} tx={7} ty={5.2} rot={-34} />
          <Tri broken={[true, false, true]} tx={29} ty={5.2} rot={34} />
          <Tri broken={[false, true, false]} tx={7} ty={18.8} rot={34} />
          <Tri broken={[true, true, true]} tx={29} ty={18.8} rot={-34} />
        </>
      )}
      {code === 'tr' && (
        <>
          <rect width="36" height="24" fill="#e30a17" />
          <circle cx="14" cy="12" r="6" fill="#fff" />
          <circle cx="15.8" cy="12" r="4.8" fill="#e30a17" />
          <path d="M22.5 9.6l.8 1.9 2 .1-1.6 1.2.6 2-1.8-1.1-1.8 1.1.6-2-1.6-1.2 2-.1z" fill="#fff" />
        </>
      )}
      {code === 'ar' && (
        <>
          <rect width="36" height="24" fill="#006c35" />
          <text x="18" y="18.5" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff" fontFamily="system-ui, sans-serif">ع</text>
        </>
      )}
    </svg>
  );
}
