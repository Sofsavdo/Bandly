import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT49: LangModule = {
  id: 'tr.u49', titleUz: '49-unit: Yangiliklar va munozara', descUz: 'Oddiy yangilikni tushunish, ob-havo ma’lumoti va ikki tomonlama fikr.',
  lessons: [
    mk({
      id: 'tr.u49l1', titleUz: 'Yangiliklar', canDoUz: 'qisqa yangilikdagi asosiy faktni tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Haber dili', body: ['haber — yangilik, haberlere göre — yangiliklarga ko‘ra, artmak — oshmoq, azalmak — kamaymoq, kaza — avariya.', 'Fiyatlar arttı — Narxlar oshdi. İşsizlik azaldı — Ishsizlik kamaydi. İki kişinin yaralandığı bildirildi — Ikki kishi yaralangani ma’lum qilindi.'] }, { title: 'Bilasizmi?', body: ['Turk yangiliklarida -dığı bildirildi (…gani ma’lum qilindi) va -mış (…ibdi) shakllari ko‘p uchraydi: ular xabar boshqa manbadan olinganini ko‘rsatadi. Do‘stingizga yangilikni aytib berganda ham -mış ishlatiladi: Kaza olmuş — Avariya bo‘libdi.'] }],
      cards: [['kişi', 'kishi'], ['haber', 'yangilik, xabar'], ['haberlere göre', 'yangiliklarga ko‘ra'], ['fiyat', 'narx'], ['artmak', 'oshmoq, ko‘paymoq'], ['Fiyatlar arttı.', 'Narxlar oshdi.'], ['azalmak', 'kamaymoq'], ['işsizlik', 'ishsizlik'], ['İşsizlik azaldı.', 'Ishsizlik kamaydi.'], ['kaza', 'avariya'], ['Otoyolda kaza oldu.', 'Avtomagistralda avariya bo‘ldi.'], ['yaralı', 'yarador'], ['bildirildi', 'ma’lum qilindi']],
      sentences: [['Fiyatlar arttı.', ['Fiyatlar', 'arttı.'], 'Narxlar oshdi.'], ['Otoyolda kaza oldu.', ['Otoyolda', 'kaza', 'oldu.'], 'Avtomagistralda avariya bo‘ldi.']],
      dialog: [['A', 'Haberleri izledin mi?', 'Yangiliklarni ko‘rdingmi?'], ['B', 'Evet. Otoyolda kaza olmuş.', 'Ha. Avtomagistralda avariya bo‘libdi.'], ['A', 'Yaralı var mı?', 'Yaradorlar bormi?'], ['B', 'İki kişinin yaralandığı bildirildi.', 'Ikki kishi yaralangani ma’lum qilindi.']],
      writing: [['Turkcha «Narxlar oshdi» deb yozing', 'Fiyatlar arttı'], ['Turkcha «Ishsizlik kamaydi» deb yozing', 'İşsizlik azaldı']],
    }),
    mk({
      id: 'tr.u49l2', titleUz: 'Ob-havo ma’lumoti', canDoUz: 'ob-havo xabarini tushunib, nima qilishni bila olasiz', minutes: 9,
      blocks: [{ title: 'Hava durumu', body: ['hava durumu — ob-havo ma’lumoti, beklenmek — kutilmoq, sıcaklık — harorat, derece — daraja, fırtına — bo‘ron.', 'Yarın yağmur bekleniyor — Ertaga yomg‘ir kutilmoqda. Sıcaklık on dereceye düşecek — Harorat o‘n darajagacha tushadi.'] }],
      cards: [['hava durumu', 'ob-havo ma’lumoti'], ['beklenmek', 'kutilmoq'], ['Yarın yağmur bekleniyor.', 'Ertaga yomg‘ir kutilmoqda.'], ['sıcaklık', 'harorat'], ['düşmek', 'tushmoq, pasaymoq'], ['derece', 'daraja (harorat)'], ['Sıcaklık on dereceye düşecek.', 'Harorat o‘n darajagacha tushadi.'], ['vatandaş', 'fuqaro'], ['dikkatli', 'ehtiyotkor'], ['Vatandaşlar dikkatli olmalı.', 'Fuqarolar ehtiyot bo‘lishi kerak.'], ['fırtına', 'bo‘ron']],
      sentences: [['Yarın yağmur bekleniyor.', ['Yarın', 'yağmur', 'bekleniyor.'], 'Ertaga yomg‘ir kutilmoqda.'], ['Vatandaşlar dikkatli olmalı.', ['Vatandaşlar', 'dikkatli', 'olmalı.'], 'Fuqarolar ehtiyot bo‘lishi kerak.']],
      dialog: [['A', 'Hava durumunu dinledin mi?', 'Ob-havo ma’lumotini eshitdingmi?'], ['B', 'Evet, yarın yağmur bekleniyor.', 'Ha, ertaga yomg‘ir kutilmoqda.'], ['A', 'Soğuk olacak mı?', 'Sovuq bo‘ladimi?'], ['B', 'Evet, sıcaklık on dereceye düşecek.', 'Ha, harorat o‘n darajagacha tushadi.']],
      writing: [['Turkcha «Ertaga yomg‘ir kutilmoqda» deb yozing', 'Yarın yağmur bekleniyor'], ['Turkcha «Fuqarolar ehtiyot bo‘lishi kerak» deb yozing', 'Vatandaşlar dikkatli olmalı']],
    }),
    mk({
      id: 'tr.u49l3', titleUz: 'Ikki tomonlama fikr', canDoUz: 'afzallik va kamchilikni solishtirib, fikr bildira olasiz', minutes: 9,
      blocks: [{ title: 'Bir yandan … öte yandan', body: ['bir yandan — bir tomondan, öte yandan — boshqa tomondan, avantaj — afzallik, dezavantaj — kamchilik.', 'Katılıyorum — Qo‘shilaman. Size katılmıyorum — Sizga qo‘shilmayman (muloyim e’tiroz).'] }],
      cards: [['bir yandan', 'bir tomondan'], ['öte yandan', 'boshqa tomondan'], ['avantaj', 'afzallik'], ['dezavantaj', 'kamchilik'], ['büyük şehirde yaşamak', 'katta shaharda yashash'], ['pahalı', 'qimmat'], ['Bir yandan iş çok, öte yandan hayat pahalı.', 'Bir tomondan ish ko‘p, boshqa tomondan hayot qimmat.'], ['Bence avantajı daha fazla.', 'Menimcha, afzalligi ko‘proq.'], ['katılmak', 'qo‘shilmoq (fikrga)'], ['Katılıyorum.', 'Qo‘shilaman.'], ['Size katılmıyorum.', 'Sizga qo‘shilmayman.']],
      sentences: [['Bence avantajı daha fazla.', ['Bence', 'avantajı', 'daha', 'fazla.'], 'Menimcha, afzalligi ko‘proq.'], ['Bir yandan iş çok, öte yandan hayat pahalı.', ['Bir', 'yandan', 'iş', 'çok,', 'öte', 'yandan', 'hayat', 'pahalı.'], 'Bir tomondan ish ko‘p, boshqa tomondan hayot qimmat.']],
      dialog: [['A', 'Büyük şehirde yaşamak sence nasıl?', 'Katta shaharda yashash senga qanday?'], ['B', 'Bir yandan iş çok, öte yandan hayat pahalı.', 'Bir tomondan ish ko‘p, boshqa tomondan hayot qimmat.'], ['A', 'Bence avantajı daha fazla.', 'Menimcha, afzalligi ko‘proq.'], ['B', 'Size katılmıyorum. Küçük şehir daha sakin.', 'Sizga qo‘shilmayman. Kichik shahar tinchroq.']],
      writing: [['Turkcha «Menimcha afzalligi ko‘proq» deb yozing', 'Bence avantajı daha fazla'], ['Turkcha «Sizga qo‘shilmayman» deb yozing', 'Size katılmıyorum']],
    }),
  ],
};
