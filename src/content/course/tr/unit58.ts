import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT58: LangModule = {
  id: 'tr.u58', titleUz: '58-unit: Ijara va uy-joy masalalari', descUz: 'Ijara shartnomasi, nosozlikni bildirish, aidat va depozit.',
  lessons: [
    mk({
      id: 'tr.u58l1', titleUz: 'Ijara shartnomasi', canDoUz: 'ijara shartnomasining asosiy bandlarini tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Kira sözleşmesi', body: ['kiracı — ijarachi, ev sahibi — uy egasi, depozito — garov puli, kira artışı — ijara haqi oshishi.', 'Sözleşme bir yıllıktır — Shartnoma bir yillik. Kira artışı yılda bir kez yapılır.'] }, { title: 'Bilasizmi?', body: ['Turkiyada ijara odatda bir yillik shartnoma bilan tuziladi va garov puli (depozito) bir-ikki oylik ijara miqdorida olinadi. Ijara haqini yiliga qancha oshirish mumkinligi qonun bilan cheklangan bo‘lishi mumkin — imzolashdan oldin shu bandni o‘qing.'] }],
      cards: [['kiracı', 'ijarachi'], ['ev sahibi', 'uy egasi'], ['depozito', 'garov puli'], ['Depozito iki aylık kira.', 'Garov puli ikki oylik ijara.'], ['Sözleşme bir yıllıktır.', 'Shartnoma bir yillik.'], ['kira artışı', 'ijara haqi oshishi'], ['Kira artışı yılda bir kez yapılır.', 'Ijara haqi yiliga bir marta oshiriladi.'], ['madde', 'band (shartnomada)'], ['Bu maddeyi anlamadım.', 'Bu bandni tushunmadim.'], ['imzalamadan önce', 'imzolashdan oldin'], ['Sözleşmeyi imzalamadan önce okuyun.', 'Shartnomani imzolashdan oldin o‘qing.']],
      sentences: [['Sözleşme bir yıllıktır.', ['Sözleşme', 'bir', 'yıllıktır.'], 'Shartnoma bir yillik.'], ['Bu maddeyi anlamadım.', ['Bu', 'maddeyi', 'anlamadım.'], 'Bu bandni tushunmadim.']],
      dialog: [['A', 'Depozito ne kadar?', 'Garov puli qancha?'], ['B', 'Depozito iki aylık kira. Sözleşme bir yıllıktır.', 'Garov puli ikki oylik ijara. Shartnoma bir yillik.'], ['A', 'Bu maddeyi anlamadım.', 'Bu bandni tushunmadim.'], ['B', 'Kira artışı yılda bir kez yapılır.', 'Ijara haqi yiliga bir marta oshiriladi.']],
      writing: [['Turkcha «Shartnoma bir yillik» deb yozing', 'Sözleşme bir yıllıktır'], ['Turkcha «Bu bandni tushunmadim» deb yozing', 'Bu maddeyi anlamadım']],
    }),
    mk({
      id: 'tr.u58l2', titleUz: 'Nosozlikni bildirish', canDoUz: 'uy egasiga nosozlikni xabar qilib, tuzatishni talab qila olasiz', minutes: 9,
      blocks: [{ title: 'Arıza bildirmek', body: ['Kombi çalışmıyor — Isitish qozoni ishlamayapti. Banyoda küf var — Hammomda mog‘or bor. Tavan su sızdırıyor — Shiftdan suv sizyapti.', 'Talab: En kısa sürede tamir edilmesini rica ediyorum.'] }],
      cards: [['kombi', 'isitish qozoni'], ['Kombi bir haftadır çalışmıyor.', 'Isitish qozoni bir haftadan beri ishlamayapti.'], ['küf', 'mog‘or'], ['Banyoda küf var.', 'Hammomda mog‘or bor.'], ['tavan', 'ship'], ['sızdırmak', 'sizib o‘tkazmoq'], ['Tavan su sızdırıyor.', 'Shiftdan suv sizyapti.'], ['tamir edilmesini', 'ta’mirlanishini'], ['En kısa sürede tamir edilmesini rica ediyorum.', 'Imkon qadar tez ta’mirlanishini so‘rayman.'], ['Usta gönderirim.', 'Usta yuboraman.'], ['bildirmek', 'xabar bermoq']],
      sentences: [['Banyoda küf var.', ['Banyoda', 'küf', 'var.'], 'Hammomda mog‘or bor.'], ['Tavan su sızdırıyor.', ['Tavan', 'su', 'sızdırıyor.'], 'Shiftdan suv sizyapti.']],
      dialog: [['A', 'Kombi bir haftadır çalışmıyor.', 'Isitish qozoni bir haftadan beri ishlamayapti.'], ['B', 'Başka sorun var mı?', 'Boshqa muammo bormi?'], ['A', 'Evet, tavan su sızdırıyor. En kısa sürede tamir edilmesini rica ediyorum.', 'Ha, shiftdan suv sizyapti. Imkon qadar tez ta’mirlanishini so‘rayman.'], ['B', 'Tamam, yarın usta gönderirim.', 'Xo‘p, ertaga usta yuboraman.']],
      writing: [['Turkcha «Hammomda mog‘or bor» deb yozing', 'Banyoda küf var'], ['Turkcha «Shiftdan suv sizyapti» deb yozing', 'Tavan su sızdırıyor']],
    }),
    mk({
      id: 'tr.u58l3', titleUz: 'Uydan chiqish va garov puli', canDoUz: 'ijarani tugatib, garov pulini qaytarishni so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Evden çıkış', body: ['Bir ay önceden haber vermek gerekiyor — Bir oy oldin xabar berish kerak. Evi teslim etmek — uyni topshirmoq.', 'Depozitomu ne zaman geri alırım? — Garov pulimni qachon qaytarib olaman? aidat — turar-joy xizmat to‘lovi.'] }],
      cards: [['önceden', 'oldindan'], ['haber vermek', 'xabar bermoq'], ['Bir ay önceden haber vermeniz gerekiyor.', 'Bir oy oldin xabar berishingiz kerak.'], ['evi teslim etmek', 'uyni topshirmoq'], ['Depozitomu ne zaman geri alırım?', 'Garov pulimni qachon qaytarib olaman?'], ['Evi teslim ettikten sonra.', 'Uyni topshirgandan keyin.'], ['aidat', 'xizmat to‘lovi (bino)'], ['Aidat borcum yok.', 'Xizmat to‘lovidan qarzim yo‘q.'], ['borç', 'qarz'], ['taşınmak', 'ko‘chmoq'], ['Gelecek ay taşınıyorum.', 'Kelasi oy ko‘chyapman.']],
      sentences: [['Bir ay önceden haber vermeniz gerekiyor.', ['Bir', 'ay', 'önceden', 'haber', 'vermeniz', 'gerekiyor.'], 'Bir oy oldin xabar berishingiz kerak.'], ['Aidat borcum yok.', ['Aidat', 'borcum', 'yok.'], 'Xizmat to‘lovidan qarzim yo‘q.']],
      dialog: [['A', 'Gelecek ay taşınıyorum.', 'Kelasi oy ko‘chyapman.'], ['B', 'Bir ay önceden haber vermeniz gerekiyor.', 'Bir oy oldin xabar berishingiz kerak.'], ['A', 'Depozitomu ne zaman geri alırım?', 'Garov pulimni qachon qaytarib olaman?'], ['B', 'Evi teslim ettikten sonra.', 'Uyni topshirgandan keyin.']],
      writing: [['Turkcha «Kelasi oy ko‘chyapman» deb yozing', 'Gelecek ay taşınıyorum'], ['Turkcha «Garov pulimni qachon qaytarib olaman» deb yozing', 'Depozitomu ne zaman geri alırım']],
    }),
  ],
};
