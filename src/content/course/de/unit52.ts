import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT52: LangModule = {
  id: 'de.u52', titleUz: '51-unit: Fikr bildirish va muhokama', descUz: 'Meiner Meinung nach, einerseits — andererseits, Vorteil va Nachteil.', level: 'B1',
  lessons: [
    mk({
      id: 'de.u52l1', titleUz: 'Meiner Meinung nach …', canDoUz: 'o‘z fikringizni rasmiyroq shaklda ayta olasiz',
      blocks: [{ title: 'Fikr iboralari', body: ['Meiner Meinung nach … (fe’l keyin keladi): Meiner Meinung nach ist das richtig — Mening fikrimcha, bu to‘g‘ri.', 'Ich bin der Meinung, dass … / Ich finde, dass … — …deb hisoblayman. Da bin ich anderer Meinung — Bu borada fikrim boshqacha.'] }],
      cards: [['meiner Meinung nach', 'mening fikrimcha'], ['richtig', 'to‘g‘ri'], ['Meiner Meinung nach ist das richtig.', 'Mening fikrimcha, bu to‘g‘ri.'], ['Ich bin der Meinung, dass …', '… deb hisoblayman'], ['falsch', 'noto‘g‘ri'], ['Da bin ich anderer Meinung.', 'Bu borada fikrim boshqacha.'], ['Ich stimme zu.', 'Qo‘shilaman.'], ['zustimmen', 'qo‘shilmoq'], ['das Thema', 'mavzu'], ['diskutieren', 'muhokama qilmoq'], ['Was meinst du?', 'Sen qanday fikrdasan?']],
      sentences: [['Meiner Meinung nach ist das richtig.', ['Meiner', 'Meinung', 'nach', 'ist', 'das', 'richtig.'], 'Mening fikrimcha, bu to‘g‘ri.'], ['Da bin ich anderer Meinung.', ['Da', 'bin', 'ich', 'anderer', 'Meinung.'], 'Bu borada fikrim boshqacha.']],
      dialog: [['A', 'Was meinst du?', 'Sen qanday fikrdasan?'], ['B', 'Meiner Meinung nach ist das richtig.', 'Mening fikrimcha, bu to‘g‘ri.'], ['A', 'Da bin ich anderer Meinung.', 'Bu borada fikrim boshqacha.'], ['B', 'Gut, wir diskutieren das morgen.', 'Mayli, buni ertaga muhokama qilamiz.']],
      writing: [['Nemischa «Mening fikrimcha, bu to‘g‘ri» deb yozing', 'Meiner Meinung nach ist das richtig'], ['Nemischa «Qo‘shilaman» deb yozing', 'Ich stimme zu']],
    }),
    mk({
      id: 'de.u52l2', titleUz: 'Afzallik va kamchilik', canDoUz: 'biror narsaning afzallik va kamchiliklarini qiyoslay olasiz',
      blocks: [{ title: 'Vorteil — Nachteil', body: ['der Vorteil — afzallik, der Nachteil — kamchilik. Ein Vorteil ist, dass … — Afzalligi shundaki, …', 'einerseits … andererseits — bir tomondan … boshqa tomondan: Einerseits ist die Stadt teuer, andererseits gibt es viel Arbeit.'] }],
      cards: [['der Vorteil', 'afzallik'], ['der Nachteil', 'kamchilik'], ['Ein Vorteil ist, dass …', 'Afzalligi shundaki, …'], ['einerseits', 'bir tomondan'], ['andererseits', 'boshqa tomondan'], ['Einerseits ist die Stadt teuer.', 'Bir tomondan shahar qimmat.'], ['Andererseits gibt es viel Arbeit.', 'Boshqa tomondan ish ko‘p.'], ['auf dem Land', 'qishloqda'], ['ruhig', 'tinch'], ['Auf dem Land ist es ruhig.', 'Qishloqda tinch.'], ['das Leben', 'hayot']],
      sentences: [['Einerseits ist die Stadt teuer.', ['Einerseits', 'ist', 'die', 'Stadt', 'teuer.'], 'Bir tomondan shahar qimmat.'], ['Andererseits gibt es viel Arbeit.', ['Andererseits', 'gibt', 'es', 'viel', 'Arbeit.'], 'Boshqa tomondan ish ko‘p.']],
      dialog: [['A', 'Wo ist das Leben besser, in der Stadt oder auf dem Land?', 'Hayot qayerda yaxshiroq, shahardami yoki qishloqdami?'], ['B', 'Einerseits ist die Stadt teuer. Andererseits gibt es viel Arbeit.', 'Bir tomondan shahar qimmat. Boshqa tomondan ish ko‘p.'], ['A', 'Und auf dem Land?', 'Qishloqda-chi?'], ['B', 'Auf dem Land ist es ruhig. Das ist ein Vorteil.', 'Qishloqda tinch. Bu afzallik.']],
      writing: [['Nemischa «Bir tomondan shahar qimmat» deb yozing', 'Einerseits ist die Stadt teuer'], ['Nemischa «Qishloqda tinch» deb yozing', 'Auf dem Land ist es ruhig']],
    }),
    mk({
      id: 'de.u52l3', titleUz: 'Muhokamani yakunlash', canDoUz: 'muhokamada xulosa qilib, umumiy qarorga kela olasiz',
      blocks: [{ title: 'Xulosa', body: ['Zusammenfassend kann man sagen … — Xulosa qilib aytish mumkinki, … Ich schlage vor, dass … — …ni taklif qilaman.', 'Einverstanden! — Kelishdik! Das ist ein guter Kompromiss — Bu yaxshi murosa.'] }],
      cards: [['zusammenfassend', 'xulosa qilib'], ['Zusammenfassend kann man sagen, dass …', 'Xulosa qilib aytish mumkinki, …'], ['vorschlagen', 'taklif qilmoq'], ['Ich schlage vor', 'Taklif qilaman'], ['Ich schlage vor, dass wir morgen anfangen.', 'Ertaga boshlashni taklif qilaman.'], ['einverstanden', 'kelishdik, roziman'], ['der Kompromiss', 'murosa'], ['Das ist ein guter Kompromiss.', 'Bu yaxshi murosa.'], ['die Lösung', 'yechim'], ['eine Lösung finden', 'yechim topmoq'], ['Wir finden eine Lösung.', 'Yechim topamiz.'], ['diskutiert', 'muhokama qilgan']],
      sentences: [['Ich schlage vor, dass wir morgen anfangen.', ['Ich', 'schlage', 'vor,', 'dass', 'wir', 'morgen', 'anfangen.'], 'Ertaga boshlashni taklif qilaman.'], ['Das ist ein guter Kompromiss.', ['Das', 'ist', 'ein', 'guter', 'Kompromiss.'], 'Bu yaxshi murosa.']],
      dialog: [['A', 'Wir haben viel diskutiert. Wir finden eine Lösung.', 'Ko‘p muhokama qildik. Yechim topamiz.'], ['B', 'Ich schlage vor, dass wir morgen anfangen.', 'Ertaga boshlashni taklif qilaman.'], ['A', 'Einverstanden! Das ist ein guter Kompromiss.', 'Kelishdik! Bu yaxshi murosa.'], ['B', 'Super.', 'Zo‘r.']],
      writing: [['Nemischa «Bu yaxshi murosa» deb yozing', 'Das ist ein guter Kompromiss'], ['Nemischa «Yechim topamiz» deb yozing', 'Wir finden eine Lösung']],
    }),
  ],
};
