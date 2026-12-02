import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT1: LangModule = {
  id: 'ru.u1', titleUz: '1-unit: Tanishuv', descUz: 'O‘zingizni tanishtiring, qayerdan ekaningizni ayting va tushunmasangiz qayta so‘rang.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u1l1', titleUz: 'Ism va tanishish', canDoUz: 'o‘zingizni tanishtira, ismini so‘ray olasiz; «ты» va «вы» ni to‘g‘ri ishlatasiz',
      blocks: [
        { title: '«Ты» yoki «Вы»', body: ['Ты — sen: do‘st, oila, tengdosh, bola. Вы — siz: notanish odam, katta yoshdagi, ish joyi, idora (va ko‘plik). Shubha bo‘lsa — Вы ishlating: bu hech qachon qo‘pol ko‘rinmaydi.'],
          table: [{ a: 'Как тебя́ зову́т?', b: 'Isming nima? (sen)' }, { a: 'Как вас зову́т?', b: 'Ismingiz nima? (siz)' }] },
        { title: 'Ismni aytish', body: ['Меня́ зову́т Ази́з. = Mening ismim Aziz (so‘zma-so‘z: «meni Aziz deb chaqirishadi»). Bu tayyor ibora — so‘zlarini almashtirmasdan yodlang.', 'Kasb va o‘qish: Я студе́нт (erkak), Я студе́нтка (ayol). Rus tilida «…man» fe’li aytilmaydi: Я студе́нт = Men talabaman.'] },
      ],
      cards: [['ты', 'sen'], ['вы', 'siz'], ["и'мя", 'ism'], ["Как тебя' зову'т?", 'Isming nima?'], ["Как вас зову'т?", 'Ismingiz nima?'], ["Меня' зову'т Ази'з.", 'Mening ismim Aziz.'], ['А вас?', 'O‘zingiz-chi? (ismingiz)'], ["О'чень прия'тно.", 'Tanishganimdan xursandman.'], ["Взаи'мно.", 'Men ham (xursandman).'], ["студе'нт", 'talaba (yigit)'], ["студе'нтка", 'talaba (qiz)'], ["Я студе'нт.", 'Men talabaman.']],
      sentences: [["Меня' зову'т А'нна.", ["Меня'", "зову'т", "А'нна."], 'Mening ismim Anna.'], ["Я студе'нтка.", ['Я', "студе'нтка."], 'Men talabaman (qiz).']],
      dialog: [['A', "Здра'вствуйте! Как вас зову'т?", 'Assalomu alaykum! Ismingiz nima?'], ['B', "Меня' зову'т Ази'з. А вас?", 'Mening ismim Aziz. O‘zingizniki-chi?'], ['A', "Меня' зову'т А'нна. О'чень прия'тно.", 'Mening ismim Anna. Tanishganimdan xursandman.'], ['B', "Взаи'мно.", 'Men ham.']],
      writing: [['Ruscha «Mening ismim Aziz» deb yozing', "Меня' зову'т Ази'з"], ['Ruscha «Ismingiz nima?» (siz) deb yozing', "Как вас зову'т?"]],
    }),
    mk({
      id: 'ru.u1l2', titleUz: 'Qayerdansiz? Qayerda yashaysiz?', canDoUz: 'qaysi mamlakat va shahardan ekaningizni va qayerda yashashingizni ayta olasiz',
      blocks: [
        { title: 'Отку́да? Где?', body: ['отку́да = qayerdan; где = qayerda. из = …dan; в = …da.', 'So‘z oxiri o‘zgaradi: Узбекиста́н → из Узбекиста́на (O‘zbekistondan), Ташке́нт → в Ташке́нте (Toshkentda), Москва́ → в Москве́ (Moskvada). Bu kelishik — hozircha tayyor ibora sifatida yodlang, qoidasini keyingi unitlarda oddiy jadval bilan o‘rganamiz.'],
          table: [{ a: 'Отку́да вы?', b: 'Qayerdansiz?' }, { a: 'Я из Узбекиста́на.', b: 'Men O‘zbekistondanman.' }, { a: 'Где вы живёте?', b: 'Qayerda yashaysiz?' }, { a: 'Я живу́ в Ташке́нте.', b: 'Men Toshkentda yashayman.' }] },
      ],
      cards: [["отку'да", 'qayerdan'], ['где', 'qayerda'], ['из', '…dan'], ['в', '…da, …ga'], ["Узбекиста'н", 'O‘zbekiston'], ["Росси'я", 'Rossiya'], ["Ташке'нт", 'Toshkent'], ["в Москве'", 'Moskvada'], ["Отку'да вы?", 'Qayerdansiz?'], ["Я из Узбекиста'на.", 'Men O‘zbekistondanman.'], ['Где вы живёте?', 'Qayerda yashaysiz?'], ["Я живу' в Ташке'нте.", 'Men Toshkentda yashayman.']],
      sentences: [["Я из Узбекиста'на.", ['Я', 'из', "Узбекиста'на."], 'Men O‘zbekistondanman.'], ["Я живу' в Ташке'нте.", ['Я', "живу'", 'в', "Ташке'нте."], 'Men Toshkentda yashayman.']],
      dialog: [['A', "Отку'да вы?", 'Qayerdansiz?'], ['B', "Я из Узбекиста'на.", 'Men O‘zbekistondanman.'], ['A', 'Где вы живёте?', 'Qayerda yashaysiz?'], ['B', "Я живу' в Ташке'нте. А вы?", 'Toshkentda yashayman. Siz-chi?'], ['A', "Я живу' в Москве'.", 'Men Moskvada yashayman.']],
      writing: [['Ruscha «Men O‘zbekistondanman» deb yozing', "Я из Узбекиста'на"], ['Ruscha «Men Toshkentda yashayman» deb yozing', "Я живу' в Ташке'нте"]],
    }),
    mk({
      id: 'ru.u1l3', titleUz: 'Tillar va tushunmaslik', canDoUz: 'qaysi tillarda gapirishingizni ayta olasiz; tushunmasangiz qayta va sekinroq aytishni so‘ray olasiz',
      blocks: [
        { title: 'По-ру́сски, по-узбе́кски', body: ['«Ruscha gapiraman» — Я говорю́ по-ру́сски. по- … -ски = …cha (tilda). Вы говори́те по-ру́сски? = Ruscha gapirasizmi?', 'Inkor juda oson: fe’l oldiga не qo‘yiladi. Я понима́ю = tushunaman → Я не понима́ю = tushunmayman.'] },
        { title: 'Tushunmasangiz — so‘rang', body: ['Eng kerakli iboralar: «Повтори́те, пожа́луйста» (qaytaring, iltimos), «Говори́те ме́дленнее» (sekinroq gapiring). Ularni aytishdan uyalmang — erkin gapirishning birinchi qadami shu.'] },
      ],
      cards: [["Вы говори'те по-ру'сски?", 'Ruscha gapirasizmi?'], ["Я говорю' по-узбе'кски.", 'Men o‘zbekcha gapiraman.'], ["по-ру'сски", 'ruscha'], ["по-англи'йски", 'inglizcha'], ["немно'го", 'ozgina'], ['не', 'emas; …ma (inkor)'], ["Я понима'ю.", 'Tushunaman.'], ["Я не понима'ю.", 'Tushunmayman.'], ["Повтори'те, пожа'луйста.", 'Qaytaring, iltimos.'], ["Говори'те ме'дленнее.", 'Sekinroq gapiring.']],
      sentences: [["Я не понима'ю.", ['Я', 'не', "понима'ю."], 'Tushunmayman.'], ["Я немно'го говорю' по-ру'сски.", ['Я', "немно'го", "говорю'", "по-ру'сски."], 'Men ozgina ruscha gapiraman.']],
      dialog: [['A', "Вы говори'те по-ру'сски?", 'Ruscha gapirasizmi?'], ['B', "Да, немно'го. Я из Узбекиста'на.", 'Ha, ozgina. Men O‘zbekistondanman.'], ['A', "Вы говори'те по-англи'йски?", 'Inglizcha gapirasizmi?'], ['B', "Я не понима'ю. Повтори'те, пожа'луйста.", 'Tushunmadim. Qaytaring, iltimos.'], ['A', "По-англи'йски?", 'Inglizcha?'], ['B', "Нет. Я говорю' по-узбе'кски.", 'Yo‘q. Men o‘zbekcha gapiraman.']],
      writing: [['Ruscha «Tushunmayman» deb yozing', "Я не понима'ю"], ['Ruscha «Qaytaring, iltimos» deb yozing', "Повтори'те, пожа'луйста"]],
    }),
  ],
};
