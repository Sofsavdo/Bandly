import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT6: LangModule = {
  id: 'tr.u6', titleUz: '6-unit: Xarid', descUz: 'Narx so‘rash, ranglar va sifatlar, kiyim do‘konida.',
  lessons: [
    mk({
      id: 'tr.u6l1', titleUz: 'Bu qancha?', canDoUz: 'narx so‘ray olasiz, «qimmat/arzon» deya olasiz va to‘lov usulini so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Ne kadar?', body: ['Bu ne kadar? — Bu qancha? Javob: Yüz lira — Yuz lira.', 'ucuz — arzon, pahalı — qimmat. Çok pahalı — Juda qimmat. İndirim var mı? — Chegirma bormi?', 'Kartla ödeyebilir miyim? — Karta bilan to‘lasam bo‘ladimi? nakit — naqd pul, kasa — kassa.'] }, { title: 'Bilasizmi?', body: ['Istanbuldagi Katta bozor (Kapalıçarşı) — dunyodagi eng qadimgi va eng katta yopiq bozorlardan biri: unda 4 000 dan ortiq do‘kon bor. Bozorda narx kelishish odatiy hol.'] }],
      cards: [['Ne kadar?', 'Qancha?'], ['Bu ne kadar?', 'Bu qancha?'], ['fiyat', 'narx'], ['ucuz', 'arzon'], ['pahalı', 'qimmat'], ['Çok pahalı.', 'Juda qimmat.'], ['indirim', 'chegirma'], ['market', 'market, do‘kon'], ['mağaza', 'do‘kon'], ['kasa', 'kassa'], ['nakit', 'naqd pul'], ['Kartla ödeyebilir miyim?', 'Karta bilan to‘lasam bo‘ladimi?']],
      sentences: [['Bu ne kadar?', ['Bu', 'ne', 'kadar?'], 'Bu qancha?'], ['Çok pahalı.', ['Çok', 'pahalı.'], 'Juda qimmat.']],
      dialog: [['A', 'Bu ne kadar?', 'Bu qancha?'], ['B', 'Yüz lira.', 'Yuz lira.'], ['A', 'Çok pahalı! İndirim var mı?', 'Juda qimmat! Chegirma bormi?'], ['B', 'Evet, seksen lira.', 'Ha, sakson lira.']],
      writing: [['Turkcha «Bu qancha» deb yozing', 'Bu ne kadar'], ['Turkcha «Juda qimmat» deb yozing', 'Çok pahalı'], ['Turkcha «arzon» deb yozing', 'ucuz'], ['Turkcha «qimmat» deb yozing', 'pahalı']],
    }),
    mk({
      id: 'tr.u6l2', titleUz: 'Ranglar va sifatlar', canDoUz: 'ranglarni ayta olasiz va narsani tasvirlay olasiz: kırmızı çanta, yeni ayakkabı', minutes: 9,
      blocks: [{ title: 'Renkler — ranglar', body: ['beyaz — oq, siyah — qora, kırmızı — qizil, mavi — ko‘k, yeşil — yashil, sarı — sariq.', 'Sifat otdan oldin keladi (o‘zbekchadagidek): kırmızı çanta — qizil sumka, yeni ev — yangi uy.', 'Hangi renk? — Qaysi rang? Siyah var mı? — Qorasi bormi?'] }],
      cards: [['renk', 'rang'], ['beyaz', 'oq'], ['siyah', 'qora'], ['kırmızı', 'qizil'], ['mavi', 'ko‘k'], ['yeşil', 'yashil'], ['sarı', 'sariq'], ['yeni', 'yangi'], ['eski', 'eski'], ['Hangi renk?', 'Qaysi rang?'], ['Siyah var mı?', 'Qorasi bormi?'], ['Bu kırmızı çanta güzel.', 'Bu qizil sumka chiroyli.']],
      sentences: [['Bu kırmızı çanta güzel.', ['Bu', 'kırmızı', 'çanta', 'güzel.'], 'Bu qizil sumka chiroyli.'], ['Mavi var mı?', ['Mavi', 'var', 'mı?'], 'Ko‘ki bormi?']],
      dialog: [['A', 'Hangi renk?', 'Qaysi rang?'], ['B', 'Siyah var mı?', 'Qorasi bormi?'], ['A', 'Hayır, yok. Beyaz var.', 'Yo‘q. Oqi bor.'], ['B', 'Tamam, beyaz lütfen.', 'Mayli, oqi bo‘lsin.']],
      writing: [['Turkcha «Bu qizil sumka chiroyli» deb yozing', 'Bu kırmızı çanta güzel'], ['Turkcha «Ko‘ki bormi» deb yozing', 'Mavi var mı'], ['Turkcha «qizil» deb yozing', 'kırmızı'], ['Turkcha «yangi» deb yozing', 'yeni']],
    }),
    mk({
      id: 'tr.u6l3', titleUz: 'Kiyim do‘konida', canDoUz: 'kiyim o‘lchamini so‘ray olasiz, kiyib ko‘rishni so‘ray olasiz va xarid qila olasiz', minutes: 9,
      blocks: [{ title: 'Giyim mağazası', body: ['gömlek — ko‘ylak (erkaklar), elbise — ko‘ylak (ayollar), pantolon — shim, ayakkabı — poyabzal.', 'beden — o‘lcham. Hangi beden? — Qaysi o‘lcham? Deneyebilir miyim? — Kiyib ko‘rsam bo‘ladimi? Tabii — Albatta.', 'Bunu alıyorum — Buni olaman. kısa — qisqa, uzun — uzun.'] }],
      cards: [['gömlek', 'ko‘ylak (erkaklar)'], ['elbise', 'ko‘ylak (ayollar)'], ['pantolon', 'shim'], ['ayakkabı', 'poyabzal'], ['beden', 'o‘lcham'], ['Hangi beden?', 'Qaysi o‘lcham?'], ['Deneyebilir miyim?', 'Kiyib ko‘rsam bo‘ladimi?'], ['Tabii.', 'Albatta.'], ['Bunu alıyorum.', 'Buni olaman.'], ['kısa', 'qisqa'], ['uzun', 'uzun']],
      sentences: [['Deneyebilir miyim?', ['Deneyebilir', 'miyim?'], 'Kiyib ko‘rsam bo‘ladimi?'], ['Bunu alıyorum.', ['Bunu', 'alıyorum.'], 'Buni olaman.']],
      dialog: [['A', 'Bu gömlek ne kadar?', 'Bu ko‘ylak qancha?'], ['B', 'Elli lira.', 'Ellik lira.'], ['A', 'Deneyebilir miyim?', 'Kiyib ko‘rsam bo‘ladimi?'], ['B', 'Tabii.', 'Albatta.'], ['A', 'Güzel. Bunu alıyorum.', 'Yaxshi. Buni olaman.']],
      writing: [['Turkcha «Kiyib ko‘rsam bo‘ladimi» deb yozing', 'Deneyebilir miyim'], ['Turkcha «Buni olaman» deb yozing', 'Bunu alıyorum'], ['Turkcha «poyabzal» deb yozing', 'ayakkabı'], ['Turkcha «shim» deb yozing', 'pantolon']],
    }),
  ],
};
