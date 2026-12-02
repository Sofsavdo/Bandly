import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT25: LangModule = {
  id: 'ru.u25', titleUz: '26-unit: Sifatlar: новый дом, новая машина', descUz: 'Sifat otga moslashadi: jins va ko‘plik, «в новом доме» (qayerda?), «новую машину» (nimani?).', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u25l1', titleUz: 'Новый, новая, новое, новые', canDoUz: 'sifatni ot jinsiga moslab ayta olasiz: новый дом, новая машина, новое окно, новые друзья',
      blocks: [
        { title: 'Sifat oxiri otga qarab o‘zgaradi', body: ['он: но́вый дом, ста́рый дом. она́: но́вая маши́на, ста́рая маши́на. оно́: но́вое окно́. Ko‘plik: но́вые дома́, но́вые друзья́.', 'Qoida: г, к, х, ж, ш, ч, щ dan keyin «ы» emas, «и» yoziladi: хоро́ший, хоро́шая, хоро́шее, хоро́шие. Urg‘uli -ой: плохо́й, плоха́я, плохо́е, плохи́е.'],
          table: [{ a: 'но́вый дом', b: 'yangi uy', c: 'он' }, { a: 'но́вая маши́на', b: 'yangi mashina', c: 'она́' }, { a: 'но́вое окно́', b: 'yangi deraza', c: 'оно́' }, { a: 'но́вые друзья́', b: 'yangi do‘stlar', c: 'ko‘plik' }] },
      ],
      cards: [["но'вый", 'yangi (он)'], ["ста'рый", 'eski, qari (он)'], ["хоро'ший", 'yaxshi (он)'], ["плохо'й", 'yomon (он)'], ["чи'стый", 'toza (он)'], ["друзья'", 'do‘stlar'], ["но'вый дом", 'yangi uy'], ["но'вая маши'на", 'yangi mashina'], ["но'вое окно'", 'yangi deraza'], ["но'вые друзья'", 'yangi do‘stlar'], ["хоро'шая рабо'та", 'yaxshi ish'], ["ста'рая кварти'ра", 'eski kvartira']],
      sentences: [["У меня' но'вая маши'на.", ['У', "меня'", "но'вая", "маши'на."], 'Mening yangi mashinam bor.'], ["Э'то хоро'шая рабо'та.", ["Э'то", "хоро'шая", "рабо'та."], 'Bu yaxshi ish.']],
      dialog: [['A', "У вас но'вая кварти'ра?", 'Sizning yangi kvartirangiz bormi?'], ['B', "Нет, кварти'ра ста'рая. Но дом большо'й и чи'стый.", 'Yo‘q, kvartira eski. Lekin uy katta va toza.'], ['A', "А рабо'та?", 'Ish-chi?'], ['B', "Рабо'та хоро'шая!", 'Ish yaxshi!']],
      writing: [['Ruscha «yangi mashina» deb yozing', "но'вая маши'на"], ['Ruscha «Bu yaxshi ish» deb yozing', "Э'то хоро'шая рабо'та"], ['Ruscha «yangi do‘stlar» deb yozing', "но'вые друзья'"]],
    }),
    mk({
      id: 'ru.u25l2', titleUz: 'В новом доме, на новой работе', canDoUz: 'sifat bilan «qayerda?» savoliga javob bera olasiz: в новом доме, в старой квартире, на новой работе',
      blocks: [
        { title: 'Qayerda? — sifat oxiri o‘zgaradi', body: ['«в» va «на» dan keyin sifat ham o‘zgaradi: он/оно́ → -ом (в но́вом до́ме), она́ → -ой (в но́вой кварти́ре, на но́вой рабо́те), ko‘plik → -ых (в но́вых дома́х).', 'Ot ham -е ga o‘tadi: дом → в до́ме, кварти́ра → в кварти́ре, рабо́та → на рабо́те.'],
          table: [{ a: 'в но́вом до́ме', b: 'yangi uyda', c: 'он' }, { a: 'в ста́рой кварти́ре', b: 'eski kvartirada', c: 'она́' }, { a: 'на но́вой рабо́те', b: 'yangi ishda', c: 'она́' }] },
      ],
      cards: [["в но'вом до'ме", 'yangi uyda'], ["в ста'рой кварти'ре", 'eski kvartirada'], ["на но'вой рабо'те", 'yangi ishda'], ["в большо'м го'роде", 'katta shaharda'], ["в хоро'шем ме'сте", 'yaxshi joyda'], ["в ма'леньком магази'не", 'kichkina do‘konda'], ["в чи'стой ко'мнате", 'toza xonada'], ["Я живу' в но'вом до'ме.", 'Men yangi uyda yashayman.'], ["Она' рабо'тает в большо'м магази'не.", 'U (ayol) katta do‘konda ishlaydi.'], ["Мы жи'вём в ста'рой кварти'ре.", 'Biz eski kvartirada yashaymiz.']],
      sentences: [["Я живу' в но'вом до'ме.", ['Я', "живу'", 'в', "но'вом", "до'ме."], 'Men yangi uyda yashayman.'], ["Она' рабо'тает в большо'м магази'не.", ['Она\'', "рабо'тает", 'в', "большо'м", "магази'не."], 'U (ayol) katta do‘konda ishlaydi.']],
      dialog: [['A', "Где вы живёте?", 'Siz qayerda yashaysiz?'], ['B', "Я живу' в большо'м го'роде, в но'вом до'ме.", 'Men katta shaharda, yangi uyda yashayman.'], ['A', "А где вы рабо'таете?", 'Qayerda ishlaysiz?'], ['B', "На но'вой рабо'те, в ма'леньком магази'не.", 'Yangi ishda, kichkina do‘konda.']],
      writing: [['Ruscha «Men yangi uyda yashayman» deb yozing', "Я живу' в но'вом до'ме"], ['Ruscha «yangi ishda» deb yozing', "на но'вой рабо'те"], ['Ruscha «katta shaharda» deb yozing', "в большо'м го'роде"]],
    }),
    mk({
      id: 'ru.u25l3', titleUz: 'Я хочу́ новую машину: nimani?', canDoUz: 'sifat bilan «nimani?» ni to‘g‘ri ayta olasiz: хочу́ но́вую маши́ну, ви́жу краси́вый дом',
      blocks: [
        { title: 'Nimani? — ayol jinsida -ую / -юю', body: ['Ayol jinsidagi sifat «nimani?» da -ую bo‘ladi: но́вая маши́на → Я хочу́ но́вую маши́ну. Ot ham: маши́на → маши́ну, кварти́ра → кварти́ру, рабо́та → рабо́ту.', 'Erkak va o‘rta jins, jonsiz narsalarda o‘zgarmaydi: Я ви́жу но́вый дом. Я ви́жу но́вое окно́. Jonli erkak uchun boshqacha (но́вого дру́га) — buni keyinroq o‘rganasiz.'],
          table: [{ a: 'Я ви́жу но́вый дом.', b: 'o‘zgarmaydi', c: 'он' }, { a: 'Я хочу́ но́вую маши́ну.', b: '-ая → -ую', c: 'она́' }, { a: 'Я ви́жу но́вое окно́.', b: 'o‘zgarmaydi', c: 'оно́' }] },
      ],
      cards: [["ви'жу", 'ko‘raman'], ["кварти'ру", 'kvartirani'], ["но'вую", 'yangini (она́)'], ["краси'вую", 'chiroylini (она́)'], ["Я ви'жу но'вый дом.", 'Men yangi uyni ko‘ryapman.'], ["Я хочу' но'вую маши'ну.", 'Men yangi mashina xohlayman.'], ["Я ищу' но'вую рабо'ту.", 'Men yangi ish qidiryapman.'], ["Я куплю' но'вую ку'ртку.", 'Men yangi kurtka sotib olaman.'], ["Я люблю' краси'вую му'зыку.", 'Men chiroyli musiqani yaxshi ko‘raman.'], ["Мы снима'ем большу'ю кварти'ру.", 'Biz katta kvartira ijaraga olamiz.']],
      sentences: [["Я хочу' но'вую маши'ну.", ['Я', "хочу'", "но'вую", "маши'ну."], 'Men yangi mashina xohlayman.'], ["Я ви'жу но'вый дом.", ['Я', "ви'жу", "но'вый", 'дом.'], 'Men yangi uyni ko‘ryapman.']],
      dialog: [['A', "Что вы хоти'те?", 'Nima xohlaysiz?'], ['B', "Я хочу' но'вую кварти'ру и но'вую рабо'ту.", 'Men yangi kvartira va yangi ish xohlayman.'], ['A', "А маши'ну?", 'Mashina-chi?'], ['B', "Да! Я ви'жу но'вую маши'ну. Она' хоро'шая.", 'Ha! Men yangi mashinani ko‘ryapman. U yaxshi.']],
      writing: [['Ruscha «Men yangi mashina xohlayman» deb yozing', "Я хочу' но'вую маши'ну"], ['Ruscha «Men yangi uyni ko‘ryapman» deb yozing', "Я ви'жу но'вый дом"], ['Ruscha «Men yangi kurtka sotib olaman» deb yozing', "Я куплю' но'вую ку'ртку"]],
    }),
  ],
};
