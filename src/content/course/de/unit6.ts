import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT6: LangModule = {
  id: 'de.u6', titleUz: '6-unit: Kun tartibi', descUz: 'Fe’llarni ishlatish, kun tartibingizni aytish, sevimli mashg‘ulotlar.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u6l1', titleUz: 'Fe’l shakllari: ich, du, er', canDoUz: 'oddiy fe’llarni (arbeiten, lernen, kochen) ich, du, er, wir shaklida ishlata olasiz',
      blocks: [
        { title: 'Fe’l oxiri shaxsga qarab o‘zgaradi', body: ['Nemis fe’li (infinitiv) -en bilan tugaydi: arbeiten, lernen, kochen. Gapda ildizga shaxs qo‘shimchasi qo‘shiladi: ich -e, du -st, er/sie -t, wir -en, Sie -en.', 'Ildiz «t» yoki «d» bilan tugasa, o‘qilishi oson bo‘lishi uchun «e» qo‘shiladi: arbeiten → du arbeitest, er arbeitet.'],
          table: [{ a: 'ich lerne', b: 'men o‘rganaman' }, { a: 'du lernst', b: 'sen o‘rganasan' }, { a: 'er/sie lernt', b: 'u o‘rganadi' }, { a: 'wir lernen / Sie lernen', b: 'biz / siz o‘rganamiz / o‘rganasiz' }] },
      ],
      cards: [['arbeiten', 'ishlamoq'], ['lernen', 'o‘rganmoq; o‘qimoq'], ['kochen', 'pishirmoq'], ['machen', 'qilmoq'], ['kaufen', 'sotib olmoq'], ['Ich arbeite.', 'Men ishlayman.'], ['Du arbeitest.', 'Sen ishlaysan.'], ['Er arbeitet.', 'U (erkak) ishlaydi.'], ['Wir lernen Deutsch.', 'Biz nemischa o‘rganamiz.'], ['Ich koche Suppe.', 'Men sho‘rva pishiraman.'], ['Was machen Sie?', 'Siz nima qilyapsiz?'], ['Ich lerne Deutsch.', 'Men nemis tilini o‘rganyapman.']],
      sentences: [['Ich lerne Deutsch.', ['Ich', 'lerne', 'Deutsch.'], 'Men nemis tilini o‘rganyapman.'], ['Er arbeitet.', ['Er', 'arbeitet.'], 'U ishlaydi.'], ['Wir lernen Deutsch.', ['Wir', 'lernen', 'Deutsch.'], 'Biz nemischa o‘rganamiz.']],
      dialog: [['A', 'Was machen Sie?', 'Siz nima qilyapsiz?'], ['B', 'Ich lerne Deutsch. Und Sie?', 'Men nemis tilini o‘rganyapman. O‘zingiz-chi?'], ['A', 'Ich arbeite. Wir lernen Deutsch!', 'Men ishlayman. Biz nemischa o‘rganamiz!']],
      writing: [['Nemischa «Men ishlayman» deb yozing', 'Ich arbeite'], ['Nemischa «Biz nemischa o‘rganamiz» deb yozing', 'Wir lernen Deutsch']],
    }),
    mk({
      id: 'de.u6l2', titleUz: 'Mening kunim', canDoUz: 'kun tartibingizni (uyg‘onish, ish, uyga qaytish) soatlar bilan aytib bera olasiz',
      blocks: [
        { title: 'Ajraladigan fe’l: aufstehen', body: ['Ba’zi fe’llar gapda ikkiga bo‘linadi: aufstehen (turmoq) → Ich stehe um sieben Uhr auf. Ya’ni asosiy qism ikkinchi o‘rinda, «auf» gap oxirida. Hozircha tayyor gapni yodlang.'] },
        { title: 'Yo‘nalish: zur Arbeit, nach Hause', body: ['zur Arbeit = ishga; nach Hause = uyga (yo‘l yo‘nalishi). Ish vaqti: «von acht bis fünf» = soat sakkizdan beshgacha. Gapda vaqt odatda fe’ldan keyin keladi.'] },
      ],
      cards: [['aufstehen', 'turmoq (uyqudan)'], ['gehen', 'bormoq; yurmoq'], ['Wann stehen Sie auf?', 'Qachon turasiz?'], ['frühstücken', 'nonushta qilmoq'], ['schlafen', 'uxlamoq'], ['zur Arbeit', 'ishga'], ['nach Hause', 'uyga'], ['Ich stehe um sieben Uhr auf.', 'Men soat yettida turaman.'], ['Ich frühstücke um acht Uhr.', 'Men soat sakkizda nonushta qilaman.'], ['Ich gehe zur Arbeit.', 'Men ishga ketyapman.'], ['Ich arbeite von acht bis fünf.', 'Men soat sakkizdan beshgacha ishlayman.'], ['Ich gehe nach Hause.', 'Men uyga ketyapman.'], ['Ich schlafe um zehn Uhr.', 'Men soat o‘nda uxlayman.']],
      sentences: [['Ich stehe um sieben Uhr auf.', ['Ich', 'stehe', 'um', 'sieben', 'Uhr', 'auf.'], 'Men soat yettida turaman.'], ['Ich gehe zur Arbeit.', ['Ich', 'gehe', 'zur', 'Arbeit.'], 'Men ishga ketyapman.'], ['Ich arbeite von acht bis fünf.', ['Ich', 'arbeite', 'von', 'acht', 'bis', 'fünf.'], 'Men soat sakkizdan beshgacha ishlayman.']],
      dialog: [['A', 'Wann stehen Sie auf?', 'Qachon turasiz?'], ['B', 'Ich stehe um sieben Uhr auf. Ich frühstücke um acht Uhr.', 'Men soat yettida turaman. Soat sakkizda nonushta qilaman.'], ['A', 'Wann gehen Sie zur Arbeit?', 'Qachon ishga ketasiz?'], ['B', 'Ich arbeite von acht bis fünf. Ich gehe nach Hause.', 'Men soat sakkizdan beshgacha ishlayman. Men uyga ketaman.']],
      writing: [['Nemischa «Men soat yettida turaman» deb yozing', 'Ich stehe um sieben Uhr auf'], ['Nemischa «Men uyga ketyapman» deb yozing', 'Ich gehe nach Hause']],
    }),
    mk({
      id: 'de.u6l3', titleUz: 'Bo‘sh vaqt va sevimli mashg‘ulot', canDoUz: 'bo‘sh vaqtingizda nima qilishni yoqtirishingizni ayta olasiz',
      blocks: [
        { title: 'gern = xursandchilik bilan (yoqtiraman)', body: ['«Ich lese gern» = Men o‘qishni yoqtiraman (so‘zma-so‘z: men mamnuniyat bilan o‘qiyman). «gern» ni fe’ldan keyin qo‘ying: Ich koche gern. Ich höre gern Musik.', 'Bo‘sh vaqt = die Freizeit. So‘roq: Was machen Sie in der Freizeit? (Bo‘sh vaqtingizda nima qilasiz?).'],
          table: [{ a: 'Ich lese gern.', b: 'Men o‘qishni yoqtiraman.' }, { a: 'Ich höre gern Musik.', b: 'Men musiqa tinglashni yoqtiraman.' }, { a: 'Ich spiele Fußball.', b: 'Men futbol o‘ynayman.' }] },
      ],
      cards: [['die Freizeit', 'bo‘sh vaqt'], ['die Musik', 'musiqa'], ['der Sport', 'sport'], ['der Fußball', 'futbol'], ['gern', 'xursandchilik bilan; yoqtiradi'], ['Was machen Sie in der Freizeit?', 'Bo‘sh vaqtingizda nima qilasiz?'], ['Ich lese gern.', 'Men o‘qishni yoqtiraman.'], ['Ich koche gern.', 'Men pishirishni yoqtiraman.'], ['Ich höre gern Musik.', 'Men musiqa tinglashni yoqtiraman.'], ['Ich spiele Fußball.', 'Men futbol o‘ynayman.'], ['Ich mache Sport.', 'Men sport bilan shug‘ullanaman.']],
      sentences: [['Ich lese gern.', ['Ich', 'lese', 'gern.'], 'Men o‘qishni yoqtiraman.'], ['Ich höre gern Musik.', ['Ich', 'höre', 'gern', 'Musik.'], 'Men musiqa tinglashni yoqtiraman.'], ['Ich spiele Fußball.', ['Ich', 'spiele', 'Fußball.'], 'Men futbol o‘ynayman.']],
      dialog: [['A', 'Was machen Sie in der Freizeit?', 'Bo‘sh vaqtingizda nima qilasiz?'], ['B', 'Ich spiele Fußball. Und Sie?', 'Men futbol o‘ynayman. O‘zingiz-chi?'], ['A', 'Ich koche gern. Ich höre gern Musik.', 'Men pishirishni yoqtiraman. Musiqa tinglashni yoqtiraman.']],
      writing: [['Nemischa «Men o‘qishni yoqtiraman» deb yozing', 'Ich lese gern'], ['Nemischa «Men futbol o‘ynayman» deb yozing', 'Ich spiele Fußball']],
    }),
  ],
};
