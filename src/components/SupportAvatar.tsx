// Operator qiz (naushnikli) — yordamchi tugmasi uchun, ichki SVG (tashqi rasm yo'q)
export function SupportAvatar({ size = 54 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-hidden="true" focusable="false" style={{ display: 'block', borderRadius: '50%' }}>
      <defs><linearGradient id="sa-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd9c2" /><stop offset="1" stopColor="#ffb48a" /></linearGradient></defs>
      <circle cx="32" cy="32" r="32" fill="url(#sa-bg)" />
      {/* soch (orqa) */}
      <path d="M13 38c-2-17 6-27 19-27s21 10 19 27c-1 7-3 11-6 13l-26 0c-3-2-5-6-6-13z" fill="#3b2418" />
      {/* bo'yin va ko'ylak */}
      <path d="M27 46h10v7H27z" fill="#f0b995" />
      <path d="M12 64c1-9 8-13 20-13s19 4 20 13z" fill="#2f6fed" />
      {/* yuz */}
      <ellipse cx="32" cy="30" rx="12.5" ry="14" fill="#fbd0b1" />
      {/* soch tepasi / qirqim */}
      <path d="M19 28c0-10 6-16 14-16 8 0 12 6 12 15-4-2-9-6-12-10-3 5-8 9-14 11z" fill="#3b2418" />
      {/* ko'z, qosh, og'iz */}
      <circle cx="27" cy="31" r="1.5" fill="#2a1a12" /><circle cx="37" cy="31" r="1.5" fill="#2a1a12" />
      <path d="M24.5 27.5q2.5-1.6 5 0M34.5 27.5q2.5-1.6 5 0" stroke="#3b2418" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M27.5 37q4.5 4 9 0" stroke="#c4455a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <circle cx="24" cy="35" r="2" fill="#ff9aa2" opacity=".45" /><circle cx="40" cy="35" r="2" fill="#ff9aa2" opacity=".45" />
      {/* naushnik va mikrofon */}
      <path d="M17.5 31c-1-11 6-18 14.500-18s15.500 7 14.500 18" stroke="#14162b" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <rect x="13.5" y="28" width="5.5" height="10" rx="2.6" fill="#14162b" /><rect x="45" y="28" width="5.5" height="10" rx="2.6" fill="#14162b" />
      <path d="M47.5 37q0 8-9 9" stroke="#14162b" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <circle cx="37.5" cy="46" r="2.2" fill="#14162b" />
    </svg>
  );
}
