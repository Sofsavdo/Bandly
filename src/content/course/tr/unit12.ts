import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT12: LangModule = {
  id: 'tr.u12', titleUz: '12-unit: Ob-havo va kiyim', descUz: 'Ob-havo, fasllar, oylar va mavsumga mos kiyim.',
  lessons: [
    mk({
      id: 'tr.u12l1', titleUz: 'Ob-havo', canDoUz: 'ob-havo qandayligini so‘ray olasiz va ayta olasiz', minutes: 9,
      blocks: [{ title: 'Hava — havo', body: ['Hava nasıl? — Havo qanday? sıcak — issiq, soğuk — sovuq, güneşli — quyoshli, bulutlu — bulutli.', 'Yağmur yağıyor — Yomg‘ir yog‘yapti. Kar yağıyor — Qor yog‘yapti. rüzgar — shamol.', 'Hava çok sıcak — Havo juda issiq.'] }, { title: 'Bilasizmi?', body: ['Turkiya ob-havosi har xil: Antalya va Egey dengizi bo‘yida qish iliq, sharqdagi Erzurum va Karsda esa qishda harorat -20° dan ham pastga tushadi.'] }],
      cards: [['hava', 'havo'], ['Hava nasıl?', 'Havo qanday?'], ['sıcak', 'issiq'], ['soğuk', 'sovuq'], ['güneşli', 'quyoshli'], ['bulutlu', 'bulutli'], ['yağmur', 'yomg‘ir'], ['kar', 'qor'], ['rüzgar', 'shamol'], ['Hava çok sıcak.', 'Havo juda issiq.'], ['Yağmur yağıyor.', 'Yomg‘ir yog‘yapti.'], ['Kar yağıyor.', 'Qor yog‘yapti.']],
      sentences: [['Bugün hava çok soğuk.', ['Bugün', 'hava', 'çok', 'soğuk.'], 'Bugun havo juda sovuq.'], ['Yağmur yağıyor.', ['Yağmur', 'yağıyor.'], 'Yomg‘ir yog‘yapti.']],
      dialog: [['A', 'Bugün hava nasıl?', 'Bugun havo qanday?'], ['B', 'Hava soğuk. Kar yağıyor.', 'Havo sovuq. Qor yog‘yapti.'], ['A', 'Yarın?', 'Ertaga-chi?'], ['B', 'Yarın güneşli.', 'Ertaga quyoshli.']],
      writing: [['Turkcha «Bugun havo juda sovuq» deb yozing', 'Bugün hava çok soğuk'], ['Turkcha «Yomg‘ir yog‘yapti» deb yozing', 'Yağmur yağıyor'], ['Turkcha «issiq» deb yozing', 'sıcak'], ['Turkcha «sovuq» deb yozing', 'soğuk']],
    }),
    mk({
      id: 'tr.u12l2', titleUz: 'Fasllar va oylar', canDoUz: 'fasl va oylarni ayta olasiz; qaysi faslda havo qanday bo‘lishini ayta olasiz', minutes: 9,
      blocks: [{ title: 'Mevsimler ve aylar', body: ['ilkbahar — bahor, yaz — yoz, sonbahar — kuz, kış — qish. «…da» ma’nosida: yazın — yozda, kışın — qishda.', 'ay — oy. Oylar: ocak (yanvar), şubat (fevral), mart, nisan (aprel), mayıs (may), haziran (iyun), temmuz (iyul), ağustos (avgust), eylül (sentyabr), ekim (oktyabr), kasım (noyabr), aralık (dekabr).', 'Yazın hava çok sıcak — Yozda havo juda issiq.'] }],
      cards: [['ilkbahar', 'bahor'], ['yaz', 'yoz'], ['sonbahar', 'kuz'], ['kış', 'qish'], ['ay', 'oy'], ['ocak', 'yanvar'], ['şubat', 'fevral'], ['haziran', 'iyun'], ['ağustos', 'avgust'], ['aralık', 'dekabr'], ['Yazın hava sıcak.', 'Yozda havo issiq.'], ['Kışın kar yağıyor.', 'Qishda qor yog‘adi.']],
      sentences: [['Yazın hava çok sıcak.', ['Yazın', 'hava', 'çok', 'sıcak.'], 'Yozda havo juda issiq.'], ['Kışın kar yağıyor.', ['Kışın', 'kar', 'yağıyor.'], 'Qishda qor yog‘adi.']],
      dialog: [['A', 'Özbekistan\'da kış nasıl?', 'O‘zbekistonda qish qanday?'], ['B', 'Çok soğuk. Kar yağıyor.', 'Juda sovuq. Qor yog‘adi.'], ['A', 'Yaz nasıl?', 'Yoz-chi?'], ['B', 'Yazın hava çok sıcak.', 'Yozda havo juda issiq.']],
      writing: [['Turkcha «Yozda havo juda issiq» deb yozing', 'Yazın hava çok sıcak'], ['Turkcha «Qishda qor yog‘adi» deb yozing', 'Kışın kar yağıyor'], ['Turkcha «qish» deb yozing', 'kış'], ['Turkcha «yoz» deb yozing', 'yaz']],
    }),
    mk({
      id: 'tr.u12l3', titleUz: 'Mavsum kiyimlari', canDoUz: 'ob-havoga qarab nima kiyishni ayta olasiz va maslahat bera olasiz', minutes: 9,
      blocks: [{ title: 'Giysiler', body: ['mont — kurtka, kazak — sviter, şapka — shapka, eldiven — qo‘lqop, atkı — sharf, çorap — paypoq, şemsiye — soyabon.', 'giymek — kiymoq: Mont giyiyorum — Kurtka kiyaman. Buyruq: Kazağını giy — Sviteringni kiy (kazak → kazağın).', 'almak — olmoq: Şemsiye al — Soyabon ol.'] }],
      cards: [['mont', 'kurtka'], ['kazak', 'sviter'], ['şapka', 'shapka'], ['eldiven', 'qo‘lqop'], ['atkı', 'sharf'], ['çorap', 'paypoq'], ['şemsiye', 'soyabon'], ['giymek', 'kiymoq'], ['almak', 'olmoq'], ['Mont giyiyorum.', 'Kurtka kiyaman.'], ['Şemsiye al.', 'Soyabon ol.'], ['Kazağını giy.', 'Sviteringni kiy.']],
      sentences: [['Mont giyiyorum.', ['Mont', 'giyiyorum.'], 'Kurtka kiyaman.'], ['Şemsiye al, yağmur yağıyor.', ['Şemsiye', 'al,', 'yağmur', 'yağıyor.'], 'Soyabon ol, yomg‘ir yog‘yapti.']],
      dialog: [['A', 'Hava çok soğuk.', 'Havo juda sovuq.'], ['B', 'Kazağını giy.', 'Sviteringni kiy.'], ['A', 'Şapka da giyiyorum.', 'Shapka ham kiyaman.'], ['B', 'Eldiven de al.', 'Qo‘lqop ham ol.']],
      writing: [['Turkcha «Kurtka kiyaman» deb yozing', 'Mont giyiyorum'], ['Turkcha «Soyabon ol, yomg‘ir yog‘yapti» deb yozing', 'Şemsiye al, yağmur yağıyor'], ['Turkcha «soyabon» deb yozing', 'şemsiye']],
    }),
  ],
};
