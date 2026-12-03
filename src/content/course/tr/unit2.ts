import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT2: LangModule = {
  id: 'tr.u2', titleUz: '2-unit: Raqamlar', descUz: '0 dan 100 gacha raqamlar, narx, yosh va telefon raqami.',
  lessons: [
    mk({
      id: 'tr.u2l1', titleUz: '0 dan 10 gacha', canDoUz: '0–10 raqamlarini ayta olasiz va «nechta?» deb so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Raqamlar', body: ['sıfır (0), bir (1), iki (2), üç (3), dört (4), beş (5), altı (6), yedi (7), sekiz (8), dokuz (9), on (10).', 'Ko‘p so‘zlar o‘zbekchaga o‘xshaydi: bir, iki, üç (uch), beş (besh), altı (olti), yedi (yetti), sekiz (sakkiz), dokuz (to‘qqiz), on (o‘n).', 'Kaç? — Nechta? Raqamdan keyin ot birlikda qoladi (o‘zbekchadagidek): üç çay — uchta choy.'] }, { title: 'Bilasizmi?', body: ['Turk sanog‘i o‘zbekchaga juda o‘xshaydi: «on bir» — o‘n bir, «yirmi beş» — yigirma besh. Turkiya puli — lira, 1 lira = 100 kuruş.'] }],
      cards: [['sıfır', 'nol'], ['bir', 'bir'], ['iki', 'ikki'], ['üç', 'uch'], ['dört', 'to‘rt'], ['beş', 'besh'], ['altı', 'olti'], ['yedi', 'yetti'], ['sekiz', 'sakkiz'], ['dokuz', 'to‘qqiz'], ['on', 'o‘n'], ['Kaç?', 'Nechta?']],
      sentences: [['Üç çay lütfen.', ['Üç', 'çay', 'lütfen.'], 'Uchta choy, iltimos.'], ['Kaç çay?', ['Kaç', 'çay?'], 'Nechta choy?']],
      dialog: [['A', 'Kaç çay?', 'Nechta choy?'], ['B', 'Üç çay lütfen.', 'Uchta choy, iltimos.'], ['A', 'Tamam, üç çay.', 'Mayli, uchta choy.'], ['B', 'Teşekkürler!', 'Rahmat!']],
      writing: [['Turkcha «Uchta choy, iltimos» deb yozing', 'Üç çay lütfen'], ['Turkcha «Nechta choy» deb yozing', 'Kaç çay'], ['Turkcha «besh» deb yozing', 'beş'], ['Turkcha «to‘qqiz» deb yozing', 'dokuz']],
    }),
    mk({
      id: 'tr.u2l2', titleUz: '11 dan 100 gacha', canDoUz: '100 gacha sonlarni va narxni (lira) ayta olasiz', minutes: 9,
      blocks: [{ title: 'O‘nliklar', body: ['yirmi (20), otuz (30), kırk (40), elli (50), altmış (60), yetmiş (70), seksen (80), doksan (90), yüz (100).', 'Murakkab sonlar o‘zbekchadagidek: on bir (11), on beş (15), yirmi beş (25), kırk iki (42).', 'lira — Turkiya puli: elli lira (50 lira).'] }],
      cards: [['on bir', 'o‘n bir'], ['on beş', 'o‘n besh'], ['yirmi', 'yigirma'], ['yirmi beş', 'yigirma besh'], ['otuz', 'o‘ttiz'], ['kırk', 'qirq'], ['elli', 'ellik'], ['altmış', 'oltmish'], ['yetmiş', 'yetmish'], ['seksen', 'sakson'], ['doksan', 'to‘qson'], ['yüz', 'yuz'], ['lira', 'lira (Turkiya puli)']],
      sentences: [['Yirmi beş lira.', ['Yirmi', 'beş', 'lira.'], 'Yigirma besh lira.'], ['Yüz lira.', ['Yüz', 'lira.'], 'Yuz lira.']],
      dialog: [['A', 'Kaç lira?', 'Necha lira?'], ['B', 'Elli lira.', 'Ellik lira.'], ['A', 'Kırk lira?', 'Qirq lira?'], ['B', 'Tamam, kırk lira.', 'Mayli, qirq lira.']],
      writing: [['Turkcha «Yigirma besh lira» deb yozing', 'Yirmi beş lira'], ['Turkcha «Yuz lira» deb yozing', 'Yüz lira'], ['Turkcha «qirq» deb yozing', 'kırk'], ['Turkcha «yuz» deb yozing', 'yüz']],
    }),
    mk({
      id: 'tr.u2l3', titleUz: 'Yosh va telefon raqami', canDoUz: 'yoshingizni va telefon raqamingizni ayta olasiz; tushunmasangiz qayta so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Kaç yaşındasınız?', body: ['yaş — yosh. Kaç yaşındasınız? — Necha yoshdasiz? Javob: Yirmi beş yaşındayım — Yigirma besh yoshdaman.', 'Telefon numaranız ne? — Telefon raqamingiz qanday? Raqamlar guruh-guruh aytiladi: beş yüz otuz iki — 532.', 'Tushunmasangiz: Anlamadım — Tushunmadim. Tekrar lütfen — Iltimos, qaytaring.'] }],
      cards: [['yaş', 'yosh'], ['Kaç yaşındasınız?', 'Necha yoshdasiz?'], ['Yirmi beş yaşındayım.', 'Yigirma besh yoshdaman.'], ['telefon', 'telefon'], ['numara', 'raqam'], ['Telefon numaranız ne?', 'Telefon raqamingiz qanday?'], ['tekrar', 'yana, qayta'], ['Tekrar lütfen.', 'Iltimos, qaytaring.'], ['Anlamadım.', 'Tushunmadim.'], ['yaşındayım', '… yoshdaman']],
      sentences: [['Yirmi beş yaşındayım.', ['Yirmi', 'beş', 'yaşındayım.'], 'Yigirma besh yoshdaman.'], ['Telefon numaranız ne?', ['Telefon', 'numaranız', 'ne?'], 'Telefon raqamingiz qanday?']],
      dialog: [['A', 'Kaç yaşındasınız?', 'Necha yoshdasiz?'], ['B', 'Otuz yaşındayım.', 'O‘ttiz yoshdaman.'], ['A', 'Telefon numaranız ne?', 'Telefon raqamingiz qanday?'], ['B', 'Beş yüz otuz iki, kırk beş, on bir.', '532, 45, 11.'], ['A', 'Anlamadım. Tekrar lütfen.', 'Tushunmadim. Iltimos, qaytaring.']],
      writing: [['Turkcha «Yigirma besh yoshdaman» deb yozing', 'Yirmi beş yaşındayım'], ['Turkcha «Telefon raqamingiz qanday» deb yozing', 'Telefon numaranız ne'], ['Turkcha «Tushunmadim» deb yozing', 'Anlamadım']],
    }),
  ],
};
