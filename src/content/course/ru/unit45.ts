import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT45: LangModule = {
  id: 'ru.u45', titleUz: '45-unit: Aniqlovchi gap: кото́рый', descUz: 'кото́рый, кото́рая, кото́рые; то, что; тот, кто.',
  lessons: [
    mk({
      id: 'ru.u45l1', titleUz: 'кото́рый — …digan (ega)', canDoUz: 'odamni u nima qilishi bilan tasvirlay olasiz',
      blocks: [{ title: 'кото́рый / кото́рая / кото́рые', body: ['Ot jinsiga mos: друг, кото́рый живёт в Москве́ — Moskvada yashaydigan do‘st; же́нщина, кото́рая рабо́тает в ба́нке — bankda ishlaydigan ayol.', 'Ko‘plik: лю́ди, кото́рые прие́хали вчера́ — kecha kelgan odamlar. Oldidan vergul qo‘yiladi.'] }],
      cards: [["кото'рый", 'qaysi … (erkak)'], ["кото'рая", 'qaysi … (ayol)'], ["кото'рые", 'qaysi … (ko‘plik)'], ["живёт", 'yashaydi'], ["в Москве'", 'Moskvada'], ["Э'то друг, кото'рый живёт в Москве'.", 'Bu Moskvada yashaydigan do‘stim.'], ["же'нщина", 'ayol'], ["в ба'нке", 'bankda'], ["Э'то же'нщина, кото'рая рабо'тает в ба'нке.", 'Bu bankda ishlaydigan ayol.'], ["лю'ди", 'odamlar'], ["прие'хали", 'kelishdi'], ["Э'то лю'ди, кото'рые прие'хали вчера'.", 'Bular kecha kelgan odamlar.']],
      sentences: [["Э'то друг, кото'рый живёт в Москве'.", ["Э'то", "друг,", "кото'рый", "живёт", "в", "Москве'."], 'Bu Moskvada yashaydigan do‘stim.'], ["Э'то же'нщина, кото'рая рабо'тает в ба'нке.", ["Э'то", "же'нщина,", "кото'рая", "рабо'тает", "в", "ба'нке."], 'Bu bankda ishlaydigan ayol.']],
      dialog: [['A', "Кто э'то?", 'Bu kim?'], ['B', "Э'то друг, кото'рый живёт в Москве'.", 'Bu Moskvada yashaydigan do‘stim.'], ['A', "А кто э'то?", 'Bu-chi?'], ['B', "Э'то же'нщина, кото'рая рабо'тает в ба'нке.", 'Bu bankda ishlaydigan ayol.']],
      writing: [['Ruscha «Bu Moskvada yashaydigan do‘stim» deb yozing', "Э'то друг, кото'рый живёт в Москве'"], ['Ruscha «Bular kecha kelgan odamlar» deb yozing', "Э'то лю'ди, кото'рые прие'хали вчера'"]],
    }),
    mk({
      id: 'ru.u45l2', titleUz: 'кото́рого, кото́рую, в кото́ром', canDoUz: 'narsa va joyni “men …gan” deb tasvirlay olasiz',
      blocks: [{ title: 'Kelishik bilan', body: ['кото́рый ham kelishik oladi: кни́га, кото́рую я чита́ю — men o‘qiyotgan kitob; челове́к, кото́рого я жду — men kutayotgan odam.', 'Joy: дом, в кото́ром я живу́ — men yashaydigan uy; го́род, в кото́ром я роди́лся — men tug‘ilgan shahar.'] }],
      cards: [["кото'рую", 'qaysini (ayol)'], ["кни'га", 'kitob'], ["чита'ю", 'o‘qiyapman'], ["Кни'га, кото'рую я чита'ю.", 'Men o‘qiyotgan kitob.'], ["кото'рого", 'qaysini (erkak)'], ["жду", 'kutyapman'], ["Челове'к, кото'рого я жду.", 'Men kutayotgan odam.'], ["в кото'ром", 'qaysida'], ["живу'", 'yashayman'], ["Дом, в кото'ром я живу'.", 'Men yashaydigan uy.'], ["роди'лся", 'tug‘ildi (erkak)'], ["Го'род, в кото'ром я роди'лся.", 'Men tug‘ilgan shahar.']],
      sentences: [["Дом, в кото'ром я живу'.", ["Дом,", "в", "кото'ром", "я", "живу'."], 'Men yashaydigan uy.'], ["Кни'га, кото'рую я чита'ю.", ["Кни'га,", "кото'рую", "я", "чита'ю."], 'Men o‘qiyotgan kitob.']],
      dialog: [['A', "Э'то ваш дом?", 'Bu sizning uyingizmi?'], ['B', "Да, э'то дом, в кото'ром я живу'.", 'Ha, bu men yashaydigan uy.'], ['A', "А э'то?", 'Bu-chi?'], ['B', "Э'то го'род, в кото'ром я роди'лся.", 'Bu men tug‘ilgan shahar.']],
      writing: [['Ruscha «Men yashaydigan uy» deb yozing', "Дом, в кото'ром я живу'"], ['Ruscha «Men o‘qiyotgan kitob» deb yozing', "Кни'га, кото'рую я чита'ю"]],
    }),
    mk({
      id: 'ru.u45l3', titleUz: 'то, что va тот, кто', canDoUz: '“siz aytgan narsa”, “ishlagan kishi” kabi iboralarni tuza olasiz',
      blocks: [{ title: 'то, что / тот, кто', body: ['то, что = “… narsa”: Я по́нял то, что вы сказа́ли — Siz aytgan narsani tushundim. всё, что — hamma narsa: Э́то всё, что я зна́ю.', 'тот, кто = “… kishi”: Тот, кто мно́го рабо́тает, мно́го получа́ет — Ko‘p ishlagan ko‘p oladi.'] }],
      cards: [["то, что", '… narsa(ni)'], ["по'нял", 'tushundim (erkak)'], ["сказа'ли", 'aytdingiz'], ["Я по'нял то, что вы сказа'ли.", 'Siz aytgan narsani tushundim.'], ["тот, кто", '… kishi'], ["мно'го", 'ko‘p'], ["получа'ет", 'oladi'], ["Тот, кто мно'го рабо'тает, мно'го получа'ет.", 'Ko‘p ishlagan ko‘p oladi.'], ["всё, что", 'hamma narsa'], ["зна'ю", 'bilaman'], ["Э'то всё, что я зна'ю.", 'Bilganim shu, xolos.'], ["сде'лайте", 'qiling'], ["Сде'лайте то, что сказа'л врач.", 'Shifokor aytganini qiling.'], ["Вы по'няли?", 'Tushundingizmi?']],
      sentences: [["Я по'нял то, что вы сказа'ли.", ["Я", "по'нял", "то,", "что", "вы", "сказа'ли."], 'Siz aytgan narsani tushundim.'], ["Э'то всё, что я зна'ю.", ["Э'то", "всё,", "что", "я", "зна'ю."], 'Bilganim shu, xolos.']],
      dialog: [['A', "Вы по'няли?", 'Tushundingizmi?'], ['B', "Да, я по'нял то, что вы сказа'ли.", 'Ha, siz aytgan narsani tushundim.'], ['A', "Сде'лайте то, что сказа'л врач.", 'Shifokor aytganini qiling.'], ['B', "Хорошо'. Э'то всё, что я зна'ю.", 'Yaxshi. Bilganim shu, xolos.']],
      writing: [['Ruscha «Siz aytgan narsani tushundim» deb yozing', "Я по'нял то, что вы сказа'ли"], ['Ruscha «Bilganim shu xolos» deb yozing', "Э'то всё, что я зна'ю"]],
    }),
  ],
};
