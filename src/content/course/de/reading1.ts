import type { LangModule } from '../../../lang/types';
import { mk } from './make';

// A1 o‘qish va tinglash: belgilar, e’lonlar, jadvallar, qisqa xabarlar. Matndagi har bir so‘z shu yoki oldingi darslarda o‘rgatilgan (test tekshiradi).
export const READ1: LangModule = {
  id: 'de.r1', titleUz: 'O‘qish va tinglash (A1)', descUz: 'Belgilar, e’lonlar, poyezd jadvali va qisqa xabarlar: kundalik hayotdagi haqiqiy matnlarni tushunish.', level: 'A1',
  lessons: [
    mk({
      id: 'de.r1l1', titleUz: 'Belgilar va yozuvlar', canDoUz: 'ko‘cha, idora va do‘kondagi oddiy belgilarni o‘qib tushuna olasiz',
      blocks: [
        { title: 'Belgilar qisqa va tanish', body: ['Nemis belgilari qisqa: faqat kalit so‘zlar. «Ausgang» — chiqish, «Eingang» — kirish, «Notausgang» — favqulodda chiqish, «geöffnet» — ochiq, «geschlossen» — yopiq, «Achtung!» — diqqat! Eshikda: «Drücken» (itaring), «Ziehen» (torting).', 'Mashqda matn bo‘yicha savolga javob berasiz. Kalit so‘zlarni toping — hamma so‘zni tushunish shart emas.'] },
      ],
      cards: [['der Eingang', 'kirish'], ['der Ausgang', 'chiqish'], ['der Notausgang', 'favqulodda chiqish'], ['geöffnet', 'ochiq'], ['geschlossen', 'yopiq'], ['Achtung!', 'Diqqat!'], ['drücken', 'itarmoq (eshik)'], ['ziehen', 'tortmoq (eshik)'], ['die Toilette', 'hojatxona'], ['Rauchen verboten!', 'Chekish taqiqlangan!']],
      sentences: [['Das ist der Ausgang.', ['Das', 'ist', 'der', 'Ausgang.'], 'Bu chiqish.'], ['Die Toilette ist dort.', ['Die', 'Toilette', 'ist', 'dort.'], 'Hojatxona u yerda.']],
      dialog: [['A', 'Entschuldigung, wo ist der Ausgang?', 'Kechirasiz, chiqish qayerda?'], ['B', 'Der Ausgang ist dort.', 'Chiqish u yerda.'], ['A', 'Und die Toilette?', 'Hojatxona-chi?'], ['B', 'Die Toilette ist hier.', 'Hojatxona bu yerda.']],
      writing: [['Nemischa «Chiqish» deb yozing (artikl bilan)', 'der Ausgang'], ['Nemischa «Diqqat!» deb yozing', 'Achtung']],
      passages: [
        ['Geöffnet: Montag bis Freitag.', 'Ochiq: dushanbadan jumagacha.', 'Qaysi kunlari ochiq?', ['Dushanbadan jumagacha', 'Shanba va yakshanba', 'Faqat dushanba', 'Har kuni'], 0],
        ['Achtung! Rauchen verboten!', 'Diqqat! Chekish taqiqlangan!', 'Bu belgi nimani bildiradi?', ['Chekish taqiqlangan', 'Chiqish yo‘li', 'Kirish bepul', 'Hojatxona'], 0],
        ['Heute geschlossen. Morgen geöffnet.', 'Bugun yopiq. Ertaga ochiq.', 'Bugun ochiqmi?', ['Yo‘q, bugun yopiq', 'Ha, ochiq', 'Faqat kechqurun', 'Faqat ertalab'], 0],
        ['Notausgang.', 'Favqulodda chiqish.', 'Bu eshik nima uchun?', ['Favqulodda chiqish uchun', 'Kirish uchun', 'Kassa uchun', 'Hojatxona uchun'], 0],
      ],
    }),
    mk({
      id: 'de.r1l2', titleUz: 'E’lonlar va jadval', canDoUz: 'ijara, ish va poyezd jadvali haqidagi qisqa e’lonlardan kerakli ma’lumotni topa olasiz',
      blocks: [
        { title: 'E’lon va jadval', body: ['«zu vermieten» = ijaraga beriladi. «Wir suchen …» = biz … qidiryapmiz (ish e’lonida). Poyezd jadvalida: «die Abfahrt» (jo‘nash), «das Gleis» (platforma). Raqamlarga e’tibor bering: soat, platforma, telefon.'] },
      ],
      cards: [['die Anzeige', 'e’lon'], ['zu vermieten', 'ijaraga beriladi'], ['die Abfahrt', 'jo‘nash'], ['das Gleis', 'platforma (poyezd)'], ['Wir suchen einen Koch.', 'Biz oshpaz qidiryapmiz.'], ['Wohnung zu vermieten.', 'Kvartira ijaraga beriladi.'], ['Zug nach Berlin.', 'Berlinga poyezd.'], ['Abfahrt: neun Uhr.', 'Jo‘nash: soat to‘qqiz.']],
      sentences: [['Wir suchen einen Koch.', ['Wir', 'suchen', 'einen', 'Koch.'], 'Biz oshpaz qidiryapmiz.'], ['Die Abfahrt ist um neun Uhr.', ['Die', 'Abfahrt', 'ist', 'um', 'neun', 'Uhr.'], 'Jo‘nash soat to‘qqizda.']],
      dialog: [['A', 'Entschuldigung, wann ist die Abfahrt?', 'Kechirasiz, jo‘nash qachon?'], ['B', 'Die Abfahrt ist um neun Uhr.', 'Jo‘nash soat to‘qqizda.'], ['A', 'Wo ist das Gleis?', 'Platforma qayerda?'], ['B', 'Das Gleis ist dort. Gleis drei.', 'Platforma u yerda. Uchinchi platforma.']],
      writing: [['Nemischa «Biz oshpaz qidiryapmiz» deb yozing', 'Wir suchen einen Koch'], ['Nemischa «Ijaraga beriladi» deb yozing', 'zu vermieten']],
      passages: [
        ['Wohnung zu vermieten: zwei Zimmer, Küche, Bad.', 'Kvartira ijaraga beriladi: ikki xona, oshxona, hammom.', 'Kvartirada nechta xona bor?', ['Ikkita', 'Bitta', 'Uchta', 'To‘rtta'], 0],
        ['Zug nach Berlin. Abfahrt: neun Uhr. Gleis drei.', 'Berlinga poyezd. Jo‘nash: soat to‘qqiz. Uchinchi platforma.', 'Poyezd qaysi platformadan jo‘naydi?', ['Uchinchi platforma', 'To‘qqizinchi platforma', 'Birinchi platforma', 'Beshinchi platforma'], 0],
        ['Wir suchen einen Koch. Montag bis Freitag.', 'Biz oshpaz qidiryapmiz. Dushanbadan jumagacha.', 'Kim qidirilyapti?', ['Oshpaz', 'Haydovchi', 'Sotuvchi', 'O‘qituvchi'], 0],
        ['Zug nach Berlin. Abfahrt: neun Uhr.', 'Berlinga poyezd. Jo‘nash: soat to‘qqiz.', 'Poyezd qayerga boradi?', ['Berlinga', 'Taschkentga', 'Parkka', 'Bahnhofga'], 0],
      ],
    }),
    mk({
      id: 'de.r1l3', titleUz: 'Qisqa xabarlar', canDoUz: 'qisqa xabar va eslatmalardagi vaqt va sababni tushuna olasiz',
      blocks: [
        { title: 'Xabarni o‘qish', body: ['SMS yoki e’londagi qisqa xabarlarda eng muhimi: kim, qachon, nima. Soat, kun va sabab so‘zlariga e’tibor bering: «um acht Uhr» (soat sakkizda), «am Montag» (dushanba kuni), «krank» (kasal), «nicht» (emas).'] },
      ],
      cards: [['Hallo Anna!', 'Salom, Anna!'], ['Ich komme um acht Uhr.', 'Men soat sakkizda kelaman.'], ['Ihr Termin ist am Montag.', 'Sizning uchrashuvingiz dushanba kuni.'], ['Ich bin krank.', 'Men kasalman.'], ['Ich komme heute nicht.', 'Men bugun kelmayman.'], ['Bis morgen!', 'Ertagacha!'], ['Danke für die Nachricht.', 'Xabar uchun rahmat.'], ['Ich komme morgen.', 'Men ertaga kelaman.']],
      sentences: [['Ich komme heute nicht.', ['Ich', 'komme', 'heute', 'nicht.'], 'Men bugun kelmayman.'], ['Ihr Termin ist am Montag.', ['Ihr', 'Termin', 'ist', 'am', 'Montag.'], 'Sizning uchrashuvingiz dushanba kuni.']],
      dialog: [['A', 'Ich bin krank. Ich komme heute nicht.', 'Men kasalman. Bugun kelmayman.'], ['B', 'Gute Besserung! Bis morgen!', 'Tezroq tuzaling! Ertagacha!'], ['A', 'Danke für die Nachricht.', 'Xabar uchun rahmat.']],
      writing: [['Nemischa «Men bugun kelmayman» deb yozing', 'Ich komme heute nicht'], ['Nemischa «Xabar uchun rahmat» deb yozing', 'Danke für die Nachricht']],
      passages: [
        ['Hallo Anna! Ich komme um acht Uhr. Max', 'Salom, Anna! Men soat sakkizda kelaman. Maks', 'Maks soat nechada keladi?', ['Soat sakkizda', 'Soat to‘qqizda', 'Soat yettida', 'Soat o‘nda'], 0],
        ['Ihr Termin ist am Montag um neun Uhr.', 'Sizning uchrashuvingiz dushanba kuni soat to‘qqizda.', 'Uchrashuv qachon?', ['Dushanba kuni soat to‘qqizda', 'Juma kuni soat sakkizda', 'Dushanba kuni soat sakkizda', 'Shanba kuni soat to‘qqizda'], 0],
        ['Ich bin krank. Ich komme heute nicht.', 'Men kasalman. Bugun kelmayman.', 'Nima uchun kelmaydi?', ['Kasal bo‘lgani uchun', 'Ishi ko‘pligi uchun', 'Vaqti yo‘qligi uchun', 'Uyda bo‘lgani uchun'], 0],
        ['Bis morgen! Danke für die Nachricht.', 'Ertagacha! Xabar uchun rahmat.', 'Qachon ko‘rishadi?', ['Ertaga', 'Bugun', 'Dushanba kuni', 'Hech qachon'], 0],
      ],
    }),
  ],
};
