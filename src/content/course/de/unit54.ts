import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT54: LangModule = {
  id: 'de.u54', titleUz: '53-unit: Passiv (B2)', descUz: 'Modal fe’l bilan passiv, holat passivi (ist geöffnet) va passiv o‘rnini bosuvchilar (lässt sich, -bar).', level: 'B2',
  lessons: [
    mk({
      id: 'de.u54l1', titleUz: 'muss repariert werden', canDoUz: 'nima qilinishi kerakligini shaxssiz ayta olasiz',
      blocks: [{ title: 'Modalverb + Partizip II + werden', body: ['Die Maschine muss repariert werden — Uskuna ta’mirlanishi kerak. Der Termin kann verschoben werden — Uchrashuvni ko‘chirish mumkin.', 'Taqiq: Hier darf nicht geraucht werden — Bu yerda chekish mumkin emas.'] }],
      cards: [['repariert', 'ta’mirlangan'], ['Die Maschine muss repariert werden.', 'Uskuna ta’mirlanishi kerak.'], ['ausgefüllt', 'to‘ldirilgan'], ['Das Formular muss ausgefüllt werden.', 'Blanka to‘ldirilishi kerak.'], ['verschoben', 'ko‘chirilgan'], ['Der Termin kann verschoben werden.', 'Uchrashuvni ko‘chirish mumkin.'], ['geraucht', 'chekilgan'], ['Hier darf nicht geraucht werden.', 'Bu yerda chekish mumkin emas.'], ['sofort', 'darhol'], ['erledigt', 'bajarilgan'], ['Das muss sofort erledigt werden.', 'Bu darhol bajarilishi kerak.'], ['Sie muss sofort repariert werden.', 'Uni darhol ta’mirlash kerak.']],
      sentences: [['Die Maschine muss repariert werden.', ['Die', 'Maschine', 'muss', 'repariert', 'werden.'], 'Uskuna ta’mirlanishi kerak.'], ['Der Termin kann verschoben werden.', ['Der', 'Termin', 'kann', 'verschoben', 'werden.'], 'Uchrashuvni ko‘chirish mumkin.']],
      dialog: [['A', 'Die Maschine ist kaputt.', 'Uskuna buzildi.'], ['B', 'Sie muss sofort repariert werden.', 'Uni darhol ta’mirlash kerak.'], ['A', 'Und der Termin morgen?', 'Ertangi uchrashuv-chi?'], ['B', 'Der Termin kann verschoben werden.', 'Uchrashuvni ko‘chirish mumkin.']],
      writing: [['Nemischa «Uskuna ta’mirlanishi kerak» deb yozing', 'Die Maschine muss repariert werden'], ['Nemischa «Bu yerda chekish mumkin emas» deb yozing', 'Hier darf nicht geraucht werden']],
    }),
    mk({
      id: 'de.u54l2', titleUz: 'Holat passivi: ist geöffnet', canDoUz: 'jarayon va natija-holatni farqlay olasiz',
      blocks: [{ title: 'sein + Partizip II', body: ['werden — jarayon: Das Fenster wird geöffnet (deraza ochilyapti). sein — natija: Das Fenster ist geöffnet (deraza ochiq).', 'Der Tisch ist reserviert — Stol band qilingan. Die Rechnung ist schon bezahlt — Hisob allaqachon to‘langan.'] }],
      cards: [['geöffnet', 'ochiq (ochilgan)'], ['Das Geschäft ist geöffnet.', 'Do‘kon ochiq.'], ['geschlossen', 'yopiq'], ['Die Tür ist geschlossen.', 'Eshik yopiq.'], ['reserviert', 'band qilingan'], ['Der Tisch ist reserviert.', 'Stol band qilingan.'], ['vorbereitet', 'tayyorlangan'], ['Alles ist vorbereitet.', 'Hammasi tayyorlangan.'], ['bezahlt', 'to‘langan'], ['Die Rechnung ist schon bezahlt.', 'Hisob allaqachon to‘langan.'], ['Das Fenster wird geöffnet.', 'Deraza ochilyapti.'], ['Das Fenster ist geöffnet.', 'Deraza ochiq.']],
      sentences: [['Die Tür ist geschlossen.', ['Die', 'Tür', 'ist', 'geschlossen.'], 'Eshik yopiq.'], ['Alles ist vorbereitet.', ['Alles', 'ist', 'vorbereitet.'], 'Hammasi tayyorlangan.']],
      dialog: [['A', 'Ist das Restaurant heute geöffnet?', 'Restoran bugun ochiqmi?'], ['B', 'Ja, und der Tisch ist reserviert.', 'Ha, stol ham band qilingan.'], ['A', 'Super. Und die Rechnung?', 'Zo‘r. Hisob-chi?'], ['B', 'Die Rechnung ist schon bezahlt.', 'Hisob allaqachon to‘langan.']],
      writing: [['Nemischa «Eshik yopiq» deb yozing', 'Die Tür ist geschlossen'], ['Nemischa «Hammasi tayyorlangan» deb yozing', 'Alles ist vorbereitet']],
    }),
    mk({
      id: 'de.u54l3', titleUz: 'lässt sich, ist zu, -bar', canDoUz: 'imkoniyat va zaruratni passivsiz shakllar bilan ayta olasiz',
      blocks: [{ title: 'Passiversatz', body: ['sich lassen + Infinitiv = “…ish mumkin”: Das Problem lässt sich lösen. sein + zu + Infinitiv = “…ish kerak/mumkin”: Der Antrag ist bis Freitag abzugeben.', '-bar qo‘shimchasi: machbar (qilsa bo‘ladigan), lesbar (o‘qisa bo‘ladigan).'] }],
      cards: [['lösen', 'hal qilmoq'], ['Das Problem lässt sich lösen.', 'Muammoni hal qilish mumkin.'], ['öffnen', 'ochmoq'], ['Das Fenster lässt sich nicht öffnen.', 'Derazani ochib bo‘lmaydi.'], ['abzugeben', 'topshirish (kerak)'], ['Der Antrag ist bis Freitag abzugeben.', 'Arizani jumagacha topshirish kerak.'], ['machbar', 'qilsa bo‘ladigan'], ['Das ist machbar.', 'Buni qilsa bo‘ladi.'], ['lesbar', 'o‘qisa bo‘ladigan'], ['kaum', 'deyarli … emas'], ['die Schrift', 'yozuv'], ['Die Schrift ist kaum lesbar.', 'Yozuvni deyarli o‘qib bo‘lmaydi.'], ['Kein Problem, das lässt sich lösen.', 'Muammo yo‘q, buni hal qilsa bo‘ladi.']],
      sentences: [['Das Problem lässt sich lösen.', ['Das', 'Problem', 'lässt', 'sich', 'lösen.'], 'Muammoni hal qilish mumkin.'], ['Der Antrag ist bis Freitag abzugeben.', ['Der', 'Antrag', 'ist', 'bis', 'Freitag', 'abzugeben.'], 'Arizani jumagacha topshirish kerak.']],
      dialog: [['A', 'Das Fenster lässt sich nicht öffnen.', 'Derazani ochib bo‘lmayapti.'], ['B', 'Kein Problem, das lässt sich lösen.', 'Muammo yo‘q, buni hal qilsa bo‘ladi.'], ['A', 'Und der Antrag?', 'Ariza-chi?'], ['B', 'Der Antrag ist bis Freitag abzugeben. Das ist machbar.', 'Arizani jumagacha topshirish kerak. Buni qilsa bo‘ladi.']],
      writing: [['Nemischa «Muammoni hal qilish mumkin» deb yozing', 'Das Problem lässt sich lösen'], ['Nemischa «Buni qilsa bo‘ladi» deb yozing', 'Das ist machbar']],
    }),
  ],
};
