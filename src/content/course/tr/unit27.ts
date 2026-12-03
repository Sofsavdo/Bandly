import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT27: LangModule = {
  id: 'tr.u27', titleUz: '27-unit: Ish va hujjatlar', descUz: 'Ish qidirish, shartnoma, ruxsatnomalar (ikamet, çalışma izni), sug‘urta va maosh.',
  lessons: [
    mk({
      id: 'tr.u27l1', titleUz: 'Ish qidirish', canDoUz: 'ish e’loniga qo‘ng‘iroq qilib, ish haqida so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'İş aramak', body: ['iş ilanı — ish e’loni, eleman aranıyor — xodim kerak, deneyim — tajriba, tam zamanlı — to‘liq stavka, yarı zamanlı — yarim stavka.', 'İş başvurusu — ishga ariza. İlan için arıyorum — E’lon bo‘yicha qo‘ng‘iroq qilyapman.', 'Savollar: Maaş ne kadar? Çalışma saatleri nedir? — Ish soatlari qanday? Ne zaman başlayabilirim? — Qachon boshlay olaman?'] }, { title: 'Bilasizmi?', body: ['Turkiyada chet ellik ishlashi uchun ishlash ruxsatnomasi (çalışma izni) kerak; uni odatda ish beruvchi rasmiylashtiradi. Ruxsatnomasiz ishlash jarimaga olib kelishi mumkin.'] }],
      cards: [['iş ilanı', 'ish e’loni'], ['eleman aranıyor', 'xodim kerak'], ['deneyim', 'tajriba'], ['tam zamanlı', 'to‘liq stavka'], ['yarı zamanlı', 'yarim stavka'], ['başvuru', 'ariza'], ['İlan için arıyorum.', 'E’lon bo‘yicha qo‘ng‘iroq qilyapman.'], ['Çalışma saatleri nedir?', 'Ish soatlari qanday?'], ['Ne zaman başlayabilirim?', 'Qachon boshlay olaman?'], ['Deneyiminiz var mı?', 'Tajribangiz bormi?'], ['İki yıl deneyimim var.', 'Ikki yillik tajribam bor.'], ['nedir', 'nima']],
      sentences: [['İlan için arıyorum.', ['İlan', 'için', 'arıyorum.'], 'E’lon bo‘yicha qo‘ng‘iroq qilyapman.'], ['İki yıl deneyimim var.', ['İki', 'yıl', 'deneyimim', 'var.'], 'Ikki yillik tajribam bor.']],
      dialog: [['A', 'Alo, iyi günler. İlan için arıyorum.', 'Allo, xayrli kun. E’lon bo‘yicha qo‘ng‘iroq qilyapman.'], ['B', 'Deneyiminiz var mı?', 'Tajribangiz bormi?'], ['A', 'Evet, iki yıl inşaatta çalıştım. Çalışma saatleri nedir?', 'Ha, ikki yil qurilishda ishladim. Ish soatlari qanday?'], ['B', 'Sabah sekizden akşam altıya kadar. Yarın gelebilir misiniz?', 'Ertalab sakkizdan kechqurun oltigacha. Ertaga kela olasizmi?']],
      writing: [['Turkcha «E’lon bo‘yicha qo‘ng‘iroq qilyapman» deb yozing', 'İlan için arıyorum'], ['Turkcha «Ikki yillik tajribam bor» deb yozing', 'İki yıl deneyimim var'], ['Turkcha «tajriba» deb yozing', 'deneyim']],
    }),
    mk({
      id: 'tr.u27l2', titleUz: 'Shartnoma va ruxsatnomalar', canDoUz: 'ish shartnomasi va ruxsatnoma haqida asosiy so‘zlarni tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Sözleşme ve izinler', body: ['sözleşme — shartnoma, imzalamak — imzolamoq, deneme süresi — sinov muddati.', 'ikamet izni — yashash ruxsatnomasi, çalışma izni — ishlash ruxsatnomasi, başvurmak — ariza bermoq.', 'sigorta — sug‘urta, SGK — ijtimoiy sug‘urta (SGK), Sigortalı mıyım? — Sug‘urtalanganmanmi?'] }],
      cards: [['sözleşme', 'shartnoma'], ['imzalamak', 'imzolamoq'], ['deneme süresi', 'sinov muddati'], ['ikamet izni', 'yashash ruxsatnomasi'], ['çalışma izni', 'ishlash ruxsatnomasi'], ['başvurmak', 'ariza bermoq'], ['sigorta', 'sug‘urta'], ['sigortalı', 'sug‘urtalangan'], ['Sözleşmeyi imzaladım.', 'Shartnomani imzoladim.'], ['Çalışma iznim var.', 'Ishlash ruxsatnomam bor.'], ['Sigortalı mıyım?', 'Sug‘urtalanganmanmi?'], ['İkamet iznine başvurdum.', 'Yashash ruxsatnomasiga ariza berdim.'], ['ilk', 'birinchi']],
      sentences: [['Sözleşmeyi imzaladım.', ['Sözleşmeyi', 'imzaladım.'], 'Shartnomani imzoladim.'], ['Çalışma iznim var.', ['Çalışma', 'iznim', 'var.'], 'Ishlash ruxsatnomam bor.']],
      dialog: [['A', 'Sözleşmeyi okudunuz mu?', 'Shartnomani o‘qidingizmi?'], ['B', 'Evet. Sigortalı mıyım?', 'Ha. Sug‘urtalanganmanmi?'], ['A', 'Evet, ilk günden sigortalısınız. Deneme süresi iki ay.', 'Ha, birinchi kundan sug‘urtalangansiz. Sinov muddati ikki oy.'], ['B', 'Tamam, imzalıyorum.', 'Mayli, imzolayman.']],
      writing: [['Turkcha «Shartnomani imzoladim» deb yozing', 'Sözleşmeyi imzaladım'], ['Turkcha «Ishlash ruxsatnomam bor» deb yozing', 'Çalışma iznim var'], ['Turkcha «shartnoma» deb yozing', 'sözleşme'], ['Turkcha «sug‘urta» deb yozing', 'sigorta']],
    }),
    mk({
      id: 'tr.u27l3', titleUz: 'Maosh va ish sharoiti', canDoUz: 'maosh, qo‘shimcha ish va ta’til haqida so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Maaş ve haklar', body: ['maaş — maosh, maaş bordrosu — oylik hisob varaqasi, net — qo‘lga tegadigan, brüt — umumiy (soliqsiz emas).', 'fazla mesai — qo‘shimcha ish (smenadan tashqari), yıllık izin — yillik ta’til, hafta tatili — haftalik dam olish.', 'Maaşı ne zaman yatırıyorsunuz? — Maoshni qachon o‘tkazasiz? (yatırmak — hisobga o‘tkazmoq).'] }],
      cards: [['maaş bordrosu', 'oylik hisob varaqasi'], ['net', 'qo‘lga tegadigan'], ['brüt', 'umumiy (ushlanmalargacha)'], ['fazla mesai', 'qo‘shimcha ish'], ['yıllık izin', 'yillik ta’til'], ['ücret', 'haq, to‘lov'], ['yatırmak', '(hisobga) o‘tkazmoq'], ['Maaşı ne zaman yatırıyorsunuz?', 'Maoshni qachon o‘tkazasiz?'], ['Her ayın beşinde.', 'Har oyning beshinchi kunida.'], ['Fazla mesai ücreti var mı?', 'Qo‘shimcha ish uchun haq bormi?'], ['Yıllık izin kaç gün?', 'Yillik ta’til necha kun?'], ['ödemek', 'to‘lamoq']],
      sentences: [['Fazla mesai ücreti var mı?', ['Fazla', 'mesai', 'ücreti', 'var', 'mı?'], 'Qo‘shimcha ish uchun haq bormi?'], ['Yıllık izin kaç gün?', ['Yıllık', 'izin', 'kaç', 'gün?'], 'Yillik ta’til necha kun?']],
      dialog: [['A', 'Maaşı ne zaman yatırıyorsunuz?', 'Maoshni qachon o‘tkazasiz?'], ['B', 'Her ayın beşinde.', 'Har oyning beshinchi kunida.'], ['A', 'Fazla mesai ücreti var mı?', 'Qo‘shimcha ish uchun haq bormi?'], ['B', 'Evet, saat başına ücret ödüyoruz.', 'Ha, har soat uchun haq to‘laymiz.']],
      writing: [['Turkcha «Qo‘shimcha ish uchun haq bormi» deb yozing', 'Fazla mesai ücreti var mı'], ['Turkcha «Yillik ta’til necha kun» deb yozing', 'Yıllık izin kaç gün'], ['Turkcha «qo‘shimcha ish» deb yozing', 'fazla mesai']],
    }),
  ],
};
