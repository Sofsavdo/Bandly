import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT24: LangModule = {
  id: 'tr.u24', titleUz: '24-unit: Agar …sa: -se', descUz: 'Shart gaplar: «Zamanın olursa gel», «Yağmur yağarsa evde kalırım».',
  lessons: [
    mk({
      id: 'tr.u24l1', titleUz: 'Agar …sa: -(ı)rsa', canDoUz: 'real shart bilan gap tuza olasiz: Yağmur yağarsa evde kalırım', minutes: 9,
      blocks: [{ title: 'Keng zamon + se/sa', body: ['Real shart: keng zamon negizi + sa/se + shaxs: yağar → yağarsa (yog‘sa), gelir → gelirsen (kelsang), olur → olursa (bo‘lsa).', 'Asosiy gap ko‘pincha keng zamonda: Yağmur yağarsa evde kalırım — Yomg‘ir yog‘sa uyda qolaman.', 'eğer — agar (ixtiyoriy): Eğer zamanın olursa gel — Agar vaqting bo‘lsa, kel.'] }, { title: 'Bilasizmi?', body: ['«Keşke» so‘zi fors tilidan kirgan, o‘zbekchada ham «koshki» shaklida bor: Keşke zamanım olsa — Koshki vaqtim bo‘lsa.'] }],
      cards: [['eğer', 'agar'], ['olursa', 'bo‘lsa'], ['yağarsa', 'yog‘sa'], ['gelirsen', 'kelsang'], ['istersen', 'xohlasang'], ['kalırım', 'qolaman (odatda)'], ['Yağmur yağarsa evde kalırım.', 'Yomg‘ir yog‘sa uyda qolaman.'], ['Zamanın olursa gel.', 'Vaqting bo‘lsa, kel.'], ['İstersen birlikte gidelim.', 'Xohlasang, birga boraylik.'], ['Erken gelirsen beni ara.', 'Erta kelsang, menga qo‘ng‘iroq qil.'], ['zamanım', 'vaqtim'], ['piknik', 'piknik']],
      sentences: [['Yağmur yağarsa evde kalırım.', ['Yağmur', 'yağarsa', 'evde', 'kalırım.'], 'Yomg‘ir yog‘sa uyda qolaman.'], ['Zamanın olursa gel.', ['Zamanın', 'olursa', 'gel.'], 'Vaqting bo‘lsa, kel.']],
      dialog: [['A', 'Yarın pikniğe gidecek misin?', 'Ertaga piknikka borasanmi?'], ['B', 'Hava güzel olursa giderim.', 'Havo yaxshi bo‘lsa, boraman.'], ['A', 'Yağmur yağarsa?', 'Yomg‘ir yog‘sa-chi?'], ['B', 'Yağarsa evde kalırım.', 'Yog‘sa, uyda qolaman.']],
      writing: [['Turkcha «Yomg‘ir yog‘sa uyda qolaman» deb yozing', 'Yağmur yağarsa evde kalırım'], ['Turkcha «Vaqting bo‘lsa, kel» deb yozing', 'Zamanın olursa gel'], ['Turkcha «agar» deb yozing', 'eğer']],
    }),
    mk({
      id: 'tr.u24l2', titleUz: 'Inkor shart va «…sa ham»', canDoUz: '«…masa» va «…sa ham» deya olasiz', minutes: 9,
      blocks: [{ title: '-mezse, -se bile', body: ['Inkor shart: gelmezsen — kelmasang, olmazsa — bo‘lmasa: Otobüs gelmezse taksiye bineriz — Avtobus kelmasa, taksiga chiqamiz.', '-se bile / -se de — …sa ham: Yağmur yağsa bile giderim — Yomg‘ir yog‘sa ham boraman.', 'yoksa — aks holda: Acele et, yoksa geç kalacağız — Shoshil, aks holda kechikamiz (acele etmek — shoshilmoq).'] }],
      cards: [['gelmezsen', 'kelmasang'], ['olmazsa', 'bo‘lmasa'], ['Otobüs gelmezse taksiye bineriz.', 'Avtobus kelmasa, taksiga chiqamiz.'], ['bile', 'hatto; …sa ham'], ['Yağmur yağsa bile giderim.', 'Yomg‘ir yog‘sa ham boraman.'], ['yoksa', 'aks holda'], ['acele etmek', 'shoshilmoq'], ['Acele et, yoksa geç kalacağız.', 'Shoshil, aks holda kechikamiz.'], ['bineriz', 'chiqamiz (odatda)'], ['kalacağız', 'qolamiz (kelasida)']],
      sentences: [['Yağmur yağsa bile giderim.', ['Yağmur', 'yağsa', 'bile', 'giderim.'], 'Yomg‘ir yog‘sa ham boraman.'], ['Acele et, yoksa geç kalacağız.', ['Acele', 'et,', 'yoksa', 'geç', 'kalacağız.'], 'Shoshil, aks holda kechikamiz.']],
      dialog: [['A', 'Otobüs gelmiyor.', 'Avtobus kelmayapti.'], ['B', 'Beş dakika bekleyelim. Gelmezse taksiye bineriz.', 'Besh daqiqa kutaylik. Kelmasa, taksiga chiqamiz.'], ['A', 'Taksi çok pahalı.', 'Taksi juda qimmat.'], ['B', 'Pahalı olsa bile binmeliyiz. Yoksa geç kalacağız.', 'Qimmat bo‘lsa ham chiqishimiz kerak. Aks holda kechikamiz.']],
      writing: [['Turkcha «Yomg‘ir yog‘sa ham boraman» deb yozing', 'Yağmur yağsa bile giderim'], ['Turkcha «Shoshil, aks holda kechikamiz» deb yozing', 'Acele et, yoksa geç kalacağız'], ['Turkcha «aks holda» deb yozing', 'yoksa']],
    }),
    mk({
      id: 'tr.u24l3', titleUz: 'Istak: keşke, -se iyi olur', canDoUz: 'orzu va maslahatni ayta olasiz: Keşke param olsa', minutes: 9,
      blocks: [{ title: 'keşke, -sa iyi olur', body: ['keşke + -se — qani endi …sa: Keşke zamanım olsa — Qani endi vaqtim bo‘lsa. Keşke Türkçeyi iyi bilsem — Qani endi turkchani yaxshi bilsam.', 'Maslahat: -se iyi olur — …sang yaxshi bo‘ladi: Doktora gitsen iyi olur — Shifokorga borsang yaxshi bo‘ladi.', 'Nima qilsam ekan? — Ne yapsam?'] }],
      cards: [['keşke', 'qani endi, koshki'], ['Keşke zamanım olsa.', 'Qani endi vaqtim bo‘lsa.'], ['Keşke Türkçeyi iyi bilsem.', 'Qani endi turkchani yaxshi bilsam.'], ['olsa', 'bo‘lsa'], ['bilsem', 'bilsam'], ['gitsen', 'borsang'], ['iyi olur', 'yaxshi bo‘ladi'], ['Doktora gitsen iyi olur.', 'Shifokorga borsang yaxshi bo‘ladi.'], ['Ne yapsam?', 'Nima qilsam ekan?'], ['kurs', 'kurs'], ['Bir kursa gitsen iyi olur.', 'Biror kursga borsang yaxshi bo‘ladi.']],
      sentences: [['Keşke zamanım olsa.', ['Keşke', 'zamanım', 'olsa.'], 'Qani endi vaqtim bo‘lsa.'], ['Doktora gitsen iyi olur.', ['Doktora', 'gitsen', 'iyi', 'olur.'], 'Shifokorga borsang yaxshi bo‘ladi.']],
      dialog: [['A', 'Türkçem iyi değil. Ne yapsam?', 'Turkcham yaxshi emas. Nima qilsam ekan?'], ['B', 'Bir kursa gitsen iyi olur.', 'Biror kursga borsang yaxshi bo‘ladi.'], ['A', 'Keşke zamanım olsa. Hep çalışıyorum.', 'Qani endi vaqtim bo‘lsa. Doim ishlayman.'], ['B', 'Akşam kursları var.', 'Kechki kurslar bor.']],
      writing: [['Turkcha «Qani endi vaqtim bo‘lsa» deb yozing', 'Keşke zamanım olsa'], ['Turkcha «Shifokorga borsang yaxshi bo‘ladi» deb yozing', 'Doktora gitsen iyi olur'], ['Turkcha «qani endi» deb yozing', 'keşke']],
    }),
  ],
};
