import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT7: LangModule = {
  id: 'de.u7', titleUz: '7-unit: Uy va xona', descUz: 'Kvartira, xonalar, mebel va narsa qayerdaligini aytish.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u7l1', titleUz: 'Kvartira va xonalar', canDoUz: 'kvartirangizni va undagi xonalarni tasvirlay olasiz',
      blocks: [
        { title: 'Es gibt … = … bor', body: ['«Es gibt» — «bor» ma’nosida (so‘zma-so‘z: u beradi). Undan keyin der-ot «einen» bilan keladi: Es gibt einen Balkon (balkon bor); die-ot «eine», das-ot «ein» bilan: Es gibt ein Bad.', 'Xonalar: das Wohnzimmer (mehmonxona), das Schlafzimmer (yotoqxona), das Bad (hammom), die Küche (oshxona), der Flur (koridor). Nemis tilida kvartira xonalari soni bilan aytiladi: «eine Zwei-Zimmer-Wohnung».'] },
      ],
      cards: [['die Wohnung', 'kvartira'], ['das Wohnzimmer', 'mehmonxona'], ['das Schlafzimmer', 'yotoqxona'], ['das Bad', 'hammom'], ['der Balkon', 'balkon'], ['der Flur', 'koridor'], ['groß', 'katta'], ['klein', 'kichik'], ['Das ist meine Wohnung.', 'Bu mening kvartiram.'], ['Die Wohnung hat zwei Zimmer.', 'Kvartirada ikkita xona bor.'], ['Es gibt ein Bad.', 'Hammom bor.'], ['Es gibt einen Balkon.', 'Balkon bor.']],
      sentences: [['Das ist meine Wohnung.', ['Das', 'ist', 'meine', 'Wohnung.'], 'Bu mening kvartiram.'], ['Die Wohnung hat zwei Zimmer.', ['Die', 'Wohnung', 'hat', 'zwei', 'Zimmer.'], 'Kvartirada ikkita xona bor.'], ['Es gibt einen Balkon.', ['Es', 'gibt', 'einen', 'Balkon.'], 'Balkon bor.']],
      dialog: [['A', 'Das ist meine Wohnung.', 'Bu mening kvartiram.'], ['B', 'Das ist schön! Wie viele Zimmer hat die Wohnung?', 'Bu chiroyli! Kvartirada nechta xona bor?'], ['A', 'Die Wohnung hat zwei Zimmer.', 'Kvartirada ikkita xona bor.'], ['B', 'Gibt es einen Balkon?', 'Balkon bormi?'], ['A', 'Ja, es gibt einen Balkon.', 'Ha, balkon bor.']],
      writing: [['Nemischa «Bu mening kvartiram» deb yozing', 'Das ist meine Wohnung'], ['Nemischa «Balkon bor» deb yozing', 'Es gibt einen Balkon']],
    }),
    mk({
      id: 'de.u7l2', titleUz: 'Mebel va «u qayerda?»', canDoUz: 'mebel nomlarini ayta va narsa qayerdaligini so‘ray olasiz',
      blocks: [
        { title: 'Wo ist …? — Er / Sie / Es ist …', body: ['Narsa qayerdaligini so‘rash: Wo ist der Tisch? Javobda otning o‘rniga olmosh ishlatiladi: der-ot → «er», die-ot → «sie», das-ot → «es».', 'Shuning uchun ot jinsini bilish muhim: Wo ist der Tisch? – Er ist hier. Wo ist die Lampe? – Sie ist dort. Wo ist das Bett? – Es ist da.'],
          table: [{ a: 'der Tisch → er', b: 'Er ist hier.' }, { a: 'die Lampe → sie', b: 'Sie ist dort.' }, { a: 'das Bett → es', b: 'Es ist dort.' }] },
      ],
      cards: [['der Tisch', 'stol'], ['der Stuhl', 'stul'], ['das Bett', 'karavot; yotoq'], ['der Schrank', 'shkaf'], ['das Sofa', 'divan'], ['die Lampe', 'chiroq'], ['das Fenster', 'deraza'], ['die Tür', 'eshik'], ['hier', 'bu yerda'], ['dort', 'u yerda'], ['Wo ist der Tisch?', 'Stol qayerda?'], ['Er ist hier.', 'U (der-ot) bu yerda.']],
      sentences: [['Der Tisch ist groß.', ['Der', 'Tisch', 'ist', 'groß.'], 'Stol katta.'], ['Die Lampe ist dort.', ['Die', 'Lampe', 'ist', 'dort.'], 'Chiroq u yerda.'], ['Das Bett ist klein.', ['Das', 'Bett', 'ist', 'klein.'], 'Karavot kichik.']],
      dialog: [['A', 'Wo ist der Stuhl?', 'Stul qayerda?'], ['B', 'Er ist hier.', 'U bu yerda.'], ['A', 'Und die Lampe? Wo ist sie?', 'Chiroq-chi? U qayerda?'], ['B', 'Sie ist dort.', 'U u yerda.'], ['A', 'Danke!', 'Rahmat!']],
      writing: [['Nemischa «Stol katta» deb yozing', 'Der Tisch ist groß'], ['Nemischa «Stol qayerda?» deb yozing', 'Wo ist der Tisch']],
    }),
    mk({
      id: 'de.u7l3', titleUz: 'Narsa qayerda: auf, neben, in', canDoUz: 'narsaning joyini (stol ustida, karavot yonida, oshxonada) aytib bera olasiz',
      blocks: [
        { title: 'Joy bildiruvchi tayyor iboralar', body: ['Narsa qayerdaligini aytishda oldko‘shimcha ishlatiladi: auf (ustida), neben (yonida), in (ichida). Ularning ortidagi artikl o‘zgaradi (der → dem, die → der, das → dem), bu «Dativ» deyiladi. Hozircha tayyor iboralarni yodlang.'],
          table: [{ a: 'auf dem Tisch', b: 'stol ustida' }, { a: 'neben dem Bett', b: 'karavot yonida' }, { a: 'in der Küche', b: 'oshxonada' }, { a: 'im Bad (in dem Bad)', b: 'hammomda' }] },
      ],
      cards: [['der Schlüssel', 'kalit'], ['das Handy', 'mobil telefon'], ['die Tasche', 'sumka'], ['auf dem Tisch', 'stol ustida'], ['neben dem Bett', 'karavot yonida'], ['in der Küche', 'oshxonada'], ['im Bad', 'hammomda'], ['Wo ist der Schlüssel?', 'Kalit qayerda?'], ['Der Schlüssel ist auf dem Tisch.', 'Kalit stol ustida.'], ['Das Handy ist neben dem Bett.', 'Telefon karavot yonida.'], ['Die Tasche ist in der Küche.', 'Sumka oshxonada.'], ['Ich suche mein Handy.', 'Men telefonimni qidiryapman.']],
      sentences: [['Der Schlüssel ist auf dem Tisch.', ['Der', 'Schlüssel', 'ist', 'auf', 'dem', 'Tisch.'], 'Kalit stol ustida.'], ['Das Handy ist neben dem Bett.', ['Das', 'Handy', 'ist', 'neben', 'dem', 'Bett.'], 'Telefon karavot yonida.'], ['Die Tasche ist in der Küche.', ['Die', 'Tasche', 'ist', 'in', 'der', 'Küche.'], 'Sumka oshxonada.']],
      dialog: [['A', 'Ich suche mein Handy. Wo ist das Handy?', 'Men telefonimni qidiryapman. Telefon qayerda?'], ['B', 'Das Handy ist neben dem Bett.', 'Telefon karavot yonida.'], ['A', 'Danke! Und der Schlüssel?', 'Rahmat! Kalit-chi?'], ['B', 'Der Schlüssel ist auf dem Tisch.', 'Kalit stol ustida.']],
      writing: [['Nemischa «Kalit stol ustida» deb yozing', 'Der Schlüssel ist auf dem Tisch'], ['Nemischa «Telefon karavot yonida» deb yozing', 'Das Handy ist neben dem Bett']],
    }),
  ],
};
