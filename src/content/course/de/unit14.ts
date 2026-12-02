import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT14: LangModule = {
  id: 'de.u14', titleUz: '14-unit: Kiyim va xarid', descUz: 'Kiyim nomlari, razmer, mosligi va kassada to‘lash.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u14l1', titleUz: 'Kiyim-kechak', canDoUz: 'kiyim nomlarini atay va do‘konda nima kerakligini ayta olasiz',
      blocks: [
        { title: 'Kiyim — artikl bilan', body: ['die Hose, die Jacke, die Mütze (ayol jins); der Pullover, der Rock, der Mantel (erkak jins); das Hemd, das Kleid (o‘rta jins). Ko‘plik: die Schuhe (poyabzal), die Socken (paypoq) — odatda juft bo‘lgani uchun ko‘plikda aytiladi.', 'Do‘konda: «Ich suche eine Hose» (men shim qidiryapman), «Ich brauche eine Jacke» (menga kurtka kerak). «brauchen» = kerak bo‘lmoq.'] },
      ],
      cards: [['die Hose', 'shim'], ['das Hemd', 'ko‘ylak (erkaklar)'], ['die Jacke', 'kurtka'], ['der Pullover', 'sviter'], ['das Kleid', 'ko‘ylak (ayollar)'], ['der Rock', 'yubka'], ['der Mantel', 'palto'], ['die Mütze', 'bosh kiyim (shapka)'], ['die Schuhe', 'poyabzal'], ['die Socken', 'paypoq'], ['Ich suche eine Hose.', 'Men shim qidiryapman.'], ['Ich brauche eine Jacke.', 'Menga kurtka kerak.']],
      sentences: [['Ich suche eine Hose.', ['Ich', 'suche', 'eine', 'Hose.'], 'Men shim qidiryapman.'], ['Ich brauche eine Jacke.', ['Ich', 'brauche', 'eine', 'Jacke.'], 'Menga kurtka kerak.'], ['Das ist meine Mütze.', ['Das', 'ist', 'meine', 'Mütze.'], 'Bu mening shapkam.']],
      dialog: [['A', 'Guten Tag! Was suchen Sie?', 'Xayrli kun! Nima qidiryapsiz?'], ['B', 'Ich suche eine Jacke. Ich brauche auch Schuhe.', 'Men kurtka qidiryapman. Menga poyabzal ham kerak.'], ['A', 'Hier sind die Jacken und die Schuhe.', 'Mana kurtkalar va poyabzal.'], ['B', 'Danke!', 'Rahmat!']],
      writing: [['Nemischa «Menga kurtka kerak» deb yozing', 'Ich brauche eine Jacke'], ['Nemischa «Men shim qidiryapman» deb yozing', 'Ich suche eine Hose']],
    }),
    mk({
      id: 'de.u14l2', titleUz: 'Razmer va mosligi', canDoUz: 'razmerni so‘ray va kiyim mos kelishini ayta olasiz',
      blocks: [
        { title: 'Passt das?', body: ['«passen» = mos kelmoq: Das passt gut (yaxshi mos), Das passt nicht (mos emas). Razmer: die Größe. «Welche Größe haben Sie?» — «Ich habe Größe M.»', 'Kiyib ko‘rish: «Kann ich das anprobieren?» Kiyinish xonasi: die Umkleide. Boshqa rang: «Haben Sie das in Blau?» (Bu ko‘k rangda bormi?). Katta/kichik: zu klein, zu groß.'],
          table: [{ a: 'Welche Größe haben Sie?', b: 'Razmeringiz qanday?' }, { a: 'Das passt gut.', b: 'Yaxshi mos keldi.' }, { a: 'Das ist zu klein.', b: 'Bu juda kichik.' }, { a: 'Haben Sie das in Blau?', b: 'Bu ko‘k rangda bormi?' }] },
      ],
      cards: [['die Größe', 'razmer; kattalik'], ['die Umkleide', 'kiyinish xonasi'], ['zu klein', 'juda kichik'], ['zu groß', 'juda katta'], ['Welche Größe haben Sie?', 'Razmeringiz qanday?'], ['Ich habe Größe M.', 'Mening razmerim M.'], ['Passt das?', 'Bu mos keladimi?'], ['Das passt gut.', 'Yaxshi mos keldi.'], ['Das passt nicht.', 'Mos kelmadi.'], ['Das ist zu klein.', 'Bu juda kichik.'], ['Kann ich das anprobieren?', 'Buni kiyib ko‘rsam bo‘ladimi?'], ['Haben Sie das in Blau?', 'Bu ko‘k rangda bormi?']],
      sentences: [['Das passt gut.', ['Das', 'passt', 'gut.'], 'Yaxshi mos keldi.'], ['Das ist zu klein.', ['Das', 'ist', 'zu', 'klein.'], 'Bu juda kichik.'], ['Haben Sie das in Blau?', ['Haben', 'Sie', 'das', 'in', 'Blau?'], 'Bu ko‘k rangda bormi?']],
      dialog: [['A', 'Kann ich das anprobieren?', 'Buni kiyib ko‘rsam bo‘ladimi?'], ['B', 'Ja, die Umkleide ist dort. Welche Größe haben Sie?', 'Ha, kiyinish xonasi u yerda. Razmeringiz qanday?'], ['A', 'Ich habe Größe M. Das ist zu klein.', 'Mening razmerim M. Bu juda kichik.'], ['B', 'Haben Sie das in Blau?', 'Bu ko‘k rangda bormi?']],
      writing: [['Nemischa «Yaxshi mos keldi» deb yozing', 'Das passt gut'], ['Nemischa «Bu juda kichik» deb yozing', 'Das ist zu klein']],
    }),
    mk({
      id: 'de.u14l3', titleUz: 'Kassada to‘lash', canDoUz: 'kassada to‘lov usulini aytib, to‘lay olasiz',
      blocks: [
        { title: 'Naqd yoki karta', body: ['bar = naqd; mit Karte = karta bilan. Kassir so‘raydi: «Bezahlen Sie bar oder mit Karte?» Javob: «Ich zahle bar» yoki «Ich zahle mit Karte». Narx: «Das macht zehn Euro» (jami o‘n evro).', '«Stimmt so» = qolganini olmang (qaytim kerak emas). Paket: «Brauchen Sie eine Tüte?» — «Nein, danke». Chek: die Quittung.'],
          table: [{ a: 'Ich zahle bar.', b: 'Men naqd to‘layman.' }, { a: 'Ich zahle mit Karte.', b: 'Men karta bilan to‘layman.' }, { a: 'Das macht zehn Euro.', b: 'Jami o‘n evro.' }, { a: 'Stimmt so.', b: 'Qaytim kerak emas.' }] },
      ],
      cards: [['bar', 'naqd'], ['die Karte', 'karta'], ['der Preis', 'narx'], ['die Quittung', 'chek'], ['die Tüte', 'paket'], ['Bezahlen Sie bar oder mit Karte?', 'Naqd to‘laysizmi yoki karta bilanmi?'], ['Ich zahle bar.', 'Men naqd to‘layman.'], ['Ich zahle mit Karte.', 'Men karta bilan to‘layman.'], ['Kann ich mit Karte zahlen?', 'Karta bilan to‘lasam bo‘ladimi?'], ['Das macht zehn Euro.', 'Jami o‘n evro.'], ['Stimmt so.', 'Qaytim kerak emas.'], ['Brauchen Sie eine Tüte?', 'Paket kerakmi?']],
      sentences: [['Ich zahle bar.', ['Ich', 'zahle', 'bar.'], 'Men naqd to‘layman.'], ['Ich zahle mit Karte.', ['Ich', 'zahle', 'mit', 'Karte.'], 'Men karta bilan to‘layman.'], ['Das macht zehn Euro.', ['Das', 'macht', 'zehn', 'Euro.'], 'Jami o‘n evro.']],
      dialog: [['A', 'Das macht zehn Euro. Bezahlen Sie bar oder mit Karte?', 'Jami o‘n evro. Naqd to‘laysizmi yoki karta bilanmi?'], ['B', 'Ich zahle mit Karte.', 'Men karta bilan to‘layman.'], ['A', 'Brauchen Sie eine Tüte?', 'Paket kerakmi?'], ['B', 'Nein, danke. Die Quittung, bitte.', 'Yo‘q, rahmat. Chekni, iltimos.']],
      writing: [['Nemischa «Men karta bilan to‘layman» deb yozing', 'Ich zahle mit Karte'], ['Nemischa «Chekni, iltimos» deb yozing', 'Die Quittung, bitte']],
    }),
  ],
};
