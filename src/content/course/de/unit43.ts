import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT43: LangModule = {
  id: 'de.u43', titleUz: '42-unit: Majhul nisbat (Passiv)', descUz: 'wird gemacht, wurde gebaut: ish jarayonini, qoidalarni va yangiliklarni tasvirlash.', level: 'B1',
  lessons: [
    mk({
      id: 'de.u43l1', titleUz: 'wird + Partizip II', canDoUz: 'ishda nima qilinishini Passiv bilan ayta olasiz',
      blocks: [{ title: 'Passiv Präsens', body: ['werden + Partizip II: Das Zimmer wird geputzt — Xona tozalanadi. Die Patienten werden gewaschen — Bemorlar yuviladi.', 'Kim qilishi muhim emas, harakat muhim. «von» bilan bajaruvchi: Das Essen wird von der Küche gebracht.'] }],
      cards: [['wird', '…iladi (Passiv)'], ['werden', '…iladi (ko‘plik)'], ['geputzt', 'tozalangan'], ['gewaschen', 'yuvilgan'], ['gebracht', 'olib kelingan'], ['das Zimmer', 'xona'], ['Das Zimmer wird geputzt.', 'Xona tozalanadi.'], ['die Patienten', 'bemorlar'], ['Die Patienten werden gewaschen.', 'Bemorlar yuviladi.'], ['das Essen', 'ovqat'], ['von der Küche', 'oshxona tomonidan'], ['Das Essen wird von der Küche gebracht.', 'Ovqatni oshxona olib keladi.'], ['Was passiert?', 'Nima bo‘ladi?']],
      sentences: [['Das Zimmer wird geputzt.', ['Das', 'Zimmer', 'wird', 'geputzt.'], 'Xona tozalanadi.'], ['Die Patienten werden gewaschen.', ['Die', 'Patienten', 'werden', 'gewaschen.'], 'Bemorlar yuviladi.']],
      dialog: [['A', 'Was passiert am Morgen?', 'Ertalab nima bo‘ladi?'], ['B', 'Die Patienten werden gewaschen.', 'Bemorlar yuviladi.'], ['A', 'Und das Essen?', 'Ovqat-chi?'], ['B', 'Das Essen wird von der Küche gebracht.', 'Ovqatni oshxona olib keladi.']],
      writing: [['Nemischa «Xona tozalanadi» deb yozing', 'Das Zimmer wird geputzt'], ['Nemischa «Bemorlar yuviladi» deb yozing', 'Die Patienten werden gewaschen']],
    }),
    mk({
      id: 'de.u43l2', titleUz: 'wurde + Partizip II', canDoUz: 'o‘tgan voqeani Passiv bilan aytib bera olasiz',
      blocks: [{ title: 'Passiv Präteritum', body: ['wurde + Partizip II: Das Haus wurde 1990 gebaut — Uy 1990-yilda qurilgan.', 'Yangiliklarda ko‘p: Der Termin wurde verschoben (Uchrashuv ko‘chirildi). Die Straße wurde gesperrt (Ko‘cha yopildi).'] }],
      cards: [['wurde', '…ildi (Passiv)'], ['wurden', '…ildi (ko‘plik)'], ['gebaut', 'qurilgan'], ['verschoben', 'ko‘chirilgan'], ['gesperrt', 'yopilgan (yo‘l)'], ['der Termin', 'uchrashuv, qabul vaqti'], ['Der Termin wurde verschoben.', 'Uchrashuv ko‘chirildi.'], ['die Straße', 'ko‘cha'], ['Die Straße wurde gesperrt.', 'Ko‘cha yopildi.'], ['das Krankenhaus', 'kasalxona'], ['Das Krankenhaus wurde neu gebaut.', 'Kasalxona yangidan qurildi.'], ['repariert', 'ta’mirlangan']],
      sentences: [['Der Termin wurde verschoben.', ['Der', 'Termin', 'wurde', 'verschoben.'], 'Uchrashuv ko‘chirildi.'], ['Die Straße wurde gesperrt.', ['Die', 'Straße', 'wurde', 'gesperrt.'], 'Ko‘cha yopildi.']],
      dialog: [['A', 'Warum kommst du so spät?', 'Nega bunchalik kech kelyapsan?'], ['B', 'Die Straße wurde gesperrt.', 'Ko‘cha yopildi.'], ['A', 'Und der Termin mit dem Chef?', 'Xo‘jayin bilan uchrashuv-chi?'], ['B', 'Der Termin wurde verschoben.', 'Uchrashuv ko‘chirildi.']],
      writing: [['Nemischa «Uchrashuv ko‘chirildi» deb yozing', 'Der Termin wurde verschoben'], ['Nemischa «Ko‘cha yopildi» deb yozing', 'Die Straße wurde gesperrt']],
    }),
    mk({
      id: 'de.u43l3', titleUz: 'Qoidalar: darf nicht … werden', canDoUz: 'ish joyidagi qoidalarni Passiv bilan tushuntira olasiz',
      blocks: [{ title: 'Modal fe’l + Passiv', body: ['muss + Partizip II + werden: Die Hände müssen gewaschen werden — Qo‘llar yuvilishi shart.', 'darf nicht … werden: Hier darf nicht geraucht werden — Bu yerda chekish mumkin emas.'] }],
      cards: [['muss … werden', '…ilishi shart'], ['die Hände', 'qo‘llar'], ['Die Hände müssen gewaschen werden.', 'Qo‘llar yuvilishi shart.'], ['geraucht', 'chekilgan'], ['Hier darf nicht geraucht werden.', 'Bu yerda chekish mumkin emas.'], ['die Regel', 'qoida'], ['die Tür', 'eshik'], ['geschlossen', 'yopilgan'], ['Die Tür muss geschlossen werden.', 'Eshik yopilishi shart.'], ['immer', 'har doim'], ['beachten', 'rioya qilmoq'], ['die Regeln', 'qoidalar']],
      sentences: [['Die Hände müssen immer gewaschen werden.', ['Die', 'Hände', 'müssen', 'immer', 'gewaschen', 'werden.'], 'Qo‘llar har doim yuvilishi shart.'], ['Hier darf nicht geraucht werden.', ['Hier', 'darf', 'nicht', 'geraucht', 'werden.'], 'Bu yerda chekish mumkin emas.']],
      dialog: [['A', 'Welche Regeln muss ich beachten?', 'Qaysi qoidalarga rioya qilishim kerak?'], ['B', 'Die Hände müssen immer gewaschen werden.', 'Qo‘llar har doim yuvilishi shart.'], ['A', 'Und hier?', 'Bu yerda-chi?'], ['B', 'Hier darf nicht geraucht werden. Die Tür muss geschlossen werden.', 'Bu yerda chekish mumkin emas. Eshik yopilishi shart.']],
      writing: [['Nemischa «Qo‘llar yuvilishi shart» deb yozing', 'Die Hände müssen gewaschen werden'], ['Nemischa «Bu yerda chekish mumkin emas» deb yozing', 'Hier darf nicht geraucht werden']],
    }),
  ],
};
