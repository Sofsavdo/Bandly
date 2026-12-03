import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT32: LangModule = {
  id: 'ru.u32', titleUz: '40-unit: Do‘konda chuqurroq: o‘lcham, qaytarish, shikoyat', descUz: 'Kiyim o‘lchami, kiyib ko‘rish, chegirma, qaytarish va muammo bo‘lganda odob bilan shikoyat qilish.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u32l1', titleUz: 'Размер: примерить, велико, мало', canDoUz: 'kiyim o‘lchamini so‘ray olasiz va «katta / kichik» ekanini ayta olasiz: Э́то мне вели́ко, Мо́жно приме́рить?',
      blocks: [
        { title: 'Мне велико / мало', body: ['«Kiyim menga katta» — Э́то мне вели́ко. «Kichik» — Э́то мне ма́ло. «Mos» — Э́то мне подхо́дит (mos keladi). Kimga? so‘zi «мне» (menga) bo‘ladi.', 'Do‘konda: Како́й у вас разме́р? Мо́жно приме́рить? Покажи́те друго́й разме́р. Eslatma: «другой» — boshqa.'] },
      ],
      cards: [["разме'р", 'o‘lcham'], ["приме'рить", 'kiyib ko‘rmoq'], ["вели'ко", 'katta (kiyim)'], ["друго'й", 'boshqa'], ["подхо'дит", 'mos keladi'], ["Како'й у вас разме'р?", 'Sizning o‘lchamingiz qanday?'], ["Мо'жно приме'рить?", 'Kiyib ko‘rsam bo‘ladimi?'], ["Э'то мне вели'ко.", 'Bu menga katta.'], ["Э'то мне ма'ло.", 'Bu menga kichik.'], ["Покажи'те друго'й разме'р.", 'Boshqa o‘lchamini ko‘rsating.']],
      sentences: [["Мо'жно приме'рить?", ["Мо'жно", "приме'рить?"], 'Kiyib ko‘rsam bo‘ladimi?'], ["Э'то мне вели'ко.", ["Э'то", 'мне', "вели'ко."], 'Bu menga katta.']],
      dialog: [['A', "Мо'жно приме'рить ку'ртку?", 'Kurtkani kiyib ko‘rsam bo‘ladimi?'], ['B', "Коне'чно. Како'й у вас разме'р?", 'Albatta. Sizning o‘lchamingiz qanday?'], ['A', "Э'то мне вели'ко. Покажи'те друго'й разме'р.", 'Bu menga katta. Boshqa o‘lchamini ko‘rsating.'], ['B', "Вот. Э'то подхо'дит?", 'Mana. Bu mos keladimi?'], ['A', "Да, подхо'дит! Я возьму' э'то.", 'Ha, mos! Buni olaman.']],
      writing: [['Ruscha «Kiyib ko‘rsam bo‘ladimi?» deb yozing', "Мо'жно приме'рить"], ['Ruscha «Bu menga katta» deb yozing', "Э'то мне вели'ко"], ['Ruscha «Boshqa o‘lchamini ko‘rsating» deb yozing', "Покажи'те друго'й разме'р"]],
    }),
    mk({
      id: 'ru.u32l2', titleUz: 'Скидка, чек, вернуть, обменять', canDoUz: 'chegirma so‘ray olasiz va xaridni qaytarish yoki almashtirishni ayta olasiz: Мо́жно верну́ть? Вот чек',
      blocks: [
        { title: 'Qaytarish va almashtirish', body: ['ски́дка — chegirma: Есть ски́дка? верну́ть — qaytarmoq (pul uchun), обменя́ть — almashtirmoq. Hujjat sifatida чек (kassa cheki) kerak bo‘ladi. Mahsulotga гара́нтия (kafolat) berilishi mumkin.', 'Odatiy iboralar: Мо́жно верну́ть? Мо́жно обменя́ть? Вот чек и паспорт. У вас есть чек?'] },
      ],
      cards: [["ски'дка", 'chegirma'], ["верну'ть", 'qaytarmoq'], ["гара'нтия", 'kafolat'], ["Есть ски'дка?", 'Chegirma bormi?'], ["Мо'жно верну'ть?", 'Qaytarsam bo‘ladimi?'], ["Мо'жно обменя'ть?", 'Almashtirsam bo‘ladimi?'], ["У вас есть чек?", 'Sizda chek bormi?'], ["Вот чек и па'спорт.", 'Mana chek va pasport.'], ["Гара'нтия - оди'н год.", 'Kafolat — bir yil.']],
      sentences: [["Мо'жно обменя'ть?", ["Мо'жно", "обменя'ть?"], 'Almashtirsam bo‘ladimi?'], ["Вот чек и па'спорт.", ['Вот', 'чек', 'и', "па'спорт."], 'Mana chek va pasport.']],
      dialog: [['A', "Здра'вствуйте! Мо'жно верну'ть ку'ртку?", 'Salom! Kurtkani qaytarsam bo‘ladimi?'], ['B', "У вас есть чек?", 'Sizda chek bormi?'], ['A', "Да, вот чек и па'спорт.", 'Ha, mana chek va pasport.'], ['B', "Хорошо'. Мо'жно обменя'ть и'ли верну'ть де'ньги.", 'Yaxshi. Almashtirish yoki pulni qaytarish mumkin.'], ['A', "Мне обменя'ть, пожа'луйста.", 'Menga almashtirib bering, iltimos.']],
      writing: [['Ruscha «Chegirma bormi?» deb yozing', "Есть ски'дка"], ['Ruscha «Qaytarsam bo‘ladimi?» deb yozing', "Мо'жно верну'ть"], ['Ruscha «Mana chek va pasport» deb yozing', "Вот чек и па'спорт"]],
    }),
    mk({
      id: 'ru.u32l3', titleUz: 'Muammo bor: odob bilan shikoyat', canDoUz: 'muammoni tinch va aniq ayta olasiz: Э́то не рабо́тает, Я хочу́ пожа́ловаться, Позови́те нача́льника',
      blocks: [
        { title: 'Odob bilan shikoyat', body: ['Tinch va aniq ayting: Э́то не рабо́тает. Я купи́л э́то вчера́. Я хочу́ пожа́ловаться. Agar bu yordam bermasa: Позови́те нача́льника, пожа́луйста.', 'Qo‘pol gapirmang — odob rus tilida ham ishlaydi: «к сожале́нию» (afsuski), «пожа́луйста», «извини́те». Ruscha «жа́лоба» — shikoyat.'] },
      ],
      cards: [["позови'те", 'chaqiring'], ["жа'лоба", 'shikoyat'], ["пожа'ловаться", 'shikoyat qilmoq'], ["купи'л", 'sotib oldim (erkak)'], ["Э'то не рабо'тает.", 'Bu ishlamayapti.'], ["Я купи'л э'то вчера'.", 'Men buni kecha sotib olganman.'], ["Я хочу' пожа'ловаться.", 'Men shikoyat qilmoqchiman.'], ["Позови'те нача'льника, пожа'луйста.", 'Boshliqni chaqiring, iltimos.'], ["К сожале'нию, э'то не рабо'тает.", 'Afsuski, bu ishlamayapti.']],
      sentences: [["Я купи'л э'то вчера'.", ['Я', "купи'л", "э'то", "вчера'."], 'Men buni kecha sotib olganman.'], ["Позови'те нача'льника, пожа'луйста.", ["Позови'те", "нача'льника,", "пожа'луйста."], 'Boshliqni chaqiring, iltimos.']],
      dialog: [['A', "Здра'вствуйте. Я купи'л э'то вчера'. К сожале'нию, э'то не рабо'тает.", 'Salom. Men buni kecha sotib olganman. Afsuski, bu ishlamayapti.'], ['B', "Извини'те. Э'то гара'нтия. Вот ваш чек.", 'Kechirasiz. Bu kafolat ostida. Mana chek.'], ['A', "Спаси'бо. Я хочу' пожа'ловаться.", 'Rahmat. Men shikoyat qilmoqchiman.'], ['B', "Хорошо'. Подожди'те, пожа'луйста.", 'Yaxshi. Kuting, iltimos.']],
      writing: [['Ruscha «Bu ishlamayapti» deb yozing', "Э'то не рабо'тает"], ['Ruscha «Men shikoyat qilmoqchiman» deb yozing', "Я хочу' пожа'ловаться"], ['Ruscha «Boshliqni chaqiring, iltimos» deb yozing', "Позови'те нача'льника, пожа'луйста"]],
    }),
  ],
};
