import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT47: LangModule = {
  id: 'tr.u47', titleUz: '47-unit: Ish joyida (B1)', descUz: 'Yig‘ilish va hisobot, ruxsat so‘rash, muammoni xabar qilish.',
  lessons: [
    mk({
      id: 'tr.u47l1', titleUz: 'Yig‘ilish va hisobot', canDoUz: 'yig‘ilish va muddatlar haqida gapira olasiz', minutes: 9,
      blocks: [{ title: 'Ofis so‘zlari', body: ['toplantı — yig‘ilish, rapor — hisobot, teslim etmek — topshirmoq, son tarih — oxirgi muddat, ertelemek — ko‘chirmoq.', 'Toplantı ertelendi — Yig‘ilish ko‘chirildi. Raporu cumaya kadar teslim etmeliyim — Hisobotni jumagacha topshirishim kerak.'] }, { title: 'Bilasizmi?', body: ['Turkiyadagi ish joylarida rahbarga odatda «Bey» yoki «Hanım» bilan murojaat qilinadi: Ahmet Bey, Ayşe Hanım. Faqat ism bilan murojaat tengdosh hamkasblar orasida odatiy. Yozma xabarlar ko‘pincha «İyi çalışmalar» (ishingizga omad) bilan tugaydi.'] }],
      cards: [['teslim etmek', 'topshirmoq'], ['Raporu cumaya kadar teslim etmeliyim.', 'Hisobotni jumagacha topshirishim kerak.'], ['son tarih', 'oxirgi muddat'], ['ertelemek', 'ko‘chirmoq, kechiktirmoq'], ['Toplantı ertelendi.', 'Yig‘ilish ko‘chirildi.'], ['toplantı odası', 'yig‘ilish xonasi'], ['gündem', 'kun tartibi'], ['katılmak', 'qatnashmoq'], ['Toplantıya katılamayacağım.', 'Yig‘ilishda qatnasha olmayman.'], ['İyi çalışmalar.', 'Ishingizga omad.'], ['Bey', 'janob (ismdan keyin)']],
      sentences: [['Toplantı ertelendi.', ['Toplantı', 'ertelendi.'], 'Yig‘ilish ko‘chirildi.'], ['Raporu cumaya kadar teslim etmeliyim.', ['Raporu', 'cumaya', 'kadar', 'teslim', 'etmeliyim.'], 'Hisobotni jumagacha topshirishim kerak.']],
      dialog: [['A', 'Bugün toplantı var mı?', 'Bugun yig‘ilish bormi?'], ['B', 'Hayır, toplantı ertelendi.', 'Yo‘q, yig‘ilish ko‘chirildi.'], ['A', 'Rapor ne olacak?', 'Hisobot nima bo‘ladi?'], ['B', 'Raporu cumaya kadar teslim etmeliyim.', 'Hisobotni jumagacha topshirishim kerak.']],
      writing: [['Turkcha «Yig‘ilish ko‘chirildi» deb yozing', 'Toplantı ertelendi'], ['Turkcha «Yig‘ilishda qatnasha olmayman» deb yozing', 'Toplantıya katılamayacağım']],
    }),
    mk({
      id: 'tr.u47l2', titleUz: 'Ruxsat va ta’til so‘rash', canDoUz: 'rahbardan muloyim ruxsat so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'İzin', body: ['izin — ruxsat, ta’til; yıllık izin — yillik ta’til; izin almak — ruxsat olmoq; erken çıkmak — erta ketmoq.', 'Bugün erken çıkabilir miyim? — Bugun erta ketsam bo‘ladimi? Doktor raporum var — Kasallik varaqam bor.'] }],
      cards: [['izin', 'ruxsat, ta’til'], ['yıllık izin', 'yillik ta’til'], ['izin almak', 'ruxsat olmoq'], ['Gelecek hafta izin almak istiyorum.', 'Kelasi hafta ta’til olmoqchiman.'], ['erken çıkmak', 'erta ketmoq'], ['Bugün erken çıkabilir miyim?', 'Bugun erta ketsam bo‘ladimi?'], ['doktor raporu', 'kasallik varaqasi'], ['Doktor raporum var.', 'Kasallik varaqam bor.'], ['müdür', 'direktor, boshliq'], ['onaylamak', 'tasdiqlamoq'], ['Müdür izni onayladı.', 'Boshliq ta’tilni tasdiqladi.']],
      sentences: [['Bugün erken çıkabilir miyim?', ['Bugün', 'erken', 'çıkabilir', 'miyim?'], 'Bugun erta ketsam bo‘ladimi?'], ['Gelecek hafta izin almak istiyorum.', ['Gelecek', 'hafta', 'izin', 'almak', 'istiyorum.'], 'Kelasi hafta ta’til olmoqchiman.']],
      dialog: [['A', 'Ahmet Bey, bugün erken çıkabilir miyim?', 'Ahmet aka, bugun erta ketsam bo‘ladimi?'], ['B', 'Ne oldu?', 'Nima bo‘ldi?'], ['A', 'Hastaneye gitmem lazım.', 'Kasalxonaga borishim kerak.'], ['B', 'Tamam, geçmiş olsun.', 'Xo‘p, tuzalib keting.']],
      writing: [['Turkcha «Bugun erta ketsam bo‘ladimi» deb yozing', 'Bugün erken çıkabilir miyim'], ['Turkcha «Kelasi hafta ta’til olmoqchiman» deb yozing', 'Gelecek hafta izin almak istiyorum']],
    }),
    mk({
      id: 'tr.u47l3', titleUz: 'Muammoni xabar qilish', canDoUz: 'ishdagi muammoni aniq xabar qila olasiz', minutes: 9,
      blocks: [{ title: 'Sorun', body: ['Bir sorun çıktı — Bir muammo chiqdi. Makine bozuldu — Uskuna buzildi. Üründe bir sorun var — Mahsulotda muammo bor.', 'Ne yapmalıyım? — Nima qilishim kerak? Hemen müdüre bildirin — Darhol boshliqqa xabar bering.'] }],
      cards: [['sorun', 'muammo'], ['Bir sorun çıktı.', 'Bir muammo chiqdi.'], ['makine', 'uskuna, stanok'], ['Makine bozuldu.', 'Uskuna buzildi.'], ['ürün', 'mahsulot'], ['Üründe bir sorun var.', 'Mahsulotda muammo bor.'], ['bildirmek', 'xabar bermoq'], ['Hemen müdüre bildirin.', 'Darhol boshliqqa xabar bering.'], ['tamirci', 'ta’mirchi usta'], ['Tamirciyi çağıracağım.', 'Ta’mirchini chaqiraman.'], ['Ne yapmalıyım?', 'Nima qilishim kerak?']],
      sentences: [['Makine bozuldu.', ['Makine', 'bozuldu.'], 'Uskuna buzildi.'], ['Üründe bir sorun var.', ['Üründe', 'bir', 'sorun', 'var.'], 'Mahsulotda muammo bor.']],
      dialog: [['A', 'Ahmet Bey, bir sorun çıktı. Makine bozuldu.', 'Ahmet aka, bir muammo chiqdi. Uskuna buzildi.'], ['B', 'Ne zamandan beri?', 'Qachondan beri?'], ['A', 'Bir saatten beri. Ne yapmalıyım?', 'Bir soatdan beri. Nima qilishim kerak?'], ['B', 'Tamirciyi çağıracağım. Sen bekle.', 'Ta’mirchini chaqiraman. Sen kut.']],
      writing: [['Turkcha «Uskuna buzildi» deb yozing', 'Makine bozuldu'], ['Turkcha «Mahsulotda muammo bor» deb yozing', 'Üründe bir sorun var']],
    }),
  ],
};
