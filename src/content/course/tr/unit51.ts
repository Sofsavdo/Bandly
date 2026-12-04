import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT51: LangModule = {
  id: 'tr.u51', titleUz: '51-unit: Eshitilgan va taxminiy o‘tmish: -miş', descUz: '-miş bilan boshqadan eshitilgan xabar, kutilmagan kashfiyot va -miş olabilir.',
  lessons: [
    mk({
      id: 'tr.u51l1', titleUz: 'Eshitdim: -miş', canDoUz: 'boshqadan eshitgan xabarni yetkaza olasiz', minutes: 9,
      blocks: [{ title: '-mış / -miş / -muş / -müş', body: ['O‘zingiz ko‘rmagan, eshitgan voqea: Ali işten ayrılmış — Ali ishdan ketibdi. Yarın kar yağacakmış — Ertaga qor yog‘armish.', 'Duydum ki … / Söylenene göre … — Eshitishimcha … / Aytishlaricha …'] }, { title: 'Bilasizmi?', body: ['Turk tilida “-di” va “-miş” farqi juda muhim: “Geldi” desangiz, o‘zingiz ko‘rgansiz; “Gelmiş” desangiz, boshqadan eshitgansiz yoki natijasini ko‘rib bilgansiz. Ertaklar ham “Bir varmış, bir yokmuş” — “Bor ekan, yo‘q ekan” deb boshlanadi.'] }],
      cards: [['ayrılmak', 'ketmoq, ajralmoq'], ['Ali işten ayrılmış.', 'Ali ishdan ketibdi.'], ['yağacakmış', 'yog‘armish'], ['Yarın kar yağacakmış.', 'Ertaga qor yog‘armish.'], ['duydum ki', 'eshitishimcha'], ['Duydum ki Ayşe evleniyormuş.', 'Eshitishimcha, Ayshe turmushga chiqayotgan ekan.'], ['evlenmek', 'uylanmoq, turmushga chiqmoq'], ['söylenene göre', 'aytishlaricha'], ['Söylenene göre fiyatlar artacakmış.', 'Aytishlaricha, narxlar oshar ekan.'], ['Bir varmış, bir yokmuş.', 'Bor ekan, yo‘q ekan.'], ['Gerçekten mi?', 'Rostdanmi?']],
      sentences: [['Ali işten ayrılmış.', ['Ali', 'işten', 'ayrılmış.'], 'Ali ishdan ketibdi.'], ['Yarın kar yağacakmış.', ['Yarın', 'kar', 'yağacakmış.'], 'Ertaga qor yog‘armish.']],
      dialog: [['A', 'Haberin var mı? Ali işten ayrılmış.', 'Xabaring bormi? Ali ishdan ketibdi.'], ['B', 'Gerçekten mi? Bilmiyordum.', 'Rostdanmi? Bilmasdim.'], ['A', 'Duydum ki Ayşe evleniyormuş.', 'Eshitishimcha, Ayshe turmushga chiqayotgan ekan.'], ['B', 'Ne güzel!', 'Qanday yaxshi!']],
      writing: [['Turkcha «Ali ishdan ketibdi» deb yozing', 'Ali işten ayrılmış'], ['Turkcha «Ertaga qor yog‘armish» deb yozing', 'Yarın kar yağacakmış']],
    }),
    mk({
      id: 'tr.u51l2', titleUz: 'Kutilmagan kashfiyot: -mış', canDoUz: 'endi bilib qolgan narsangizga hayratni ayta olasiz', minutes: 9,
      blocks: [{ title: 'Hayrat -miş', body: ['Natijani ko‘rib bilganda: Ne kadar büyümüşsün! — Qanchalik o‘sib ketibsan! Kapı açıkmış — Eshik ochiq ekan.', 'Ot bilan: Sen öğretmenmişsin — Sen o‘qituvchi ekansan.'] }],
      cards: [['büyümek', 'o‘smoq, katta bo‘lmoq'], ['Ne kadar büyümüşsün!', 'Qanchalik o‘sib ketibsan!'], ['Kapı açıkmış.', 'Eshik ochiq ekan.'], ['öğretmenmişsin', 'o‘qituvchi ekansan'], ['Sen öğretmenmişsin, bilmiyordum.', 'Sen o‘qituvchi ekansan, bilmasdim.'], ['Burası çok güzelmiş.', 'Bu yer juda chiroyli ekan.'], ['burası', 'bu yer'], ['Yemek çok lezzetliymiş.', 'Ovqat juda mazali ekan.'], ['lezzetli', 'mazali'], ['Uzun zaman oldu!', 'Ko‘p vaqt bo‘ldi!'], ['değişmek', 'o‘zgarmoq']],
      sentences: [['Ne kadar büyümüşsün!', ['Ne', 'kadar', 'büyümüşsün!'], 'Qanchalik o‘sib ketibsan!'], ['Burası çok güzelmiş.', ['Burası', 'çok', 'güzelmiş.'], 'Bu yer juda chiroyli ekan.']],
      dialog: [['A', 'Uzun zaman oldu! Ne kadar büyümüşsün!', 'Ko‘p vaqt bo‘ldi! Qanchalik o‘sib ketibsan!'], ['B', 'Evet, sen hiç değişmemişsin.', 'Ha, sen umuman o‘zgarmabsan.'], ['A', 'Burası çok güzelmiş.', 'Bu yer juda chiroyli ekan.'], ['B', 'Yemek de çok lezzetliymiş.', 'Ovqat ham juda mazali ekan.']],
      writing: [['Turkcha «Bu yer juda chiroyli ekan» deb yozing', 'Burası çok güzelmiş'], ['Turkcha «Eshik ochiq ekan» deb yozing', 'Kapı açıkmış']],
    }),
    mk({
      id: 'tr.u51l3', titleUz: 'O‘tmishga taxmin: -miş olabilir', canDoUz: 'o‘tmishda nima bo‘lganini taxmin qila olasiz', minutes: 9,
      blocks: [{ title: '-miş olabilir / -miş olmalı', body: ['-miş olabilir — …gan bo‘lishi mumkin: Otobüsü kaçırmış olabilir. -miş olmalı — …gan bo‘lsa kerak (kuchliroq): Unutmuş olmalı.', 'Inkor: -memiş olabilir — …magan bo‘lishi mumkin: Mesajı görmemiş olabilir.'] }],
      cards: [['cevap', 'javob'], ['kaçırmak', 'qoldirib ketmoq, ulgurmaslik'], ['Otobüsü kaçırmış olabilir.', 'Avtobusga ulgurmagan bo‘lishi mumkin.'], ['unutmuş olmalı', 'unutgan bo‘lsa kerak'], ['Toplantıyı unutmuş olmalı.', 'Yig‘ilishni unutgan bo‘lsa kerak.'], ['görmemiş olabilir', 'ko‘rmagan bo‘lishi mumkin'], ['Mesajı görmemiş olabilir.', 'Xabarni ko‘rmagan bo‘lishi mumkin.'], ['trafik', 'tirbandlik, yo‘l harakati'], ['Trafiğe takılmış olmalı.', 'Tirbandlikka tushib qolgan bo‘lsa kerak.'], ['takılmak', 'tiqilib qolmoq'], ['Neden gelmedi?', 'Nega kelmadi?'], ['Biraz daha bekleyelim.', 'Yana biroz kutaylik.']],
      sentences: [['Otobüsü kaçırmış olabilir.', ['Otobüsü', 'kaçırmış', 'olabilir.'], 'Avtobusga ulgurmagan bo‘lishi mumkin.'], ['Toplantıyı unutmuş olmalı.', ['Toplantıyı', 'unutmuş', 'olmalı.'], 'Yig‘ilishni unutgan bo‘lsa kerak.']],
      dialog: [['A', 'Ahmet neden gelmedi?', 'Ahmet nega kelmadi?'], ['B', 'Trafiğe takılmış olmalı.', 'Tirbandlikka tushib qolgan bo‘lsa kerak.'], ['A', 'Mesaj attım, cevap yok.', 'Xabar yubordim, javob yo‘q.'], ['B', 'Mesajı görmemiş olabilir. Biraz daha bekleyelim.', 'Xabarni ko‘rmagan bo‘lishi mumkin. Yana biroz kutaylik.']],
      writing: [['Turkcha «Avtobusga ulgurmagan bo‘lishi mumkin» deb yozing', 'Otobüsü kaçırmış olabilir'], ['Turkcha «Yig‘ilishni unutgan bo‘lsa kerak» deb yozing', 'Toplantıyı unutmuş olmalı']],
    }),
  ],
};
