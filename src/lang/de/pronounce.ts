// Nemis yozuvi → o'zbekcha lotin yozuvida taxminiy o'qilishi (G2P). Qoidalar qo'lda va aniq; tovush (audio) har doim asosiy, bu faqat yordam.
// Belgilar: ö, ü — nemis tovushlari (darslarda tushuntiriladi). Qo'sh undosh bitta yoziladi. Istisnolar — READ_FIX (de/make.ts).
const VOW = 'aeiouäöüAEIOUYI'; // KATTA harflar — oraliq belgilar (ay, oy, uzun i ...)
const isV = (c: string | undefined): boolean => !!c && VOW.includes(c);

function word(w: string): string {
  let s = w
    .replace(/tsch/g, 'Ç').replace(/sch/g, 'Ş').replace(/^sp/, 'Şp').replace(/^st/, 'Şt')
    .replace(/chs/g, 'ks').replace(/ck/g, 'k').replace(/ph/g, 'f').replace(/qu/g, 'kW').replace(/tz/g, 'ts').replace(/dt/g, 't')
    .replace(/ig$/, 'iH').replace(/ig(?=lich|keit|e$)/g, 'iH')
    .replace(/(?<=[aou]|au)ch/g, 'X').replace(/ch/g, 'H')
    .replace(/ie/g, 'I').replace(/ei|ai/g, 'Y').replace(/eu|äu/g, 'O')
    .replace(/ee/g, 'e').replace(/aa/g, 'a').replace(/oo/g, 'o');
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!, n = s[i + 1], p = s[i - 1];
    switch (c) {
      case 'Ç': out += 'ch'; break;
      case 'Ş': out += 'sh'; break;
      case 'H': out += 'h'; break;
      case 'X': out += 'x'; break;
      case 'Y': out += 'ay'; break;
      case 'O': out += 'oy'; break;
      case 'I': out += 'i'; break;
      case 'W': out += 'v'; break;
      case 'ß': out += 's'; break;
      case 's': out += n === 's' ? (i++, 's') : isV(n) && (i === 0 || isV(p)) ? 'z' : 's'; break;
      case 'z': out += 'ts'; break;
      case 'x': out += 'ks'; break;
      case 'w': out += 'v'; break;
      case 'v': out += i === 0 || !isV(p) ? 'f' : 'v'; break;
      case 'j': out += 'y'; break;
      case 'y': out += 'ü'; break;
      case 'ä': out += 'e'; break;
      case 'h': out += isV(p) ? '' : 'h'; break; // unlidan keyingi h — jim (cho'zish belgisi)
      case 'r': out += i === s.length - 1 && isV(p) && p !== 'e' ? 'a' : 'r'; break; // so'z oxiridagi unli+r ≈ a
      default: out += c;
    }
  }
  out = out.replace(/er$/, 'a').replace(/([bcdfghklmnprstvz])\1/g, '$1');
  return out;
}

/** Matn (bo'sh joy va tinish belgilari saqlanadi). */
export function pronounceDe(text: string): string {
  return text.toLowerCase().replace(/[a-zäöüß]+/g, (w) => word(w));
}
