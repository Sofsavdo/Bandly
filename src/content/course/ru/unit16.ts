import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT16: LangModule = {
  id: 'ru.u16', titleUz: '28-unit: Rasmiy joylar', descUz: 'Idora, bank va pochtada rasmiy gaplashing: hujjat, anketa, imzo, navbat.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u16l1', titleUz: 'Hujjatlar va anketa', canDoUz: 'rasmiy joyda hujjat ko‘rsata olasiz va anketadagi asosiy so‘rovlarni tushunasiz',
      blocks: [
        { title: 'Rasmiy murojaat', body: ['Rasmiy joyda doim «вы» va «пожа́луйста». Ваш / ва́ша = sizning (rasmiy): Ваш па́спорт, пожа́луйста = Pasportingizni bering, iltimos.', 'Buyruqlar: Запо́лните анке́ту (anketani to‘ldiring), Распиши́тесь здесь (shu yerga imzo qo‘ying). Anketada: фами́лия (familiya), и́мя (ism), да́та рожде́ния (tug‘ilgan sana).'] },
      ],
      cards: [["па'спорт", 'pasport'], ["докуме'нт", 'hujjat'], ["анке'та", 'anketa'], ["Запо'лните анке'ту, пожа'луйста.", 'Anketani to‘ldiring, iltimos.'], ["фами'лия", 'familiya'], ["да'та рожде'ния", 'tug‘ilgan sana'], ["по'дпись", 'imzo'], ["Распиши'тесь здесь.", 'Shu yerga imzo qo‘ying.'], ["Ваш па'спорт, пожа'луйста.", 'Pasportingiz, iltimos.'], ["Вот мой па'спорт.", 'Mana pasportim.'], ["но'мер телефо'на", 'telefon raqami']],
      sentences: [["Вот мой па'спорт.", ['Вот', 'мой', "па'спорт."], 'Mana pasportim.'], ["Распиши'тесь здесь, пожа'луйста.", ["Распиши'тесь", 'здесь,', "пожа'луйста."], 'Shu yerga imzo qo‘ying, iltimos.']],
      dialog: [['A', "Здра'вствуйте! Ваш па'спорт, пожа'луйста.", 'Assalomu alaykum! Pasportingiz, iltimos.'], ['B', "Вот мой па'спорт.", 'Mana pasportim.'], ['A', "Запо'лните анке'ту, пожа'луйста: фами'лия, и'мя, да'та рожде'ния.", 'Anketani to‘ldiring: familiya, ism, tug‘ilgan sana.'], ['B', "Хорошо'.", 'Yaxshi.'], ['A', "Распиши'тесь здесь.", 'Shu yerga imzo qo‘ying.'], ['B', "Спаси'бо!", 'Rahmat!']],
      writing: [['Ruscha «Mana pasportim» deb yozing', "Вот мой па'спорт"], ['Ruscha «familiya» deb yozing', "фами'лия"]],
    }),
    mk({
      id: 'ru.u16l2', titleUz: 'Bankda', canDoUz: 'bankda pul yechish, almashtirish va kurs haqida so‘ray olasiz',
      blocks: [
        { title: 'Pul bilan bog‘liq iboralar', body: ['Я хочу́ + fe’l: Я хочу́ сня́ть де́ньги (pul yechmoqchiman), Я хочу́ обменя́ть до́ллары (dollar almashtirmoqchiman).', 'Како́й сего́дня курс? = Bugungi kurs qanday? банкома́т — bankomat, ка́рта — bank kartasi.'] },
      ],
      cards: [["ка'рта", 'karta (bank kartasi)'], ["сня'ть де'ньги", 'pul yechmoq'], ["Я хочу' сня'ть де'ньги.", 'Pul yechmoqchiman.'], ["обменя'ть", 'almashtirmoq'], ["до'ллары", 'dollarlar'], ["Я хочу' обменя'ть до'ллары.", 'Dollar almashtirmoqchiman.'], ['курс', 'kurs (valyuta)'], ["Како'й сего'дня курс?", 'Bugungi kurs qanday?'], ["банкома'т", 'bankomat'], ["Где банкома'т?", 'Bankomat qayerda?'], ["перево'д", 'pul o‘tkazmasi']],
      sentences: [["Где банкома'т?", ['Где', "банкома'т?"], 'Bankomat qayerda?'], ["Я хочу' сня'ть де'ньги.", ['Я', "хочу'", "сня'ть", "де'ньги."], 'Pul yechmoqchiman.']],
      dialog: [['A', "Здра'вствуйте! Я хочу' обменя'ть до'ллары.", 'Assalomu alaykum! Dollar almashtirmoqchiman.'], ['B', "Хорошо'. Ваш па'спорт, пожа'луйста.", 'Yaxshi. Pasportingiz, iltimos.'], ['A', "Вот. Како'й сего'дня курс?", 'Mana. Bugungi kurs qanday?'], ['B', "Сто рубле'й.", 'Yuz rubl.'], ['A', "Спаси'бо. А где банкома'т?", 'Rahmat. Bankomat qayerda?'], ['B', "Банкома'т ря'дом.", 'Bankomat yonida.']],
      writing: [['Ruscha «Bankomat qayerda?» deb yozing', "Где банкома'т?"], ['Ruscha «Pul yechmoqchiman» deb yozing', "Я хочу' сня'ть де'ньги"]],
    }),
    mk({
      id: 'ru.u16l3', titleUz: 'Pochta va navbat', canDoUz: 'pochtadan posilka jo‘nata olasiz va navbatda kim oxirgi ekanini so‘ray olasiz',
      blocks: [
        { title: 'Navbat odobi', body: ['Rossiyada navbatga kelganda so‘raladi: Кто после́дний? (Oxirgi kim?). Javob bergan odamdan keyin turasiz: Я за ва́ми = Men sizdan keyin.', 'Xodim chaqiradi: Сле́дующий! (Keyingisi!). Kutish kerak bo‘lsa: Подожди́те, пожа́луйста.'] },
      ],
      cards: [["по'чта", 'pochta'], ["посы'лка", 'posilka'], ["отпра'вить", 'jo‘natmoq'], ["Я хочу' отпра'вить посы'лку.", 'Posilka jo‘natmoqchiman.'], ["ма'рка", 'marka'], ["о'чередь", 'navbat'], ["Кто после'дний?", 'Navbatda oxirgi kim?'], ["Я за ва'ми.", 'Men sizdan keyin.'], ["Подожди'те, пожа'луйста.", 'Kuting, iltimos.'], ["Сле'дующий!", 'Keyingisi!']],
      sentences: [["Я хочу' отпра'вить посы'лку в Ташке'нт.", ['Я', "хочу'", "отпра'вить", "посы'лку", 'в', "Ташке'нт."], 'Toshkentga posilka jo‘natmoqchiman.'], ["Кто после'дний?", ['Кто', "после'дний?"], 'Navbatda oxirgi kim?']],
      dialog: [['A', "Сле'дующий!", 'Keyingisi!'], ['B', "Здра'вствуйте! Я хочу' отпра'вить посы'лку в Ташке'нт.", 'Assalomu alaykum! Toshkentga posilka jo‘natmoqchiman.'], ['A', "Хорошо'. Ваш па'спорт, пожа'луйста. Подожди'те, пожа'луйста.", 'Yaxshi. Pasportingiz, iltimos. Kuting, iltimos.'], ['B', "Вот мой па'спорт. Спаси'бо!", 'Mana pasportim. Rahmat!']],
      writing: [['Ruscha «Navbatda oxirgi kim?» deb yozing', "Кто после'дний?"], ['Ruscha «Posilka jo‘natmoqchiman» deb yozing', "Я хочу' отпра'вить посы'лку"]],
    }),
  ],
};
