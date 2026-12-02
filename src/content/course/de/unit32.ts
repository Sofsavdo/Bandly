import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT32: LangModule = {
  id: 'de.u32', titleUz: '32-unit: Sifat tugatmalari (ein neuer Job, der neue Chef)', descUz: 'Sifat otdan oldin kelganda tugatma oladi: ein neuer Job, die kleine Wohnung, mit dem neuen Chef.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u32l1', titleUz: 'Nominativ: ein neuer Job, der neue Plan', canDoUz: 'sifatni ot oldida to‘g‘ri tugatma bilan ayta olasiz: ein neuer Job, eine schöne Wohnung, das neue Auto',
      blocks: [
        { title: 'Ot oldida sifat tugatma oladi', body: ['Sifat otning OLDIDA turganda tugatma oladi. «ein» bilan: der-ot → -er (ein neuer Plan), die-ot → -e (eine neue Wohnung), das-ot → -es (ein neues Auto).', '«der / die / das» bilan hamma jinsda -e: der neue Plan, die neue Wohnung, das neue Auto. Gapning oxirida («Die Wohnung ist neu») sifat o‘zgarmaydi.'],
          table: [{ a: 'ein neuer Job', b: 'yangi ish', c: 'der → -er' }, { a: 'eine schöne Wohnung', b: 'chiroyli kvartira', c: 'die → -e' }, { a: 'ein großes Zimmer', b: 'katta xona', c: 'das → -es' }, { a: 'der neue Plan', b: 'yangi reja', c: 'hammasi -e' }] },
      ],
      cards: [['kurz', 'qisqa'], ['hell', 'yorug‘'], ['dunkel', 'qorong‘i'], ['sauber', 'toza'], ['modern', 'zamonaviy'], ['ruhig', 'tinch'], ['wichtig', 'muhim'], ['der Job', 'ish (kasb)'], ['der Plan', 'reja'], ['ein neuer Job', 'yangi ish'], ['der neue Plan', 'yangi reja'], ['eine schöne Wohnung', 'chiroyli kvartira'], ['ein großes Zimmer', 'katta xona'], ['die kleine Küche', 'kichkina oshxona']],
      sentences: [['Das ist ein neuer Job.', ['Das', 'ist', 'ein', 'neuer', 'Job.'], 'Bu yangi ish.'], ['Die Wohnung ist klein und hell.', ['Die', 'Wohnung', 'ist', 'klein', 'und', 'hell.'], 'Kvartira kichkina va yorug‘.']],
      dialog: [['A', 'Wie ist der neue Chef?', 'Yangi boshliq qanday?'], ['B', 'Er ist sehr nett.', 'U juda yaxshi.'], ['A', 'Und die Wohnung?', 'Kvartira-chi?'], ['B', 'Die Wohnung ist klein, aber hell.', 'Kvartira kichkina, lekin yorug‘.']],
      writing: [['Nemischa «Bu yangi ish» deb yozing', 'Das ist ein neuer Job'], ['Nemischa «Kvartira kichkina va yorug‘» deb yozing', 'Die Wohnung ist klein und hell'], ['Nemischa «yangi reja» deb yozing', 'der neue Plan']],
    }),
    mk({
      id: 'de.u32l2', titleUz: 'Akkusativ: einen neuen Job suchen', canDoUz: 'Akkusativda sifatni to‘g‘ri aytasiz: Ich suche einen neuen Job, Ich kenne den neuen Chef',
      blocks: [
        { title: 'Faqat der-otlar o‘zgaradi', body: ['Akkusativda faqat «der» ot o‘zgaradi: ein neuer Job → Ich suche einen neuen Job (-en!). Den neuen Chef (der → den, sifat -en).', 'die va das otlarda Nominativ bilan bir xil: Ich suche eine kleine Wohnung. Wir brauchen ein großes Zimmer. Ich kenne die neue Kollegin.'],
          table: [{ a: 'einen neuen Job', b: 'yangi ishni', c: 'der → -en' }, { a: 'eine kleine Wohnung', b: 'kichkina kvartirani', c: 'o‘zgarmaydi' }, { a: 'ein großes Zimmer', b: 'katta xonani', c: 'o‘zgarmaydi' }, { a: 'den neuen Chef', b: 'yangi boshliqni', c: 'den … -en' }] },
      ],
      cards: [['die Kollegin', 'hamkasb (ayol)'], ['einen neuen Job', 'yangi ishni'], ['eine kleine Wohnung', 'kichkina kvartirani'], ['ein großes Zimmer', 'katta xonani'], ['den neuen Chef', 'yangi boshliqni'], ['die neue Kollegin', 'yangi hamkasbni'], ['Ich suche einen neuen Job.', 'Men yangi ish qidiryapman.'], ['Wir brauchen eine kleine Wohnung.', 'Bizga kichkina kvartira kerak.'], ['Ich kenne den neuen Chef.', 'Men yangi boshliqni taniyman.']],
      sentences: [['Ich suche einen neuen Job.', ['Ich', 'suche', 'einen', 'neuen', 'Job.'], 'Men yangi ish qidiryapman.'], ['Wir brauchen eine kleine Wohnung.', ['Wir', 'brauchen', 'eine', 'kleine', 'Wohnung.'], 'Bizga kichkina kvartira kerak.']],
      dialog: [['A', 'Was suchen Sie?', 'Siz nima qidiryapsiz?'], ['B', 'Ich suche eine kleine Wohnung.', 'Men kichkina kvartira qidiryapman.'], ['A', 'Und Arbeit?', 'Ish-chi?'], ['B', 'Ja, ich suche auch einen neuen Job.', 'Ha, men yangi ish ham qidiryapman.']],
      writing: [['Nemischa «Men yangi ish qidiryapman» deb yozing', 'Ich suche einen neuen Job'], ['Nemischa «Men yangi boshliqni taniyman» deb yozing', 'Ich kenne den neuen Chef'], ['Nemischa «kichkina kvartirani» deb yozing', 'eine kleine Wohnung']],
    }),
    mk({
      id: 'de.u32l3', titleUz: 'Dativ va ko‘plik: in einer ruhigen Straße', canDoUz: 'Dativ va ko‘plikda sifatni to‘g‘ri aytasiz: in einer ruhigen Straße, mit dem neuen Chef, mit den neuen Kollegen',
      blocks: [
        { title: 'Dativ va ko‘plikda -en', body: ['Dativda (in, mit, bei… dan keyin) sifat deyarli doim -en: mit dem neuen Chef, in der kleinen Küche, in einer ruhigen Straße, in einem großen Haus.', 'Ko‘plikda: die neuen Autos (-en). Artiklsiz ko‘plik: neue Autos (-e).'],
          table: [{ a: 'mit dem neuen Chef', b: 'yangi boshliq bilan', c: 'Dativ -en' }, { a: 'in einer ruhigen Straße', b: 'tinch ko‘chada', c: 'Dativ -en' }, { a: 'die neuen Autos', b: 'yangi mashinalar', c: 'ko‘plik -en' }, { a: 'neue Autos', b: 'yangi mashinalar (artiklsiz)', c: '-e' }] },
      ],
      cards: [['in einer ruhigen Straße', 'tinch ko‘chada'], ['mit dem neuen Chef', 'yangi boshliq bilan'], ['mit den neuen Kollegen', 'yangi hamkasblar bilan'], ['in der kleinen Küche', 'kichkina oshxonada'], ['in einem großen Haus', 'katta uyda'], ['die neuen Autos', 'yangi mashinalar'], ['neue Autos', 'yangi mashinalar (artiklsiz)'], ['Ich wohne in einem großen Haus.', 'Men katta uyda yashayman.'], ['Ich arbeite mit dem neuen Chef.', 'Men yangi boshliq bilan ishlayman.']],
      sentences: [['Ich wohne in einer ruhigen Straße.', ['Ich', 'wohne', 'in', 'einer', 'ruhigen', 'Straße.'], 'Men tinch ko‘chada yashayman.'], ['Ich arbeite mit dem neuen Chef.', ['Ich', 'arbeite', 'mit', 'dem', 'neuen', 'Chef.'], 'Men yangi boshliq bilan ishlayman.']],
      dialog: [['A', 'Wo wohnen Sie?', 'Siz qayerda yashaysiz?'], ['B', 'Ich wohne in einer ruhigen Straße.', 'Men tinch ko‘chada yashayman.'], ['A', 'Und die Arbeit?', 'Ish-chi?'], ['B', 'Ich arbeite mit dem neuen Chef und den neuen Kollegen.', 'Men yangi boshliq va yangi hamkasblar bilan ishlayman.']],
      writing: [['Nemischa «Men tinch ko‘chada yashayman» deb yozing', 'Ich wohne in einer ruhigen Straße'], ['Nemischa «Men yangi boshliq bilan ishlayman» deb yozing', 'Ich arbeite mit dem neuen Chef'], ['Nemischa «yangi mashinalar» deb yozing', 'die neuen Autos']],
    }),
  ],
};
