import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const READ1: LangModule = {
  id: 'tr.r1', titleUz: 'O‘qish: belgilar va e’lonlar (A1)', descUz: 'Ko‘chadagi belgilar, e’lonlar, jadval va qisqa xabarlarni o‘qib tushunish.',
  lessons: [
    mk({
      id: 'tr.r1l1', titleUz: 'Belgilar', canDoUz: 'do‘kon, bino va ko‘chadagi belgilarni o‘qib tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Tabelalar', body: ['Giriş — kirish, Çıkış — chiqish, Açık — ochiq, Kapalı — yopiq.', 'Eshikda: İtiniz — itaring, Çekiniz — torting. Bay — erkaklar, Bayan — ayollar.', 'Sigara içilmez — chekish mumkin emas. Acil çıkış — favqulodda chiqish. Ücretsiz — bepul.'] }],
      cards: [['Giriş', 'kirish'], ['Çıkış', 'chiqish'], ['Açık', 'ochiq'], ['Kapalı', 'yopiq'], ['İtiniz', 'itaring'], ['Çekiniz', 'torting'], ['Bay', 'erkaklar'], ['Bayan', 'ayollar'], ['Sigara içilmez.', 'Chekish mumkin emas.'], ['Acil çıkış', 'favqulodda chiqish'], ['Ücretsiz', 'bepul']],
      sentences: [['Eczane kapalı.', ['Eczane', 'kapalı.'], 'Dorixona yopiq.'], ['Giriş ücretsiz.', ['Giriş', 'ücretsiz.'], 'Kirish bepul.']],
      dialog: [['A', 'Market açık mı?', 'Market ochiqmi?'], ['B', 'Hayır, kapalı.', 'Yo‘q, yopiq.'], ['A', 'Eczane?', 'Dorixona-chi?'], ['B', 'Eczane açık.', 'Dorixona ochiq.']],
      writing: [['Turkcha «Dorixona yopiq» deb yozing', 'Eczane kapalı'], ['Turkcha «Kirish bepul» deb yozing', 'Giriş ücretsiz']],
      passages: [['Eczane kapalı. Yarın saat dokuzda açık.', 'Dorixona yopiq. Ertaga soat to‘qqizda ochiq.', 'Dorixona qachon ochiladi?', ['Bugun soat 9 da', 'Ertaga soat 9 da', 'Ertaga soat 10 da', 'Kechqurun'], 1], ['Sigara içilmez.', 'Chekish mumkin emas.', 'Bu belgi nimani taqiqlaydi?', ['Chekishni', 'Ovqat yeyishni', 'Telefonni', 'Kirishni'], 0], ['Bay tuvaleti sağda, bayan tuvaleti solda.', 'Erkaklar hojatxonasi o‘ngda, ayollar hojatxonasi chapda.', 'Ayollar hojatxonasi qayerda?', ['O‘ngda', 'To‘g‘rida', 'Chapda', 'Yuqorida'], 2], ['Acil çıkış. Kapıyı kapatmayın.', 'Favqulodda chiqish. Eshikni yopmang.', 'Nima qilish mumkin emas?', ['Eshikni ochish', 'Chekish', 'Kirish', 'Eshikni yopish'], 3], ['Giriş ücretsiz. Pazartesi kapalı.', 'Kirish bepul. Dushanba yopiq.', 'Qaysi kuni yopiq?', ['Seshanba', 'Dushanba', 'Yakshanba', 'Juma'], 1]],
    }),
    mk({
      id: 'tr.r1l2', titleUz: 'E’lonlar va jadval', canDoUz: 'e’lon va jadvaldan vaqt, kun va joyni topa olasiz', minutes: 9,
      blocks: [{ title: 'Duyuru — e’lon', body: ['duyuru — e’lon, toplantı — yig‘ilish, ders — dars, sınav — imtihon, tatil — ta’til.', 'Vokzalda: kalkış — jo‘nash, varış — yetib kelish, peron — platforma, gecikme — kechikish, iptal — bekor qilindi.', 'Diqqat: jadvalda soat raqam bilan yoziladi (09.30), lekin o‘qilganda: dokuz buçuk.'] }],
      cards: [['duyuru', 'e’lon'], ['toplantı', 'yig‘ilish'], ['ders', 'dars'], ['sınav', 'imtihon'], ['tatil', 'ta’til'], ['kalkış', 'jo‘nash'], ['varış', 'yetib kelish'], ['peron', 'platforma'], ['gecikme', 'kechikish'], ['iptal', 'bekor qilingan'], ['treni', 'poyezdi'], ['otobüsü', 'avtobusi']],
      sentences: [['Yarın toplantı var.', ['Yarın', 'toplantı', 'var.'], 'Ertaga yig‘ilish bor.'], ['Sınav cuma günü.', ['Sınav', 'cuma', 'günü.'], 'Imtihon juma kuni.']],
      dialog: [['A', 'Toplantı ne zaman?', 'Yig‘ilish qachon?'], ['B', 'Yarın saat onda.', 'Ertaga soat o‘nda.'], ['A', 'Nerede?', 'Qayerda?'], ['B', 'Ofiste.', 'Ofisda.']],
      writing: [['Turkcha «Ertaga yig‘ilish bor» deb yozing', 'Yarın toplantı var'], ['Turkcha «Imtihon juma kuni» deb yozing', 'Sınav cuma günü']],
      passages: [['Duyuru: Yarın saat onda toplantı var.', 'E’lon: Ertaga soat o‘nda yig‘ilish bor.', 'Yig‘ilish qachon?', ['Ertaga soat 10 da', 'Bugun soat 10 da', 'Ertaga soat 2 da', 'Kecha'], 0], ['Türkçe dersi pazartesi ve çarşamba, saat altıda.', 'Turk tili darsi dushanba va chorshanba, soat oltida.', 'Dars qaysi kunlari?', ['Seshanba va payshanba', 'Dushanba va chorshanba', 'Juma va shanba', 'Har kuni'], 1], ['Ankara treni saat dokuz buçukta kalkıyor. Peron üç.', 'Anqara poyezdi soat to‘qqiz yarimda jo‘naydi. 3-platforma.', 'Poyezd soat nechada jo‘naydi?', ['9:00 da', '10:30 da', '9:30 da', '3:00 da'], 2], ['İzmir otobüsü iptal.', 'Izmir avtobusi bekor qilindi.', 'Izmir avtobusi bilan nima bo‘ldi?', ['Kechikdi', 'Jo‘nadi', 'Keldi', 'Bekor qilindi'], 3], ['Sınav cuma günü, saat ikide.', 'Imtihon juma kuni, soat ikkida.', 'Imtihon qachon?', ['Payshanba', 'Juma, soat 2 da', 'Juma, soat 12 da', 'Shanba'], 1]],
    }),
    mk({
      id: 'tr.r1l3', titleUz: 'Qisqa xabarlar', canDoUz: 'do‘st yoki hamkasbdan kelgan qisqa xabarni o‘qib tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Mesajlar', body: ['beklemek — kutmoq: Seni bekliyorum — Seni kutyapman. gecikmek — kechikmoq: On dakika gecikiyorum — O‘n daqiqa kechikyapman.', 'Görüşürüz — Ko‘rishguncha. doğum günü — tug‘ilgan kun: Doğum günün kutlu olsun! — Tug‘ilgan kuning muborak!', 'kapıda — eshik oldida, davet — taklif, adres — manzil.'] }],
      cards: [['beklemek', 'kutmoq'], ['Seni bekliyorum.', 'Seni kutyapman.'], ['gecikmek', 'kechikmoq'], ['On dakika gecikiyorum.', 'O‘n daqiqa kechikyapman.'], ['Görüşürüz.', 'Ko‘rishguncha.'], ['doğum günü', 'tug‘ilgan kun'], ['Doğum günün kutlu olsun!', 'Tug‘ilgan kuning muborak!'], ['davet', 'taklif'], ['adres', 'manzil'], ['kapıda', 'eshik oldida']],
      sentences: [['Seni bekliyorum.', ['Seni', 'bekliyorum.'], 'Seni kutyapman.'], ['On dakika gecikiyorum.', ['On', 'dakika', 'gecikiyorum.'], 'O‘n daqiqa kechikyapman.']],
      dialog: [['A', 'Neredesin?', 'Qayerdasan?'], ['B', 'Otobüsteyim. On dakika gecikiyorum.', 'Avtobusdaman. O‘n daqiqa kechikyapman.'], ['A', 'Tamam, seni bekliyorum.', 'Mayli, seni kutyapman.'], ['B', 'Görüşürüz!', 'Ko‘rishguncha!']],
      writing: [['Turkcha «Seni kutyapman» deb yozing', 'Seni bekliyorum'], ['Turkcha «O‘n daqiqa kechikyapman» deb yozing', 'On dakika gecikiyorum']],
      passages: [['Merhaba Ali, ben kapıdayım. Seni bekliyorum.', 'Salom Ali, men eshik oldidaman. Seni kutyapman.', 'Xabar yozgan odam qayerda?', ['Eshik oldida', 'Uyda', 'Ishda', 'Bozorda'], 0], ['Ayşe, otobüs gelmedi. On dakika gecikiyorum.', 'Ayshe, avtobus kelmadi. O‘n daqiqa kechikyapman.', 'Necha daqiqa kechikadi?', ['5', '20', '15', '10'], 3], ['Cumartesi doğum günüm var. Saat yedide evime gel!', 'Shanba kuni tug‘ilgan kunim. Soat yettida uyimga kel!', 'Bazm qachon?', ['Juma soat 7 da', 'Shanba soat 7 da', 'Shanba soat 8 da', 'Yakshanba'], 1], ['Yarın işe gelmiyorum. Hastayım.', 'Ertaga ishga kelmayman. Kasalman.', 'Nega ishga kelmaydi?', ['Ta’tilda', 'Kasal', 'Band', 'Safarda'], 1], ['Toplantı iptal. Görüşürüz!', 'Yig‘ilish bekor qilindi. Ko‘rishguncha!', 'Yig‘ilish bilan nima bo‘ldi?', ['Bekor qilindi', 'Kechiktirildi', 'Boshlandi', 'Ko‘chirildi'], 0]],
    }),
  ],
};
