import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT21: LangModule = {
  id: 'tr.u21', titleUz: '21-unit: Qiyoslash', descUz: '«…dan ko‘ra» (-den daha), «eng» (en), «…dek» (gibi) va «…chalik» (kadar).',
  lessons: [
    mk({
      id: 'tr.u21l1', titleUz: '…dan ko‘ra: -den daha', canDoUz: 'ikki narsani solishtira olasiz: Ankara İstanbul\'dan daha küçük', minutes: 9,
      blocks: [{ title: 'A, B-den daha …', body: ['Chiqish kelishigi -den/-dan (-ten/-tan): İstanbul\'dan — Istanbuldan. Solishtirish: Ankara İstanbul\'dan daha küçük — Anqara Istanbuldan kichikroq.', 'daha — yanada, ko‘proq: daha ucuz — arzonroq, daha büyük — kattaroq. «daha» ni tushirish mumkin: Çay kahveden ucuz.', 'Hangisi daha iyi? — Qaysi biri yaxshiroq? (hangisi — qaysi biri).'] }, { title: 'Bilasizmi?', body: ['Istanbul — Turkiyaning eng katta shahri (15 milliondan ortiq aholi), lekin poytaxt — Anqara, 1923-yildan beri.'] }],
      cards: [['daha', 'yanada, …roq'], ['daha ucuz', 'arzonroq'], ['daha büyük', 'kattaroq'], ['daha iyi', 'yaxshiroq'], ['hangisi', 'qaysi biri'], ['Hangisi daha iyi?', 'Qaysi biri yaxshiroq?'], ['İstanbul\'dan', 'Istanbuldan'], ['Ankara İstanbul\'dan daha küçük.', 'Anqara Istanbuldan kichikroq.'], ['Çay kahveden ucuz.', 'Choy qahvadan arzon.'], ['pahalı', 'qimmat'], ['kalabalık', 'gavjum'], ['sakin', 'tinch, sokin']],
      sentences: [['Ankara İstanbul\'dan daha küçük.', ['Ankara', 'İstanbul\'dan', 'daha', 'küçük.'], 'Anqara Istanbuldan kichikroq.'], ['Metro otobüsten daha hızlı.', ['Metro', 'otobüsten', 'daha', 'hızlı.'], 'Metro avtobusdan tezroq.']],
      dialog: [['A', 'Hangisi daha iyi, İstanbul mu Ankara mı?', 'Qaysi biri yaxshiroq, Istanbulmi yoki Anqarami?'], ['B', 'İstanbul daha güzel ama çok kalabalık.', 'Istanbul chiroyliroq, lekin juda gavjum.'], ['A', 'Ankara?', 'Anqara-chi?'], ['B', 'Ankara daha sakin ve daha ucuz.', 'Anqara tinchroq va arzonroq.']],
      writing: [['Turkcha «Anqara Istanbuldan kichikroq» deb yozing', 'Ankara İstanbul\'dan daha küçük'], ['Turkcha «Metro avtobusdan tezroq» deb yozing', 'Metro otobüsten daha hızlı'], ['Turkcha «arzonroq» deb yozing', 'daha ucuz']],
    }),
    mk({
      id: 'tr.u21l2', titleUz: 'Eng: en', canDoUz: '«eng …» deb ayta olasiz: en büyük, en sevdiğim', minutes: 9,
      blocks: [{ title: 'en + sifat', body: ['en — eng: en büyük şehir — eng katta shahar, en ucuz — eng arzon, en iyi — eng yaxshi.', 'Guruhdan: …-in en …: Türkiye\'nin en büyük şehri İstanbul — Turkiyaning eng katta shahri Istanbul.', 'şehir — shahar (egalikda: şehri), ülke — mamlakat, dünya — dunyo.'] }],
      cards: [['en', 'eng'], ['en büyük', 'eng katta'], ['en ucuz', 'eng arzon'], ['en iyi', 'eng yaxshi'], ['şehir', 'shahar'], ['şehri', 'shahri'], ['ülke', 'mamlakat'], ['dünya', 'dunyo'], ['Türkiye\'nin en büyük şehri İstanbul.', 'Turkiyaning eng katta shahri Istanbul.'], ['En ucuz hangisi?', 'Eng arzoni qaysi biri?'], ['Bu en iyi lokanta.', 'Bu eng yaxshi restoran.']],
      sentences: [['Türkiye\'nin en büyük şehri İstanbul.', ['Türkiye\'nin', 'en', 'büyük', 'şehri', 'İstanbul.'], 'Turkiyaning eng katta shahri Istanbul.'], ['Bu en iyi lokanta.', ['Bu', 'en', 'iyi', 'lokanta.'], 'Bu eng yaxshi restoran.']],
      dialog: [['A', 'Bu telefonlardan en ucuz hangisi?', 'Bu telefonlardan eng arzoni qaysi biri?'], ['B', 'Siyah telefon. İki bin lira.', 'Qora telefon. Ikki ming lira.'], ['A', 'En iyi hangisi?', 'Eng yaxshisi qaysi biri?'], ['B', 'Beyaz telefon ama çok pahalı.', 'Oq telefon, lekin juda qimmat.']],
      writing: [['Turkcha «Turkiyaning eng katta shahri Istanbul» deb yozing', 'Türkiye\'nin en büyük şehri İstanbul'], ['Turkcha «Bu eng yaxshi restoran» deb yozing', 'Bu en iyi lokanta'], ['Turkcha «shahar» deb yozing', 'şehir']],
    }),
    mk({
      id: 'tr.u21l3', titleUz: '…dek va …chalik: gibi, kadar', canDoUz: 'o‘xshatish va tenglashtirish qila olasiz: senin gibi, benim kadar', minutes: 9,
      blocks: [{ title: 'gibi, kadar, aynı', body: ['gibi — …dek, …day: senin gibi — sendek, kar gibi beyaz — qordek oq. Kishilik olmoshi qaratqichda keladi: benim gibi, onun gibi (ot bilan: Ali gibi).', 'kadar — …chalik: benim kadar — menchalik, Ankara kadar büyük — Anqarachalik katta.', 'aynı — bir xil: aynı renk — bir xil rang. farklı — boshqacha, farqli.'] }],
      cards: [['gibi', '…dek, …day'], ['senin gibi', 'sendek'], ['benim gibi', 'mendek'], ['kadar', '…chalik'], ['benim kadar', 'menchalik'], ['aynı', 'bir xil'], ['farklı', 'boshqacha, farqli'], ['Kar gibi beyaz.', 'Qordek oppoq.'], ['Abim benim kadar uzun.', 'Akam menchalik baland.'], ['Aynı renk mi?', 'Bir xil rangmi?'], ['Hayır, farklı.', 'Yo‘q, boshqacha.'], ['çalışkan', 'mehnatkash'], ['biri', 'bir kishi, kimdir']],
      sentences: [['Abim benim kadar uzun.', ['Abim', 'benim', 'kadar', 'uzun.'], 'Akam menchalik baland.'], ['Senin gibi çalışkan biri yok.', ['Senin', 'gibi', 'çalışkan', 'biri', 'yok.'], 'Sendek mehnatkash odam yo‘q.']],
      dialog: [['A', 'Bu iki çanta aynı mı?', 'Bu ikki sumka bir xilmi?'], ['B', 'Hayır, farklı. Bu daha büyük.', 'Yo‘q, boshqacha. Bunisi kattaroq.'], ['A', 'Fiyatı aynı mı?', 'Narxi bir xilmi?'], ['B', 'Evet, aynı fiyat.', 'Ha, narxi bir xil.']],
      writing: [['Turkcha «Akam menchalik baland» deb yozing', 'Abim benim kadar uzun'], ['Turkcha «Sendek mehnatkash odam yo‘q» deb yozing', 'Senin gibi çalışkan biri yok'], ['Turkcha «bir xil» deb yozing', 'aynı']],
    }),
  ],
};
