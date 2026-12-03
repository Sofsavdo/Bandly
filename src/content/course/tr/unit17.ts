import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT17: LangModule = {
  id: 'tr.u17', titleUz: '17-unit: Rejalar — kelasi zamon', descUz: 'Kelasi zamon -ecek/-acak: «Yarın gideceğim», savol, inkor va rejalar.',
  lessons: [
    mk({
      id: 'tr.u17l1', titleUz: 'Ertaga boraman: -eceğim', canDoUz: 'ertangi va kelgusi rejalaringizni ayta olasiz', minutes: 9,
      blocks: [{ title: 'Gelecek zaman: -(y)ecek/-(y)acak', body: ['Negiz + ecek/acak + shaxs: gel → geleceğim (kelaman), git → gideceğim (boraman), çalış → çalışacağım (ishlayman). k unlidan oldin ğ ga aylanadi: -ceğim, -cağım.', 'Unli bilan tugagan negizga -y- qo‘shiladi: bekle → bekleyeceğim (kutaman), oku → okuyacağım (o‘qiyman).', 'Shaxslar: gideceğim, gideceksin, gidecek, gideceğiz, gideceksiniz, gidecekler. Vaqt so‘zlari: yarın — ertaga, gelecek hafta — kelasi hafta, seneye — kelasi yil.'] }, { title: 'Bilasizmi?', body: ['Turkchadagi kelasi zamon -ecek o‘zbekchadagi «bo‘lajak» so‘zidagi «-ajak» bilan qarindosh: ikkalasi ham kelajakdagi ishni bildiradi.'] }],
      cards: [['gideceğim', 'boraman (kelasida)'], ['geleceğim', 'kelaman (kelasida)'], ['çalışacağım', 'ishlayman (kelasida)'], ['okuyacağım', 'o‘qiyman (kelasida)'], ['gidecek', 'boradi (kelasida)'], ['gideceğiz', 'boramiz (kelasida)'], ['gelecek hafta', 'kelasi hafta'], ['seneye', 'kelasi yil'], ['plan', 'reja'], ['Yarın ne yapacaksın?', 'Ertaga nima qilasan?'], ['Yarın İstanbul\'a gideceğim.', 'Ertaga Istanbulga boraman.'], ['Gelecek hafta çalışacağım.', 'Kelasi hafta ishlayman.']],
      sentences: [['Yarın İstanbul\'a gideceğim.', ['Yarın', 'İstanbul\'a', 'gideceğim.'], 'Ertaga Istanbulga boraman.'], ['Gelecek hafta çok çalışacağım.', ['Gelecek', 'hafta', 'çok', 'çalışacağım.'], 'Kelasi hafta ko‘p ishlayman.']],
      dialog: [['A', 'Yarın ne yapacaksın?', 'Ertaga nima qilasan?'], ['B', 'Markete gideceğim. Sonra yemek yapacağım.', 'Marketga boraman. Keyin ovqat pishiraman.'], ['A', 'Hafta sonu ne yapacaksın?', 'Dam olish kunlari nima qilasan?'], ['B', 'Arkadaşlarla futbol oynayacağız.', 'Do‘stlar bilan futbol o‘ynaymiz.']],
      writing: [['Turkcha «Ertaga Istanbulga boraman» deb yozing', 'Yarın İstanbul\'a gideceğim'], ['Turkcha «Kelasi hafta ko‘p ishlayman» deb yozing', 'Gelecek hafta çok çalışacağım'], ['Turkcha «kelasi hafta» deb yozing', 'gelecek hafta']],
    }),
    mk({
      id: 'tr.u17l2', titleUz: 'Savol va inkor: -meyecek', canDoUz: '«…masman» deya olasiz va boshqalarning rejasini so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Inkor va savol', body: ['Inkor: negiz + me/ma + y + ecek/acak: gitmeyeceğim — bormayman, gelmeyecek — kelmaydi.', 'Savol: gelecek misin? — kelasanmi? gelecek mi? — keladimi? gelecek misiniz? — kelasizmi?', 'Javob: Belki — balki, Kesinlikle — albatta (aniq), Henüz bilmiyorum — Hali bilmayman.'] }],
      cards: [['gitmeyeceğim', 'bormayman'], ['gelmeyecek', 'kelmaydi'], ['gelecek misin?', 'kelasanmi?'], ['gelecek misiniz?', 'kelasizmi?'], ['Partiye gelecek misin?', 'Bazmga kelasanmi?'], ['parti', 'bazm, ziyofat'], ['belki', 'balki'], ['kesinlikle', 'albatta, aniq'], ['henüz', 'hali'], ['Henüz bilmiyorum.', 'Hali bilmayman.'], ['Yarın işe gitmeyeceğim.', 'Ertaga ishga bormayman.']],
      sentences: [['Yarın işe gitmeyeceğim.', ['Yarın', 'işe', 'gitmeyeceğim.'], 'Ertaga ishga bormayman.'], ['Partiye gelecek misin?', ['Partiye', 'gelecek', 'misin?'], 'Bazmga kelasanmi?']],
      dialog: [['A', 'Cumartesi partiye gelecek misin?', 'Shanba kuni bazmga kelasanmi?'], ['B', 'Belki. Henüz bilmiyorum.', 'Balki. Hali bilmayman.'], ['A', 'Ayşe gelecek mi?', 'Ayshe keladimi?'], ['B', 'Hayır, o gelmeyecek. Çalışacak.', 'Yo‘q, u kelmaydi. Ishlaydi.']],
      writing: [['Turkcha «Ertaga ishga bormayman» deb yozing', 'Yarın işe gitmeyeceğim'], ['Turkcha «Bazmga kelasanmi» deb yozing', 'Partiye gelecek misin'], ['Turkcha «balki» deb yozing', 'belki']],
    }),
    mk({
      id: 'tr.u17l3', titleUz: 'Ta’til rejalari', canDoUz: 'ta’til yoki safar rejangizni bir necha gap bilan aytib bera olasiz', minutes: 9,
      blocks: [{ title: 'Tatil planı', body: ['tatil — ta’til, yolculuk — safar, memleket — vatan, ona yurt: Memlekete gideceğim — Vatanimga boraman.', 'uçak — samolyot, uçakla — samolyotda; bilet almak — chipta olmoq; kalmak — qolmoq: İki hafta kalacağım — Ikki hafta qolaman.', '-mek için — …ish uchun: Ailemi görmek için — Oilamni ko‘rish uchun.'] }],
      cards: [['yolculuk', 'safar'], ['memleket', 'vatan, ona yurt'], ['uçak', 'samolyot'], ['uçakla', 'samolyotda'], ['bilet almak', 'chipta olmoq'], ['kalacağım', 'qolaman (kelasida)'], ['için', 'uchun'], ['ailemi görmek için', 'oilamni ko‘rish uchun'], ['Memlekete gideceğim.', 'Vatanimga boraman.'], ['İki hafta kalacağım.', 'Ikki hafta qolaman.'], ['Ne zaman döneceksin?', 'Qachon qaytasan?']],
      sentences: [['Yazın memlekete gideceğim.', ['Yazın', 'memlekete', 'gideceğim.'], 'Yozda vatanimga boraman.'], ['Ailemi görmek için gideceğim.', ['Ailemi', 'görmek', 'için', 'gideceğim.'], 'Oilamni ko‘rish uchun boraman.']],
      dialog: [['A', 'Tatilde ne yapacaksın?', 'Ta’tilda nima qilasan?'], ['B', 'Memlekete gideceğim. Ailemi görmek için.', 'Vatanimga boraman. Oilamni ko‘rish uchun.'], ['A', 'Ne zaman döneceksin?', 'Qachon qaytasan?'], ['B', 'İki hafta kalacağım. Ağustosta döneceğim.', 'Ikki hafta qolaman. Avgustda qaytaman.']],
      writing: [['Turkcha «Yozda vatanimga boraman» deb yozing', 'Yazın memlekete gideceğim'], ['Turkcha «Oilamni ko‘rish uchun boraman» deb yozing', 'Ailemi görmek için gideceğim'], ['Turkcha «safar» deb yozing', 'yolculuk']],
    }),
  ],
};
