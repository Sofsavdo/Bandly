import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT18: LangModule = {
  id: 'tr.u18', titleUz: '18-unit: Qila olaman: -ebilmek', descUz: 'Qobiliyat va imkoniyat (-ebilirim), ruxsat so‘rash (-ebilir miyim?) va «qila olmayman» (-emem).',
  lessons: [
    mk({
      id: 'tr.u18l1', titleUz: 'Qila olaman: -ebilirim', canDoUz: 'nima qila olishingizni ayta olasiz: Türkçe konuşabilirim, araba kullanabilirim', minutes: 9,
      blocks: [{ title: '-(y)ebil / -(y)abil + ir', body: ['Negiz + ebil/abil + ir + shaxs: konuş → konuşabilirim (gapira olaman), yüz → yüzebilirim (suza olaman), oku → okuyabilirim (o‘qiy olaman).', 'Shaxslar: yapabilirim, yapabilirsin, yapabilir, yapabiliriz, yapabilirsiniz, yapabilirler.', 'araba kullanmak — mashina haydamoq, bilgisayar — kompyuter, tamir etmek — ta’mirlamoq.'] }, { title: 'Bilasizmi?', body: ['-ebil qo‘shimchasi «bilmek» (bilmoq) fe’lidan kelgan: yapabilirim — so‘zma-so‘z «qila bilaman». O‘zbekchadagi «qila olaman» bilan bir xil mantiq.'] }],
      cards: [['konuşabilirim', 'gapira olaman'], ['yüzebilirim', 'suza olaman'], ['okuyabilirim', 'o‘qiy olaman'], ['yapabilirim', 'qila olaman'], ['araba kullanmak', 'mashina haydamoq'], ['Araba kullanabilirim.', 'Mashina hayday olaman.'], ['bilgisayar', 'kompyuter'], ['tamir etmek', 'ta’mirlamoq'], ['Bilgisayarı tamir edebilirim.', 'Kompyuterni ta’mirlay olaman.'], ['Ne yapabilirsiniz?', 'Nima qila olasiz?'], ['İngilizce', 'ingliz tili']],
      sentences: [['Biraz Türkçe konuşabilirim.', ['Biraz', 'Türkçe', 'konuşabilirim.'], 'Biroz turkcha gapira olaman.'], ['Araba kullanabilirim.', ['Araba', 'kullanabilirim.'], 'Mashina hayday olaman.']],
      dialog: [['A', 'Ne yapabilirsiniz?', 'Nima qila olasiz?'], ['B', 'Araba kullanabilirim. Bilgisayarı da tamir edebilirim.', 'Mashina hayday olaman. Kompyuterni ham ta’mirlay olaman.'], ['A', 'İngilizce konuşabilir misiniz?', 'Inglizcha gapira olasizmi?'], ['B', 'Biraz konuşabilirim.', 'Biroz gapira olaman.']],
      writing: [['Turkcha «Biroz turkcha gapira olaman» deb yozing', 'Biraz Türkçe konuşabilirim'], ['Turkcha «Mashina hayday olaman» deb yozing', 'Araba kullanabilirim'], ['Turkcha «kompyuter» deb yozing', 'bilgisayar']],
    }),
    mk({
      id: 'tr.u18l2', titleUz: 'Mumkinmi? Ruxsat va iltimos', canDoUz: 'ruxsat so‘ray olasiz va muloyim iltimos qila olasiz', minutes: 9,
      blocks: [{ title: '-ebilir miyim? / -ebilir misiniz?', body: ['Ruxsat: Girebilir miyim? — Kirsam bo‘ladimi? Oturabilir miyim? — O‘tirsam bo‘ladimi? (girmek — kirmoq, oturmak — o‘tirmoq).', 'Iltimos: Yardım edebilir misiniz? — Yordam bera olasizmi? Pencereyi açabilir misiniz? — Derazani ocha olasizmi?', 'Javob: Tabii, buyurun — Albatta, marhamat. Maalesef olmaz — Afsuski, mumkin emas.'] }],
      cards: [['girmek', 'kirmoq'], ['oturmak', 'o‘tirmoq'], ['Girebilir miyim?', 'Kirsam bo‘ladimi?'], ['Oturabilir miyim?', 'O‘tirsam bo‘ladimi?'], ['Buyurun.', 'Marhamat.'], ['olmaz', 'mumkin emas'], ['Maalesef olmaz.', 'Afsuski, mumkin emas.'], ['Yardım edebilir misiniz?', 'Yordam bera olasizmi?'], ['Pencereyi açabilir misiniz?', 'Derazani ocha olasizmi?'], ['Fotoğraf çekebilir miyim?', 'Rasmga olsam bo‘ladimi?'], ['fotoğraf', 'rasm, surat']],
      sentences: [['Oturabilir miyim?', ['Oturabilir', 'miyim?'], 'O‘tirsam bo‘ladimi?'], ['Pencereyi açabilir misiniz?', ['Pencereyi', 'açabilir', 'misiniz?'], 'Derazani ocha olasizmi?']],
      dialog: [['A', 'Merhaba, girebilir miyim?', 'Salom, kirsam bo‘ladimi?'], ['B', 'Tabii, buyurun. Oturun.', 'Albatta, marhamat. O‘tiring.'], ['A', 'Fotoğraf çekebilir miyim?', 'Rasmga olsam bo‘ladimi?'], ['B', 'Maalesef olmaz.', 'Afsuski, mumkin emas.']],
      writing: [['Turkcha «O‘tirsam bo‘ladimi» deb yozing', 'Oturabilir miyim'], ['Turkcha «Derazani ocha olasizmi» deb yozing', 'Pencereyi açabilir misiniz'], ['Turkcha «Marhamat» deb yozing', 'Buyurun']],
    }),
    mk({
      id: 'tr.u18l3', titleUz: 'Qila olmayman: -emem', canDoUz: 'nimani qila olmasligingizni ayta olasiz: gelemem, yüzemem', minutes: 9,
      blocks: [{ title: '-(y)eme / -(y)ama', body: ['Inkor: negiz + (y)eme/(y)ama + shaxs: gel → gelemem (kela olmayman), yüz → yüzemem (suza olmayman), anla → anlayamıyorum (tushuna olmayapman).', 'Shaxslar: gelemem, gelemezsin, gelemez, gelemeyiz, gelemezsiniz, gelemezler.', 'Sabab bilan: Bugün gelemem, çok yorgunum — Bugun kela olmayman, juda charchaganman. yorgun — charchagan, meşgul — band.'] }],
      cards: [['gelemem', 'kela olmayman'], ['gelemez', 'kela olmaydi'], ['yüzemem', 'suza olmayman'], ['uyuyamıyorum', 'uxlay olmayapman'], ['yorgun', 'charchagan'], ['Çok yorgunum.', 'Juda charchaganman.'], ['Bugün gelemem.', 'Bugun kela olmayman.'], ['Neden?', 'Nega?'], ['neden', 'nega, nima uchun'], ['çünkü', 'chunki'], ['Gelemem çünkü meşgulüm.', 'Kela olmayman, chunki bandman.']],
      sentences: [['Bugün gelemem, çok yorgunum.', ['Bugün', 'gelemem,', 'çok', 'yorgunum.'], 'Bugun kela olmayman, juda charchaganman.'], ['Gelemem çünkü meşgulüm.', ['Gelemem', 'çünkü', 'meşgulüm.'], 'Kela olmayman, chunki bandman.']],
      dialog: [['A', 'Bu akşam sinemaya gelebilir misin?', 'Bugun kechqurun kinoga kela olasanmi?'], ['B', 'Maalesef gelemem.', 'Afsuski, kela olmayman.'], ['A', 'Neden?', 'Nega?'], ['B', 'Çünkü çok yorgunum. Yarın olur mu?', 'Chunki juda charchaganman. Ertaga bo‘ladimi?']],
      writing: [['Turkcha «Bugun kela olmayman, juda charchaganman» deb yozing', 'Bugün gelemem, çok yorgunum'], ['Turkcha «Kela olmayman, chunki bandman» deb yozing', 'Gelemem çünkü meşgulüm'], ['Turkcha «nega» deb yozing', 'neden'], ['Turkcha «chunki» deb yozing', 'çünkü']],
    }),
  ],
};
