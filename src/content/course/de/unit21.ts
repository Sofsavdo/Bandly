import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT21: LangModule = {
  id: 'de.u21', titleUz: '21-unit: Akkusativ', descUz: 'Fe’l ob’ekti: den, einen, meinen, olmoshlar (mich, dich, ihn …) va Akkusativ bilan kelgan predloglar.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u21l1', titleUz: 'Akkusativ: der → den', canDoUz: 'fe’lning to‘g‘ridan-to‘g‘ri ob’ektini to‘g‘ri artikl bilan ayta olasiz (Ich sehe den Bus)',
      blocks: [
        { title: 'Nominativ va Akkusativ', body: ['Gapda kim/nima ish qiladi — Nominativ (Der Bus ist da). Ish kimga/nimaga qaratilgan (fe’lning to‘g‘ridan-to‘g‘ri ob’ekti) — Akkusativ: Ich sehe den Bus.', 'Faqat erkak jins (der) o‘zgaradi: der → den, ein → einen, mein → meinen, kein → keinen. die, das va ko‘plik o‘zgarmaydi: Ich sehe die Frau. Ich sehe das Kind. Ich sehe die Kinder. Buni «haben» bilan oldin ko‘rgansiz (einen Bruder).'],
          table: [{ a: 'der Bus → den Bus', b: 'Ich sehe den Bus.' }, { a: 'ein Tisch → einen Tisch', b: 'Ich kaufe einen Tisch.' }, { a: 'mein Bruder → meinen Bruder', b: 'Ich besuche meinen Bruder.' }, { a: 'die Frau (o‘zgarmaydi)', b: 'Ich sehe die Frau.' }] },
      ],
      cards: [['Ich sehe den Mann.', 'Men erkakni ko‘ryapman.'], ['meinen', 'mening (der-ot, Akkusativ)'], ['sehen', 'ko‘rmoq'], ['kaufen', 'sotib olmoq'], ['Ich sehe den Bus.', 'Men avtobusni ko‘ryapman.'], ['Ich kaufe einen Tisch.', 'Men stol sotib olaman.'], ['Ich brauche den Schlüssel.', 'Menga kalit kerak.'], ['Ich suche den Bahnhof.', 'Men vokzalni qidiryapman.'], ['Ich nehme den Zug.', 'Men poyezdga o‘tiraman.'], ['Ich besuche meinen Bruder.', 'Men akamni (ukamni) ziyorat qilaman.'], ['Ich sehe die Frau.', 'Men ayolni ko‘ryapman.'], ['Ich sehe das Kind.', 'Men bolani ko‘ryapman.']],
      sentences: [['Ich sehe den Bus.', ['Ich', 'sehe', 'den', 'Bus.'], 'Men avtobusni ko‘ryapman.'], ['Ich kaufe einen Tisch.', ['Ich', 'kaufe', 'einen', 'Tisch.'], 'Men stol sotib olaman.'], ['Ich besuche meinen Bruder.', ['Ich', 'besuche', 'meinen', 'Bruder.'], 'Men akamni ziyorat qilaman.']],
      dialog: [['A', 'Was suchen Sie?', 'Nima qidiryapsiz?'], ['B', 'Ich suche den Bahnhof. Ich nehme den Zug.', 'Men vokzalni qidiryapman. Poyezdga o‘tiraman.'], ['A', 'Ich sehe den Bus. Dort ist der Bahnhof.', 'Men avtobusni ko‘ryapman. U yerda vokzal.'], ['B', 'Danke!', 'Rahmat!']],
      writing: [['Nemischa «Men avtobusni ko‘ryapman» deb yozing', 'Ich sehe den Bus'], ['Nemischa «Men stol sotib olaman» deb yozing', 'Ich kaufe einen Tisch']],
    }),
    mk({
      id: 'de.u21l2', titleUz: 'Akkusativ olmoshlari: mich, dich, ihn …', canDoUz: 'odamlarga qaratilgan gaplarda olmoshni (meni, seni, uni) to‘g‘ri qo‘llay olasiz',
      blocks: [
        { title: 'Olmosh Akkusativ’da', body: ['ich → mich, du → dich, er → ihn, sie → sie, es → es, wir → uns, ihr → euch, sie/Sie → sie/Sie. Masalan: Ich kenne ihn (men uni taniyman). Er besucht uns (u bizni ziyorat qiladi). Kannst du mich hören? (Meni eshita olasanmi?).', 'Diqqat: «ihn» faqat erkak (der-ot yoki erkak shaxs) uchun: Wo ist der Bus? Ich sehe ihn.'],
          table: [{ a: 'ich → mich', b: 'meni' }, { a: 'du → dich', b: 'seni' }, { a: 'er → ihn', b: 'uni (erkak)' }, { a: 'wir → uns', b: 'bizni' }] },
      ],
      cards: [['mich', 'meni'], ['dich', 'seni'], ['ihn', 'uni (erkak)'], ['uns', 'bizni'], ['Ich kenne Anna.', 'Men Annani taniyman.'], ['hören', 'eshitmoq'], ['Ich kenne ihn.', 'Men uni taniyman.'], ['Ich kenne dich.', 'Men seni taniyman.'], ['Er besucht uns.', 'U bizni ziyorat qiladi.'], ['Kannst du mich hören?', 'Meni eshita olasanmi?'], ['Ich rufe dich später an.', 'Men senga keyinroq qo‘ng‘iroq qilaman.'], ['Wo ist der Bus? Ich sehe ihn.', 'Avtobus qayerda? Men uni ko‘ryapman.']],
      sentences: [['Ich kenne dich.', ['Ich', 'kenne', 'dich.'], 'Men seni taniyman.'], ['Er besucht uns.', ['Er', 'besucht', 'uns.'], 'U bizni ziyorat qiladi.'], ['Kannst du mich hören?', ['Kannst', 'du', 'mich', 'hören?'], 'Meni eshita olasanmi?']],
      dialog: [['A', 'Hallo Max! Kannst du mich hören?', 'Salom Maks! Meni eshita olasanmi?'], ['B', 'Ja, ich kann dich hören. Ich rufe dich später an.', 'Ha, seni eshitaman. Senga keyinroq qo‘ng‘iroq qilaman.'], ['A', 'Gut. Er besucht uns morgen.', 'Yaxshi. U ertaga bizni ziyorat qiladi.'], ['B', 'Ich kenne ihn.', 'Men uni taniyman.']],
      writing: [['Nemischa «Men seni taniyman» deb yozing', 'Ich kenne dich'], ['Nemischa «Meni eshita olasanmi?» deb yozing', 'Kannst du mich hören']],
    }),
    mk({
      id: 'de.u21l3', titleUz: 'für, ohne, gegen: Akkusativ predloglari', canDoUz: 'für, ohne, gegen predloglarini to‘g‘ri qo‘llab, «uchun, -siz, qarshi» ayta olasiz',
      blocks: [
        { title: 'Doim Akkusativ talab qiladigan predloglar', body: ['für (uchun), ohne (…siz), gegen (…ga qarshi; …ga taxminan), durch (…orqali), um (atrofida; soat…da). Ulardan keyin otning artikli Akkusativ bo‘ladi: für den Bruder (akam uchun), ohne den Schlüssel, für das Kind (o‘zgarmaydi).', 'Olmosh bilan: für mich (men uchun), für dich, für ihn, für Sie. «Das ist für Sie» = Bu siz uchun.'],
          table: [{ a: 'für den Bruder', b: 'akam uchun' }, { a: 'ohne Zucker', b: 'shakarsiz' }, { a: 'Das ist für Sie.', b: 'Bu siz uchun.' }, { a: 'Kaffee ohne Milch', b: 'sutsiz kofe' }] },
      ],
      cards: [['für', 'uchun'], ['ohne', '…siz'], ['der Zucker', 'shakar'], ['das Geschenk', 'sovg‘a'], ['Das ist für Sie.', 'Bu siz uchun.'], ['Das ist für mich.', 'Bu men uchun.'], ['Kaffee ohne Zucker', 'shakarsiz kofe'], ['Kaffee ohne Milch', 'sutsiz kofe'], ['Ich kaufe ein Geschenk für meine Mutter.', 'Men onam uchun sovg‘a sotib olaman.'], ['Ich kaufe das Geschenk für den Bruder.', 'Men sovg‘ani akam uchun sotib olaman.'], ['auch', 'ham; shuningdek']],
      sentences: [['Das ist für Sie.', ['Das', 'ist', 'für', 'Sie.'], 'Bu siz uchun.'], ['Ich möchte Kaffee ohne Zucker.', ['Ich', 'möchte', 'Kaffee', 'ohne', 'Zucker.'], 'Menga shakarsiz kofe kerak.'], ['Ich kaufe ein Geschenk für meine Mutter.', ['Ich', 'kaufe', 'ein', 'Geschenk', 'für', 'meine', 'Mutter.'], 'Men onam uchun sovg‘a sotib olaman.']],
      dialog: [['A', 'Was möchten Sie?', 'Nima buyurasiz?'], ['B', 'Ich möchte Kaffee ohne Zucker, bitte.', 'Menga shakarsiz kofe, iltimos.'], ['A', 'Bitte schön. Das ist für Sie.', 'Marhamat. Bu siz uchun.'], ['B', 'Danke! Ich kaufe auch ein Geschenk für meine Mutter.', 'Rahmat! Men onam uchun ham sovg‘a sotib olaman.']],
      writing: [['Nemischa «Bu siz uchun» deb yozing', 'Das ist für Sie'], ['Nemischa «Menga shakarsiz kofe kerak» deb yozing', 'Ich möchte Kaffee ohne Zucker']],
    }),
  ],
};
