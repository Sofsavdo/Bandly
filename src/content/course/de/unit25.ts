import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT25: LangModule = {
  id: 'de.u25', titleUz: '24-unit: Taqqoslash', descUz: 'Qiyoslash (schneller als), eng yuqori daraja (am schnellsten) va tenglik (so … wie).', level: 'A2',
  lessons: [
    mk({
      id: 'de.u25l1', titleUz: 'Komparativ: schneller als', canDoUz: 'ikki narsani qiyoslay olasiz (Der Zug ist schneller als der Bus)',
      blocks: [
        { title: 'Sifat + -er, qiyoslashda «als»', body: ['Qiyoslash darajasi: sifatga -er qo‘shiladi: schnell → schneller; kalt → kälter (ko‘pincha unli ä, ö, ü ga o‘zgaradi: groß → größer, alt → älter, jung → jünger). «…dan» = als: Der Zug ist schneller als der Bus.', 'Istisnolar (yodlang): gut → besser; viel → mehr; gern → lieber. -el, -er bilan tugasa e tushadi: teuer → teurer.'],
          table: [{ a: 'schnell → schneller', b: 'tezroq' }, { a: 'groß → größer', b: 'kattaroq' }, { a: 'gut → besser', b: 'yaxshiroq' }, { a: 'teuer → teurer', b: 'qimmatroq' }] },
      ],
      cards: [['schneller', 'tezroq'], ['größer', 'kattaroq'], ['älter', 'yoshi kattaroq; eskiroq'], ['besser', 'yaxshiroq'], ['teurer', 'qimmatroq'], ['billiger', 'arzonroq'], ['als', '…dan (taqqoslashda)'], ['Der Zug ist schneller als der Bus.', 'Poyezd avtobusdan tezroq.'], ['Berlin ist größer als Taschkent.', 'Berlin Toshkentdan kattaroq.'], ['Mein Bruder ist älter als ich.', 'Akam mendan katta.'], ['Das Auto ist teurer als das Fahrrad.', 'Mashina velosipeddan qimmatroq.'], ['Das Brot ist billiger als der Käse.', 'Non pishloqdan arzonroq.'], ['Du fährst schneller als ich.', 'Sen mendan tezroq haydaysan.']],
      sentences: [['Der Zug ist schneller als der Bus.', ['Der', 'Zug', 'ist', 'schneller', 'als', 'der', 'Bus.'], 'Poyezd avtobusdan tezroq.'], ['Mein Bruder ist älter als ich.', ['Mein', 'Bruder', 'ist', 'älter', 'als', 'ich.'], 'Akam mendan katta.'], ['Das Auto ist teurer als das Fahrrad.', ['Das', 'Auto', 'ist', 'teurer', 'als', 'das', 'Fahrrad.'], 'Mashina velosipeddan qimmatroq.']],
      dialog: [['A', 'Fährst du mit dem Bus oder mit dem Zug?', 'Avtobusda borasanmi yoki poyezdda?'], ['B', 'Mit dem Zug. Der Zug ist schneller als der Bus.', 'Poyezdda. Poyezd avtobusdan tezroq.'], ['A', 'Aber der Zug ist teurer.', 'Lekin poyezd qimmatroq.'], ['B', 'Ja, aber das ist besser.', 'Ha, lekin bu yaxshiroq.']],
      writing: [['Nemischa «Poyezd avtobusdan tezroq» deb yozing', 'Der Zug ist schneller als der Bus'], ['Nemischa «Akam mendan katta» deb yozing', 'Mein Bruder ist älter als ich']],
    }),
    mk({
      id: 'de.u25l2', titleUz: 'Superlativ: am schnellsten', canDoUz: 'eng yuqori darajani (eng tez, eng yaxshi, eng yoqtirgan) ayta olasiz',
      blocks: [
        { title: 'am + sifat + -sten', body: ['Eng yuqori daraja gapda «am … -sten» shaklida: schnell → am schnellsten; groß → am größten; gut → am besten; viel → am meisten; gern → am liebsten. Der Zug ist am schnellsten (poyezd eng tez).', '«Eng yoqtirganim» uchun «am liebsten»: Ich trinke am liebsten Tee (men eng ko‘p choy ichishni yoqtiraman). Yaxshilik darajasi qatori: gut — besser — am besten.'],
          table: [{ a: 'schnell – schneller – am schnellsten', b: 'tez – tezroq – eng tez' }, { a: 'gut – besser – am besten', b: 'yaxshi – yaxshiroq – eng yaxshi' }, { a: 'gern – lieber – am liebsten', b: 'yoqtiradi – ko‘proq yoqtiradi – eng ko‘p yoqtiradi' }] },
      ],
      cards: [['am schnellsten', 'eng tez'], ['am größten', 'eng katta'], ['am besten', 'eng yaxshi'], ['am meisten', 'eng ko‘p'], ['lieber', 'ko‘proq (yoqtirib)'], ['am liebsten', 'eng ko‘p yoqtirib'], ['Der Zug ist am schnellsten.', 'Poyezd eng tez.'], ['Das ist am besten.', 'Bu eng yaxshisi.'], ['Ich trinke am liebsten Tee.', 'Men eng ko‘p choy ichishni yoqtiraman.'], ['Ich trinke lieber Tee als Kaffee.', 'Men kofedan ko‘ra choyni afzal ko‘raman.'], ['trinken', 'ichmoq']],
      sentences: [['Der Zug ist am schnellsten.', ['Der', 'Zug', 'ist', 'am', 'schnellsten.'], 'Poyezd eng tez.'], ['Ich trinke am liebsten Tee.', ['Ich', 'trinke', 'am', 'liebsten', 'Tee.'], 'Men eng ko‘p choy ichishni yoqtiraman.'], ['Ich trinke lieber Tee als Kaffee.', ['Ich', 'trinke', 'lieber', 'Tee', 'als', 'Kaffee.'], 'Men kofedan ko‘ra choyni afzal ko‘raman.']],
      dialog: [['A', 'Was trinken Sie am liebsten?', 'Eng ko‘p nimani ichishni yoqtirasiz?'], ['B', 'Ich trinke am liebsten Tee. Ich trinke lieber Tee als Kaffee.', 'Men eng ko‘p choy ichishni yoqtiraman. Kofedan ko‘ra choyni afzal ko‘raman.'], ['A', 'Der Tee ist am besten.', 'Choy eng yaxshi.'], ['B', 'Ja, das ist am besten.', 'Ha, bu eng yaxshisi.']],
      writing: [['Nemischa «Poyezd eng tez» deb yozing', 'Der Zug ist am schnellsten'], ['Nemischa «Men eng ko‘p choy ichishni yoqtiraman» deb yozing', 'Ich trinke am liebsten Tee']],
    }),
    mk({
      id: 'de.u25l3', titleUz: 'Tenglik: so … wie', canDoUz: 'ikki narsaning tengligini va farqini (so groß wie, anders) ayta olasiz',
      blocks: [
        { title: 'so + sifat + wie', body: ['Tenglik: «so + sifat + wie»: Er ist so groß wie ich (u men kabi baland). Teng emas: «nicht so … wie»: Das ist nicht so teuer wie das Auto (bu mashinadek qimmat emas). Sifat bu yerda o‘zgarmaydi (-er yo‘q).', 'Yana: gleich (bir xil), anders (boshqacha), ähnlich (o‘xshash): Das ist gleich. Das ist anders.'],
          table: [{ a: 'Er ist so groß wie ich.', b: 'U men kabi baland.' }, { a: 'Das ist nicht so teuer wie das Auto.', b: 'Bu mashinadek qimmat emas.' }, { a: 'Das ist anders.', b: 'Bu boshqacha.' }] },
      ],
      cards: [['wie', '…dek, …kabi'], ['gleich', 'bir xil'], ['anders', 'boshqacha'], ['ähnlich', 'o‘xshash'], ['Er ist so groß wie ich.', 'U men kabi baland.'], ['Das ist nicht so teuer wie das Auto.', 'Bu mashinadek qimmat emas.'], ['Das ist gleich.', 'Bu bir xil.'], ['Das ist anders.', 'Bu boshqacha.'], ['Meine Schwester ist so alt wie ich.', 'Opam men bilan tengdosh.']],
      sentences: [['Er ist so groß wie ich.', ['Er', 'ist', 'so', 'groß', 'wie', 'ich.'], 'U men kabi baland.'], ['Das ist nicht so teuer wie das Auto.', ['Das', 'ist', 'nicht', 'so', 'teuer', 'wie', 'das', 'Auto.'], 'Bu mashinadek qimmat emas.'], ['Das ist anders.', ['Das', 'ist', 'anders.'], 'Bu boshqacha.']],
      dialog: [['A', 'Ist das Haus so groß wie das Haus von Max?', 'Bu uy Maksning uyidek kattami?'], ['B', 'Nein, das ist nicht so groß. Das ist anders.', 'Yo‘q, bu unchalik katta emas. Bu boshqacha.'], ['A', 'Meine Schwester ist so alt wie ich.', 'Opam men bilan tengdosh.'], ['B', 'Das ist schön!', 'Bu yaxshi!']],
      writing: [['Nemischa «U men kabi baland» deb yozing', 'Er ist so groß wie ich'], ['Nemischa «Bu boshqacha» deb yozing', 'Das ist anders']],
    }),
  ],
};
