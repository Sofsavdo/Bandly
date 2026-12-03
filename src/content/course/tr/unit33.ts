import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT33: LangModule = {
  id: 'tr.u33', titleUz: '33-unit: Fikr bildirish', descUz: 'Fikr aytish (bence, sanırım), rozilik va norozilik, taklif va maslahat.',
  lessons: [
    mk({
      id: 'tr.u33l1', titleUz: 'Menimcha: bence', canDoUz: 'o‘z fikringizni ayta olasiz va boshqalarning fikrini so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'bence, sence, sanırım', body: ['bence — menimcha, sence — sening fikringcha, sizce — sizningcha: Bence bu film çok güzel.', 'sanırım / galiba — menimcha, shekilli: Sanırım yağmur yağacak — Shekilli, yomg‘ir yog‘adi.', 'düşünmek — o‘ylamoq: Ne düşünüyorsun? — Nima deb o‘ylaysan? Bence de — Menimcha ham.'] }, { title: 'Bilasizmi?', body: ['Turk va o‘zbek tillari — turkiy tillar oilasidan. Ularning umumiy ajdodi ko‘p asrlar oldin bitta til bo‘lgan, shuning uchun o‘zbeklar turkchani tez o‘rganadi.'] }],
      cards: [['bence', 'menimcha'], ['sence', 'sening fikringcha'], ['sizce', 'sizningcha'], ['sanırım', 'shekilli, menimcha'], ['galiba', 'shekilli'], ['düşünmek', 'o‘ylamoq'], ['Ne düşünüyorsun?', 'Nima deb o‘ylaysan?'], ['Bence de.', 'Menimcha ham.'], ['Bence bu film çok güzel.', 'Menimcha, bu film juda yaxshi.'], ['Sanırım yağmur yağacak.', 'Shekilli, yomg‘ir yog‘adi.'], ['Sence hangisi daha iyi?', 'Sening fikringcha qaysi biri yaxshiroq?'], ['birincisi', 'birinchisi'], ['ikincisi', 'ikkinchisi'], ['haklısın', 'haqsan']],
      sentences: [['Bence bu film çok güzel.', ['Bence', 'bu', 'film', 'çok', 'güzel.'], 'Menimcha, bu film juda yaxshi.'], ['Sanırım yağmur yağacak.', ['Sanırım', 'yağmur', 'yağacak.'], 'Shekilli, yomg‘ir yog‘adi.']],
      dialog: [['A', 'Bu iki daireden sence hangisi daha iyi?', 'Bu ikki kvartiradan sening fikringcha qaysi biri yaxshiroq?'], ['B', 'Bence birincisi. İşe daha yakın.', 'Menimcha, birinchisi. Ishga yaqinroq.'], ['A', 'Ama ikincisi daha ucuz.', 'Lekin ikkinchisi arzonroq.'], ['B', 'Galiba haklısın. Ne düşünüyorsun?', 'Shekilli, haqsan. Nima deb o‘ylaysan?']],
      writing: [['Turkcha «Menimcha, bu film juda yaxshi» deb yozing', 'Bence bu film çok güzel'], ['Turkcha «Shekilli, yomg‘ir yog‘adi» deb yozing', 'Sanırım yağmur yağacak'], ['Turkcha «menimcha» deb yozing', 'bence']],
    }),
    mk({
      id: 'tr.u33l2', titleUz: 'Roziman, rozi emasman', canDoUz: 'fikrga qo‘shila olasiz yoki muloyim e’tiroz bildira olasiz', minutes: 9,
      blocks: [{ title: 'katılıyorum / katılmıyorum', body: ['Katılıyorum — Qo‘shilaman (roziman). Katılmıyorum — Qo‘shilmayman. Haklısın — Haqsan. Haklısınız — Haqsiz.', 'Muloyim e’tiroz: Bilmiyorum, emin değilim. Bence öyle değil — Menimcha, unday emas. öyle — unday, böyle — bunday.', 'Kesinlikle! — Albatta! / Mutlaqo! Tabii ki — Albatta.'] }],
      cards: [['katılıyorum', 'qo‘shilaman, roziman'], ['katılmıyorum', 'qo‘shilmayman'], ['haklısınız', 'haqsiz'], ['öyle', 'unday'], ['böyle', 'bunday'], ['Bence öyle değil.', 'Menimcha, unday emas.'], ['Tabii ki.', 'Albatta.'], ['Size katılıyorum.', 'Sizga qo‘shilaman.'], ['zor', 'qiyin'], ['kolay', 'oson'], ['dil', 'til'], ['öğrenmek', 'o‘rganmoq'], ['benzemek', 'o‘xshamoq']],
      sentences: [['Size katılıyorum.', ['Size', 'katılıyorum.'], 'Sizga qo‘shilaman.'], ['Bence öyle değil.', ['Bence', 'öyle', 'değil.'], 'Menimcha, unday emas.']],
      dialog: [['A', 'Türkçe çok zor bir dil.', 'Turk tili juda qiyin til.'], ['B', 'Katılmıyorum. Özbekçeye çok benziyor.', 'Qo‘shilmayman. O‘zbekchaga juda o‘xshaydi.'], ['A', 'Haklısın. Kelimeler çok benziyor.', 'Haqsan. So‘zlar juda o‘xshaydi.'], ['B', 'Tabii ki. Bu yüzden kolay öğreniyoruz.', 'Albatta. Shuning uchun oson o‘rganyapmiz.']],
      writing: [['Turkcha «Sizga qo‘shilaman» deb yozing', 'Size katılıyorum'], ['Turkcha «Menimcha, unday emas» deb yozing', 'Bence öyle değil'], ['Turkcha «haqsan» deb yozing', 'haklısın']],
    }),
    mk({
      id: 'tr.u33l3', titleUz: 'Taklif va maslahat', canDoUz: 'taklif bera olasiz va maslahat so‘ray olasiz', minutes: 9,
      blocks: [{ title: '-elim, -sene, ne dersin?', body: ['Taklif: -elim/-alım — …aylik: Gidelim — Boraylik. Yemek yiyelim — Ovqatlanaylik. Ne dersin? — Nima deysan?', 'Maslahat so‘rash: Ne önerirsin? — Nima maslahat berasan? (önermek — taklif qilmoq, maslahat bermoq).', 'Maslahat: Bence … -melisin / -sen iyi olur.'] }],
      cards: [['Gidelim.', 'Boraylik.'], ['Yemek yiyelim.', 'Ovqatlanaylik.'], ['Ne dersin?', 'Nima deysan?'], ['önermek', 'maslahat bermoq'], ['Ne önerirsin?', 'Nima maslahat berasan?'], ['Bu akşam dışarıda yemek yiyelim mi?', 'Bugun kechqurun tashqarida ovqatlanaylikmi?'], ['dışarıda', 'tashqarida'], ['dizi', 'serial'], ['fikir', 'fikr']],
      sentences: [['Bu akşam dışarıda yemek yiyelim.', ['Bu', 'akşam', 'dışarıda', 'yemek', 'yiyelim.'], 'Bugun kechqurun tashqarida ovqatlanaylik.'], ['Türkçe öğrenmek için ne önerirsin?', ['Türkçe', 'öğrenmek', 'için', 'ne', 'önerirsin?'], 'Turk tilini o‘rganish uchun nima maslahat berasan?']],
      dialog: [['A', 'Türkçe öğrenmek için ne önerirsin?', 'Turk tilini o‘rganish uchun nima maslahat berasan?'], ['B', 'Her gün biraz çalış ve Türk dizileri izle.', 'Har kuni biroz shug‘ullan va turk seriallarini ko‘r.'], ['A', 'Güzel fikir! Bu akşam birlikte izleyelim mi?', 'Yaxshi fikr! Bugun kechqurun birga ko‘raylikmi?'], ['B', 'Olur! Ne dersin, saat sekizde?', 'Bo‘ladi! Nima deysan, soat sakkizda?']],
      writing: [['Turkcha «Bugun kechqurun tashqarida ovqatlanaylik» deb yozing', 'Bu akşam dışarıda yemek yiyelim'], ['Turkcha «Turk tilini o‘rganish uchun nima maslahat berasan» deb yozing', 'Türkçe öğrenmek için ne önerirsin'], ['Turkcha «qiyin» deb yozing', 'zor'], ['Turkcha «oson» deb yozing', 'kolay']],
    }),
  ],
};
