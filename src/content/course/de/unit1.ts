import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT1: LangModule = {
  id: 'de.u1', titleUz: '1-unit: Tanishuv', descUz: 'Ismingizni ayting, qayerdan ekaningizni va qaysi tillarda gapirishingizni tushuntiring.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u1l1', titleUz: 'Ism va ahvol', canDoUz: 'o‘zingizni tanishtira, ismini so‘ray va ahvol so‘ray olasiz',
      blocks: [
        { title: 'Siz yoki sen: «Sie» va «du»', body: ['Nemis tilida «siz» ikki xil: Sie (rasmiy) — notanish odam, katta yoshdagi, ish joyi, idora. du (norasmiy) — do‘st, oila, tengdosh, bolalar. Shubha bo‘lsa — Sie ishlating: bu hech qachon qo‘pol ko‘rinmaydi.', 'Rasmiy «Sie» har doim katta harf bilan yoziladi (gap o‘rtasida ham).'],
          table: [{ a: 'Wie heißen Sie?', b: 'Ismingiz nima? (rasmiy)' }, { a: 'Wie heißt du?', b: 'Isming nima? (norasmiy)' }] },
        { title: 'Ismni aytish: ikki yo‘l', body: ['Ich heiße Anna. = Mening ismim Anna (so‘zma-so‘z: men Anna deb ataman). Mein Name ist Max. = Mening ismim Maks. Ikkalasi ham to‘g‘ri.'] },
      ],
      cards: [['du', 'sen (norasmiy)'], ['Sie', 'siz (rasmiy)'], ['Name', 'ism'], ['Wie heißt du?', 'Isming nima?'], ['Wie heißen Sie?', 'Ismingiz nima? (rasmiy)'], ['Ich heiße Anna.', 'Mening ismim Anna.'], ['Mein Name ist Max.', 'Mening ismim Maks.'], ['Freut mich.', 'Tanishganimdan xursandman.'], ['Wie geht es dir?', 'Ahvoling qanday? (norasmiy)'], ['Wie geht es Ihnen?', 'Ahvolingiz qanday? (rasmiy)'], ['Gut, danke.', 'Yaxshi, rahmat.'], ['Und Sie?', 'O‘zingiz-chi? (rasmiy)']],
      sentences: [['Ich heiße Anna.', ['Ich', 'heiße', 'Anna.'], 'Mening ismim Anna.'], ['Mein Name ist Max.', ['Mein', 'Name', 'ist', 'Max.'], 'Mening ismim Maks.'], ['Gut, danke.', ['Gut,', 'danke.'], 'Yaxshi, rahmat.']],
      dialog: [['A', 'Guten Tag! Wie heißen Sie?', 'Xayrli kun! Ismingiz nima?'], ['B', 'Mein Name ist Max. Und Sie?', 'Mening ismim Maks. O‘zingiz-chi?'], ['A', 'Ich heiße Anna. Freut mich.', 'Mening ismim Anna. Tanishganimdan xursandman.'], ['B', 'Freut mich. Wie geht es Ihnen?', 'Men ham xursandman. Ahvolingiz qanday?'], ['A', 'Gut, danke.', 'Yaxshi, rahmat.']],
      writing: [['Nemischa «Mening ismim Anna» deb yozing', ['Ich heiße Anna', 'Mein Name ist Anna']], ['Nemischa «Ismingiz nima?» (rasmiy) deb yozing', 'Wie heißen Sie']],
    }),
    mk({
      id: 'de.u1l2', titleUz: 'Qayerdansiz? Qayerda yashaysiz?', canDoUz: 'qaysi mamlakat va shahardan ekaningizni va qayerda yashashingizni ayta olasiz',
      blocks: [
        { title: 'Savol so‘zlari: wo va woher', body: ['woher = qayerdan; wo = qayerda. aus = …dan (mamlakat, shahar); in = …da.', 'Fe’lga hozircha tayyor iboralar sifatida qarang: Ich komme (men kelaman), Sie kommen (siz kelasiz); Ich wohne (men yashayman), Sie wohnen (siz yashaysiz). Rasmiy shaklda fe’l oxiri -en, «ich» bilan -e.'],
          table: [{ a: 'Woher kommen Sie?', b: 'Qayerdansiz?' }, { a: 'Ich komme aus Usbekistan.', b: 'Men O‘zbekistondanman.' }, { a: 'Wo wohnen Sie?', b: 'Qayerda yashaysiz?' }, { a: 'Ich wohne in Berlin.', b: 'Men Berlinda yashayman.' }] },
      ],
      cards: [['woher', 'qayerdan'], ['wo', 'qayerda'], ['aus', '…dan'], ['in', '…da, …ga'], ['Usbekistan', 'O‘zbekiston'], ['Deutschland', 'Germaniya'], ['Taschkent', 'Toshkent'], ['Berlin', 'Berlin'], ['Woher kommen Sie?', 'Qayerdansiz? (rasmiy)'], ['Ich komme aus Usbekistan.', 'Men O‘zbekistondanman.'], ['Wo wohnen Sie?', 'Qayerda yashaysiz? (rasmiy)'], ['Ich wohne in Taschkent.', 'Men Toshkentda yashayman.']],
      sentences: [['Ich komme aus Usbekistan.', ['Ich', 'komme', 'aus', 'Usbekistan.'], 'Men O‘zbekistondanman.'], ['Ich wohne in Taschkent.', ['Ich', 'wohne', 'in', 'Taschkent.'], 'Men Toshkentda yashayman.']],
      dialog: [['A', 'Woher kommen Sie?', 'Qayerdansiz?'], ['B', 'Ich komme aus Usbekistan. Und Sie?', 'Men O‘zbekistondanman. O‘zingiz-chi?'], ['A', 'Ich komme aus Deutschland.', 'Men Germaniyadanman.'], ['B', 'Wo wohnen Sie?', 'Qayerda yashaysiz?'], ['A', 'Ich wohne in Berlin.', 'Men Berlinda yashayman.']],
      writing: [['Nemischa «Men O‘zbekistondanman» deb yozing', 'Ich komme aus Usbekistan'], ['Nemischa «Men Toshkentda yashayman» deb yozing', 'Ich wohne in Taschkent']],
    }),
    mk({
      id: 'de.u1l3', titleUz: 'Tillar va tushunmaslik', canDoUz: 'qaysi tillarda gapirishingizni ayta va sekinroq gapirishni so‘ray olasiz',
      blocks: [
        { title: 'Tillar katta harf bilan', body: ['Nemis tilida til nomlari ot hisoblanadi, shuning uchun KATTA harf bilan yoziladi: Deutsch, Usbekisch, Russisch, Englisch.', 'ein bisschen = ozgina. Ich spreche ein bisschen Deutsch = Men ozgina nemischa gapiraman.'] },
        { title: 'Tushunmasangiz — so‘rang', body: ['Bu iboralar eng kerakli: «Noch einmal, bitte» (yana bir marta), «Langsamer, bitte» (sekinroq), «Ich verstehe nicht» (tushunmadim). Ularni gapirishdan uyalmang: nemislar sabr bilan takrorlaydi.'] },
      ],
      cards: [['Deutsch', 'nemis tili; nemischa'], ['Usbekisch', 'o‘zbek tili; o‘zbekcha'], ['Russisch', 'rus tili'], ['Englisch', 'ingliz tili'], ['ein bisschen', 'ozgina'], ['Sprechen Sie Deutsch?', 'Nemischa gapirasizmi?'], ['Ich spreche Usbekisch.', 'Men o‘zbekcha gapiraman.'], ['Ich verstehe.', 'Tushunaman.'], ['Ich verstehe nicht.', 'Tushunmayapman.'], ['Noch einmal, bitte.', 'Yana bir marta, iltimos.'], ['Langsamer, bitte.', 'Sekinroq, iltimos.']],
      sentences: [['Ich spreche Usbekisch.', ['Ich', 'spreche', 'Usbekisch.'], 'Men o‘zbekcha gapiraman.'], ['Ich verstehe nicht.', ['Ich', 'verstehe', 'nicht.'], 'Tushunmayapman.']],
      dialog: [['A', 'Sprechen Sie Deutsch?', 'Nemischa gapirasizmi?'], ['B', 'Ein bisschen. Ich spreche Usbekisch und Russisch.', 'Ozgina. Men o‘zbekcha va ruscha gapiraman.'], ['A', 'Ich verstehe nicht. Noch einmal, bitte.', 'Tushunmadim. Yana bir marta, iltimos.'], ['B', 'Ja. Ich spreche ein bisschen Usbekisch.', 'Ha. Men ozgina o‘zbekcha gapiraman.']],
      writing: [['Nemischa «Men tushunmayapman» deb yozing', 'Ich verstehe nicht'], ['Nemischa «Sekinroq, iltimos» deb yozing', 'Langsamer, bitte']],
    }),
  ],
};
