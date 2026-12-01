import { useEffect, useState } from 'react';
import { clipKnown, hasClip } from './clips';

/** Matn uchun oldindan yaratilgan ElevenLabs audiosi bormi: true/false. Manifest hali yuklanmagan bo'lsa tugma darhol ko'rsatiladi (barcha dars matnlari ovozlangan;
 *  yo'q bo'lsa manifest kelgach yashiriladi) — tugmalar «kech paydo bo'lmasin». null faqat hasClip tekshiruvi kutilganda (endi bo'lmaydi).
 *  Audio fayli (audio) berilgan bo'lsa — doim true. Brauzer ovozi ishlatilmaydi, shuning uchun audiosi yo'q matn uchun tugma ko'rsatilmaydi. */
export function useClip(text: string, audio?: string): boolean | null {
  const [ok, setOk] = useState<boolean | null>(audio ? true : (clipKnown(text) ?? true));
  useEffect(() => {
    if (audio) { setOk(true); return; }
    let on = true;
    setOk(clipKnown(text) ?? true);
    void hasClip(text).then((v) => { if (on) setOk(v); });
    return () => { on = false; };
  }, [text, audio]);
  return ok;
}
