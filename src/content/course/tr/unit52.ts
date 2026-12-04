import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT52: LangModule = {
  id: 'tr.u52', titleUz: '52-unit: Shart va istisno (B2)', descUz: '-dığı takdirde, -mak şartıyla, -sa bile, -madıkça.',
  lessons: [
    mk({
      id: 'tr.u52l1', titleUz: 'Rasmiy shart: -dığı takdirde', canDoUz: 'rasmiy matndagi shartni tushuna olasiz', minutes: 9,
      blocks: [{ title: '-dığı takdirde', body: ['Rasmiy uslubda “agar … bo‘lsa”: Ödeme yapılmadığı takdirde hizmet durdurulur — To‘lov qilinmasa, xizmat to‘xtatiladi.', 'Kundalik tilda bu -sa bilan aytiladi: Ödemezseniz hizmet durur.'] }, { title: 'Bilasizmi?', body: ['Turkiyada shartnoma, hisob va rasmiy xatlarda “-dığı takdirde” iborasi juda ko‘p uchraydi. Uni tanisangiz, “agar to‘lamasangiz nima bo‘ladi” degan muhim joyni darhol topasiz — bu jarima va qo‘shimcha to‘lovlardan saqlaydi.'] }],
      cards: [['takdirde', 'holda, … bo‘lsa (rasmiy)'], ['ödeme', 'to‘lov'], ['durdurulmak', 'to‘xtatilmoq'], ['Ödeme yapılmadığı takdirde hizmet durdurulur.', 'To‘lov qilinmasa, xizmat to‘xtatiladi.'], ['gecikmek', 'kechikmoq'], ['gecikme', 'kechikish'], ['Geciktiğiniz takdirde ceza ödersiniz.', 'Kechiksangiz, jarima to‘laysiz.'], ['ceza', 'jarima'], ['iade', 'qaytarish'], ['Ürün bozuk olduğu takdirde iade edilir.', 'Mahsulot nosoz bo‘lsa, qaytarib olinadi.'], ['bozuk', 'nosoz']],
      sentences: [['Geciktiğiniz takdirde ceza ödersiniz.', ['Geciktiğiniz', 'takdirde', 'ceza', 'ödersiniz.'], 'Kechiksangiz, jarima to‘laysiz.'], ['Ürün bozuk olduğu takdirde iade edilir.', ['Ürün', 'bozuk', 'olduğu', 'takdirde', 'iade', 'edilir.'], 'Mahsulot nosoz bo‘lsa, qaytarib olinadi.']],
      dialog: [['A', 'Faturada ne yazıyor?', 'Hisobda nima yozilgan?'], ['B', 'Ödeme yapılmadığı takdirde hizmet durdurulur.', 'To‘lov qilinmasa, xizmat to‘xtatiladi.'], ['A', 'Son ödeme tarihi ne zaman?', 'Oxirgi to‘lov sanasi qachon?'], ['B', 'Cuma. Geciktiğiniz takdirde ceza ödersiniz.', 'Juma. Kechiksangiz, jarima to‘laysiz.']],
      writing: [['Turkcha «Kechiksangiz, jarima to‘laysiz» deb yozing', 'Geciktiğiniz takdirde ceza ödersiniz'], ['Turkcha «Mahsulot nosoz bo‘lsa, qaytarib olinadi» deb yozing', 'Ürün bozuk olduğu takdirde iade edilir']],
    }),
    mk({
      id: 'tr.u52l2', titleUz: '…sharti bilan: -mak şartıyla', canDoUz: 'shart qo‘yib rozilik bera olasiz', minutes: 9,
      blocks: [{ title: '-mak şartıyla / -mak kaydıyla', body: ['“… sharti bilan”: Erken gelmen şartıyla seni götürürüm — Erta kelishing sharti bilan seni olib boraman.', 'Rasmiy: Belgeleri teslim etmek kaydıyla başvuru kabul edilir.'] }],
      cards: [['şartıyla', 'sharti bilan'], ['Erken gelmen şartıyla seni götürürüm.', 'Erta kelishing sharti bilan seni olib boraman.'], ['götürmek', 'olib bormoq'], ['kaydıyla', 'sharti bilan (rasmiy)'], ['Belgeleri teslim etmek kaydıyla başvuru kabul edilir.', 'Hujjatlarni topshirish sharti bilan ariza qabul qilinadi.'], ['geri vermek', 'qaytarib bermoq'], ['Yarın geri vermen şartıyla al.', 'Ertaga qaytarib berishing sharti bilan ol.'], ['ödünç', 'qarzga (vaqtincha)'], ['Arabanı ödünç alabilir miyim?', 'Mashinangni vaqtincha olsam bo‘ladimi?'], ['söz vermek', 'va’da bermoq'], ['Söz veriyorum.', 'Va’da beraman.']],
      sentences: [['Erken gelmen şartıyla seni götürürüm.', ['Erken', 'gelmen', 'şartıyla', 'seni', 'götürürüm.'], 'Erta kelishing sharti bilan seni olib boraman.'], ['Söz veriyorum.', ['Söz', 'veriyorum.'], 'Va’da beraman.']],
      dialog: [['A', 'Arabanı ödünç alabilir miyim?', 'Mashinangni vaqtincha olsam bo‘ladimi?'], ['B', 'Yarın geri vermen şartıyla al.', 'Ertaga qaytarib berishing sharti bilan ol.'], ['A', 'Söz veriyorum.', 'Va’da beraman.'], ['B', 'Tamam, anahtar burada.', 'Xo‘p, kalit shu yerda.']],
      writing: [['Turkcha «Va’da beraman» deb yozing', 'Söz veriyorum'], ['Turkcha «Ertaga qaytarib berishing sharti bilan ol» deb yozing', 'Yarın geri vermen şartıyla al']],
    }),
    mk({
      id: 'tr.u52l3', titleUz: 'Hatto …sa ham: -sa bile; -madıkça', canDoUz: 'shartga qaramay qat’iy niyat va “…magunicha” deya olasiz', minutes: 9,
      blocks: [{ title: '-sa bile / -madıkça', body: ['-sa bile — hatto …sa ham: Yağmur yağsa bile gideceğim — Hatto yomg‘ir yog‘sa ham boraman.', '-madıkça — …magunicha, …masa: Çalışmadıkça başaramazsın — Ishlamaguncha muvaffaqiyatga erisholmaysan.'] }],
      cards: [['bile', 'hatto'], ['Yağmur yağsa bile gideceğim.', 'Hatto yomg‘ir yog‘sa ham boraman.'], ['pahalı olsa bile', 'qimmat bo‘lsa ham'], ['Pahalı olsa bile alacağım.', 'Qimmat bo‘lsa ham olaman.'], ['madıkça', '…magunicha'], ['çalışmadıkça', 'ishlamaguncha'], ['Çalışmadıkça başaramazsın.', 'Ishlamaguncha muvaffaqiyatga erisholmaysan.'], ['Sen söylemedikçe kimse bilmez.', 'Sen aytmaguncha hech kim bilmaydi.'], ['kimse', 'hech kim'], ['vazgeçmek', 'voz kechmoq'], ['Asla vazgeçmeyeceğim.', 'Hech qachon voz kechmayman.']],
      sentences: [['Yağmur yağsa bile gideceğim.', ['Yağmur', 'yağsa', 'bile', 'gideceğim.'], 'Hatto yomg‘ir yog‘sa ham boraman.'], ['Çalışmadıkça başaramazsın.', ['Çalışmadıkça', 'başaramazsın.'], 'Ishlamaguncha muvaffaqiyatga erisholmaysan.']],
      dialog: [['A', 'Hava çok kötü, yine de gidecek misin?', 'Havo juda yomon, baribir borasanmi?'], ['B', 'Evet, yağmur yağsa bile gideceğim.', 'Ha, hatto yomg‘ir yog‘sa ham boraman.'], ['A', 'Sınav çok zor.', 'Imtihon juda qiyin.'], ['B', 'Biliyorum. Ama asla vazgeçmeyeceğim.', 'Bilaman. Lekin hech qachon voz kechmayman.']],
      writing: [['Turkcha «Hatto yomg‘ir yog‘sa ham boraman» deb yozing', 'Yağmur yağsa bile gideceğim'], ['Turkcha «Hech qachon voz kechmayman» deb yozing', 'Asla vazgeçmeyeceğim']],
    }),
  ],
};
