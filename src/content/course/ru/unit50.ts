import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT50: LangModule = {
  id: 'ru.u50', titleUz: '50-unit: Rasmiy idoralarda', descUz: 'Patent va ro‘yxat, hujjatlar, muddatni uzaytirish, navbat va to‘lov.',
  lessons: [
    mk({
      id: 'ru.u50l1', titleUz: 'Patent va hujjatlar', canDoUz: 'qanday hujjatlar kerakligini so‘ray olasiz',
      blocks: [{ title: 'Докуме́нты', body: ['па́тент — ishlash uchun ruxsatnoma (patent), регистра́ция — ro‘yxatdan o‘tish, анке́та — anketa.', 'Каки́е докуме́нты нужны́? — Qanday hujjatlar kerak? Запо́лните анке́ту — Anketani to‘ldiring.'] }],
      cards: [["па'тент", 'patent (ish ruxsatnomasi)'], ["регистра'ция", 'ro‘yxatdan o‘tish'], ["ну'жен", 'kerak (erkak)'], ["Мне ну'жен па'тент.", 'Menga patent kerak.'], ["каки'е", 'qanday (ko‘plik)'], ["докуме'нты", 'hujjatlar'], ["нужны'", 'kerak (ko‘plik)'], ["Каки'е докуме'нты нужны'?", 'Qanday hujjatlar kerak?'], ["ко'пия па'спорта", 'pasport nusxasi'], ["фотогра'фия", 'fotosurat'], ["запо'лните", 'to‘ldiring'], ["анке'ту", 'anketani'], ["Запо'лните анке'ту.", 'Anketani to‘ldiring.'], ["Что ещё?", 'Yana nima?']],
      sentences: [["Каки'е докуме'нты нужны'?", ["Каки'е", "докуме'нты", "нужны'?"], 'Qanday hujjatlar kerak?'], ["Запо'лните анке'ту.", ["Запо'лните", "анке'ту."], 'Anketani to‘ldiring.']],
      dialog: [['A', "Мне ну'жен па'тент. Каки'е докуме'нты нужны'?", 'Menga patent kerak. Qanday hujjatlar kerak?'], ['B', "Па'спорт, ко'пия па'спорта и фотогра'фия.", 'Pasport, pasport nusxasi va fotosurat.'], ['A', "Что ещё?", 'Yana nima?'], ['B', "Запо'лните анке'ту.", 'Anketani to‘ldiring.']],
      writing: [['Ruscha «Qanday hujjatlar kerak» deb yozing', "Каки'е докуме'нты нужны'"], ['Ruscha «Anketani to‘ldiring» deb yozing', "Запо'лните анке'ту"]],
    }),
    mk({
      id: 'ru.u50l2', titleUz: 'Muddat va uzaytirish', canDoUz: 'muddat tugashi va uzaytirish haqida gapira olasiz',
      blocks: [{ title: 'Срок', body: ['зака́нчивается — tugayapti, продли́ть — uzaytirmoq, записа́ться — navbatga yozilmoq.', 'У меня́ зака́нчивается па́тент — Patentim muddati tugayapti. Запиши́тесь че́рез интерне́т — Internet orqali yoziling.'] }],
      cards: [["зака'нчивается", 'tugayapti'], ["У меня' зака'нчивается па'тент.", 'Patentim muddati tugayapti.'], ["продли'ть", 'uzaytirmoq'], ["Я хочу' продли'ть па'тент.", 'Patentni uzaytirmoqchiman.'], ["Вы хоти'те продли'ть?", 'Uzaytirmoqchimisiz?'], ["снача'ла", 'avval'], ["запиши'тесь", 'yoziling (navbatga)'], ["че'рез", 'orqali'], ["Снача'ла запиши'тесь че'рез интерне'т.", 'Avval internet orqali yoziling.'], ["действи'телен", 'amal qiladi'], ["год", 'yil'], ["Па'тент действи'телен год.", 'Patent bir yil amal qiladi.']],
      sentences: [["Я хочу' продли'ть па'тент.", ["Я", "хочу'", "продли'ть", "па'тент."], 'Patentni uzaytirmoqchiman.'], ["Па'тент действи'телен год.", ["Па'тент", "действи'телен", "год."], 'Patent bir yil amal qiladi.']],
      dialog: [['A', "У меня' зака'нчивается па'тент.", 'Patentim muddati tugayapti.'], ['B', "Вы хоти'те продли'ть?", 'Uzaytirmoqchimisiz?'], ['A', "Да, я хочу' продли'ть па'тент.", 'Ha, patentni uzaytirmoqchiman.'], ['B', "Снача'ла запиши'тесь че'рез интерне'т.", 'Avval internet orqali yoziling.']],
      writing: [['Ruscha «Patentni uzaytirmoqchiman» deb yozing', "Я хочу' продли'ть па'тент"], ['Ruscha «Patent bir yil amal qiladi» deb yozing', "Па'тент действи'телен год"]],
    }),
    mk({
      id: 'ru.u50l3', titleUz: 'Navbat, to‘lov va natija', canDoUz: 'navbat, boj va tayyor bo‘lish muddatini so‘ray olasiz',
      blocks: [{ title: 'Тало́н va пошли́на', body: ['тало́н — navbat talonchasi, пошли́на — davlat boji, квита́нция — kvitansiya (to‘lov cheki), око́шко — xizmat oynasi.', 'Оплати́те в ба́нке и принеси́те квита́нцию — Bankda to‘lang va kvitansiyani olib keling.'] }],
      cards: [["тало'н", 'navbat talonchasi'], ["возьми'те", 'oling'], ["Возьми'те тало'н.", 'Talon oling.'], ["пошли'на", 'davlat boji'], ["сто'ит", 'turadi (narx)'], ["Ско'лько сто'ит пошли'на?", 'Davlat boji qancha turadi?'], ["оплати'те", 'to‘lang'], ["принеси'те", 'olib keling'], ["квита'нцию", 'kvitansiyani'], ["Оплати'те в ба'нке и принеси'те квита'нцию.", 'Bankda to‘lang va kvitansiyani olib keling.'], ["око'шко", 'xizmat oynasi'], ["Когда' бу'дет гото'во?", 'Qachon tayyor bo‘ladi?'], ["Че'рез две неде'ли.", 'Ikki haftadan keyin.']],
      sentences: [["Возьми'те тало'н.", ["Возьми'те", "тало'н."], 'Talon oling.'], ["Ско'лько сто'ит пошли'на?", ["Ско'лько", "сто'ит", "пошли'на?"], 'Davlat boji qancha turadi?']],
      dialog: [['A', "Ско'лько сто'ит пошли'на?", 'Davlat boji qancha turadi?'], ['B', "Оплати'те в ба'нке и принеси'те квита'нцию.", 'Bankda to‘lang va kvitansiyani olib keling.'], ['A', "Когда' бу'дет гото'во?", 'Qachon tayyor bo‘ladi?'], ['B', "Че'рез две неде'ли.", 'Ikki haftadan keyin.']],
      writing: [['Ruscha «Talon oling» deb yozing', "Возьми'те тало'н"], ['Ruscha «Qachon tayyor bo‘ladi» deb yozing', "Когда' бу'дет гото'во"]],
    }),
  ],
};
