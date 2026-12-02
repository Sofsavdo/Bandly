import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT27: LangModule = {
  id: 'de.u27', titleUz: '27-unit: Kelajak, rejalar va takrorlanish', descUz: 'werden bilan kelasi zamon, orzu va maqsad, «qanchalik tez-tez» so‘zlari.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u27l1', titleUz: 'Kelasi zamon: werden', canDoUz: 'kelajak rejalaringizni «werden» bilan va vaqt so‘zlari bilan ayta olasiz',
      blocks: [
        { title: 'werden + infinitiv gap oxirida', body: ['Kelasi zamon: werden (o‘zgaradi) + infinitiv (gap OXIRIDA): ich werde, du wirst, er wird, wir werden, Sie werden. Ich werde nach Deutschland fahren (men Germaniyaga boraman). Nutqda ko‘pincha hozirgi zamon + vaqt so‘zi yetarli: Ich fahre nächstes Jahr nach Deutschland.', 'Vaqt so‘zlari: nächste Woche (kelasi hafta), nächstes Jahr (kelasi yil), bald (tez orada), später (keyinroq), in zwei Wochen (ikki haftadan keyin).'],
          table: [{ a: 'ich werde / du wirst / er wird', b: 'men/sen/u … boraman/borasan/boradi' }, { a: 'Ich werde Deutsch lernen.', b: 'Men nemis tilini o‘rganaman.' }, { a: 'nächstes Jahr', b: 'kelasi yil' }] },
      ],
      cards: [['werden', 'bo‘lmoq (kelasi zamon yordamchisi)'], ['bald', 'tez orada'], ['nächste Woche', 'kelasi hafta'], ['Nächstes Jahr bin ich in Berlin.', 'Kelasi yil Berlinda bo‘laman.'], ['Ich werde nach Deutschland fahren.', 'Men Germaniyaga boraman.'], ['Ich werde Deutsch lernen.', 'Men nemis tilini o‘rganaman.'], ['Er wird morgen kommen.', 'U ertaga keladi.'], ['Wir werden bald ankommen.', 'Biz tez orada yetib boramiz.'], ['Nächstes Jahr fahre ich nach Berlin.', 'Kelasi yil Berlinga boraman.'], ['In zwei Wochen beginnt der Kurs.', 'Ikki haftadan keyin kurs boshlanadi.']],
      sentences: [['Ich werde nach Deutschland fahren.', ['Ich', 'werde', 'nach', 'Deutschland', 'fahren.'], 'Men Germaniyaga boraman.'], ['Er wird morgen kommen.', ['Er', 'wird', 'morgen', 'kommen.'], 'U ertaga keladi.'], ['Wir werden bald ankommen.', ['Wir', 'werden', 'bald', 'ankommen.'], 'Biz tez orada yetib boramiz.']],
      dialog: [['A', 'Was werden Sie nächstes Jahr machen?', 'Kelasi yil nima qilasiz?'], ['B', 'Ich werde nach Deutschland fahren. Ich werde Deutsch lernen.', 'Men Germaniyaga boraman. Nemis tilini o‘rganaman.'], ['A', 'Wann werden Sie ankommen?', 'Qachon yetib borasiz?'], ['B', 'Ich werde bald ankommen. In zwei Wochen beginnt der Kurs.', 'Tez orada yetib boraman. Ikki haftadan keyin kurs boshlanadi.']],
      writing: [['Nemischa «Men Germaniyaga boraman» deb yozing', 'Ich werde nach Deutschland fahren'], ['Nemischa «U ertaga keladi» deb yozing', 'Er wird morgen kommen']],
    }),
    mk({
      id: 'de.u27l2', titleUz: 'Maqsad va orzu: Ich möchte … werden', canDoUz: 'kasb maqsadingiz va orzularingiz haqida gapira olasiz',
      blocks: [
        { title: 'werden = ham «bo‘lmoq (kasbiga)»', body: ['«werden» mustaqil fe’l sifatida «…ga aylanmoq, …bo‘lmoq» degani: Ich möchte Pflegekraft werden (men hamshira yordamchisi bo‘lmoqchiman). Er will Arzt werden. Kasbda artikl yo‘q.', 'Maqsad: «Mein Ziel ist …» (maqsadim …): Mein Ziel ist die Ausbildung. Orzu: «Ich träume von …».'],
          table: [{ a: 'Ich möchte Pflegekraft werden.', b: 'Men hamshira yordamchisi bo‘lmoqchiman.' }, { a: 'Er will Arzt werden.', b: 'U shifokor bo‘lmoqchi.' }, { a: 'Mein Ziel ist die Ausbildung.', b: 'Maqsadim — ta’lim (Ausbildung).' }] },
      ],
      cards: [['das Ziel', 'maqsad'], ['die Ausbildung', 'kasbiy ta’lim (Ausbildung)'], ['Ich möchte Pflegekraft werden.', 'Men hamshira yordamchisi bo‘lmoqchiman.'], ['Er will Arzt werden.', 'U shifokor bo‘lmoqchi.'], ['Sie will Lehrerin werden.', 'U (ayol) o‘qituvchi bo‘lmoqchi.'], ['Mein Ziel ist die Ausbildung.', 'Maqsadim — kasbiy ta’lim.'], ['Ich möchte eine Ausbildung machen.', 'Men kasbiy ta’lim olmoqchiman.'], ['Was möchten Sie werden?', 'Kim bo‘lmoqchisiz?']],
      sentences: [['Ich möchte Pflegekraft werden.', ['Ich', 'möchte', 'Pflegekraft', 'werden.'], 'Men hamshira yordamchisi bo‘lmoqchiman.'], ['Mein Ziel ist die Ausbildung.', ['Mein', 'Ziel', 'ist', 'die', 'Ausbildung.'], 'Maqsadim — kasbiy ta’lim.'], ['Was möchten Sie werden?', ['Was', 'möchten', 'Sie', 'werden?'], 'Kim bo‘lmoqchisiz?']],
      dialog: [['A', 'Was möchten Sie werden?', 'Kim bo‘lmoqchisiz?'], ['B', 'Ich möchte Pflegekraft werden. Mein Ziel ist die Ausbildung.', 'Men hamshira yordamchisi bo‘lmoqchiman. Maqsadim — kasbiy ta’lim.'], ['A', 'Möchten Sie eine Ausbildung machen?', 'Kasbiy ta’lim olmoqchimisiz?'], ['B', 'Ja, ich möchte eine Ausbildung machen.', 'Ha, kasbiy ta’lim olmoqchiman.']],
      writing: [['Nemischa «Men hamshira yordamchisi bo‘lmoqchiman» deb yozing', 'Ich möchte Pflegekraft werden'], ['Nemischa «Maqsadim — kasbiy ta’lim» deb yozing', 'Mein Ziel ist die Ausbildung']],
    }),
    mk({
      id: 'de.u27l3', titleUz: 'Wie oft? — immer, oft, manchmal, nie', canDoUz: 'biror ishni qanchalik tez-tez qilishingizni ayta olasiz',
      blocks: [
        { title: 'Takrorlanish so‘zlari', body: ['immer (doim), oft (tez-tez), manchmal (ba’zan), selten (kamdan-kam), nie (hech qachon). Ular odatda fe’ldan keyin: Ich arbeite immer am Montag. Ich koche manchmal. Ich trinke nie Kaffee.', 'Savol: «Wie oft …?» (qanchalik tez-tez?). Kunlik: jeden Tag (har kuni), jede Woche (har hafta).'],
          table: [{ a: 'immer', b: 'doim' }, { a: 'oft', b: 'tez-tez' }, { a: 'manchmal', b: 'ba’zan' }, { a: 'nie', b: 'hech qachon' }] },
      ],
      cards: [['immer', 'doim'], ['oft', 'tez-tez'], ['manchmal', 'ba’zan'], ['selten', 'kamdan-kam'], ['Ich trinke nie Tee.', 'Men hech qachon choy ichmayman.'], ['jeden Tag', 'har kuni'], ['Wie oft?', 'Qanchalik tez-tez?'], ['Ich arbeite jeden Tag.', 'Men har kuni ishlayman.'], ['Ich koche oft.', 'Men tez-tez ovqat pishiraman.'], ['Ich trinke nie Kaffee.', 'Men hech qachon kofe ichmayman.'], ['Wie oft lernen Sie Deutsch?', 'Qanchalik tez-tez nemis tilini o‘rganasiz?']],
      sentences: [['Ich arbeite jeden Tag.', ['Ich', 'arbeite', 'jeden', 'Tag.'], 'Men har kuni ishlayman.'], ['Ich koche oft.', ['Ich', 'koche', 'oft.'], 'Men tez-tez ovqat pishiraman.'], ['Ich trinke nie Kaffee.', ['Ich', 'trinke', 'nie', 'Kaffee.'], 'Men hech qachon kofe ichmayman.']],
      dialog: [['A', 'Wie oft lernen Sie Deutsch?', 'Qanchalik tez-tez nemis tilini o‘rganasiz?'], ['B', 'Ich lerne jeden Tag Deutsch. Ich arbeite immer am Montag.', 'Men har kuni nemis tilini o‘rganaman. Dushanba kuni doim ishlayman.'], ['A', 'Kochen Sie oft?', 'Tez-tez ovqat pishirasizmi?'], ['B', 'Ich koche manchmal. Ich trinke nie Kaffee.', 'Ba’zan ovqat pishiraman. Hech qachon kofe ichmayman.']],
      writing: [['Nemischa «Men har kuni ishlayman» deb yozing', 'Ich arbeite jeden Tag'], ['Nemischa «Qanchalik tez-tez?» deb yozing', 'Wie oft']],
    }),
  ],
};
