import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT42: LangModule = {
  id: 'de.u42', titleUz: '41-unit: Nisbiy gaplar (Relativsätze)', descUz: 'der Mann, der …; die Frau, die …; das Haus, in dem …: odam va narsani aniqlab tasvirlash.', level: 'B1',
  lessons: [
    mk({
      id: 'de.u42l1', titleUz: 'der, die, das — «…gan»', canDoUz: 'odamni nisbiy gap bilan aniqlay olasiz: Der Mann, der dort steht …',
      blocks: [{ title: 'Nisbiy olmosh (Nominativ)', body: ['Nisbiy gap «…gan / …yotgan» ma’nosini beradi: Der Mann, der dort steht, ist mein Chef — U yerda turgan odam mening xo‘jayinim.', 'der Mann → der, die Frau → die, das Kind → das, ko‘plik → die. Fe’l gap OXIRIGA o‘tadi: …, der dort steht.'] }],
      cards: [['der Mann, der', '…gan erkak'], ['die Frau, die', '…gan ayol'], ['das Kind, das', '…gan bola'], ['dort', 'u yerda'], ['steht', 'turibdi'], ['Der Mann, der dort steht, ist mein Chef.', 'U yerda turgan odam — xo‘jayinim.'], ['Die Frau, die hier arbeitet, heißt Anna.', 'Bu yerda ishlaydigan ayolning ismi Anna.'], ['Kennst du den Mann?', 'Bu odamni taniysanmi?'], ['neu', 'yangi'], ['die Kollegin', 'hamkasb (ayol)'], ['Sie ist die Kollegin, die neu ist.', 'U yangi kelgan hamkasb.']],
      sentences: [['Der Mann, der dort steht, ist mein Chef.', ['Der', 'Mann,', 'der', 'dort', 'steht,', 'ist', 'mein', 'Chef.'], 'U yerda turgan odam mening xo‘jayinim.'], ['Die Frau, die hier arbeitet, heißt Anna.', ['Die', 'Frau,', 'die', 'hier', 'arbeitet,', 'heißt', 'Anna.'], 'Bu yerda ishlaydigan ayolning ismi Anna.']],
      dialog: [['A', 'Kennst du den Mann?', 'Bu odamni taniysanmi?'], ['B', 'Der Mann, der dort steht? Das ist mein Chef.', 'U yerda turgan odammi? Bu mening xo‘jayinim.'], ['A', 'Und die Frau?', 'Ayol-chi?'], ['B', 'Sie ist die Kollegin, die neu ist.', 'U yangi kelgan hamkasb.']],
      writing: [['Nemischa «Bu odamni taniysanmi» deb yozing', 'Kennst du den Mann'], ['Nemischa «U yangi kelgan hamkasb» deb yozing', 'Sie ist die Kollegin, die neu ist']],
    }),
    mk({
      id: 'de.u42l2', titleUz: 'den, dem — Akkusativ va Dativ', canDoUz: 'nisbiy gapni Akkusativ va Dativ bilan tuza olasiz',
      blocks: [{ title: 'Nisbiy olmosh kelishikda', body: ['Akkusativ (erkak): den — Der Film, den ich gesehen habe, war gut (Men ko‘rgan film yaxshi edi).', 'Dativ: dem (erkak/o‘rta), der (ayol), denen (ko‘plik) — Der Kollege, dem ich helfe … (Men yordam beradigan hamkasb …).'] }],
      cards: [['den', 'kimni/nimani (erkak)'], ['dem', 'kimga (erkak, o‘rta)'], ['der Film', 'film'], ['gesehen', 'ko‘rgan'], ['Der Film, den ich gesehen habe, war gut.', 'Men ko‘rgan film yaxshi edi.'], ['der Kollege', 'hamkasb (erkak)'], ['helfe', 'yordam beraman'], ['Das ist der Kollege, dem ich helfe.', 'Bu men yordam beradigan hamkasb.'], ['das Buch, das ich lese', 'men o‘qiyotgan kitob'], ['spannend', 'qiziqarli'], ['Das Buch, das ich lese, ist spannend.', 'Men o‘qiyotgan kitob qiziqarli.']],
      sentences: [['Der Film, den ich gesehen habe, war gut.', ['Der', 'Film,', 'den', 'ich', 'gesehen', 'habe,', 'war', 'gut.'], 'Men ko‘rgan film yaxshi edi.'], ['Das ist der Kollege, dem ich helfe.', ['Das', 'ist', 'der', 'Kollege,', 'dem', 'ich', 'helfe.'], 'Bu men yordam beradigan hamkasb.']],
      dialog: [['A', 'Wie war der Film?', 'Film qanday edi?'], ['B', 'Der Film, den ich gesehen habe, war gut.', 'Men ko‘rgan film yaxshi edi.'], ['A', 'Und das Buch?', 'Kitob-chi?'], ['B', 'Das Buch, das ich lese, ist spannend.', 'Men o‘qiyotgan kitob qiziqarli.']],
      writing: [['Nemischa «Men ko‘rgan film yaxshi edi» deb yozing', 'Der Film, den ich gesehen habe, war gut'], ['Nemischa «Bu men yordam beradigan hamkasb» deb yozing', 'Das ist der Kollege, dem ich helfe']],
    }),
    mk({
      id: 'de.u42l3', titleUz: 'in dem, mit dem — predlog bilan', canDoUz: 'joy va narsani predlogli nisbiy gap bilan tasvirlay olasiz',
      blocks: [{ title: 'Predlog + nisbiy olmosh', body: ['Das ist die Stadt, in der ich wohne — Bu men yashaydigan shahar.', 'Das ist das Haus, in dem ich arbeite. Der Freund, mit dem ich spreche … Predlog nisbiy olmoshdan OLDIN keladi.'] }],
      cards: [['die Stadt', 'shahar'], ['in der ich wohne', 'men yashaydigan'], ['Das ist die Stadt, in der ich wohne.', 'Bu men yashaydigan shahar.'], ['das Haus', 'uy, bino'], ['in dem ich arbeite', 'men ishlaydigan'], ['Das ist das Haus, in dem ich arbeite.', 'Bu men ishlaydigan bino.'], ['der Freund', 'do‘st'], ['mit dem ich spreche', 'men gaplashayotgan'], ['die Firma', 'firma'], ['groß', 'katta'], ['schön', 'chiroyli']],
      sentences: [['Das ist die Stadt, in der ich wohne.', ['Das', 'ist', 'die', 'Stadt,', 'in', 'der', 'ich', 'wohne.'], 'Bu men yashaydigan shahar.'], ['Das ist das Haus, in dem ich arbeite.', ['Das', 'ist', 'das', 'Haus,', 'in', 'dem', 'ich', 'arbeite.'], 'Bu men ishlaydigan bino.']],
      dialog: [['A', 'Ist das die Firma, in der du arbeitest?', 'Bu sen ishlaydigan firmami?'], ['B', 'Ja, das ist das Haus, in dem ich arbeite.', 'Ha, bu men ishlaydigan bino.'], ['A', 'Es ist groß und schön.', 'U katta va chiroyli.'], ['B', 'Und das ist die Stadt, in der ich wohne.', 'Bu esa men yashaydigan shahar.']],
      writing: [['Nemischa «Bu men yashaydigan shahar» deb yozing', 'Das ist die Stadt, in der ich wohne'], ['Nemischa «Bu men ishlaydigan bino» deb yozing', 'Das ist das Haus, in dem ich arbeite']],
    }),
  ],
};
