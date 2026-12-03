import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT31: LangModule = {
  id: 'tr.u31', titleUz: '31-unit: Sayohat', descUz: 'Avtobus va samolyot chiptasi, mehmonxonada joy band qilish va safarda.',
  lessons: [
    mk({
      id: 'tr.u31l1', titleUz: 'Chipta olish', canDoUz: 'shaharlararo avtobus yoki samolyotga chipta ola olasiz', minutes: 9,
      blocks: [{ title: 'Bilet almak', body: ['otogar — avtovokzal, sefer — reys, gidiş — borish, dönüş — qaytish, gidiş-dönüş — borish-qaytish, tek yön — bir tomonga.', 'Ankara\'ya bir bilet lütfen — Anqaraga bitta chipta, iltimos. Saat kaçta kalkıyor? — Soat nechada jo‘naydi?', 'koltuk numarası — o‘rindiq raqami, cam kenarı — deraza yonida, koridor — yo‘lak tomonda.'] }, { title: 'Bilasizmi?', body: ['Turkiyada shaharlararo avtobuslar juda qulay: ko‘pchiligida yo‘lda choy, qahva va yengil gazak tarqatiladi.'] }],
      cards: [['otogar', 'avtovokzal'], ['sefer', 'reys'], ['gidiş-dönüş', 'borish-qaytish'], ['tek yön', 'bir tomonga'], ['Ankara\'ya bir bilet lütfen.', 'Anqaraga bitta chipta, iltimos.'], ['Saat kaçta kalkıyor?', 'Soat nechada jo‘naydi?'], ['koltuk', 'o‘rindiq'], ['cam kenarı', 'deraza yoni'], ['koridor', 'yo‘lak tomoni'], ['Cam kenarı olsun.', 'Deraza yonida bo‘lsin.'], ['kaç saat sürüyor', 'necha soat davom etadi'], ['Yolculuk kaç saat sürüyor?', 'Safar necha soat davom etadi?'], ['yaklaşık', 'taxminan']],
      sentences: [['Ankara\'ya bir bilet lütfen.', ['Ankara\'ya', 'bir', 'bilet', 'lütfen.'], 'Anqaraga bitta chipta, iltimos.'], ['Yolculuk kaç saat sürüyor?', ['Yolculuk', 'kaç', 'saat', 'sürüyor?'], 'Safar necha soat davom etadi?']],
      dialog: [['A', 'İzmir\'e bir bilet lütfen. Tek yön.', 'Izmirga bitta chipta, iltimos. Bir tomonga.'], ['B', 'Saat on bir seferi var. Cam kenarı mı, koridor mu?', 'Soat o‘n birdagi reys bor. Deraza yonimi yoki yo‘lak tomonmi?'], ['A', 'Cam kenarı olsun. Yolculuk kaç saat sürüyor?', 'Deraza yonida bo‘lsin. Safar necha soat davom etadi?'], ['B', 'Yaklaşık sekiz saat.', 'Taxminan sakkiz soat.']],
      writing: [['Turkcha «Anqaraga bitta chipta, iltimos» deb yozing', 'Ankara\'ya bir bilet lütfen'], ['Turkcha «Safar necha soat davom etadi» deb yozing', 'Yolculuk kaç saat sürüyor'], ['Turkcha «avtovokzal» deb yozing', 'otogar']],
    }),
    mk({
      id: 'tr.u31l2', titleUz: 'Mehmonxonada', canDoUz: 'mehmonxonada xona band qila olasiz va muammoni ayta olasiz', minutes: 9,
      blocks: [{ title: 'Otelde', body: ['rezervasyon — bron, tek kişilik oda — bir kishilik xona, çift kişilik — ikki kishilik, gece — tun (sutka): iki gece — ikki kecha.', 'Rezervasyonum var — Bronim bor. Kahvaltı dahil mi? — Nonushta kiradimi?', 'giriş / çıkış saati — kirish / chiqish vaqti, anahtar kartı — kalit karta, resepsiyon — qabulxona.'] }],
      cards: [['rezervasyon', 'bron'], ['Rezervasyonum var.', 'Bronim bor.'], ['tek kişilik oda', 'bir kishilik xona'], ['çift kişilik', 'ikki kishilik'], ['iki gece', 'ikki kecha'], ['Kahvaltı dahil mi?', 'Nonushta kiradimi?'], ['resepsiyon', 'qabulxona'], ['çıkış saati', 'chiqish vaqti'], ['Çıkış saati kaçta?', 'Chiqish vaqti soat nechada?'], ['Odada klima çalışmıyor.', 'Xonada konditsioner ishlamayapti.'], ['klima', 'konditsioner']],
      sentences: [['Rezervasyonum var.', ['Rezervasyonum', 'var.'], 'Bronim bor.'], ['Kahvaltı dahil mi?', ['Kahvaltı', 'dahil', 'mi?'], 'Nonushta kiradimi?']],
      dialog: [['A', 'İyi akşamlar, rezervasyonum var. Adım Ali.', 'Xayrli kech, bronim bor. Ismim Ali.'], ['B', 'Hoş geldiniz. Tek kişilik oda, iki gece.', 'Xush kelibsiz. Bir kishilik xona, ikki kecha.'], ['A', 'Kahvaltı dahil mi?', 'Nonushta kiradimi?'], ['B', 'Evet, kahvaltı saat yediden ona kadar.', 'Ha, nonushta soat yettidan o‘ngacha.']],
      writing: [['Turkcha «Bronim bor» deb yozing', 'Rezervasyonum var'], ['Turkcha «Nonushta kiradimi» deb yozing', 'Kahvaltı dahil mi'], ['Turkcha «bron» deb yozing', 'rezervasyon']],
    }),
    mk({
      id: 'tr.u31l3', titleUz: 'Safar taassurotlari', canDoUz: 'safaringiz haqida qisqa hikoya qila olasiz', minutes: 9,
      blocks: [{ title: 'Gezi', body: ['gezmek — sayohat qilmoq, aylanib chiqmoq: Kapadokya\'yı gezdik — Kapadokiyani aylanib chiqdik.', 'manzara — manzara, deniz — dengiz, müze — muzey, tarihi — tarixiy.', 'Taassurot: Çok beğendim — Juda yoqdi (beğenmek — yoqtirmoq). Unutulmaz — Unutilmas.'] }],
      cards: [['gezmek', 'sayohat qilmoq, aylanmoq'], ['deniz', 'dengiz'], ['müze', 'muzey'], ['tarihi', 'tarixiy'], ['manzara', 'manzara'], ['beğenmek', 'yoqtirmoq'], ['Çok beğendim.', 'Juda yoqdi.'], ['unutulmaz', 'unutilmas'], ['Denize girdik.', 'Dengizda cho‘mildik.'], ['Müzeyi gezdik.', 'Muzeyni aylanib chiqdik.'], ['Manzara harikaydı.', 'Manzara ajoyib edi.'], ['yer', 'joy']],
      sentences: [['Müzeyi gezdik.', ['Müzeyi', 'gezdik.'], 'Muzeyni aylanib chiqdik.'], ['Manzara harikaydı.', ['Manzara', 'harikaydı.'], 'Manzara ajoyib edi.']],
      dialog: [['A', 'Tatil nasıl geçti?', 'Ta’til qanday o‘tdi?'], ['B', 'Harika! Antalya\'ya gittik. Denize girdik.', 'Ajoyib! Antalyaga bordik. Dengizda cho‘mildik.'], ['A', 'Tarihi yerleri gezdiniz mi?', 'Tarixiy joylarni ko‘rdingizmi?'], ['B', 'Evet, müzeyi gezdik. Çok beğendim.', 'Ha, muzeyni aylanib chiqdik. Juda yoqdi.']],
      writing: [['Turkcha «Muzeyni aylanib chiqdik» deb yozing', 'Müzeyi gezdik'], ['Turkcha «Manzara ajoyib edi» deb yozing', 'Manzara harikaydı'], ['Turkcha «dengiz» deb yozing', 'deniz']],
    }),
  ],
};
