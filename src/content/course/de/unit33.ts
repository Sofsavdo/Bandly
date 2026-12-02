import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT33: LangModule = {
  id: 'de.u33', titleUz: '33-unit: Odobli iltimos va Modalverben o‘tgan zamonda', descUz: 'Könnten Sie…? Ich hätte gern…; konnte, musste, wollte, durfte, sollte; uzr so‘rash va sabab aytish.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u33l1', titleUz: 'Könnten Sie…? Ich hätte gern…', canDoUz: 'odob bilan iltimos qila olasiz: Könnten Sie mir helfen? Ich hätte gern einen Termin',
      blocks: [
        { title: 'Yumshoq iltimos', body: ['Könnten Sie…? / Würden Sie bitte…? = …a olarmidingiz? (juda odobli). Ikkala holda ham fe’l gap oxirida infinitivda turadi: Könnten Sie mir helfen? Würden Sie bitte langsamer sprechen?', 'Xohish uchun: Ich hätte gern + ot = menga … bo‘lsa edi (kafe, do‘kon, idora): Ich hätte gern einen Kaffee. Ich hätte gern einen Termin. Dürfte ich Sie etwas fragen? = Sizdan nimadir so‘rasam maylimi?'] },
      ],
      cards: [['könnten', 'qila olarmidingiz'], ['würden', '…armidingiz'], ['fragen', 'so‘ramoq'], ['hätte gern', 'menga … bo‘lsa edi'], ['Könnten Sie mir helfen?', 'Menga yordam bera olarmidingiz?'], ['Könnten Sie das wiederholen?', 'Buni takrorlay olarmidingiz?'], ['Würden Sie bitte langsamer sprechen?', 'Iltimos, sekinroq gapirarmidingiz?'], ['Ich hätte gern einen Kaffee.', 'Menga bir qahva bo‘lsa edi.'], ['Ich hätte gern einen Termin.', 'Menga qabul vaqti kerak edi.'], ['Dürfte ich Sie etwas fragen?', 'Sizdan nimadir so‘rasam maylimi?']],
      sentences: [['Könnten Sie mir helfen?', ['Könnten', 'Sie', 'mir', 'helfen?'], 'Menga yordam bera olarmidingiz?'], ['Ich hätte gern einen Termin.', ['Ich', 'hätte', 'gern', 'einen', 'Termin.'], 'Menga qabul vaqti kerak edi.']],
      dialog: [['A', 'Guten Tag. Ich hätte gern einen Termin.', 'Xayrli kun. Menga qabul vaqti kerak edi.'], ['B', 'Natürlich. Wann?', 'Albatta. Qachon?'], ['A', 'Könnten Sie das wiederholen, bitte?', 'Buni takrorlay olarmidingiz, iltimos?'], ['B', 'Gern. Montag um zehn Uhr.', 'Mamnuniyat bilan. Dushanba soat o‘nda.']],
      writing: [['Nemischa «Menga yordam bera olarmidingiz?» deb yozing', 'Könnten Sie mir helfen'], ['Nemischa «Menga bir qahva bo‘lsa edi» deb yozing', 'Ich hätte gern einen Kaffee'], ['Nemischa «Iltimos, sekinroq gapirarmidingiz?» deb yozing', 'Würden Sie bitte langsamer sprechen']],
    }),
    mk({
      id: 'de.u33l2', titleUz: 'Konnte, musste, wollte: Präteritum', canDoUz: 'modal fe’llarni o‘tgan zamonda aytasiz: Ich konnte nicht kommen, Ich musste arbeiten, Er wollte nach Hause gehen',
      blocks: [
        { title: 'Modal fe’llar: o‘tgan zamon (Präteritum)', body: ['Modal fe’llar o‘tgan zamonda Perfekt emas, oddiy shaklda ishlatiladi: können → konnte, müssen → musste, wollen → wollte, dürfen → durfte, sollen → sollte. Umlaut tushadi (können → konnte).', 'ich va er/sie/es bir xil: ich konnte, er konnte. wir/sie: konnten, mussten, wollten. Fe’l gap oxirida infinitiv: Ich musste arbeiten.'],
          table: [{ a: 'ich konnte / wir konnten', b: 'qila olardim / olardik' }, { a: 'ich musste', b: 'qilishim kerak edi' }, { a: 'ich wollte', b: 'xohlardim' }, { a: 'ich durfte', b: 'ruxsat bor edi' }] },
      ],
      cards: [['konnte', 'qila olardi'], ['musste', 'qilishi kerak edi'], ['wollte', 'xohlardi'], ['durfte', 'ruxsat bor edi'], ['sollte', 'kerak edi (maslahat)'], ['Ich konnte nicht kommen.', 'Men kela olmadim.'], ['Ich musste arbeiten.', 'Men ishlashim kerak edi.'], ['Er wollte nach Hause gehen.', 'U uyga ketmoqchi edi.'], ['Wir mussten warten.', 'Biz kutishimiz kerak edi.'], ['Wir konnten nicht kommen.', 'Biz kela olmadik.'], ['Sie wollten kommen.', 'Ular kelmoqchi edi.']],
      sentences: [['Ich konnte nicht kommen.', ['Ich', 'konnte', 'nicht', 'kommen.'], 'Men kela olmadim.'], ['Er wollte nach Hause gehen.', ['Er', 'wollte', 'nach', 'Hause', 'gehen.'], 'U uyga ketmoqchi edi.']],
      dialog: [['A', 'Warum warst du gestern nicht da?', 'Nega kecha yo‘q eding?'], ['B', 'Ich musste arbeiten.', 'Men ishlashim kerak edi.'], ['A', 'Und die Freunde?', 'Do‘stlar-chi?'], ['B', 'Sie wollten kommen, aber sie konnten nicht.', 'Ular kelmoqchi edi, lekin kela olmadi.']],
      writing: [['Nemischa «Men kela olmadim» deb yozing', 'Ich konnte nicht kommen'], ['Nemischa «Men ishlashim kerak edi» deb yozing', 'Ich musste arbeiten'], ['Nemischa «U uyga ketmoqchi edi» deb yozing', 'Er wollte nach Hause gehen']],
    }),
    mk({
      id: 'de.u33l3', titleUz: 'Es tut mir leid: uzr va sabab', canDoUz: 'uzr so‘rab, sababni ayta olasiz: Es tut mir leid, ich konnte nicht kommen, weil ich krank war',
      blocks: [
        { title: 'Uzr + sabab', body: ['Uzr: Es tut mir leid. = Kechirasiz / afsusdaman. Sabab: weil + fe’l oxirda: Ich konnte nicht kommen, weil ich krank war.', 'Foydali o‘tgan zamon: Ich war krank. Ich hatte keine Zeit. (hatte = haben ning o‘tgan zamoni). Ish yoki uchrashuvga kelolmasangiz shunday ayting.'],
          table: [{ a: 'Es tut mir leid.', b: 'Kechirasiz.' }, { a: 'Ich hatte keine Zeit.', b: 'Vaqtim yo‘q edi.' }, { a: '…, weil ich krank war.', b: '…, chunki kasal edim.' }] },
      ],
      cards: [['leid', 'afsus (tut mir leid)'], ['hatte', 'bor edi'], ['Es tut mir leid.', 'Kechirasiz.'], ['Ich hatte keine Zeit.', 'Vaqtim yo‘q edi.'], ['Ich war krank.', 'Men kasal edim.'], ['Ich hatte Fieber.', 'Mening isitmam bor edi.'], ['Ich konnte nicht kommen, weil ich krank war.', 'Men kela olmadim, chunki kasal edim.'], ['Ich konnte nicht arbeiten, weil ich Kopfschmerzen hatte.', 'Men ishlay olmadim, chunki boshim og‘rigan edi.']],
      sentences: [['Es tut mir leid.', ['Es', 'tut', 'mir', 'leid.'], 'Kechirasiz.'], ['Ich hatte keine Zeit.', ['Ich', 'hatte', 'keine', 'Zeit.'], 'Vaqtim yo‘q edi.']],
      dialog: [['A', 'Warum sind Sie nicht gekommen?', 'Nega kelmadingiz?'], ['B', 'Es tut mir leid. Ich war krank.', 'Kechirasiz. Men kasal edim.'], ['A', 'Das ist schade. Gute Besserung!', 'Afsus. Tez tuzalib keting!'], ['B', 'Danke. Morgen komme ich.', 'Rahmat. Ertaga kelaman.']],
      writing: [['Nemischa «Kechirasiz» deb yozing', 'Es tut mir leid'], ['Nemischa «Vaqtim yo‘q edi» deb yozing', 'Ich hatte keine Zeit'], ['Nemischa «Men kasal edim» deb yozing', 'Ich war krank']],
    }),
  ],
};
