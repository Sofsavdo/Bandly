import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT44: LangModule = {
  id: 'tr.u44', titleUz: '44-unit: Maqsad: -mek için, -sin diye, -mek üzere', descUz: 'Nima uchun qilayotganingizni, boshqa birov uchun maqsadni va “…ay deb turibdi”ni aytish.',
  lessons: [
    mk({
      id: 'tr.u44l1', titleUz: '… uchun: -mek için', canDoUz: 'maqsadingizni ayta olasiz', minutes: 9,
      blocks: [{ title: '-mek için', body: ['Fe’l + -mek/-mak + için = “…ish uchun”: para kazanmak için (pul topish uchun), Türkçe öğrenmek için (turk tilini o‘rganish uchun).', '-ebilmek için = “…a olish uchun”: iş bulabilmek için (ish topa olish uchun). Ot bilan: ailem için (oilam uchun).'] }, { title: 'Bilasizmi?', body: ['«-mek için» va «-sin diye» ikkalasi ham maqsadni bildiradi, lekin farqi bor: -mek için — ishni o‘zi qiladigan kishi uchun (Öğrenmek için okuyorum), -sin diye — boshqa birov uchun (Çocuk uyusun diye sessiz konuştum — Bola uxlasin deb sekin gapirdim).'] }],
      cards: [['kazanmak', 'topmoq (pul)'], ['Para kazanmak için buraya geldim.', 'Pul topish uchun bu yerga keldim.'], ['öğrenmek için', 'o‘rganish uchun'], ['Türkçe öğrenmek için kursa gidiyorum.', 'Turk tilini o‘rganish uchun kursga boryapman.'], ['bulabilmek için', 'topa olish uchun'], ['İş bulabilmek için Türkçe lazım.', 'Ish topa olish uchun turk tili kerak.'], ['ailem için', 'oilam uchun'], ['Ailem için çalışıyorum.', 'Oilam uchun ishlayapman.'], ['amaç', 'maqsad'], ['Amacım iyi bir iş bulmak.', 'Maqsadim yaxshi ish topish.'], ['gelecek', 'kelajak']],
      sentences: [['Ailem için çalışıyorum.', ['Ailem', 'için', 'çalışıyorum.'], 'Oilam uchun ishlayapman.'], ['Türkçe öğrenmek için kursa gidiyorum.', ['Türkçe', 'öğrenmek', 'için', 'kursa', 'gidiyorum.'], 'Turk tilini o‘rganish uchun kursga boryapman.']],
      dialog: [['A', 'Neden buraya geldin?', 'Nega bu yerga kelding?'], ['B', 'Para kazanmak için buraya geldim. Ailem için çalışıyorum.', 'Pul topish uchun bu yerga keldim. Oilam uchun ishlayapman.'], ['A', 'Türkçe öğreniyor musun?', 'Turk tilini o‘rganyapsanmi?'], ['B', 'Evet, iş bulabilmek için Türkçe lazım.', 'Ha, ish topa olish uchun turk tili kerak.']],
      writing: [['Turkcha «Oilam uchun ishlayapman» deb yozing', 'Ailem için çalışıyorum'], ['Turkcha «Turk tilini o‘rganish uchun kursga boryapman» deb yozing', 'Türkçe öğrenmek için kursa gidiyorum']],
    }),
    mk({
      id: 'tr.u44l2', titleUz: '…sin deb: -sin diye', canDoUz: 'biror narsa bo‘lsin yoki bo‘lmasin deb qilgan ishingizni ayta olasiz', minutes: 9,
      blocks: [{ title: 'diye', body: ['-sın/-sin + diye = “…sin deb”: çocuk uyusun diye (bola uxlasin deb). O‘zingiz uchun: -ayım diye: geç kalmayayım diye (kechikmay deb).', 'Unutmayayım diye not aldım — Unutmay deb yozib oldim.'] }],
      cards: [['diye', 'deb'], ['uyusun diye', 'uxlasin deb'], ['sessiz', 'tinch, sekin'], ['Çocuk uyusun diye sessiz konuştum.', 'Bola uxlasin deb sekin gapirdim.'], ['geç kalmayayım diye', 'kechikmay deb'], ['Geç kalmayayım diye erken çıktım.', 'Kechikmay deb erta chiqdim.'], ['not almak', 'yozib olmoq'], ['Unutmayayım diye not aldım.', 'Unutmay deb yozib oldim.'], ['üşümek', 'sovqotmoq'], ['Üşümesin diye ona mont aldım.', 'Sovqotmasin deb unga kurtka oldim.'], ['mont', 'kurtka'], ['toplantı', 'yig‘ilish']],
      sentences: [['Unutmayayım diye not aldım.', ['Unutmayayım', 'diye', 'not', 'aldım.'], 'Unutmay deb yozib oldim.'], ['Geç kalmayayım diye erken çıktım.', ['Geç', 'kalmayayım', 'diye', 'erken', 'çıktım.'], 'Kechikmay deb erta chiqdim.']],
      dialog: [['A', 'Bugün çok erkencisin!', 'Bugun juda erta kelibsan!'], ['B', 'Geç kalmayayım diye erken çıktım.', 'Kechikmay deb erta chiqdim.'], ['A', 'Toplantıyı unutmadın mı?', 'Yig‘ilishni unutmadingmi?'], ['B', 'Hayır, unutmayayım diye not aldım.', 'Yo‘q, unutmay deb yozib oldim.']],
      writing: [['Turkcha «Unutmay deb yozib oldim» deb yozing', 'Unutmayayım diye not aldım'], ['Turkcha «Kechikmay deb erta chiqdim» deb yozing', 'Geç kalmayayım diye erken çıktım']],
    }),
    mk({
      id: 'tr.u44l3', titleUz: '…ay deb turibdi: -mek üzere', canDoUz: 'endi bo‘lay deb turgan ishni ayta olasiz', minutes: 9,
      blocks: [{ title: '-mek üzere', body: ['-mek üzere = “…ay deb turibdi”: Film başlamak üzere — Film boshlanay deb qoldi. Tren kalkmak üzere — Poyezd jo‘nay deb qoldi.', 'O‘tmishda: -mek üzereydim: Tam çıkmak üzereydim, telefon çaldı — Endi chiqay deb turgan edim, telefon jiringladi.'] }],
      cards: [['üzere', '…ay deb (turibdi)'], ['tam', 'aynan, endi'], ['çıkmak üzereydim', 'chiqay deb turgan edim'], ['Tam çıkmak üzereydim, telefon çaldı.', 'Endi chiqay deb turgan edim, telefon jiringladi.'], ['Film başlamak üzere.', 'Film boshlanay deb qoldi.'], ['kalkmak', 'jo‘namoq (transport)'], ['Tren kalkmak üzere.', 'Poyezd jo‘nay deb qoldi.'], ['bitmek üzere', 'tugay deb qoldi'], ['İş bitmek üzere.', 'Ish tugay deb qoldi.'], ['acele etmek', 'shoshilmoq'], ['Acele et!', 'Shoshil!']],
      sentences: [['Tren kalkmak üzere.', ['Tren', 'kalkmak', 'üzere.'], 'Poyezd jo‘nay deb qoldi.'], ['Tam çıkmak üzereydim, telefon çaldı.', ['Tam', 'çıkmak', 'üzereydim,', 'telefon', 'çaldı.'], 'Endi chiqay deb turgan edim, telefon jiringladi.']],
      dialog: [['A', 'Acele et! Tren kalkmak üzere.', 'Shoshil! Poyezd jo‘nay deb qoldi.'], ['B', 'Geliyorum! Tam çıkmak üzereydim, telefon çaldı.', 'Kelyapman! Endi chiqay deb turgan edim, telefon jiringladi.'], ['A', 'Biletler bende.', 'Chiptalar menda.'], ['B', 'Tamam, hadi gidelim!', 'Xo‘p, qani ketdik!']],
      writing: [['Turkcha «Poyezd jo‘nay deb qoldi» deb yozing', 'Tren kalkmak üzere'], ['Turkcha «Ish tugay deb qoldi» deb yozing', 'İş bitmek üzere']],
    }),
  ],
};
