import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT38: LangModule = {
  id: 'ru.u38', titleUz: '17-unit: Uy jihozlari va kundalik buyumlar', descUz: 'Uydagi narsalar: jihozlar, idish-tovoq, kiyim asboblari va ularning joyi.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u38l1', titleUz: 'Uy jihozlari', canDoUz: 'uydagi jihozlarni nomlay olasiz va qayerdaligini ayta olasiz',
      blocks: [{ title: 'Uydagi narsalar', body: ['холоди́льник (muzlatgich), плита́ (plita), стира́льная маши́на, телеви́зор, ковёр (gilam), занаве́ска (parda), ле́стница, ла́мпа, зе́ркало, по́лка.', '«Где?»: на по́лке (javonda), в холоди́льнике, на плите́. Ko‘pchilik narsa oldingi unitlardagi joy so‘zlari bilan keladi.'] }],
      cards: [["холоди'льник", 'muzlatgich'], ["плита'", 'plita'], ["стира'льная маши'на", 'kir yuvish mashinasi'], ["телеви'зор", 'televizor'], ["ковёр", 'gilam'], ["занаве'ска", 'parda'], ["ла'мпа", 'chiroq'], ["зе'ркало", 'oyna'], ["по'лка", 'javon, tokcha'], ["в холоди'льнике", 'muzlatgichda'], ["на по'лке", 'javonda'], ["на плите'", 'plitada']],
      sentences: [["Молоко' в холоди'льнике.", ["Молоко'", "в", "холоди'льнике."], 'Sut muzlatgichda.'], ["Ла'мпа на столе'.", ["Ла'мпа", "на", "столе'."], 'Chiroq stolda.']],
      dialog: [['A', "Где молоко'?", 'Sut qayerda?'], ['B', "Оно' в холоди'льнике.", 'U muzlatgichda.'], ['A', "А телеви'зор?", 'Televizor-chi?'], ['B', "Он в ко'мнате.", 'U xonada.']],
      writing: [['Ruscha «Sut muzlatgichda» deb yozing', "Молоко' в холоди'льнике"], ['Ruscha «Chiroq stolda» deb yozing', "Ла'мпа на столе'"]],
    }),
    mk({
      id: 'ru.u38l2', titleUz: 'Idish-tovoq', canDoUz: 'idish-tovoq va stol jihozlarini nomlay olasiz',
      blocks: [{ title: 'Oshxona idishlari', body: ['таре́лка (likopcha), ча́шка ✓, ло́жка, ви́лка, нож, стака́н, ча́йник, кастрю́ля, сковорода́ (tova).', '«Дайте, пожа́луйста, ви́лку» — vilka bering. «Ча́йник на плите́» — choynak plitada.'] }],
      cards: [["таре'лка", 'likopcha'], ["ло'жка", 'qoshiq'], ["ви'лка", 'vilka'], ["нож", 'pichoq'], ["стака'н", 'stakan'], ["ча'йник", 'choynak'], ["кастрю'ля", 'kastryulka'], ["сковорода'", 'tova'], ["Да'йте ви'лку.", 'Vilka bering.'], ["ло'жку", 'qoshiqni'], ["Ча'йник на плите'.", 'Choynak plitada.'], ["чи'стая таре'лка", 'toza likopcha'], ["Нож на столе'.", 'Pichoq stolda.']],
      sentences: [["Да'йте ви'лку, пожа'луйста.", ["Да'йте", "ви'лку,", "пожа'луйста."], 'Vilka bering, iltimos.'], ["Ча'йник на плите'.", ["Ча'йник", "на", "плите'."], 'Choynak plitada.']],
      dialog: [['A', "Да'йте, пожа'луйста, ло'жку.", 'Qoshiq bering, iltimos.'], ['B', "Вот ло'жка. А ви'лка?", 'Mana qoshiq. Vilka-chi?'], ['A', "Ви'лка на столе'.", 'Vilka stolda.'], ['B', "Спаси'бо.", 'Rahmat.']],
      writing: [['Ruscha «Vilka bering, iltimos» deb yozing', "Да'йте ви'лку, пожа'луйста"], ['Ruscha «Choynak plitada» deb yozing', "Ча'йник на плите'"]],
    }),
    mk({
      id: 'ru.u38l3', titleUz: 'Kundalik buyumlar', canDoUz: 'kundalik buyumlarni nomlay olasiz: sovun, tish cho‘tkasi, sochiq',
      blocks: [{ title: 'Hammom va shaxsiy narsalar', body: ['мы́ло (sovun), полоте́нце, зубна́я щётка (tish cho‘tkasi), зубна́я па́ста, шампу́нь, расчёска, бритва, косметичка.', '«Мне нужно мы́ло» — menga sovun kerak. «Где полоте́нце?» — sochiq qayerda?'] }],
      cards: [["мы'ло", 'sovun'], ["полоте'нце", 'sochiq'], ["зубна'я щётка", 'tish cho‘tkasi'], ["зубна'я па'ста", 'tish pastasi'], ["шампу'нь", 'shampun'], ["расчёска", 'taroq'], ["бри'тва", 'ustara'], ["Мне нужно' мы'ло.", 'Menga sovun kerak.'], ["Где полоте'нце?", 'Sochiq qayerda?'], ["чи'стое полоте'нце", 'toza sochiq'], ["Вот зубна'я щётка.", 'Mana tish cho‘tkasi.'], ["Мне нужна' расчёска.", 'Menga taroq kerak.']],
      sentences: [["Мне нужно' мы'ло.", ["Мне", "нужно'", "мы'ло."], 'Menga sovun kerak.'], ["Где полоте'нце?", ["Где", "полоте'нце?"], 'Sochiq qayerda?']],
      dialog: [['A', "Где полоте'нце?", 'Sochiq qayerda?'], ['B', "Вот чи'стое полоте'нце.", 'Mana toza sochiq.'], ['A', "Мне ещё нужно' мы'ло.", 'Menga yana sovun kerak.'], ['B', "Мы'ло на по'лке.", 'Sovun hammomda.']],
      writing: [['Ruscha «Menga sovun kerak» deb yozing', "Мне нужно' мы'ло"], ['Ruscha «Sochiq qayerda» deb yozing', "Где полоте'нце"]],
    }),
  ],
};
