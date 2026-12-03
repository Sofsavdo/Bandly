import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT9: LangModule = {
  id: 'tr.u9', titleUz: '9-unit: Shahar va yo‘l', descUz: 'Shahardagi joylar, yo‘l so‘rash (sağ, sol, düz) va transport.',
  lessons: [
    mk({
      id: 'tr.u9l1', titleUz: 'Shahardagi joylar', canDoUz: 'shahardagi asosiy joylarni nomlay olasiz va qayerdaligini so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Şehir — shahar', body: ['hastane — kasalxona, eczane — dorixona, banka — bank, postane — pochta, durak — bekat, istasyon — vokzal, havalimanı — aeroport.', 'Affedersiniz, banka nerede? — Kechirasiz, bank qayerda? Javobga rahmat aytilsa: Rica ederim — Arzimaydi.', 'yakın — yaqin, uzak — uzoq. Yakın mı? — Yaqinmi?'] }, { title: 'Bilasizmi?', body: ['Istanbul ikki qit’ada joylashgan — Yevropa va Osiyoda. Ularni Bosfor bo‘g‘ozi ajratadi: odamlar ishga ko‘pincha parom (vapur) bilan qatnaydi.'] }],
      cards: [['hastane', 'kasalxona'], ['eczane', 'dorixona'], ['banka', 'bank'], ['postane', 'pochta'], ['park', 'park'], ['durak', 'bekat'], ['istasyon', 'vokzal'], ['havalimanı', 'aeroport'], ['Affedersiniz', 'kechirasiz'], ['Banka nerede?', 'Bank qayerda?'], ['yakın', 'yaqin'], ['uzak', 'uzoq'], ['Rica ederim.', 'Arzimaydi.']],
      sentences: [['Banka nerede?', ['Banka', 'nerede?'], 'Bank qayerda?'], ['Hastane çok uzak.', ['Hastane', 'çok', 'uzak.'], 'Kasalxona juda uzoq.']],
      dialog: [['A', 'Affedersiniz, eczane nerede?', 'Kechirasiz, dorixona qayerda?'], ['B', 'Eczane çok yakın. Bankanın yanında.', 'Dorixona juda yaqin. Bankning yonida.'], ['A', 'Teşekkür ederim.', 'Rahmat.'], ['B', 'Rica ederim.', 'Arzimaydi.']],
      writing: [['Turkcha «Bank qayerda» deb yozing', 'Banka nerede'], ['Turkcha «Kasalxona juda uzoq» deb yozing', 'Hastane çok uzak'], ['Turkcha «dorixona» deb yozing', 'eczane'], ['Turkcha «uzoq» deb yozing', 'uzak']],
    }),
    mk({
      id: 'tr.u9l2', titleUz: 'Yo‘l so‘rash', canDoUz: 'yo‘l so‘ray olasiz va «o‘ngga, chapga, to‘g‘riga» deb yo‘l ko‘rsata olasiz', minutes: 9,
      blocks: [{ title: 'Sağ, sol, düz', body: ['sağ — o‘ng, sol — chap, düz — to‘g‘ri. Sağa dönün — O‘ngga buriling. Sola dönün — Chapga buriling. Düz gidin — To‘g‘riga yuring.', '-ın karşısında — …ning qarshisida: bankanın karşısında. köşe — burchak.', 'cadde — katta ko‘cha, sokak — ko‘cha, ışıklar — svetofor.'] }],
      cards: [['sağ', 'o‘ng'], ['sol', 'chap'], ['düz', 'to‘g‘ri'], ['Sağa dönün.', 'O‘ngga buriling.'], ['Sola dönün.', 'Chapga buriling.'], ['Düz gidin.', 'To‘g‘riga yuring.'], ['köşe', 'burchak'], ['karşısında', 'qarshisida'], ['cadde', 'katta ko‘cha'], ['sokak', 'ko‘cha'], ['ışıklar', 'svetofor'], ['Işıklardan sağa dönün.', 'Svetofordan o‘ngga buriling.']],
      sentences: [['Düz gidin, sonra sağa dönün.', ['Düz', 'gidin,', 'sonra', 'sağa', 'dönün.'], 'To‘g‘riga yuring, keyin o‘ngga buriling.'], ['Eczane bankanın karşısında.', ['Eczane', 'bankanın', 'karşısında.'], 'Dorixona bankning qarshisida.']],
      dialog: [['A', 'Affedersiniz, hastane nerede?', 'Kechirasiz, kasalxona qayerda?'], ['B', 'Düz gidin, sonra sola dönün.', 'To‘g‘riga yuring, keyin chapga buriling.'], ['A', 'Uzak mı?', 'Uzoqmi?'], ['B', 'Hayır, çok yakın.', 'Yo‘q, juda yaqin.']],
      writing: [['Turkcha «To‘g‘riga yuring, keyin o‘ngga buriling» deb yozing', 'Düz gidin, sonra sağa dönün'], ['Turkcha «Dorixona bankning qarshisida» deb yozing', 'Eczane bankanın karşısında'], ['Turkcha «To‘g‘riga yuring» deb yozing', 'Düz gidin']],
    }),
    mk({
      id: 'tr.u9l3', titleUz: 'Transport', canDoUz: 'ishga yoki o‘qishga nima bilan borishingizni ayta olasiz: otobüsle, metroyla, yürüyerek', minutes: 9,
      blocks: [{ title: 'Ulaşım — transport', body: ['otobüs — avtobus, metro — metro, taksi — taksi, tren — poyezd, bilet — chipta.', '«bilan»: -la/-le (unlidan keyin -yla/-yle): otobüsle — avtobusda, metroyla — metroda. yürüyerek — piyoda. nasıl — qanday.', 'binmek — minmoq, chiqmoq: Metroya biniyorum — Metroga chiqaman. inmek — tushmoq: Burada iniyorum — Shu yerda tushaman.'] }],
      cards: [['otobüs', 'avtobus'], ['metro', 'metro'], ['taksi', 'taksi'], ['tren', 'poyezd'], ['bilet', 'chipta'], ['nasıl', 'qanday'], ['otobüsle', 'avtobusda'], ['yürüyerek', 'piyoda'], ['binmek', 'minmoq, chiqmoq'], ['inmek', 'tushmoq'], ['İşe otobüsle gidiyorum.', 'Ishga avtobusda boraman.'], ['Burada iniyorum.', 'Shu yerda tushaman.'], ['Hangi otobüs?', 'Qaysi avtobus?']],
      sentences: [['İşe otobüsle gidiyorum.', ['İşe', 'otobüsle', 'gidiyorum.'], 'Ishga avtobusda boraman.'], ['Burada iniyorum.', ['Burada', 'iniyorum.'], 'Shu yerda tushaman.']],
      dialog: [['A', 'İşe nasıl gidiyorsun?', 'Ishga qanday borasan?'], ['B', 'Metroyla gidiyorum. Sen?', 'Metroda boraman. Sen-chi?'], ['A', 'Ben yürüyerek gidiyorum.', 'Men piyoda boraman.'], ['B', 'Yakın mı?', 'Yaqinmi?'], ['A', 'Evet, çok yakın.', 'Ha, juda yaqin.']],
      writing: [['Turkcha «Ishga avtobusda boraman» deb yozing', 'İşe otobüsle gidiyorum'], ['Turkcha «Shu yerda tushaman» deb yozing', 'Burada iniyorum'], ['Turkcha «chipta» deb yozing', 'bilet'], ['Turkcha «piyoda» deb yozing', 'yürüyerek']],
    }),
  ],
};
