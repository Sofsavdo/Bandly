import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT55: LangModule = {
  id: 'tr.u55', titleUz: '55-unit: Murakkab nisbatlar va otlashgan sifatdosh', descUz: 'yaptırılmak (qildirilmoq), -dığı yer/zaman, -acak olan.',
  lessons: [
    mk({
      id: 'tr.u55l1', titleUz: 'Qildirilmoq: yaptırılmak', canDoUz: 'orttirma va majhul birga kelgan shaklni tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Ettirgen + edilgen', body: ['yapmak → yaptırmak (qildirmoq) → yaptırılmak (qildirilmoq): Bina yeniden boyatıldı — Bino qayta bo‘yatildi.', 'Rasmiy matnlarda: Çalışanlara eğitim aldırıldı — Xodimlarga o‘qitish o‘tkazildi.'] }, { title: 'Bilasizmi?', body: ['Turk tilida qo‘shimchalar zanjiri juda uzun bo‘lishi mumkin: yap-tır-ıl-a-ma-dı (qildirilmadi). Uzun so‘zni bo‘lib o‘qing: o‘zak + orttirma + majhul + inkor + zamon. Shunda eng uzun so‘z ham tushunarli bo‘ladi.'] }],
      cards: [['boyatmak', 'bo‘yatmoq'], ['boyatılmak', 'bo‘yatilmoq'], ['Bina yeniden boyatıldı.', 'Bino qayta bo‘yatildi.'], ['bina', 'bino'], ['yeniden', 'qayta'], ['yaptırılmak', 'qildirilmoq'], ['Asansör tamir ettirildi.', 'Lift ta’mirlatildi.'], ['asansör', 'lift'], ['eğitim', 'o‘qitish, ta’lim'], ['Çalışanlara güvenlik eğitimi verdirildi.', 'Xodimlarga xavfsizlik o‘qitish o‘tkazildi.'], ['güvenlik', 'xavfsizlik']],
      sentences: [['Bina yeniden boyatıldı.', ['Bina', 'yeniden', 'boyatıldı.'], 'Bino qayta bo‘yatildi.'], ['Asansör tamir ettirildi.', ['Asansör', 'tamir', 'ettirildi.'], 'Lift ta’mirlatildi.']],
      dialog: [['A', 'Bina çok güzel olmuş!', 'Bino juda chiroyli bo‘libdi!'], ['B', 'Evet, bina yeniden boyatıldı.', 'Ha, bino qayta bo‘yatildi.'], ['A', 'Asansör çalışıyor mu?', 'Lift ishlayaptimi?'], ['B', 'Evet, geçen hafta tamir ettirildi.', 'Ha, o‘tgan hafta ta’mirlatildi.']],
      writing: [['Turkcha «Bino qayta bo‘yatildi» deb yozing', 'Bina yeniden boyatıldı'], ['Turkcha «Lift ta’mirlatildi» deb yozing', 'Asansör tamir ettirildi']],
    }),
    mk({
      id: 'tr.u55l2', titleUz: '…gan joy/vaqt: -dığı yer, -dığı zaman', canDoUz: 'joy va vaqtni ta’riflovchi gap bilan ayta olasiz', minutes: 9,
      blocks: [{ title: '-dığı + ot', body: ['Doğduğum şehir — tug‘ilgan shahrim, çalıştığım yer — ishlaydigan joyim, geldiğim zaman — kelgan paytimda.', 'Türkiye’ye geldiğim zaman hiç Türkçe bilmiyordum — Turkiyaga kelgan paytimda umuman turkcha bilmasdim.'] }],
      cards: [['doğduğum şehir', 'tug‘ilgan shahrim'], ['Doğduğum şehri çok özledim.', 'Tug‘ilgan shahrimni juda sog‘indim.'], ['çalıştığım yer', 'ishlaydigan joyim'], ['Çalıştığım yer evime yakın.', 'Ishlaydigan joyim uyimga yaqin.'], ['geldiğim zaman', 'kelgan paytimda'], ['Buraya geldiğim zaman hiç Türkçe bilmiyordum.', 'Bu yerga kelgan paytimda umuman turkcha bilmasdim.'], ['tanıştığımız gün', 'tanishgan kunimiz'], ['Tanıştığımız günü hatırlıyor musun?', 'Tanishgan kunimizni eslaysanmi?'], ['hatırlamak', 'eslamoq'], ['kaldığım otel', 'qolgan mehmonxonam'], ['O zaman', 'o paytda']],
      sentences: [['Çalıştığım yer evime yakın.', ['Çalıştığım', 'yer', 'evime', 'yakın.'], 'Ishlaydigan joyim uyimga yaqin.'], ['Doğduğum şehri çok özledim.', ['Doğduğum', 'şehri', 'çok', 'özledim.'], 'Tug‘ilgan shahrimni juda sog‘indim.']],
      dialog: [['A', 'Tanıştığımız günü hatırlıyor musun?', 'Tanishgan kunimizni eslaysanmi?'], ['B', 'Tabii! O zaman hiç Türkçe bilmiyordum.', 'Albatta! O paytda umuman turkcha bilmasdim.'], ['A', 'Şimdi çok iyi konuşuyorsun.', 'Hozir juda yaxshi gapiryapsan.'], ['B', 'Teşekkürler. Ama doğduğum şehri çok özledim.', 'Rahmat. Lekin tug‘ilgan shahrimni juda sog‘indim.']],
      writing: [['Turkcha «Ishlaydigan joyim uyimga yaqin» deb yozing', 'Çalıştığım yer evime yakın'], ['Turkcha «Tug‘ilgan shahrimni juda sog‘indim» deb yozing', 'Doğduğum şehri çok özledim']],
    }),
    mk({
      id: 'tr.u55l3', titleUz: '…adigan: -acak olan, -mış olan', canDoUz: 'kelajak va o‘tmishdagi narsani aniq ajratib ta’riflay olasiz', minutes: 9,
      blocks: [{ title: 'olan bilan', body: ['-acak olan — …adigan (kelajakda): gelecek olan misafirler — keladigan mehmonlar. -mış olan — …gan (o‘tmishda): bitmiş olan proje — tugagan loyiha.', 'Rasmiy matnda: Başvuracak olan adayların belgeleri tam olmalıdır.'] }],
      cards: [['olan', '…gan, …adigan (aniqlovchi)'], ['gelecek olan misafirler', 'keladigan mehmonlar'], ['misafir', 'mehmon'], ['Gelecek olan misafirler için yemek hazırladık.', 'Keladigan mehmonlar uchun ovqat tayyorladik.'], ['bitmiş olan proje', 'tugagan loyiha'], ['proje', 'loyiha'], ['aday', 'nomzod'], ['başvuracak olan adaylar', 'ariza beradigan nomzodlar'], ['Başvuracak olan adayların belgeleri tam olmalıdır.', 'Ariza beradigan nomzodlarning hujjatlari to‘liq bo‘lishi kerak.'], ['tam', 'to‘liq'], ['Kaç kişi gelecek?', 'Necha kishi keladi?']],
      sentences: [['Gelecek olan misafirler için yemek hazırladık.', ['Gelecek', 'olan', 'misafirler', 'için', 'yemek', 'hazırladık.'], 'Keladigan mehmonlar uchun ovqat tayyorladik.'], ['Başvuracak olan adayların belgeleri tam olmalıdır.', ['Başvuracak', 'olan', 'adayların', 'belgeleri', 'tam', 'olmalıdır.'], 'Ariza beradigan nomzodlarning hujjatlari to‘liq bo‘lishi kerak.']],
      dialog: [['A', 'Kaç kişi gelecek?', 'Necha kishi keladi?'], ['B', 'On kişi. Gelecek olan misafirler için yemek hazırladık.', 'O‘n kishi. Keladigan mehmonlar uchun ovqat tayyorladik.'], ['A', 'Belgeler ne olacak?', 'Hujjatlar nima bo‘ladi?'], ['B', 'Başvuracak olan adayların belgeleri tam olmalıdır.', 'Ariza beradigan nomzodlarning hujjatlari to‘liq bo‘lishi kerak.']],
      writing: [['Turkcha «Keladigan mehmonlar uchun ovqat tayyorladik» deb yozing', 'Gelecek olan misafirler için yemek hazırladık'], ['Turkcha «tugagan loyiha» deb yozing', 'bitmiş olan proje']],
    }),
  ],
};
