import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT53: LangModule = {
  id: 'de.u53', titleUz: '52-unit: O‘tmishdagi shart: hätte, wäre', descUz: 'Konjunktiv II Vergangenheit: amalga oshmagan holat, afsus va tanbeh.', level: 'B2',
  lessons: [
    mk({
      id: 'de.u53l1', titleUz: 'hätte … gemacht', canDoUz: 'o‘tmishda bo‘lmagan holat haqida “…gan bo‘lardim” deya olasiz',
      blocks: [{ title: 'Konjunktiv II Vergangenheit', body: ['hätte + Partizip II: Ich hätte dich angerufen — Senga qo‘ng‘iroq qilgan bo‘lardim.', 'Shart bilan: Wenn ich Zeit gehabt hätte, hätte ich dir geholfen — Vaqtim bo‘lganida senga yordam bergan bo‘lardim.'] }],
      cards: [['hätte', 'bo‘lardi (haben)'], ['angerufen', 'qo‘ng‘iroq qilgan'], ['Ich hätte dich angerufen.', 'Senga qo‘ng‘iroq qilgan bo‘lardim.'], ['gehabt', 'ega bo‘lgan'], ['geholfen', 'yordam bergan'], ['Wenn ich Zeit gehabt hätte, hätte ich dir geholfen.', 'Vaqtim bo‘lganida senga yordam bergan bo‘lardim.'], ['gewusst', 'bilgan'], ['gedacht', 'o‘ylagan'], ['Das hätte ich nicht gedacht.', 'Buni o‘ylamagan bo‘lardim.'], ['leider', 'afsuski'], ['Leider hatte ich keine Zeit.', 'Afsuski, vaqtim yo‘q edi.'], ['Warum hast du nicht angerufen?', 'Nega qo‘ng‘iroq qilmading?']],
      sentences: [['Ich hätte dich angerufen.', ['Ich', 'hätte', 'dich', 'angerufen.'], 'Senga qo‘ng‘iroq qilgan bo‘lardim.'], ['Leider hatte ich keine Zeit.', ['Leider', 'hatte', 'ich', 'keine', 'Zeit.'], 'Afsuski, vaqtim yo‘q edi.']],
      dialog: [['A', 'Warum hast du nicht angerufen?', 'Nega qo‘ng‘iroq qilmading?'], ['B', 'Leider hatte ich keine Zeit.', 'Afsuski, vaqtim yo‘q edi.'], ['A', 'Schade. Ich hätte dir geholfen.', 'Attang. Senga yordam bergan bo‘lardim.'], ['B', 'Das hätte ich nicht gedacht. Danke!', 'Buni o‘ylamagan edim. Rahmat!']],
      writing: [['Nemischa «Senga qo‘ng‘iroq qilgan bo‘lardim» deb yozing', 'Ich hätte dich angerufen'], ['Nemischa «Afsuski, vaqtim yo‘q edi» deb yozing', 'Leider hatte ich keine Zeit']],
    }),
    mk({
      id: 'de.u53l2', titleUz: 'wäre … gekommen', canDoUz: 'harakat fe’llari bilan amalga oshmagan holatni ayta olasiz',
      blocks: [{ title: 'wäre + Partizip II', body: ['sein bilan o‘tgan zamon yasaydigan fe’llar (kommen, fahren, bleiben, sein): Ich wäre gern gekommen — Bajonidil kelgan bo‘lardim.', 'Wenn der Bus pünktlich gewesen wäre, wäre ich nicht zu spät gekommen.'] }],
      cards: [['wäre', 'bo‘lardi (sein)'], ['gekommen', 'kelgan'], ['Ich wäre gern gekommen.', 'Bajonidil kelgan bo‘lardim.'], ['pünktlich', 'o‘z vaqtida'], ['gewesen', 'bo‘lgan'], ['zu spät', 'kechikib'], ['Wenn der Bus pünktlich gewesen wäre, wäre ich nicht zu spät gekommen.', 'Avtobus o‘z vaqtida kelganida, kechikmagan bo‘lardim.'], ['wären', 'bo‘lardik'], ['geblieben', 'qolgan'], ['Wir wären zu Hause geblieben.', 'Uyda qolgan bo‘lardik.'], ['gefahren', 'borgan (transportda)'], ['Ich wäre mit dem Zug gefahren.', 'Poyezdda borgan bo‘lardim.']],
      sentences: [['Ich wäre gern gekommen.', ['Ich', 'wäre', 'gern', 'gekommen.'], 'Bajonidil kelgan bo‘lardim.'], ['Wir wären zu Hause geblieben.', ['Wir', 'wären', 'zu', 'Hause', 'geblieben.'], 'Uyda qolgan bo‘lardik.']],
      dialog: [['A', 'Warum warst du gestern nicht da?', 'Kecha nega yo‘q eding?'], ['B', 'Ich wäre gern gekommen, aber ich war krank.', 'Bajonidil kelgan bo‘lardim, lekin kasal edim.'], ['A', 'Und heute bist du zu spät.', 'Bugun esa kechikding.'], ['B', 'Wenn der Bus pünktlich gewesen wäre, wäre ich nicht zu spät gekommen.', 'Avtobus o‘z vaqtida kelganida, kechikmagan bo‘lardim.']],
      writing: [['Nemischa «Bajonidil kelgan bo‘lardim» deb yozing', 'Ich wäre gern gekommen'], ['Nemischa «Poyezdda borgan bo‘lardim» deb yozing', 'Ich wäre mit dem Zug gefahren']],
    }),
    mk({
      id: 'de.u53l3', titleUz: 'Afsus: hätte … sollen', canDoUz: 'o‘tmishdagi xatoni tan olib, afsus bildira olasiz',
      blocks: [{ title: 'hätte + Infinitiv + sollen', body: ['Ich hätte früher lernen sollen — Oldinroq o‘qishim kerak edi. Du hättest mir das sagen sollen — Buni menga aytishing kerak edi.', 'Istak: Wenn ich nur mehr Zeit gehabt hätte! — Qani endi ko‘proq vaqtim bo‘lganida!'] }],
      cards: [['sollen', 'kerak (modal)'], ['früher', 'oldinroq'], ['Ich hätte früher lernen sollen.', 'Oldinroq o‘qishim kerak edi.'], ['Du hättest mir das sagen sollen.', 'Buni menga aytishing kerak edi.'], ['nur', 'faqat; qani endi'], ['Wenn ich nur mehr Zeit gehabt hätte!', 'Qani endi ko‘proq vaqtim bo‘lganida!'], ['bereuen', 'afsuslanmoq'], ['Ich bereue das.', 'Bundan afsusdaman.'], ['der Fehler', 'xato'], ['Das war ein Fehler.', 'Bu xato edi.'], ['beim nächsten Mal', 'keyingi safar'], ['Beim nächsten Mal mache ich es besser.', 'Keyingi safar yaxshiroq qilaman.'], ['machst', 'qilasan']],
      sentences: [['Ich hätte früher lernen sollen.', ['Ich', 'hätte', 'früher', 'lernen', 'sollen.'], 'Oldinroq o‘qishim kerak edi.'], ['Das war ein Fehler.', ['Das', 'war', 'ein', 'Fehler.'], 'Bu xato edi.']],
      dialog: [['A', 'Die Prüfung war schwer.', 'Imtihon qiyin bo‘ldi.'], ['B', 'Ich hätte früher lernen sollen.', 'Oldinroq o‘qishim kerak edi.'], ['A', 'Das war ein Fehler. Aber beim nächsten Mal machst du es besser.', 'Bu xato edi. Lekin keyingi safar yaxshiroq qilasan.'], ['B', 'Ja. Wenn ich nur mehr Zeit gehabt hätte!', 'Ha. Qani endi ko‘proq vaqtim bo‘lganida!']],
      writing: [['Nemischa «Oldinroq o‘qishim kerak edi» deb yozing', 'Ich hätte früher lernen sollen'], ['Nemischa «Bu xato edi» deb yozing', 'Das war ein Fehler']],
    }),
  ],
};
