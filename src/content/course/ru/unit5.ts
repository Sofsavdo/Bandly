import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT5: LangModule = {
  id: 'ru.u5', titleUz: '5-unit: Kun tartibi', descUz: 'Nima qilayotganingizni ayting: hozirgi zamon fe’llari, soat va kun qismlari.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u5l1', titleUz: 'Fe’llar: рабо́тать, чита́ть, де́лать', canDoUz: 'hozirgi zamonda nima qilayotganingizni ayta olasiz; fe’lni shaxsga qarab o‘zgartira olasiz (1-tur)',
      blocks: [
        { title: 'Hozirgi zamon bitta', body: ['Rus tilida «ishlayman» va «ishlayapman» — ikkalasi ham Я рабо́таю. Fe’l oxiri shaxsga qarab o‘zgaradi (o‘zbek tilidagi -man, -san, -di kabi):'],
          table: [{ a: 'я рабо́таю', b: 'men ishlayman', c: '-ю' }, { a: 'ты рабо́таешь', b: 'sen ishlaysan', c: '-ешь' }, { a: 'он, она́ рабо́тает', b: 'u ishlaydi', c: '-ет' }, { a: 'мы рабо́таем', b: 'biz ishlaymiz', c: '-ем' }, { a: 'вы рабо́таете', b: 'siz ishlaysiz', c: '-ете' }, { a: 'они́ рабо́тают', b: 'ular ishlaydi', c: '-ют' }] },
        { title: 'Shu qolip bilan', body: ['чита́ть (o‘qimoq): я чита́ю, ты чита́ешь… де́лать (qilmoq): Что ты де́лаешь? — Nima qilyapsan? Bu qolipni bilsangiz, yuzlab fe’lni o‘zgartira olasiz.'] },
      ],
      cards: [["рабо'тать", 'ishlamoq'], ["Я рабо'таю.", 'Men ishlayman.'], ["Ты рабо'таешь.", 'Sen ishlaysan.'], ["Он рабо'тает.", 'U ishlaydi.'], ["Мы рабо'таем.", 'Biz ishlaymiz.'], ["Вы рабо'таете.", 'Siz ishlaysiz.'], ["Они' рабо'тают.", 'Ular ishlaydi.'], ["чита'ть", 'o‘qimoq'], ["де'лать", 'qilmoq'], ["Что ты де'лаешь?", 'Nima qilyapsan?'], ["Я чита'ю.", 'Men o‘qiyapman.']],
      sentences: [["Он рабо'тает в Москве'.", ['Он', "рабо'тает", 'в', "Москве'."], 'U Moskvada ishlaydi.'], ["Мы рабо'таем тут.", ['Мы', "рабо'таем", 'тут.'], 'Biz shu yerda ishlaymiz.']],
      dialog: [['A', "Приве'т! Что ты де'лаешь?", 'Salom! Nima qilyapsan?'], ['B', "Я чита'ю. А ты?", 'O‘qiyapman. Sen-chi?'], ['A', "Я рабо'таю.", 'Men ishlayapman.'], ['B', "Хорошо'. Пока'!", 'Yaxshi. Xayr!']],
      writing: [['Ruscha «Men ishlayman» deb yozing', "Я рабо'таю"], ['Ruscha «Nima qilyapsan?» deb yozing', "Что ты де'лаешь?"], ['Ruscha «Ular ishlaydi» deb yozing (они → -ют)', "Они' рабо'тают"]],
    }),
    mk({
      id: 'ru.u5l2', titleUz: 'Soat va kun qismlari', canDoUz: 'soat nechaligini so‘ray va ayta olasiz; ertalab, kechqurun, bugun, ertaga deya olasiz',
      blocks: [
        { title: 'Кото́рый час?', body: ['Кото́рый час? = Soat necha? Javob: Сейча́с три часа́ = Hozir soat uch.', 'Yana o‘sha qoida (yosh va narxdagi kabi): 1 — час, 2–4 — часа́, 5 va undan ko‘p — часо́в. «Soat yettida» — в семь часо́в.'],
          table: [{ a: 'у́тром / днём', b: 'ertalab / kunduzi' }, { a: 'ве́чером / но́чью', b: 'kechqurun / kechasi' }, { a: 'сего́дня / за́втра', b: 'bugun / ertaga' }] },
      ],
      cards: [["у'тром", 'ertalab'], ['днём', 'kunduzi'], ["ве'чером", 'kechqurun'], ["но'чью", 'kechasi'], ["сего'дня", 'bugun'], ["за'втра", 'ertaga'], ["Кото'рый час?", 'Soat necha?'], ["Сейча'с три часа'.", 'Hozir soat uch.'], ['час', 'soat (1)'], ["часо'в", 'soat (5 va undan ko‘p)'], ["в семь часо'в", 'soat yettida']],
      sentences: [["Сего'дня я рабо'таю.", ["Сего'дня", 'я', "рабо'таю."], 'Bugun men ishlayman.'], ["У'тром я чита'ю.", ["У'тром", 'я', "чита'ю."], 'Ertalab men o‘qiyman.']],
      dialog: [['A', "Кото'рый час?", 'Soat necha?'], ['B', "Сейча'с три часа'.", 'Hozir soat uch.'], ['A', "Спаси'бо. Сего'дня я рабо'таю ве'чером.", 'Rahmat. Bugun kechqurun ishlayman.'], ['B', "А за'втра?", 'Ertaga-chi?'], ['A', "За'втра у'тром, в семь часо'в.", 'Ertaga ertalab, soat yettida.']],
      writing: [['Ruscha «Soat necha?» deb yozing', "Кото'рый час?"], ['Ruscha «Hozir soat uch» deb yozing', "Сейча'с три часа'"], ['Ruscha «Bugun men ishlayman» deb yozing', "Сего'дня я рабо'таю"]],
    }),
    mk({
      id: 'ru.u5l3', titleUz: '2-tur fe’llar: говори́ть, жить', canDoUz: 'qaysi tilda gapirishini va qayerda yashashini boshqalar haqida ham ayta olasiz',
      blocks: [
        { title: 'Ikkinchi qolip: -ишь, -ит', body: ['говори́ть (gapirmoq): я говорю́, ты говори́шь, он говори́т, мы говори́м, вы говори́те, они́ говоря́т. Farq: 1-turda -ешь, -ет; 2-turda -ишь, -ит.', 'жить (yashamoq) — o‘ziga xos: я живу́, ты живёшь, он живёт, мы живём, они́ живу́т. учи́ться (o‘qimoq, talaba bo‘lmoq): я учу́сь.'] },
      ],
      cards: [["говори'ть", 'gapirmoq'], ["Ты говори'шь по-ру'сски?", 'Ruscha gapirasanmi?'], ["Он говори'т по-англи'йски.", 'U inglizcha gapiradi.'], ["Мы говори'м по-ру'сски.", 'Biz ruscha gapiramiz.'], ["Они' говоря'т по-узбе'кски.", 'Ular o‘zbekcha gapiradi.'], ['жить', 'yashamoq'], ['Где ты живёшь?', 'Qayerda yashaysan?'], ["Он живёт в Ташке'нте.", 'U Toshkentda yashaydi.'], ["Мы живём в Москве'.", 'Biz Moskvada yashaymiz.'], ["учи'ться", 'o‘qimoq (talaba bo‘lmoq)'], ["Я учу'сь в шко'ле.", 'Men maktabda o‘qiyman.']],
      sentences: [["Она' живёт в Москве'.", ["Она'", 'живёт', 'в', "Москве'."], 'U Moskvada yashaydi.'], ["Они' говоря'т по-ру'сски.", ["Они'", "говоря'т", "по-ру'сски."], 'Ular ruscha gapiradi.']],
      dialog: [['A', 'Где ты живёшь?', 'Qayerda yashaysan?'], ['B', "Я живу' в Ташке'нте. Я учу'сь в шко'ле.", 'Toshkentda yashayman. Maktabda o‘qiyman.'], ['A', "Ты говори'шь по-ру'сски?", 'Ruscha gapirasanmi?'], ['B', "Да, немно'го. Мы говори'м по-ру'сски в шко'ле.", 'Ha, ozgina. Maktabda ruscha gapiramiz.']],
      writing: [['Ruscha «Qayerda yashaysan?» deb yozing', 'Где ты живёшь?'], ['Ruscha «U inglizcha gapiradi» deb yozing', "Он говори'т по-англи'йски"]],
    }),
  ],
};
