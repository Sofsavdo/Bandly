import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT30: LangModule = {
  id: 'ru.u30', titleUz: '38-unit: Uy-joy: ijara, kommunal to‘lovlar, nosozlik', descUz: 'Kvartira ijaraga olish, egasi bilan gaplashish, hisob-kitoblar va uydagi muammolarni aytish.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u30l1', titleUz: 'Квартира в аренду', canDoUz: 'kvartira ijaraga olish haqida gaplasha olasiz: Я снима́ю кварти́ру, ско́лько сто́ит аре́нда, ско́лько ко́мнат',
      blocks: [
        { title: 'Ijara so‘zlari', body: ['снима́ть кварти́ру — kvartira ijaraga olmoq. Аре́нда — ijara haqi (oyiga). Хозя́ин — uy egasi. Сосе́д — qo‘shni. Ско́лько ко́мнат? = Nechta xona?', 'Muhim savollar: Ско́лько сто́ит аре́нда? Э́то далеко́ от метро́? Мо́жно с детьми́? Eslatma: mijoz sifatida kelishuvni yozma qiling.'] },
      ],
      cards: [["снима'ть", 'ijaraga olmoq'], ["аре'нда", 'ijara'], ["хозя'ин", 'uy egasi'], ["сосе'д", 'qo‘shni'], ["ко'мнат", 'xona (soni bilan)'], ["Я снима'ю кварти'ру.", 'Men kvartira ijaraga olyapman.'], ["Ско'лько сто'ит аре'нда?", 'Ijara qancha turadi?'], ["Ско'лько ко'мнат?", 'Nechta xona?'], ["Э'то далеко' от метро'?", 'Bu metrodan uzoqmi?'], ["Две ко'мнаты и ку'хня.", 'Ikki xona va oshxona.']],
      sentences: [["Я снима'ю кварти'ру.", ['Я', "снима'ю", "кварти'ру."], 'Men kvartira ijaraga olyapman.'], ["Ско'лько сто'ит аре'нда?", ["Ско'лько", "сто'ит", "аре'нда?"], 'Ijara qancha turadi?']],
      dialog: [['A', "Здра'вствуйте! Я снима'ю кварти'ру. Ско'лько ко'мнат?", 'Salom! Men kvartira ijaraga olyapman. Nechta xona?'], ['B', "Две ко'мнаты и ку'хня. Аре'нда — со'рок ты'сяч.", 'Ikki xona va oshxona. Ijara — qirq ming.'], ['A', "Э'то далеко' от метро'?", 'Bu metrodan uzoqmi?'], ['B', "Нет, о'чень бли'зко.", 'Yo‘q, juda yaqin.']],
      writing: [['Ruscha «Men kvartira ijaraga olyapman» deb yozing', "Я снима'ю кварти'ру"], ['Ruscha «Ijara qancha turadi?» deb yozing', "Ско'лько сто'ит аре'нда"], ['Ruscha «Nechta xona?» deb yozing', "Ско'лько ко'мнат"]],
    }),
    mk({
      id: 'ru.u30l2', titleUz: 'Свет, газ, вода: to‘lovlar', canDoUz: 'kommunal to‘lovlar haqida so‘ray olasiz: Я плачу́ за свет, Где мо́жно опла́тить счёт',
      blocks: [
        { title: 'За + tushum: …uchun to‘laymoq', body: ['«за» + so‘z — nima uchun to‘laysiz: Я плачу́ за свет и газ. (Men yorug‘lik va gaz uchun to‘layman.) Опла́тить счёт — hisobni to‘lamoq.', 'Ijarada ko‘pincha «коммуна́льные услу́ги» (kommunal xizmatlar: свет, газ, вода́) alohida to‘lanadi — shartnomada nima kirishini so‘rab oling.'] },
      ],
      cards: [['свет', 'yorug‘lik; elektr'], ['газ', 'gaz'], ["плачу'", 'to‘layman'], ["опла'тить", 'to‘lamoq (hisobni)'], ["Я плачу' за свет и газ.", 'Men elektr va gaz uchun to‘layman.'], ["Где мо'жно опла'тить счёт?", 'Hisobni qayerda to‘lasa bo‘ladi?'], ["Вода' и свет - в аре'нде?", 'Suv va elektr ijaraga kiradimi?'], ["плати'те", 'to‘lang'], ["отде'льно", 'alohida'], ["в ба'нке", 'bankda'], ["в банкома'те", 'bankomatda'], ["Да, всё вхо'дит.", 'Ha, hammasi kiradi.']],
      sentences: [["Я плачу' за свет и газ.", ['Я', "плачу'", 'за', 'свет', 'и', "газ."], 'Men elektr va gaz uchun to‘layman.'], ["Где мо'жно опла'тить счёт?", ['Где', "мо'жно", "опла'тить", "счёт?"], 'Hisobni qayerda to‘lasa bo‘ladi?']],
      dialog: [['A', "Скажи'те, пожа'луйста, вода' и свет — в аре'нде?", 'Ayting-chi, iltimos, suv va elektr ijaraga kiradimi?'], ['B', "Да, всё вхо'дит. Но за газ вы плати'те отде'льно.", 'Ha, hammasi kiradi. Lekin gaz uchun alohida to‘laysiz.'], ['A', "Где мо'жно опла'тить счёт?", 'Hisobni qayerda to‘lasa bo‘ladi?'], ['B', "В ба'нке и'ли в банкома'те.", 'Bankda yoki bankomatda.']],
      writing: [['Ruscha «Men elektr va gaz uchun to‘layman» deb yozing', "Я плачу' за свет и газ"], ['Ruscha «Hisobni qayerda to‘lasa bo‘ladi?» deb yozing', "Где мо'жно опла'тить счёт"], ['Ruscha «Ha, hammasi kiradi» deb yozing', "Да, всё вхо'дит"]],
    }),
    mk({
      id: 'ru.u30l3', titleUz: 'Не работает! Nosozlik haqida aytish', canDoUz: 'uydagi nosozlikni ayta olasiz: Не рабо́тает свет, течёт кран, холо́дно — и ustani chaqirishni so‘ray olasiz',
      blocks: [
        { title: 'Nosozlik: не работает', body: ['Не рабо́тает + nom — … ishlamayapti: Не рабо́тает свет. Не рабо́тает отопле́ние (isitish). Течёт кран (kran oqyapti). Ularni aytgach: Вы́зовите ма́стера, пожа́луйста. (Ustani chaqiring.)', 'Telefonda manzilni aniq ayting: у́лица, дом, кварти́ра. Yordam so‘rash — «Помоги́те» emas, aniq muammo: «Не рабо́тает отопле́ние».'] },
      ],
      cards: [["ма'стер", 'usta'], ['кран', 'kran'], ["течёт", 'oqyapti (suyuqlik)'], ["отопле'ние", 'isitish'], ["Не рабо'тает свет.", 'Elektr ishlamayapti.'], ["Не рабо'тает отопле'ние.", 'Isitish ishlamayapti.'], ["Течёт кран.", 'Kran oqyapti.'], ["Вы'зовите ма'стера, пожа'луйста.", 'Ustani chaqiring, iltimos.'], ["В кварти'ре о'чень хо'лодно.", 'Kvartirada juda sovuq.']],
      sentences: [["Не рабо'тает отопле'ние.", ['Не', "рабо'тает", "отопле'ние."], 'Isitish ishlamayapti.'], ["Вы'зовите ма'стера, пожа'луйста.", ["Вы'зовите", "ма'стера,", "пожа'луйста."], 'Ustani chaqiring, iltimos.']],
      dialog: [['A', "Здра'вствуйте! Не рабо'тает отопле'ние. В кварти'ре о'чень хо'лодно.", 'Salom! Isitish ishlamayapti. Kvartirada juda sovuq.'], ['B', "Како'й у вас а'дрес?", 'Manzilingiz qanday?'], ['A', "Центр, дом три, кварти'ра ше'сть.", 'Markaz, 3-uy, 6-kvartira.'], ['B', "Хорошо'. Подожди'те, пожа'луйста.", 'Yaxshi. Kuting, iltimos.']],
      writing: [['Ruscha «Isitish ishlamayapti» deb yozing', "Не рабо'тает отопле'ние"], ['Ruscha «Kran oqyapti» deb yozing', "Течёт кран"], ['Ruscha «Ustani chaqiring, iltimos» deb yozing', "Вы'зовите ма'стера, пожа'луйста"]],
    }),
  ],
};
