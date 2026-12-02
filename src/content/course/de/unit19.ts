import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT19: LangModule = {
  id: 'de.u19', titleUz: '19-unit: O‘tgan zamon (Perfekt) 1', descUz: 'Kecha va o‘tgan hafta nima qilganingizni aytish: haben + Partizip II (muntazam fe’llar).', level: 'A2',
  lessons: [
    mk({
      id: 'de.u19l1', titleUz: 'Perfekt: haben + Partizip II', canDoUz: 'muntazam fe’llar bilan o‘tgan zamonda oddiy gap tuza olasiz (Ich habe gearbeitet)',
      blocks: [
        { title: 'Perfekt qanday tuziladi', body: ['Og‘zaki nutqda o‘tgan zamon «Perfekt» bilan aytiladi: yordamchi fe’l «haben» (ikkinchi o‘rinda) + fe’lning «Partizip II» shakli (GAP OXIRIDA).', 'Muntazam fe’lda Partizip II: ge- + ildiz + -t: machen → gemacht, lernen → gelernt, kaufen → gekauft, spielen → gespielt, kochen → gekocht. Ildiz -t/-d bilan tugasa: arbeiten → gearbeitet (talaffuz oson bo‘lishi uchun e qo‘shiladi).', '«haben» o‘zgarishi: ich habe, du hast, er/sie hat, wir haben, ihr habt, sie/Sie haben.'],
          table: [{ a: 'Ich habe gearbeitet.', b: 'Men ishladim.' }, { a: 'Du hast Deutsch gelernt.', b: 'Sen nemis tilini o‘rganding.' }, { a: 'Er hat Brot gekauft.', b: 'U non sotib oldi.' }, { a: 'Wir haben gekocht.', b: 'Biz ovqat pishirdik.' }] },
        { title: 'Vaqt so‘zlari', body: ['gestern = kecha; letzte Woche = o‘tgan hafta; am Wochenende = dam olish kunlari. Vaqt so‘zi odatda fe’ldan keyin: Ich habe gestern gearbeitet.'] },
      ],
      cards: [['gemacht', 'qilindi (machen)'], ['gelernt', 'o‘rganildi (lernen)'], ['gearbeitet', 'ishlandi (arbeiten)'], ['gekauft', 'sotib olindi (kaufen)'], ['gekocht', 'pishirildi (kochen)'], ['gespielt', 'o‘ynaldi (spielen)'], ['Ich habe gearbeitet.', 'Men ishladim.'], ['Ich habe Deutsch gelernt.', 'Men nemis tilini o‘rgandim.'], ['Was haben Sie gemacht?', 'Nima qildingiz?'], ['Ich habe Brot gekauft.', 'Men non sotib oldim.'], ['Wir haben gekocht.', 'Biz ovqat pishirdik.'], ['Ich habe gestern gearbeitet.', 'Men kecha ishladim.']],
      sentences: [['Ich habe gestern gearbeitet.', ['Ich', 'habe', 'gestern', 'gearbeitet.'], 'Men kecha ishladim.'], ['Ich habe Brot gekauft.', ['Ich', 'habe', 'Brot', 'gekauft.'], 'Men non sotib oldim.'], ['Wir haben Deutsch gelernt.', ['Wir', 'haben', 'Deutsch', 'gelernt.'], 'Biz nemis tilini o‘rgandik.']],
      dialog: [['A', 'Was haben Sie gestern gemacht?', 'Kecha nima qildingiz?'], ['B', 'Ich habe gearbeitet. Und Sie?', 'Men ishladim. O‘zingiz-chi?'], ['A', 'Ich habe Brot gekauft. Wir haben gekocht.', 'Men non sotib oldim. Biz ovqat pishirdik.'], ['B', 'Das ist schön!', 'Bu yaxshi!']],
      writing: [['Nemischa «Men kecha ishladim» deb yozing', 'Ich habe gestern gearbeitet'], ['Nemischa «Nima qildingiz?» deb yozing', 'Was haben Sie gemacht']],
    }),
    mk({
      id: 'de.u19l2', titleUz: 'Perfekt: ge- siz Partizip II', canDoUz: 'be-, ver-, -ieren bilan boshlanuvchi/tugovchi fe’llarning o‘tgan zamonini ayta olasiz',
      blocks: [
        { title: 'ge- qo‘shilmaydigan fe’llar', body: ['be-, ver-, ent-, er-, ge- bilan boshlanadigan fe’llar va -ieren bilan tugaydiganlar Partizip II da «ge-» olmaydi: besuchen → besucht; bezahlen → bezahlt; verstehen → verstanden (kuchli fe’l!); telefonieren → telefoniert; studieren → studiert.', 'Gapda joylashuvi o‘sha: Ich habe meinen Bruder besucht. Ich habe die Rechnung bezahlt. Ich habe das nicht verstanden.'],
          table: [{ a: 'besuchen → besucht', b: 'ziyorat qilmoq' }, { a: 'bezahlen → bezahlt', b: 'to‘lamoq' }, { a: 'studieren → studiert', b: 'o‘qimoq (universitetda)' }, { a: 'telefonieren → telefoniert', b: 'telefonda gaplashmoq' }] },
      ],
      cards: [['besucht', 'ziyorat qilindi (besuchen)'], ['bezahlt', 'to‘landi (bezahlen)'], ['studiert', 'o‘qildi (studieren)'], ['telefoniert', 'telefonda gaplashildi'], ['verstanden', 'tushunildi (verstehen)'], ['Ich habe meinen Bruder besucht.', 'Men akamni (ukamni) ziyorat qildim.'], ['Ich habe die Rechnung bezahlt.', 'Men hisobni to‘ladim.'], ['Ich habe das nicht verstanden.', 'Men buni tushunmadim.'], ['Ich habe mit Anna telefoniert.', 'Men Anna bilan telefonda gaplashdim.'], ['Ich habe in Berlin studiert.', 'Men Berlinda o‘qiganman.'], ['am Wochenende', 'dam olish kunlari (hafta oxirida)']],
      sentences: [['Ich habe die Rechnung bezahlt.', ['Ich', 'habe', 'die', 'Rechnung', 'bezahlt.'], 'Men hisobni to‘ladim.'], ['Ich habe das nicht verstanden.', ['Ich', 'habe', 'das', 'nicht', 'verstanden.'], 'Men buni tushunmadim.'], ['Ich habe in Berlin studiert.', ['Ich', 'habe', 'in', 'Berlin', 'studiert.'], 'Men Berlinda o‘qiganman.']],
      dialog: [['A', 'Was haben Sie am Wochenende gemacht?', 'Dam olish kunlari nima qildingiz?'], ['B', 'Ich habe meinen Bruder besucht. Wir haben mit Anna telefoniert.', 'Men akamni ziyorat qildim. Biz Anna bilan telefonda gaplashdik.'], ['A', 'Haben Sie in Berlin studiert?', 'Berlinda o‘qiganmisiz?'], ['B', 'Ja, ich habe in Berlin studiert.', 'Ha, men Berlinda o‘qiganman.']],
      writing: [['Nemischa «Men hisobni to‘ladim» deb yozing', 'Ich habe die Rechnung bezahlt'], ['Nemischa «Men buni tushunmadim» deb yozing', 'Ich habe das nicht verstanden']],
    }),
    mk({
      id: 'de.u19l3', titleUz: 'Dam olish kuni va o‘tgan hafta', canDoUz: 'dam olish kunlari va o‘tgan hafta nima qilganingiz haqida qisqa hikoya qila olasiz',
      blocks: [
        { title: 'Hikoya tuzish', body: ['Savol: «Was haben Sie am Wochenende gemacht?». Javob: bir necha qisqa gap: «Ich habe Fußball gespielt. Ich habe Musik gehört. Ich habe meine Eltern besucht.» — har gap «ich habe … + Partizip II».', 'Tartib so‘zlari: zuerst (avval), dann (keyin), am Abend (kechqurun). «dann» fe’ldan oldin kelsa, fe’l ikkinchi o‘rinda qoladi: Dann habe ich gekocht.'] },
      ],
      cards: [['gehört', 'eshitildi (hören)'], ['das Wochenende', 'dam olish kunlari'], ['zuerst', 'avval'], ['am Wochenende', 'dam olish kunlari'], ['letzte Woche', 'o‘tgan hafta'], ['Was haben Sie am Wochenende gemacht?', 'Dam olish kunlari nima qildingiz?'], ['Ich habe Fußball gespielt.', 'Men futbol o‘ynadim.'], ['Ich habe Musik gehört.', 'Men musiqa tingladim.'], ['Ich habe meine Eltern besucht.', 'Men ota-onamni ziyorat qildim.'], ['Dann habe ich gekocht.', 'Keyin men ovqat pishirdim.']],
      sentences: [['Ich habe Fußball gespielt.', ['Ich', 'habe', 'Fußball', 'gespielt.'], 'Men futbol o‘ynadim.'], ['Ich habe Musik gehört.', ['Ich', 'habe', 'Musik', 'gehört.'], 'Men musiqa tingladim.'], ['Dann habe ich gekocht.', ['Dann', 'habe', 'ich', 'gekocht.'], 'Keyin men ovqat pishirdim.']],
      dialog: [['A', 'Was haben Sie am Wochenende gemacht?', 'Dam olish kunlari nima qildingiz?'], ['B', 'Zuerst habe ich meine Eltern besucht. Dann habe ich gekocht.', 'Avval ota-onamni ziyorat qildim. Keyin ovqat pishirdim.'], ['A', 'Und am Abend?', 'Kechqurun-chi?'], ['B', 'Ich habe Musik gehört.', 'Men musiqa tingladim.']],
      writing: [['Nemischa «Men futbol o‘ynadim» deb yozing', 'Ich habe Fußball gespielt'], ['Nemischa «Men musiqa tingladim» deb yozing', 'Ich habe Musik gehört']],
    }),
  ],
};
