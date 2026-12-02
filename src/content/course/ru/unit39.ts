import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT39: LangModule = {
  id: 'ru.u39', titleUz: '18-unit: Hayvonlar va tabiat', descUz: 'Uy hayvonlari, yovvoyi hayvonlar, daraxt, daryo, tog‘: tabiat haqida oddiy gaplar.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u39l1', titleUz: 'Hayvonlar', canDoUz: 'hayvonlarni nomlay olasiz va «у меня есть…» bilan ayta olasiz',
      blocks: [{ title: 'Hayvonlar', body: ['соба́ка (it), ко́шка (mushuk), ло́шадь (ot), коро́ва (sigir), овца́, коза́, ку́рица ✓, ры́ба ✓, пти́ца (qush), верблю́д (tuya), волк, медве́дь.', '«У меня́ есть соба́ка» — mening itim bor. Ko‘p hayvon nomi «она́» (ayol jinsi): ко́шка, коро́ва, ло́шадь.'] }],
      cards: [["соба'ка", 'it'], ["ко'шка", 'mushuk'], ["ло'шадь", 'ot'], ["коро'ва", 'sigir'], ["овца'", 'qo‘y'], ["коза'", 'echki'], ["пти'ца", 'qush'], ["верблю'д", 'tuya'], ["волк", 'bo‘ri'], ["медве'дь", 'ayiq'], ["У меня' есть соба'ка.", 'Mening itim bor.'], ["Ко'шка до'ма.", 'Mushuk uyda.'], ["на фе'рме", 'fermada']],
      sentences: [["У меня' есть соба'ка.", ["У", "меня'", "есть", "соба'ка."], 'Mening itim bor.'], ["Ко'шка до'ма.", ["Ко'шка", "до'ма."], 'Mushuk uyda.']],
      dialog: [['A', "У вас есть соба'ка?", 'Itingiz bormi?'], ['B', "Да, и ко'шка.", 'Ha, va mushuk ham.'], ['A', "А коро'ва?", 'Sigir-chi?'], ['B', "Коро'ва на фе'рме.", 'Sigir fermada.']],
      writing: [['Ruscha «Mening itim bor» deb yozing', "У меня' есть соба'ка"], ['Ruscha «Mushuk uyda» deb yozing', "Ко'шка до'ма"]],
    }),
    mk({
      id: 'ru.u39l2', titleUz: 'Tabiat', canDoUz: 'tabiat ob’ektlarini nomlay olasiz: daraxt, daryo, tog‘, o‘rmon',
      blocks: [{ title: 'Tabiat so‘zlari', body: ['де́рево (daraxt), цвето́к (gul), река́ (daryo), гора́ (tog‘), лес (o‘rmon), по́ле (dala), о́зеро, пля́ж, не́бо (osmon), со́лнце ✓, луна́, зве́зда.', 'Qayerda?: в лесу́ (o‘rmonda), на реке́, в гора́х, на по́ле. «Лес» da -у bilan: в лесу́.'] }],
      cards: [["де'рево", 'daraxt'], ["цвето'к", 'gul'], ["река'", 'daryo'], ["гора'", 'tog‘'], ["лес", 'o‘rmon'], ["по'ле", 'dala'], ["о'зеро", 'ko‘l'], ["не'бо", 'osmon'], ["луна'", 'oy'], ["звезда'", 'yulduz'], ["в лесу'", 'o‘rmonda'], ["на реке'", 'daryoda']],
      sentences: [["Мы в лесу'.", ["Мы", "в", "лесу'."], 'Biz o‘rmondamiz.'], ["Дом на реке'.", ["Дом", "на", "реке'."], 'Uy daryo bo‘yida.']],
      dialog: [['A', "Где вы живёте?", 'Qayerda yashaysiz?'], ['B', "Мы живём на реке'.", 'Biz daryo bo‘yida yashaymiz.'], ['A', "Там лес?", 'U yerda o‘rmon bormi?'], ['B', "Да, и гора' далеко'.", 'Ha, tog‘ esa uzoqda.']],
      writing: [['Ruscha «Biz o‘rmondamiz» deb yozing', "Мы в лесу'"], ['Ruscha «Uy daryo bo‘yida» deb yozing', "Дом на реке'"]],
    }),
    mk({
      id: 'ru.u39l3', titleUz: 'Sabzavot ekish va ferma', canDoUz: 'fermada ishlarni ayta olasiz: сажаю, поливаю, собираю',
      blocks: [{ title: 'Ferma fe’llari', body: ['сажа́ть (ekmoq), полива́ть (sug‘ormoq), собира́ть (yig‘moq), корми́ть (boqmoq), расти́ (o‘smoq). Hozirgi zamon: я сажа́ю, я полива́ю, я собира́ю, я кормлю́.', 'Qolip: «Я полива́ю цветы́» — gullarni sug‘oraman. «Я кормлю́ ко́шку» — mushukni boqaman.'] }],
      cards: [["сажа'ть", 'ekmoq'], ["полива'ть", 'sug‘ormoq'], ["собира'ть", 'yig‘moq'], ["корми'ть", 'boqmoq'], ["сажа'ю", 'ekaman'], ["полива'ю", 'sug‘oraman'], ["собира'ю", 'yig‘aman'], ["кормлю'", 'boqaman'], ["Я полива'ю цветы'.", 'Gullarni sug‘oraman.'], ["Я кормлю' ко'шку.", 'Mushukni boqaman.'], ["Мы сажа'ем де'ревья.", 'Daraxt ekamiz.'], ["Я собира'ю я'блоки.", 'Olma yig‘aman.']],
      sentences: [["Я полива'ю цветы'.", ["Я", "полива'ю", "цветы'."], 'Gullarni sug‘oraman.'], ["Я кормлю' ко'шку.", ["Я", "кормлю'", "ко'шку."], 'Mushukni boqaman.']],
      dialog: [['A', "Что ты де'лаешь?", 'Nima qilyapsan?'], ['B', "Я полива'ю цветы'.", 'Gullarni sug‘oryapman.'], ['A', "А я кормлю' ко'шку.", 'Men esa mushukni boqyapman.'], ['B', "Хорошо'.", 'Yaxshi.']],
      writing: [['Ruscha «Gullarni sug‘oraman» deb yozing', "Я полива'ю цветы'"], ['Ruscha «Mushukni boqaman» deb yozing', "Я кормлю' ко'шку"]],
    }),
  ],
};
