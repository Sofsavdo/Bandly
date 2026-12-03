import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT43: LangModule = {
  id: 'tr.u43', titleUz: '43-unit: Sabab, qarama-qarshilik va natija', descUz: '-dığı için, -mesine rağmen, -diği halde, o kadar … ki.',
  lessons: [
    mk({
      id: 'tr.u43l1', titleUz: 'Sabab: -dığı için', canDoUz: 'sababni to‘liq gap bilan ayta olasiz', minutes: 9,
      blocks: [{ title: '-dığı için', body: ['-dık/-dik + egalik + için = “…gani uchun”: hasta olduğum için (kasal bo‘lganim uchun), yağmur yağdığı için (yomg‘ir yog‘gani uchun).', 'Bog‘lovchi bilan: bu yüzden — shu sababli. Otobüs gelmedi, bu yüzden taksiye bindim.'] }, { title: 'Bilasizmi?', body: ['Turkchada sababni aytishning bir necha usuli bor: çünkü (chunki) — so‘zlashuvda, -dığı için — eng ko‘p ishlatiladigan, -dığından esa rasmiy uslubda. Ish joyida uzr so‘raganda «…dığım için özür dilerim» qolipi juda foydali.'] }],
      cards: [['olduğum için', 'bo‘lganim uchun'], ['Hasta olduğum için işe gidemedim.', 'Kasal bo‘lganim uchun ishga bora olmadim.'], ['yağdığı için', 'yog‘gani uchun'], ['maç', 'o‘yin (sport)'], ['iptal etmek', 'bekor qilmoq'], ['Yağmur yağdığı için maç iptal edildi.', 'Yomg‘ir yog‘gani uchun o‘yin bekor qilindi.'], ['geç kaldığım için', 'kechikkanim uchun'], ['Geç kaldığım için özür dilerim.', 'Kechikkanim uchun uzr.'], ['bu yüzden', 'shu sababli'], ['Otobüs gelmedi, bu yüzden taksiye bindim.', 'Avtobus kelmadi, shu sababli taksiga o‘tirdim.'], ['sebep', 'sabab']],
      sentences: [['Hasta olduğum için işe gidemedim.', ['Hasta', 'olduğum', 'için', 'işe', 'gidemedim.'], 'Kasal bo‘lganim uchun ishga bora olmadim.'], ['Geç kaldığım için özür dilerim.', ['Geç', 'kaldığım', 'için', 'özür', 'dilerim.'], 'Kechikkanim uchun uzr.']],
      dialog: [['A', 'Dün neden gelmedin?', 'Kecha nega kelmading?'], ['B', 'Hasta olduğum için işe gidemedim.', 'Kasal bo‘lganim uchun ishga bora olmadim.'], ['A', 'Şimdi nasılsın?', 'Hozir qalaysan?'], ['B', 'Daha iyiyim. Geç kaldığım için de özür dilerim.', 'Yaxshiroqman. Kechikkanim uchun ham uzr.']],
      writing: [['Turkcha «Kasal bo‘lganim uchun ishga bora olmadim» deb yozing', 'Hasta olduğum için işe gidemedim'], ['Turkcha «Kechikkanim uchun uzr» deb yozing', 'Geç kaldığım için özür dilerim']],
    }),
    mk({
      id: 'tr.u43l2', titleUz: 'Qaramay: -mesine rağmen', canDoUz: 'kutilmagan natijani ayta olasiz', minutes: 9,
      blocks: [{ title: 'rağmen va halde', body: ['-ması/-mesi + egalik + -na rağmen = “…ishiga qaramay”: yağmur yağmasına rağmen (yomg‘ir yog‘ishiga qaramay).', '-dığı halde = “…a turib”: parası olduğu halde (puli bo‘la turib). Gap boshida: buna rağmen — shunga qaramay, yine de — baribir.'] }],
      cards: [['rağmen', 'qaramay'], ['yağmasına rağmen', 'yog‘ishiga qaramay'], ['Yağmur yağmasına rağmen dışarı çıktık.', 'Yomg‘ir yog‘ishiga qaramay tashqariga chiqdik.'], ['çalışmasına rağmen', 'o‘qishiga qaramay'], ['sınavı geçmek', 'imtihondan o‘tmoq'], ['Çok çalışmasına rağmen sınavı geçemedi.', 'Ko‘p o‘qishiga qaramay imtihondan o‘ta olmadi.'], ['olduğu halde', 'bo‘la turib'], ['Parası olduğu halde yardım etmedi.', 'Puli bo‘la turib yordam bermadi.'], ['buna rağmen', 'shunga qaramay'], ['Yorgundum, buna rağmen çalıştım.', 'Charchagan edim, shunga qaramay ishladim.'], ['yine de', 'baribir']],
      sentences: [['Yağmur yağmasına rağmen dışarı çıktık.', ['Yağmur', 'yağmasına', 'rağmen', 'dışarı', 'çıktık.'], 'Yomg‘ir yog‘ishiga qaramay tashqariga chiqdik.'], ['Parası olduğu halde yardım etmedi.', ['Parası', 'olduğu', 'halde', 'yardım', 'etmedi.'], 'Puli bo‘la turib yordam bermadi.']],
      dialog: [['A', 'Hafta sonu ne yaptınız?', 'Dam olish kunlari nima qildinglar?'], ['B', 'Yağmur yağmasına rağmen dışarı çıktık.', 'Yomg‘ir yog‘ishiga qaramay tashqariga chiqdik.'], ['A', 'Hasta olmadınız mı?', 'Kasal bo‘lmadinglarmi?'], ['B', 'Hayır. Yorgunduk ama yine de güzeldi.', 'Yo‘q. Charchadik, lekin baribir zo‘r edi.']],
      writing: [['Turkcha «Yomg‘ir yog‘ishiga qaramay tashqariga chiqdik» deb yozing', 'Yağmur yağmasına rağmen dışarı çıktık'], ['Turkcha «Puli bo‘la turib yordam bermadi» deb yozing', 'Parası olduğu halde yardım etmedi']],
    }),
    mk({
      id: 'tr.u43l3', titleUz: 'Natija: o kadar … ki', canDoUz: 'sabab va uning natijasini bitta gapda ayta olasiz', minutes: 9,
      blocks: [{ title: 'o kadar / öyle … ki', body: ['o kadar + sifat + ki … = “shunchalik …ki, …”: O kadar yorgundum ki hemen uyudum — Shunchalik charchagan edimki, darhol uxladim.', 'öyle … ki — shunday …ki. Xulosa: sonuç olarak — natijada, bu nedenle — shu sababli (rasmiy).'] }],
      cards: [['o kadar', 'shunchalik'], ['hemen', 'darhol'], ['O kadar yorgundum ki hemen uyudum.', 'Shunchalik charchagan edimki, darhol uxladim.'], ['Hava o kadar sıcaktı ki dışarı çıkamadık.', 'Havo shunchalik issiq ediki, tashqariga chiqa olmadik.'], ['öyle', 'shunday'], ['herkes', 'hamma'], ['Öyle güzel konuşuyor ki herkes dinliyor.', 'Shunday chiroyli gapiradiki, hamma tinglaydi.'], ['sonuç', 'natija'], ['sonuç olarak', 'natijada'], ['Sonuç olarak işi bitirdik.', 'Natijada ishni tugatdik.'], ['bu nedenle', 'shu sababli (rasmiy)']],
      sentences: [['O kadar yorgundum ki hemen uyudum.', ['O', 'kadar', 'yorgundum', 'ki', 'hemen', 'uyudum.'], 'Shunchalik charchagan edimki, darhol uxladim.'], ['Sonuç olarak işi bitirdik.', ['Sonuç', 'olarak', 'işi', 'bitirdik.'], 'Natijada ishni tugatdik.']],
      dialog: [['A', 'Dün akşam neden telefonu açmadın?', 'Kecha kechqurun nega telefonni ko‘tarmading?'], ['B', 'O kadar yorgundum ki hemen uyudum.', 'Shunchalik charchagan edimki, darhol uxladim.'], ['A', 'Anlıyorum. İş çok mu?', 'Tushunaman. Ish ko‘pmi?'], ['B', 'Evet, ama sonuç olarak işi bitirdik.', 'Ha, lekin natijada ishni tugatdik.']],
      writing: [['Turkcha «Shunchalik charchagan edimki darhol uxladim» deb yozing', 'O kadar yorgundum ki hemen uyudum'], ['Turkcha «Natijada ishni tugatdik» deb yozing', 'Sonuç olarak işi bitirdik']],
    }),
  ],
};
