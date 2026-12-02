import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT12: LangModule = {
  id: 'de.u12', titleUz: '12-unit: Inkor va savollar', descUz: 'Inkor (kein, nicht), «ha/yo‘q/aksincha» javoblari va asosiy so‘roq so‘zlari.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u12l1', titleUz: 'Inkor 1: kein, keine, keinen', canDoUz: 'narsa yo‘qligini «kein» bilan to‘g‘ri aytib bera olasiz',
      blocks: [
        { title: 'Ot inkori: kein', body: ['Otning yo‘qligini «kein» (so‘zma-so‘z: bir … emas) bilan aytamiz. «ein» bor joyda «kein» ishlatiladi: ein Auto → kein Auto; eine Zeit → keine Zeit.', 'Shakllari «ein» bilan bir xil: der-ot (haben dan keyin) → keinen; die-ot → keine; das-ot → kein; ko‘plik → keine.'],
          table: [{ a: 'Ich habe kein Auto.', b: 'Menda mashina yo‘q. (das Auto)' }, { a: 'Ich habe keine Zeit.', b: 'Menda vaqt yo‘q. (die Zeit)' }, { a: 'Ich habe keinen Bruder.', b: 'Mening akam/ukam yo‘q. (der Bruder)' }, { a: 'Ich habe keine Kinder.', b: 'Mening bolam yo‘q. (ko‘plik)' }] },
      ],
      cards: [['kein', 'yo‘q (…siz): o‘rta jins'], ['keinen', 'yo‘q: erkak jins (haben dan keyin)'], ['das Problem', 'muammo'], ['das Geld', 'pul'], ['Ich habe kein Auto.', 'Menda mashina yo‘q.'], ['Ich habe keinen Bruder.', 'Mening akam (ukam) yo‘q.'], ['Ich habe keine Zeit.', 'Menda vaqt yo‘q.'], ['Das ist kein Problem.', 'Bu muammo emas.'], ['Ich habe kein Geld.', 'Menda pul yo‘q.'], ['Haben Sie ein Auto?', 'Mashinangiz bormi?'], ['Nein, ich habe kein Auto.', 'Yo‘q, mashinam yo‘q.']],
      sentences: [['Ich habe kein Auto.', ['Ich', 'habe', 'kein', 'Auto.'], 'Menda mashina yo‘q.'], ['Ich habe keinen Bruder.', ['Ich', 'habe', 'keinen', 'Bruder.'], 'Mening akam (ukam) yo‘q.'], ['Das ist kein Problem.', ['Das', 'ist', 'kein', 'Problem.'], 'Bu muammo emas.']],
      dialog: [['A', 'Haben Sie ein Auto?', 'Mashinangiz bormi?'], ['B', 'Nein, ich habe kein Auto. Ich fahre mit dem Bus.', 'Yo‘q, mashinam yo‘q. Men avtobusda boraman.'], ['A', 'Das ist kein Problem.', 'Bu muammo emas.'], ['B', 'Ich habe heute keine Zeit.', 'Bugun vaqtim yo‘q.']],
      writing: [['Nemischa «Menda mashina yo‘q» deb yozing', 'Ich habe kein Auto'], ['Nemischa «Bu muammo emas» deb yozing', 'Das ist kein Problem']],
    }),
    mk({
      id: 'de.u12l2', titleUz: 'Inkor 2: nicht', canDoUz: 'fe’l va sifat inkorini «nicht» bilan ayta olasiz va kein/nicht farqini bilasiz',
      blocks: [
        { title: 'kein yoki nicht?', body: ['Qoida: ot oldida «ein» yoki artikl yo‘q bo‘lsa — «kein». Boshqa hamma holatda (fe’l, sifat, artiklli ot, joy) — «nicht».', 'Ich habe ein Auto → Ich habe kein Auto. Ich arbeite → Ich arbeite nicht. Das Haus ist groß → Das Haus ist nicht groß. Das ist mein Bruder → Das ist nicht mein Bruder.'],
          table: [{ a: 'Ich arbeite nicht.', b: 'Men ishlamayman.' }, { a: 'Das ist nicht teuer.', b: 'Bu qimmat emas.' }, { a: 'Er kommt nicht aus Deutschland.', b: 'U Germaniyadan emas.' }, { a: 'Das ist nicht mein Bruder.', b: 'Bu mening akam emas.' }] },
        { title: 'nicht gap oxirida yoki sifat oldida', body: ['Fe’lni inkor qilganda «nicht» gap oxirida turadi: Ich komme nicht. Sifat oldida: nicht gut, nicht schlecht (yomon emas). Yana: noch nicht = hali emas.'] },
      ],
      cards: [['nicht', 'emas; -ma'], ['schlecht', 'yomon'], ['Ich arbeite nicht.', 'Men ishlamayman.'], ['Er kommt nicht.', 'U kelmaydi.'], ['Das ist nicht teuer.', 'Bu qimmat emas.'], ['Das ist nicht schlecht.', 'Bu yomon emas.'], ['Das ist nicht mein Bruder.', 'Bu mening akam emas.'], ['Ich komme nicht aus Deutschland.', 'Men Germaniyadan emasman.'], ['Noch nicht.', 'Hali yo‘q.'], ['Ich verstehe das nicht.', 'Men buni tushunmayapman.']],
      sentences: [['Ich arbeite nicht.', ['Ich', 'arbeite', 'nicht.'], 'Men ishlamayman.'], ['Das ist nicht teuer.', ['Das', 'ist', 'nicht', 'teuer.'], 'Bu qimmat emas.'], ['Das ist nicht mein Bruder.', ['Das', 'ist', 'nicht', 'mein', 'Bruder.'], 'Bu mening akam emas.']],
      dialog: [['A', 'Ist das Brot teuer?', 'Non qimmatmi?'], ['B', 'Nein, das ist nicht teuer.', 'Yo‘q, bu qimmat emas.'], ['A', 'Arbeitet er heute?', 'U bugun ishlaydimi?'], ['B', 'Nein, er arbeitet nicht. Er kommt morgen.', 'Yo‘q, u ishlamaydi. U ertaga keladi.']],
      writing: [['Nemischa «Men ishlamayman» deb yozing', 'Ich arbeite nicht'], ['Nemischa «Bu yomon emas» deb yozing', 'Das ist nicht schlecht']],
    }),
    mk({
      id: 'de.u12l3', titleUz: 'Savollar: wer, was, warum, doch', canDoUz: 'asosiy so‘roq so‘zlari bilan savol bera va «doch» bilan javob bera olasiz',
      blocks: [
        { title: 'So‘roq so‘zlari (W-Fragen)', body: ['wer = kim; was = nima; wie = qanday/qanchalik; wo = qayerda; woher = qayerdan; wann = qachon; warum = nima uchun. So‘roq so‘zi gap boshida, fe’l ikkinchi o‘rinda: Wer ist das? Was machen Sie?', 'Ha/yo‘q savolida fe’l gap boshida turadi: Sind Sie müde? Haben Sie Zeit?'],
          table: [{ a: 'Wer ist das?', b: 'Bu kim?' }, { a: 'Was ist das?', b: 'Bu nima?' }, { a: 'Warum lernen Sie Deutsch?', b: 'Nima uchun nemis tilini o‘rganasiz?' }, { a: 'Wie heißt das auf Deutsch?', b: 'Buni nemischa nima deyiladi?' }] },
        { title: 'Doch — salbiy savolga «aksincha, ha»', body: ['Savol inkor bilan berilsa («Siz hozir ishlamayapsizmi?»), «Ja» deganda chalkash bo‘ladi. Nemis tili buning uchun «Doch» ishlatadi: «Haben Sie keine Kinder?» — «Doch, ich habe zwei Kinder.» (Yo‘q-ku, ikkita bolam bor). Tasdiqlash: «Nein, ich habe keine Kinder.»'] },
      ],
      cards: [['wer', 'kim'], ['was', 'nima'], ['wie', 'qanday; qanchalik'], ['warum', 'nima uchun'], ['doch', 'aksincha (inkorli savolga «ha»)'], ['Wer ist das?', 'Bu kim?'], ['Was ist das?', 'Bu nima?'], ['Wie heißt das auf Deutsch?', 'Buni nemischa nima deyiladi?'], ['Warum lernen Sie Deutsch?', 'Nima uchun nemis tilini o‘rganasiz?'], ['Ich lerne Deutsch für die Arbeit.', 'Men nemis tilini ish uchun o‘rganyapman.'], ['Haben Sie keine Kinder?', 'Farzandingiz yo‘qmi?'], ['Doch, ich habe zwei Kinder.', 'Aksincha, ikkita farzandim bor.']],
      sentences: [['Wer ist das?', ['Wer', 'ist', 'das?'], 'Bu kim?'], ['Warum lernen Sie Deutsch?', ['Warum', 'lernen', 'Sie', 'Deutsch?'], 'Nima uchun nemis tilini o‘rganasiz?'], ['Doch, ich habe zwei Kinder.', ['Doch,', 'ich', 'habe', 'zwei', 'Kinder.'], 'Aksincha, ikkita farzandim bor.']],
      dialog: [['A', 'Warum lernen Sie Deutsch?', 'Nima uchun nemis tilini o‘rganasiz?'], ['B', 'Ich lerne Deutsch für die Arbeit.', 'Men nemis tilini ish uchun o‘rganyapman.'], ['A', 'Haben Sie keine Kinder?', 'Farzandingiz yo‘qmi?'], ['B', 'Doch, ich habe zwei Kinder.', 'Aksincha, ikkita farzandim bor.']],
      writing: [['Nemischa «Bu kim?» deb yozing', 'Wer ist das'], ['Nemischa «Bu nima?» deb yozing', 'Was ist das']],
    }),
  ],
};
