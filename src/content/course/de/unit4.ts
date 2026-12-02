import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT4: LangModule = {
  id: 'de.u4', titleUz: '4-unit: Ovqat, restoran va xarid', descUz: 'Ovqat va ichimliklar, restoranda buyurtma berish, narxni so‘rash va to‘lash.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u4l1', titleUz: 'Ovqat va ichimliklar', canDoUz: 'asosiy ovqat va ichimliklarni atay va nima yeb-ichishingizni ayta olasiz',
      blocks: [
        { title: 'Artikl bilan yodlang', body: ['der Käse, der Apfel, der Kaffee, der Tee, der Reis — erkak jins. die Milch, die Suppe — ayol jins. das Brot, das Fleisch, das Obst — o‘rta jins. Har bir so‘zni artikli bilan yodlang.', 'Ovqat umumiy aytilganda artikl tushiriladi: Ich esse Brot (men non yeyman), Ich trinke Kaffee (men kofe ichaman). «essen» = yemoq, «trinken» = ichmoq; hozircha «Ich esse», «Ich trinke» shaklini yodlang.'],
          table: [{ a: 'Ich esse Brot.', b: 'Men non yeyman.' }, { a: 'Ich trinke Kaffee.', b: 'Men kofe ichaman.' }, { a: 'Ich trinke Wasser.', b: 'Men suv ichaman.' }] },
      ],
      cards: [['das Brot', 'non'], ['der Käse', 'pishloq'], ['das Fleisch', 'go‘sht'], ['das Obst', 'meva'], ['der Apfel', 'olma'], ['die Milch', 'sut'], ['der Kaffee', 'kofe'], ['der Tee', 'choy'], ['die Suppe', 'sho‘rva'], ['der Reis', 'guruch; palov uchun guruch'], ['Ich esse Brot.', 'Men non yeyman.'], ['Ich trinke Kaffee.', 'Men kofe ichaman.']],
      sentences: [['Ich esse Brot.', ['Ich', 'esse', 'Brot.'], 'Men non yeyman.'], ['Ich trinke Kaffee.', ['Ich', 'trinke', 'Kaffee.'], 'Men kofe ichaman.'], ['Ich trinke Tee.', ['Ich', 'trinke', 'Tee.'], 'Men choy ichaman.']],
      dialog: [['A', 'Guten Morgen! Ich esse Brot.', 'Xayrli tong! Men non yeyman.'], ['B', 'Ich trinke Kaffee. Und Sie?', 'Men kofe ichaman. O‘zingiz-chi?'], ['A', 'Ich trinke Tee.', 'Men choy ichaman.']],
      writing: [['Nemischa «Men choy ichaman» deb yozing', 'Ich trinke Tee'], ['Nemischa «Men non yeyman» deb yozing', 'Ich esse Brot']],
    }),
    mk({
      id: 'de.u4l2', titleUz: 'Restoranda buyurtma', canDoUz: 'restoranda ovqat va ichimlik buyurta olasiz va hisobni so‘ray olasiz',
      blocks: [
        { title: 'Ich möchte … = menga … kerak (xushmuomala)', body: ['Restoran va do‘konda «Ich möchte …» deyiladi: bu «Ich will» (xohlayman) dan ancha xushmuomala. Oxiriga «bitte» qo‘shing.', 'Hisobni so‘rash: «Die Rechnung, bitte» (Hisobni iltimos). Yeguvchiga «Guten Appetit!» deyiladi (yoqimli ishtaha).'],
          table: [{ a: 'Was möchten Sie?', b: 'Nima buyurasiz?' }, { a: 'Ich möchte Suppe, bitte.', b: 'Menga sho‘rva, iltimos.' }, { a: 'Die Rechnung, bitte.', b: 'Hisobni iltimos.' }] },
      ],
      cards: [['die Speisekarte', 'menyu'], ['die Rechnung', 'hisob-kitob (chek)'], ['Was möchten Sie?', 'Nima buyurasiz? (rasmiy)'], ['Ich möchte Suppe, bitte.', 'Menga sho‘rva, iltimos.'], ['Ich möchte Kaffee, bitte.', 'Menga kofe, iltimos.'], ['Die Speisekarte, bitte.', 'Menyuni, iltimos.'], ['Die Rechnung, bitte.', 'Hisobni, iltimos.'], ['Guten Appetit!', 'Yoqimli ishtaha!'], ['Das schmeckt gut.', 'Bu mazali.'], ['Noch einen Kaffee, bitte.', 'Yana bitta kofe, iltimos.']],
      sentences: [['Ich möchte Kaffee, bitte.', ['Ich', 'möchte', 'Kaffee,', 'bitte.'], 'Menga kofe, iltimos.'], ['Die Rechnung, bitte.', ['Die', 'Rechnung,', 'bitte.'], 'Hisobni, iltimos.'], ['Das schmeckt gut.', ['Das', 'schmeckt', 'gut.'], 'Bu mazali.']],
      dialog: [['A', 'Guten Tag! Was möchten Sie?', 'Xayrli kun! Nima buyurasiz?'], ['B', 'Ich möchte Suppe, bitte.', 'Menga sho‘rva, iltimos.'], ['A', 'Guten Appetit!', 'Yoqimli ishtaha!'], ['B', 'Danke! Das schmeckt gut.', 'Rahmat! Bu mazali.'], ['B', 'Die Rechnung, bitte.', 'Hisobni, iltimos.']],
      writing: [['Nemischa «Hisobni, iltimos» deb yozing', 'Die Rechnung, bitte'], ['Nemischa «Menga kofe, iltimos» deb yozing', 'Ich möchte Kaffee, bitte']],
    }),
    mk({
      id: 'de.u4l3', titleUz: 'Xarid va narx', canDoUz: 'narxni so‘ray, qimmat-arzonni ayta va xaridni tanlay olasiz',
      blocks: [
        { title: 'Narx va pul', body: ['Nemis valyutasi — Euro (evro) va Cent (sent). Narxni so‘rash: «Was kostet das?» (Bu qancha turadi?). Javob: «Das kostet zwei Euro» (Bu ikki evro).', 'Raqamlarni 2-unitdan bilasiz. Yozuvda 2,50 € deyiladi «zwei Euro fünfzig» (vergul — «Euro», undan keyin sentlar).'],
          table: [{ a: 'Was kostet das?', b: 'Bu qancha turadi?' }, { a: 'Das kostet zwei Euro.', b: 'Bu ikki evro.' }, { a: 'zu teuer', b: 'juda qimmat' }, { a: 'Ich nehme das.', b: 'Buni olaman.' }] },
      ],
      cards: [['Euro', 'evro'], ['Cent', 'sent (evroning yuzdan biri)'], ['teuer', 'qimmat'], ['billig', 'arzon'], ['zu teuer', 'juda qimmat'], ['Was kostet das?', 'Bu qancha turadi?'], ['Das kostet zwei Euro.', 'Bu ikki evro.'], ['Ich nehme das.', 'Buni olaman.'], ['Haben Sie Brot?', 'Noningiz bormi?'], ['Das ist billig.', 'Bu arzon.']],
      sentences: [['Was kostet das?', ['Was', 'kostet', 'das?'], 'Bu qancha turadi?'], ['Das kostet zwei Euro.', ['Das', 'kostet', 'zwei', 'Euro.'], 'Bu ikki evro.'], ['Ich nehme das.', ['Ich', 'nehme', 'das.'], 'Buni olaman.']],
      dialog: [['A', 'Guten Tag! Haben Sie Brot?', 'Xayrli kun! Noningiz bormi?'], ['B', 'Ja, bitte.', 'Ha, marhamat.'], ['A', 'Was kostet das?', 'Bu qancha turadi?'], ['B', 'Das kostet zwei Euro.', 'Bu ikki evro.'], ['A', 'Das ist billig. Ich nehme das. Danke!', 'Bu arzon. Buni olaman. Rahmat!']],
      writing: [['Nemischa «Bu qancha turadi?» deb yozing', 'Was kostet das'], ['Nemischa «Buni olaman» deb yozing', 'Ich nehme das']],
    }),
  ],
};
