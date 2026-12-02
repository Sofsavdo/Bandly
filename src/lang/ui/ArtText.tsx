import type { ReactNode } from 'react';

/** Nemis otlari: artikl (der/die/das) jinsiga qarab rang bilan ajratiladi — jins ot bilan birga yodlanadi. Boshqa matnga tegmaydi. */
const ART = /^(der|die|das)(\s+)(\S.*)$/i;
export function ArtText({ text }: { text: string }): ReactNode {
  const m = ART.exec(text);
  if (!m) return text;
  return <><span className={`art art-${m[1]!.toLowerCase()}`}>{m[1]}</span>{m[2]}{m[3]}</>;
}
