import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT57: LangModule = {
  id: 'de.u57', titleUz: '56-unit: Rasmiy uslub: Genitiv predloglari va otlashtirish', descUz: 'aufgrund, infolge, trotz, innerhalb, außerhalb, bezüglich; fe’ldan ot yasash (die Ankunft, die Abfahrt).', level: 'B2',
  lessons: [
    mk({
      id: 'de.u57l1', titleUz: 'aufgrund, infolge, trotz', canDoUz: 'rasmiy xabardagi sabab va qarama-qarshilikni tushuna olasiz',
      blocks: [{ title: 'Genitiv bilan', body: ['aufgrund — … sababli, infolge — … natijasida, trotz — … ga qaramay. Ulardan keyin Genitiv: des Wetters, des Unfalls, des Regens.', 'Aufgrund des Wetters fällt der Flug aus — Ob-havo sababli reys bekor qilinadi.'] }],
      cards: [['aufgrund', '… sababli'], ['aufgrund des Wetters', 'ob-havo sababli'], ['ausfallen', 'bekor bo‘lmoq'], ['Aufgrund des Wetters fällt der Flug aus.', 'Ob-havo sababli reys bekor qilinadi.'], ['infolge', '… natijasida'], ['der Stau', 'tirbandlik'], ['Infolge des Unfalls gibt es Stau.', 'Avariya natijasida tirbandlik bor.'], ['trotz', '… ga qaramay'], ['trotz des Regens', 'yomg‘irga qaramay'], ['stattfinden', 'bo‘lib o‘tmoq'], ['das Fest', 'bayram, tantana'], ['Trotz des Regens fand das Fest statt.', 'Yomg‘irga qaramay bayram bo‘lib o‘tdi.'], ['Warum kommst du so spät?', 'Nega bunchalik kech kelyapsan?']],
      sentences: [['Aufgrund des Wetters fällt der Flug aus.', ['Aufgrund', 'des', 'Wetters', 'fällt', 'der', 'Flug', 'aus.'], 'Ob-havo sababli reys bekor qilinadi.'], ['Infolge des Unfalls gibt es Stau.', ['Infolge', 'des', 'Unfalls', 'gibt', 'es', 'Stau.'], 'Avariya natijasida tirbandlik bor.']],
      dialog: [['A', 'Warum kommst du so spät?', 'Nega bunchalik kech kelyapsan?'], ['B', 'Infolge des Unfalls gibt es Stau.', 'Avariya natijasida tirbandlik bor.'], ['A', 'Und dein Flug morgen?', 'Ertangi reysing-chi?'], ['B', 'Aufgrund des Wetters fällt der Flug aus.', 'Ob-havo sababli reys bekor qilinadi.']],
      writing: [['Nemischa «Ob-havo sababli reys bekor qilinadi» deb yozing', 'Aufgrund des Wetters fällt der Flug aus'], ['Nemischa «Avariya natijasida tirbandlik bor» deb yozing', 'Infolge des Unfalls gibt es Stau']],
    }),
    mk({
      id: 'de.u57l2', titleUz: 'innerhalb, außerhalb, bezüglich', canDoUz: 'rasmiy xatdagi muddat va joy ifodalarini tushuna olasiz',
      blocks: [{ title: 'Yana Genitiv', body: ['innerhalb einer Woche — bir hafta ichida, außerhalb der Stadt — shahar tashqarisida, während der Arbeitszeit — ish vaqtida.', 'Rasmiy xat: Bezüglich Ihrer Anfrage teilen wir Ihnen mit … — So‘rovingizga oid sizga ma’lum qilamiz …'] }],
      cards: [['innerhalb', '… ichida'], ['innerhalb einer Woche', 'bir hafta ichida'], ['Bitte antworten Sie innerhalb einer Woche.', 'Iltimos, bir hafta ichida javob bering.'], ['außerhalb', '… tashqarisida'], ['Wir wohnen außerhalb der Stadt.', 'Biz shahar tashqarisida yashaymiz.'], ['bezüglich', '… ga oid'], ['die Anfrage', 'so‘rov'], ['mitteilen', 'ma’lum qilmoq'], ['Bezüglich Ihrer Anfrage teilen wir Ihnen mit …', 'So‘rovingizga oid sizga ma’lum qilamiz …'], ['die Arbeitszeit', 'ish vaqti'], ['Während der Arbeitszeit ist das Handy aus.', 'Ish vaqtida telefon o‘chiq.'], ['Wo wohnt ihr jetzt?', 'Hozir qayerda yashaysizlar?'], ['der Brief vom Amt', 'idoradan kelgan xat']],
      sentences: [['Wir wohnen außerhalb der Stadt.', ['Wir', 'wohnen', 'außerhalb', 'der', 'Stadt.'], 'Biz shahar tashqarisida yashaymiz.'], ['Bitte antworten Sie innerhalb einer Woche.', ['Bitte', 'antworten', 'Sie', 'innerhalb', 'einer', 'Woche.'], 'Iltimos, bir hafta ichida javob bering.']],
      dialog: [['A', 'Wo wohnt ihr jetzt?', 'Hozir qayerda yashaysizlar?'], ['B', 'Wir wohnen außerhalb der Stadt.', 'Biz shahar tashqarisida yashaymiz.'], ['A', 'Und der Brief vom Amt?', 'Idoradan kelgan xat-chi?'], ['B', 'Bitte antworten Sie innerhalb einer Woche.', 'Iltimos, bir hafta ichida javob bering, deyilgan.']],
      writing: [['Nemischa «Biz shahar tashqarisida yashaymiz» deb yozing', 'Wir wohnen außerhalb der Stadt'], ['Nemischa «Iltimos, bir hafta ichida javob bering» deb yozing', 'Bitte antworten Sie innerhalb einer Woche']],
    }),
    mk({
      id: 'de.u57l3', titleUz: 'Otlashtirish: nach der Ankunft', canDoUz: 'gapni qisqa rasmiy ot birikmasiga aylantira olasiz',
      blocks: [{ title: 'Nominalisierung', body: ['Fe’l → ot: ankommen → die Ankunft, abfahren → die Abfahrt, sich bewerben → die Bewerbung, entscheiden → die Entscheidung.', 'Wenn ich angekommen bin, rufe ich an → Nach der Ankunft rufe ich an. Rasmiy matnlarda otli shakl ko‘p uchraydi.'] }],
      cards: [['ankommen', 'yetib kelmoq'], ['die Ankunft', 'yetib kelish'], ['Nach der Ankunft rufe ich an.', 'Yetib kelgach qo‘ng‘iroq qilaman.'], ['die Abfahrt', 'jo‘nash'], ['prüfen', 'tekshirmoq'], ['die Reifen', 'shinalar'], ['Vor der Abfahrt prüfen wir die Reifen.', 'Jo‘nashdan oldin shinalarni tekshiramiz.'], ['die Bewerbung', 'ishga ariza'], ['der Lebenslauf', 'rezyume'], ['Bei der Bewerbung brauchen Sie einen Lebenslauf.', 'Ishga ariza berishda sizga rezyume kerak.'], ['die Entscheidung', 'qaror'], ['Nach langer Diskussion fiel die Entscheidung.', 'Uzoq muhokamadan so‘ng qaror qabul qilindi.'], ['Wann rufst du an?', 'Qachon qo‘ng‘iroq qilasan?']],
      sentences: [['Nach der Ankunft rufe ich an.', ['Nach', 'der', 'Ankunft', 'rufe', 'ich', 'an.'], 'Yetib kelgach qo‘ng‘iroq qilaman.'], ['Vor der Abfahrt prüfen wir die Reifen.', ['Vor', 'der', 'Abfahrt', 'prüfen', 'wir', 'die', 'Reifen.'], 'Jo‘nashdan oldin shinalarni tekshiramiz.']],
      dialog: [['A', 'Wann rufst du an?', 'Qachon qo‘ng‘iroq qilasan?'], ['B', 'Nach der Ankunft rufe ich an.', 'Yetib kelgach qo‘ng‘iroq qilaman.'], ['A', 'Und das Auto?', 'Mashina-chi?'], ['B', 'Vor der Abfahrt prüfen wir die Reifen.', 'Jo‘nashdan oldin shinalarni tekshiramiz.']],
      writing: [['Nemischa «Yetib kelgach qo‘ng‘iroq qilaman» deb yozing', 'Nach der Ankunft rufe ich an'], ['Nemischa «Jo‘nashdan oldin shinalarni tekshiramiz» deb yozing', 'Vor der Abfahrt prüfen wir die Reifen']],
    }),
  ],
};
