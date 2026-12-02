import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT9: LangModule = {
  id: 'de.u9', titleUz: '9-unit: Kasb va ish', descUz: 'Kasbingizni aytish, ish joyi, ish qidirish va suhbatda o‘zingizni tanishtirish.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u9l1', titleUz: 'Kasblar', canDoUz: 'kasbingizni aytib bera va boshqalarning kasbini so‘ray olasiz',
      blocks: [
        { title: 'Kasbda artikl yo‘q', body: ['Kasbni aytganda artikl ishlatilmaydi: Ich bin Arzt (men shifokorman), Ich bin Fahrer (men haydovchiman). O‘zbek tilidagidek «bir» demaymiz.', 'Ayol kasblari -in bilan: der Lehrer → die Lehrerin; der Arzt → die Ärztin. Ayol kishi «Ich bin Lehrerin» deydi.', 'Savol: Was sind Sie von Beruf? (Kasbingiz nima?).'],
          table: [{ a: 'der Arzt / die Ärztin', b: 'shifokor' }, { a: 'der Lehrer / die Lehrerin', b: 'o‘qituvchi' }, { a: 'die Pflegekraft', b: 'hamshira/hamshira yordamchisi (erkak ham, ayol ham)' }] },
      ],
      cards: [['der Arzt', 'shifokor (erkak)'], ['die Ärztin', 'shifokor (ayol)'], ['der Lehrer', 'o‘qituvchi (erkak)'], ['die Lehrerin', 'o‘qituvchi (ayol)'], ['der Fahrer', 'haydovchi'], ['der Verkäufer', 'sotuvchi'], ['der Koch', 'oshpaz'], ['der Bauarbeiter', 'qurilish ishchisi'], ['die Pflegekraft', 'hamshira; parvarish xodimi'], ['der Beruf', 'kasb'], ['Was sind Sie von Beruf?', 'Kasbingiz nima?'], ['Ich bin Arzt.', 'Men shifokorman.'], ['Ich bin Lehrerin.', 'Men o‘qituvchiman (ayol).'], ['Ich bin Fahrer.', 'Men haydovchiman.']],
      sentences: [['Ich bin Arzt.', ['Ich', 'bin', 'Arzt.'], 'Men shifokorman.'], ['Ich bin Lehrerin.', ['Ich', 'bin', 'Lehrerin.'], 'Men o‘qituvchiman.'], ['Ich bin Fahrer.', ['Ich', 'bin', 'Fahrer.'], 'Men haydovchiman.']],
      dialog: [['A', 'Was sind Sie von Beruf?', 'Kasbingiz nima?'], ['B', 'Ich bin Fahrer. Und Sie?', 'Men haydovchiman. O‘zingiz-chi?'], ['A', 'Ich bin Lehrerin.', 'Men o‘qituvchiman.'], ['B', 'Freut mich.', 'Tanishganimdan xursandman.']],
      writing: [['Nemischa «Men shifokorman» deb yozing', 'Ich bin Arzt'], ['Nemischa «Kasbingiz nima?» deb yozing', 'Was sind Sie von Beruf']],
    }),
    mk({
      id: 'de.u9l2', titleUz: 'Ish joyi', canDoUz: 'qayerda ishlayotganingizni ayta va ish qidirayotganingizni tushuntira olasiz',
      blocks: [
        { title: 'Qayerda ishlaysiz?', body: ['Wo arbeiten Sie? Javob: Ich arbeite im Krankenhaus (kasalxonada), in einem Restaurant (restoranda), bei einer Firma (kompaniyada). Oldko‘shimchalar (im, in einem, bei einer) hozircha tayyor ibora sifatida yodlang.', 'Ish qidirish: Ich suche Arbeit. Ishsiz: Ich habe keine Arbeit. Ish bor: Ich habe Arbeit.'] },
      ],
      cards: [['die Arbeit', 'ish; mehnat'], ['die Firma', 'kompaniya'], ['das Restaurant', 'restoran'], ['der Chef', 'xo‘jayin; boshliq'], ['der Kollege', 'hamkasb'], ['Wo arbeiten Sie?', 'Qayerda ishlaysiz?'], ['Ich arbeite im Krankenhaus.', 'Men kasalxonada ishlayman.'], ['Ich arbeite in einem Restaurant.', 'Men restoranda ishlayman.'], ['Ich arbeite bei einer Firma.', 'Men kompaniyada ishlayman.'], ['Ich suche Arbeit.', 'Men ish qidiryapman.'], ['Ich habe Arbeit.', 'Menda ish bor.'], ['Ich habe keine Arbeit.', 'Mening ishim yo‘q.']],
      sentences: [['Ich suche Arbeit.', ['Ich', 'suche', 'Arbeit.'], 'Men ish qidiryapman.'], ['Ich arbeite im Krankenhaus.', ['Ich', 'arbeite', 'im', 'Krankenhaus.'], 'Men kasalxonada ishlayman.'], ['Ich habe keine Arbeit.', ['Ich', 'habe', 'keine', 'Arbeit.'], 'Mening ishim yo‘q.']],
      dialog: [['A', 'Wo arbeiten Sie?', 'Qayerda ishlaysiz?'], ['B', 'Ich arbeite in einem Restaurant. Und Sie?', 'Men restoranda ishlayman. O‘zingiz-chi?'], ['A', 'Ich habe keine Arbeit. Ich suche Arbeit.', 'Mening ishim yo‘q. Men ish qidiryapman.'], ['B', 'Mein Chef hat Arbeit.', 'Mening xo‘jayinimda ish bor.']],
      writing: [['Nemischa «Men ish qidiryapman» deb yozing', 'Ich suche Arbeit'], ['Nemischa «Qayerda ishlaysiz?» deb yozing', 'Wo arbeiten Sie']],
    }),
    mk({
      id: 'de.u9l3', titleUz: 'Ish suhbati: Ich kann …', canDoUz: 'ish suhbatida nimalarni qila olishingizni va tajribangizni ayta olasiz',
      blocks: [
        { title: 'Ich kann … = men … qila olaman', body: ['«können» (qila olmoq) dan keyin ikkinchi fe’l gap OXIRIDA infinitivda turadi: Ich kann kochen. Ich kann Auto fahren. Ich kann gut Deutsch sprechen.', 'Tajriba: die Erfahrung. «Ich habe Erfahrung» = Menda tajriba bor. Ish suhbatida: «Ich möchte als Pflegekraft arbeiten» (Men hamshira yordamchisi bo‘lib ishlashni xohlayman). «als» = …sifatida.'],
          table: [{ a: 'Ich kann kochen.', b: 'Men pishira olaman.' }, { a: 'Ich kann Auto fahren.', b: 'Men mashina haydayman.' }, { a: 'Ich habe Erfahrung.', b: 'Menda tajriba bor.' }] },
      ],
      cards: [['die Erfahrung', 'tajriba'], ['der Lebenslauf', 'rezyume (CV)'], ['Haben Sie Erfahrung?', 'Tajribangiz bormi?'], ['Ich habe Erfahrung.', 'Menda tajriba bor.'], ['Ich kann kochen.', 'Men pishira olaman.'], ['Ich kann Auto fahren.', 'Men mashina haydayman.'], ['Ich kann gut Deutsch sprechen.', 'Men yaxshi nemischa gapira olaman.'], ['Ich möchte als Pflegekraft arbeiten.', 'Men hamshira yordamchisi bo‘lib ishlashni xohlayman.'], ['Ich kann am Montag anfangen.', 'Men dushanba kuni boshlay olaman.']],
      sentences: [['Ich kann kochen.', ['Ich', 'kann', 'kochen.'], 'Men pishira olaman.'], ['Ich kann Auto fahren.', ['Ich', 'kann', 'Auto', 'fahren.'], 'Men mashina haydayman.'], ['Ich habe Erfahrung.', ['Ich', 'habe', 'Erfahrung.'], 'Menda tajriba bor.']],
      dialog: [['A', 'Guten Tag! Haben Sie Erfahrung?', 'Xayrli kun! Tajribangiz bormi?'], ['B', 'Ja, ich habe Erfahrung. Ich kann kochen.', 'Ha, tajribam bor. Men pishira olaman.'], ['A', 'Sprechen Sie Deutsch?', 'Nemischa gapirasizmi?'], ['B', 'Ich kann gut Deutsch sprechen. Ich kann am Montag anfangen.', 'Men yaxshi nemischa gapira olaman. Dushanba kuni boshlay olaman.']],
      writing: [['Nemischa «Menda tajriba bor» deb yozing', 'Ich habe Erfahrung'], ['Nemischa «Men pishira olaman» deb yozing', 'Ich kann kochen']],
    }),
  ],
};
