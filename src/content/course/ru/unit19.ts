import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT19: LangModule = {
  id: 'ru.u19', titleUz: '24-unit: Sayohat', descUz: 'Chipta oling, mehmonxonaga joylashing va qiyin vaziyatda yordam so‘rang.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u19l1', titleUz: 'Vokzalda: chipta va poyezd', canDoUz: 'chipta sotib ola olasiz va poyezd qachon jo‘nashini so‘ray olasiz',
      blocks: [
        { title: 'Chipta olish', body: ['Оди́н биле́т до Москвы́ = Moskvagacha bitta chipta (до + qaratqich). туда́ и обра́тно = borish-qaytish, то́лько туда́ = faqat borish.', 'Поезд: Когда́ отправля́ется по́езд? = Poyezd qachon jo‘naydi? ваго́н (vagon), ме́сто (joy), платфо́рма (platforma).'] },
      ],
      cards: [['до', '…gacha'], ["Оди'н биле'т до Москвы', пожа'луйста.", 'Moskvagacha bitta chipta, iltimos.'], ["туда' и обра'тно", 'borish-qaytish'], ["то'лько", 'faqat'], ["Когда' отправля'ется по'езд?", 'Poyezd qachon jo‘naydi?'], ["платфо'рма", 'platforma'], ["ваго'н", 'vagon'], ["ме'сто", 'joy, o‘rin'], ["расписа'ние", 'jadval'], ["Мой по'езд опа'здывает.", 'Poyezdim kechikyapti.']],
      sentences: [["Оди'н биле'т до Москвы', пожа'луйста.", ["Оди'н", "биле'т", 'до', "Москвы',", "пожа'луйста."], 'Moskvagacha bitta chipta, iltimos.'], ["Где расписа'ние?", ['Где', "расписа'ние?"], 'Jadval qayerda?']],
      dialog: [['A', "Здра'вствуйте! Оди'н биле'т до Москвы', пожа'луйста.", 'Assalomu alaykum! Moskvagacha bitta chipta, iltimos.'], ['B', "Туда' и обра'тно?", 'Borish-qaytishmi?'], ['A', "Нет, то'лько туда'.", 'Yo‘q, faqat borish.'], ['B', "Хорошо'. Ваго'н пять, ме'сто де'сять.", 'Yaxshi. Beshinchi vagon, o‘ninchi joy.'], ['A', "Спаси'бо! Когда' отправля'ется по'езд?", 'Rahmat! Poyezd qachon jo‘naydi?'], ['B', "В семь часо'в.", 'Soat yettida.']],
      writing: [['Ruscha «Moskvagacha bitta chipta, iltimos» deb yozing', "Оди'н биле'т до Москвы', пожа'луйста"], ['Ruscha «borish-qaytish» deb yozing', "туда' и обра'тно"]],
    }),
    mk({
      id: 'ru.u19l2', titleUz: 'Mehmonxonada', canDoUz: 'mehmonxonada band qilgan xonangizni ola olasiz va kerakli narsalarni so‘ray olasiz',
      blocks: [
        { title: 'Mehmonxona iboralari', body: ['Я заброни́ровал но́мер = Xona band qildim (ayol: заброни́ровала). Mehmonxonada «xona» — но́мер. на две но́чи = ikki kechaga.', 'Savollar: У вас есть свобо́дный но́мер? (Bo‘sh xonangiz bormi?), Здесь есть интерне́т? Во ско́лько за́втрак?'] },
      ],
      cards: [["гости'ница", 'mehmonxona'], ["но'мер", 'xona (mehmonxonada); raqam'], ["Я заброни'ровал но'мер.", 'Xona band qildim (erkak).'], ["У вас есть свобо'дный но'мер?", 'Bo‘sh xonangiz bormi?'], ["на две но'чи", 'ikki kechaga'], ['ключ', 'kalit'], ['Вот ваш ключ.', 'Mana kalitingiz.'], ["интерне'т", 'internet'], ["Здесь есть интерне'т?", 'Bu yerda internet bormi?'], ["Во ско'лько за'втрак?", 'Nonushta soat nechada?']],
      sentences: [["Я заброни'ровал но'мер на две но'чи.", ['Я', "заброни'ровал", "но'мер", 'на', 'две', "но'чи."], 'Ikki kechaga xona band qildim.'], ["Здесь есть интерне'т?", ['Здесь', 'есть', "интерне'т?"], 'Bu yerda internet bormi?']],
      dialog: [['A', "Здра'вствуйте! Я заброни'ровал но'мер на две но'чи.", 'Assalomu alaykum! Ikki kechaga xona band qildim.'], ['B', "Ваш па'спорт, пожа'луйста.", 'Pasportingiz, iltimos.'], ['A', 'Вот.', 'Mana.'], ['B', "Спаси'бо. Вот ваш ключ.", 'Rahmat. Mana kalitingiz.'], ['A', "Во ско'лько за'втрак?", 'Nonushta soat nechada?'], ['B', "В семь часо'в.", 'Soat yettida.']],
      writing: [['Ruscha «Bo‘sh xonangiz bormi?» deb yozing', "У вас есть свобо'дный но'мер?"], ['Ruscha «Mana kalitingiz» deb yozing', 'Вот ваш ключ']],
    }),
    mk({
      id: 'ru.u19l3', titleUz: 'Qiyin vaziyat: yordam so‘rash', canDoUz: 'adashib qolsangiz yoki narsangizni yo‘qotsangiz, yordam so‘ray olasiz',
      blocks: [
        { title: 'Favqulodda iboralar', body: ['Помоги́те! = Yordam bering! Мне нужна́ по́мощь = Menga yordam kerak. Я заблуди́лся (erkak) / заблуди́лась (ayol) = Adashib qoldim.', 'Я потеря́л па́спорт = Pasportimni yo‘qotdim. Позвони́те в поли́цию! = Politsiyaga qo‘ng‘iroq qiling! Tinchlantirish: Ничего́ стра́шного = Hech qisi yo‘q.'] },
      ],
      cards: [["Помоги'те!", 'Yordam bering!'], ["по'мощь", 'yordam'], ["Мне нужна' по'мощь.", 'Menga yordam kerak.'], ["Я заблуди'лся.", 'Adashib qoldim (erkak).'], ["Я заблуди'лась.", 'Adashib qoldim (ayol).'], ["Я потеря'л па'спорт.", 'Pasportimni yo‘qotdim.'], ["поли'ция", 'politsiya'], ["Позвони'те в поли'цию!", 'Politsiyaga qo‘ng‘iroq qiling!'], ["Ничего' стра'шного.", 'Hech qisi yo‘q.'], ["Всё в поря'дке.", 'Hammasi joyida.']],
      sentences: [["Мне нужна' по'мощь.", ['Мне', "нужна'", "по'мощь."], 'Menga yordam kerak.'], ["Я потеря'л па'спорт.", ['Я', "потеря'л", "па'спорт."], 'Pasportimni yo‘qotdim.']],
      dialog: [['A', "Извини'те, мне нужна' по'мощь. Я заблуди'лся.", 'Kechirasiz, menga yordam kerak. Adashib qoldim.'], ['B', "Ничего' стра'шного. Куда' вы идёте?", 'Hech qisi yo‘q. Qayerga ketyapsiz?'], ['A', "Где гости'ница?", 'Mehmonxona qayerda?'], ['B', "Иди'те пря'мо, пото'м нале'во. Э'то бли'зко.", 'To‘g‘ri yuring, keyin chapga. Yaqin.'], ['A', "Спаси'бо!", 'Rahmat!']],
      writing: [['Ruscha «Yordam bering!» deb yozing', "Помоги'те!"], ['Ruscha «Menga yordam kerak» deb yozing', "Мне нужна' по'мощь"]],
    }),
  ],
};
