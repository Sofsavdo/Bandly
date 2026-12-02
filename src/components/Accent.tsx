// Sarlavha: butun gap bitta kalit bilan tarjima qilinadi, *yulduzcha* ichidagi qism kursiv (urg'u) bo'ladi.
// Har tilda so'z tartibi tarjimonning o'zida: L('Tarif *tanlang*') → «Выберите *тариф*».
export function Accent({ text }: { text: string }) {
  const parts = text.split('*');
  return <>{parts.map((p, i) => (i % 2 ? <em key={i} className="it">{p}</em> : p))}</>;
}

/** Gap ichida qalin va havola: «Maqsadgacha *{0} soat* mashq.», «[to‘liq imtihon](#/mocks/full) topshiring». Butun gap bitta kalit — tarjimada so'z tartibi buzilmaydi. */
export function Rich({ text }: { text: string }) {
  const out: (string | JSX.Element)[] = [];
  const re = /\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0, k = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(m[1] !== undefined ? <b key={k++}>{m[1]}</b> : <a key={k++} href={m[3]}>{m[2]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
