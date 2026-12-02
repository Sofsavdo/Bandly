import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT31: LangModule = {
  id: 'de.u31', titleUz: '31-unit: Wo? Wohin? (Wechselpräpositionen)', descUz: 'in, auf, an, unter, über, vor, hinter, neben, zwischen: joy (Wo? — Dativ) va yo‘nalish (Wohin? — Akkusativ).', level: 'A2',
  lessons: [
    mk({
      id: 'de.u31l1', titleUz: 'Wo? — auf dem Tisch', canDoUz: 'narsa qayerda turganini ayta olasiz (Das Buch liegt auf dem Tisch)',
      blocks: [
        { title: '9 ta predlog: Wo? → Dativ', body: ['in, an, auf, über, unter, vor, hinter, neben, zwischen — bu predloglar «Wo?» (qayerda?) savolida Dativ bilan keladi: auf dem Tisch (der Tisch), in der Küche (die Küche), an der Wand (die Wand), im Bad = in dem Bad.', 'Qisqartmalar: in dem → im, an dem → am. Turish fe’llari: stehen (tik turadi), liegen (yotadi), sitzen (o‘tiradi), hängen (osilib turadi).'],
          table: [{ a: 'auf dem Tisch', b: 'stol ustida', c: 'der → dem' }, { a: 'in der Küche', b: 'oshxonada', c: 'die → der' }, { a: 'im Bad', b: 'hammomda', c: 'das → dem (im)' }] },
      ],
      cards: [['hinter', 'orqasida'], ['zwischen', 'orasida'], ['unter', 'tagida'], ['liegen', 'yotmoq'], ['hängen', 'osilib turmoq'], ['der Hund', 'it'], ['die Wand', 'devor'], ['auf dem Tisch', 'stol ustida'], ['in der Küche', 'oshxonada'], ['neben dem Stuhl', 'stul yonida'], ['Das Buch liegt auf dem Tisch.', 'Kitob stol ustida yotibdi.'], ['Die Lampe hängt über dem Tisch.', 'Chiroq stol tepasida osilib turibdi.'], ['Der Hund liegt unter dem Tisch.', 'It stol tagida yotibdi.'], ['Die Tasche steht hinter der Tür.', 'Sumka eshik orqasida turibdi.']],
      sentences: [['Das Buch liegt auf dem Tisch.', ['Das', 'Buch', 'liegt', 'auf', 'dem', 'Tisch.'], 'Kitob stol ustida yotibdi.'], ['Die Tasche steht hinter der Tür.', ['Die', 'Tasche', 'steht', 'hinter', 'der', 'Tür.'], 'Sumka eshik orqasida turibdi.']],
      dialog: [['A', 'Wo ist mein Schlüssel?', 'Mening kalitim qayerda?'], ['B', 'Er liegt auf dem Tisch.', 'U stol ustida yotibdi.'], ['A', 'Und meine Tasche?', 'Sumkam-chi?'], ['B', 'Sie steht hinter der Tür.', 'U eshik orqasida turibdi.']],
      writing: [['Nemischa «Kitob stol ustida yotibdi» deb yozing', 'Das Buch liegt auf dem Tisch'], ['Nemischa «Sumka eshik orqasida turibdi» deb yozing', 'Die Tasche steht hinter der Tür'], ['Nemischa «oshxonada» deb yozing', 'in der Küche']],
    }),
    mk({
      id: 'de.u31l2', titleUz: 'Wohin? — auf den Tisch', canDoUz: 'narsani qayerga qo‘yganingizni ayta olasiz (Ich lege das Buch auf den Tisch)',
      blocks: [
        { title: 'Wohin? → Akkusativ', body: ['Harakat yo‘nalishi («qayerga?») bo‘lsa, shu predloglar Akkusativ bilan keladi: auf den Tisch (der Tisch → den), in die Küche (die → die), ins Büro = in das Büro.', 'Qo‘yish fe’llari: stellen (tik qo‘ymoq), legen (yotqizib qo‘ymoq), setzen (o‘tirg‘izmoq), hängen (osmoq). Ular «Wohin?» ga javob beradi.'],
          table: [{ a: 'auf den Tisch', b: 'stol ustiga', c: 'der → den' }, { a: 'in die Küche', b: 'oshxonaga', c: 'die → die' }, { a: 'ins Büro', b: 'idoraga', c: 'das → ins' }] },
      ],
      cards: [['legen', 'yotqizib qo‘ymoq'], ['Ich lege das Buch auf den Tisch.', 'Men kitobni stol ustiga qo‘yaman.'], ['Ich stelle die Tasche neben den Stuhl.', 'Men sumkani stul yoniga qo‘yaman.'], ['Ich hänge die Jacke an die Wand.', 'Men kurtkani devorga osaman.'], ['Ich gehe ins Büro.', 'Men idoraga ketyapman.'], ['Ich gehe in die Küche.', 'Men oshxonaga ketyapman.'], ['Ich setze mich auf das Sofa.', 'Men divanga o‘tiraman.'], ['auf den Tisch', 'stol ustiga'], ['in die Stadt', 'shaharga']],
      sentences: [['Ich lege das Buch auf den Tisch.', ['Ich', 'lege', 'das', 'Buch', 'auf', 'den', 'Tisch.'], 'Men kitobni stol ustiga qo‘yaman.'], ['Ich gehe in die Küche.', ['Ich', 'gehe', 'in', 'die', 'Küche.'], 'Men oshxonaga ketyapman.']],
      dialog: [['A', 'Wohin legen wir das Buch?', 'Kitobni qayerga qo‘yamiz?'], ['B', 'Wir legen das Buch auf den Tisch.', 'Kitobni stol ustiga qo‘yamiz.'], ['A', 'Und die Jacke?', 'Kurtka-chi?'], ['B', 'Ich hänge die Jacke an die Wand.', 'Kurtkani devorga osaman.']],
      writing: [['Nemischa «Men oshxonaga ketyapman» deb yozing', 'Ich gehe in die Küche'], ['Nemischa «Men kurtkani devorga osaman» deb yozing', 'Ich hänge die Jacke an die Wand'], ['Nemischa «stol ustiga» deb yozing', 'auf den Tisch']],
    }),
    mk({
      id: 'de.u31l3', titleUz: 'Wo oder Wohin? Stehen / stellen', canDoUz: 'Wo? (Dativ) va Wohin? (Akkusativ) farqini ayta olasiz: Die Lampe steht auf dem Tisch — Ich stelle die Lampe auf den Tisch',
      blocks: [
        { title: 'Juft fe’llar', body: ['Qayerda? (Dativ) → stehen, liegen, sitzen, hängen. Qayerga? (Akkusativ) → stellen, legen, setzen, hängen. Savolga qarab tanlaysiz: Wo steht die Lampe? Wohin stellst du die Lampe?', 'Asosiy qoida: o‘zgarmas joy — Dativ; harakat bilan joyga kelish — Akkusativ. Der Tisch → auf dem Tisch (turibdi) / auf den Tisch (qo‘yaman).'],
          table: [{ a: 'Die Lampe steht auf dem Tisch.', b: 'Dativ — joy' }, { a: 'Ich stelle die Lampe auf den Tisch.', b: 'Akkusativ — yo‘nalish' }, { a: 'Ich bin in der Stadt.', b: 'Dativ' }, { a: 'Ich gehe in die Stadt.', b: 'Akkusativ' }] },
      ],
      cards: [['die Katze', 'mushuk'], ['Wo steht die Lampe?', 'Chiroq qayerda turibdi?'], ['Wohin stellst du die Lampe?', 'Chiroqni qayerga qo‘yasan?'], ['Die Katze sitzt auf dem Stuhl.', 'Mushuk stulda o‘tiribdi.'], ['Ich setze die Katze auf den Stuhl.', 'Men mushukni stulga o‘tirg‘izaman.'], ['Die Jacke hängt an der Tür.', 'Kurtka eshikda osilib turibdi.'], ['Ich bin in der Stadt.', 'Men shaharda.'], ['Ich gehe in die Stadt.', 'Men shaharga ketyapman.']],
      sentences: [['Die Katze sitzt auf dem Stuhl.', ['Die', 'Katze', 'sitzt', 'auf', 'dem', 'Stuhl.'], 'Mushuk stulda o‘tiribdi.'], ['Ich gehe in die Stadt.', ['Ich', 'gehe', 'in', 'die', 'Stadt.'], 'Men shaharga ketyapman.']],
      dialog: [['A', 'Wo bist du?', 'Qayerdasan?'], ['B', 'Ich bin in der Stadt.', 'Men shaharda.'], ['A', 'Wohin gehen wir?', 'Qayerga boramiz?'], ['B', 'Wir gehen in die Küche.', 'Oshxonaga boramiz.']],
      writing: [['Nemischa «Men shaharda» deb yozing', 'Ich bin in der Stadt'], ['Nemischa «Men shaharga ketyapman» deb yozing', 'Ich gehe in die Stadt'], ['Nemischa «Mushuk stulda o‘tiribdi» deb yozing', 'Die Katze sitzt auf dem Stuhl']],
    }),
  ],
};
