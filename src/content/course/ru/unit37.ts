import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT37: LangModule = {
  id: 'ru.u37', titleUz: '16-unit: Kasblar va ish joylari', descUz: 'Ko‘proq kasblar, ish joylari va ish so‘zlari: «Он эле\'ктрик», «на заводе», «смена».', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u37l1', titleUz: 'Kasblar 2', canDoUz: 'ko‘proq kasblarni nomlay olasiz va kim kim bo‘lib ishlashini ayta olasiz',
      blocks: [{ title: 'Kasb nomi', body: ['рабо́чий (ishchi), фе́рмер, эле\'ктрик, санте\'хник (santexnik), бухга́лтер, юрист, охра́нник, убо́рщик (tozalovchi), пе́карь (novvoy), парикма́хер, програ́ммист, ме́неджер.', 'Ayol kasbi ko‘pincha bir xil: Она́ юрист, она́ бухга́лтер. «Кем вы рабо́таете?» deb so‘ralsa: «Я эле\'ктрик».'] }],
      cards: [["рабо'чий", 'ishchi'], ["фе'рмер", 'fermer'], ["эле'ктрик", 'elektrik'], ["санте'хник", 'santexnik'], ["бухга'лтер", 'buxgalter'], ["юри'ст", 'huquqshunos'], ["охра'нник", 'qo‘riqchi'], ["убо'рщик", 'tozalovchi'], ["пе'карь", 'novvoy'], ["парикма'хер", 'sartarosh'], ["програ'ммист", 'dasturchi'], ["ме'неджер", 'menejer']],
      sentences: [["Он эле'ктрик.", ["Он", "эле'ктрик."], 'U elektrik.'], ["Моя' жена' бухга'лтер.", ["Моя'", "жена'", "бухга'лтер."], 'Mening rafiqam buxgalter.']],
      dialog: [['A', "Кем вы рабо'таете?", 'Kim bo‘lib ishlaysiz?'], ['B', "Я эле'ктрик. А вы?", 'Men elektrikman. Siz-chi?'], ['A', "Я бухга'лтер. А ваш брат?", 'Men buxgalterman. Akangiz-chi?'], ['B', "Он фе'рмер.", 'U fermer.']],
      writing: [['Ruscha «U elektrik» deb yozing', "Он эле'ктрик"], ['Ruscha «Mening rafiqam buxgalter» deb yozing', "Моя' жена' бухга'лтер"]],
    }),
    mk({
      id: 'ru.u37l2', titleUz: 'Ish joylari', canDoUz: 'ish joyini ayta olasiz: Я рабо́таю на заво́де, в о́фисе, на стро́йке',
      blocks: [{ title: 'в yoki на?', body: ['заво́д, фа́брика, стро́йка (qurilish), склад (ombor), о́фис, фе́рма, рестора́н, мастерска́я (ustaxona), парикма́херская, по́чта, су́пермаркет.', '«Qayerda?» savoliga: в + -е (в о́фисе, в рестора́не), ba’zan на + -е (на заво́де, на стро́йке, на фе́рме, на по́чте, на скла́де). Bu juftlikni yodlab oling.'] }],
      cards: [["заво'д", 'zavod'], ["фа'брика", 'fabrika'], ["стро'йка", 'qurilish (maydoni)'], ["склад", 'ombor'], ["о'фис", 'ofis'], ["фе'рма", 'ferma'], ["рестора'н", 'restoran'], ["мастерска'я", 'ustaxona'], ["парикма'херская", 'sartaroshxona'], ["по'чта", 'pochta'], ["на заво'де", 'zavodda'], ["на стро'йке", 'qurilishda']],
      sentences: [["Я рабо'таю на заво'де.", ["Я", "рабо'таю", "на", "заво'де."], 'Men zavodda ishlayman.'], ["Брат рабо'тает на стро'йке.", ["Брат", "рабо'тает", "на", "стро'йке."], 'Akam qurilishda ishlaydi.']],
      dialog: [['A', "Где вы рабо'таете?", 'Qayerda ishlaysiz?'], ['B', "Я рабо'таю на заво'де.", 'Men zavodda ishlayman.'], ['A', "А ва'ша жена'?", 'Rafiqangiz-chi?'], ['B', "Она' рабо'тает на заво'де.", 'U pochtada ishlaydi.']],
      writing: [['Ruscha «Men zavodda ishlayman» deb yozing', "Я рабо'таю на заво'де"], ['Ruscha «Akam qurilishda ishlaydi» deb yozing', "Брат рабо'тает на стро'йке"]],
    }),
    mk({
      id: 'ru.u37l3', titleUz: 'Ish so‘zlari', canDoUz: 'ish haqida oddiy so‘zlarni ishlata olasiz: смена, отпуск, бригада, стаж',
      blocks: [{ title: 'Ish so‘zlari', body: ['брига́да (jamoa, guruh), сме́на (smena), о́тпуск (ta’til), пре́мия (mukofot), стаж (ish staji), нача́льник (boss), колле́га (hamkasb), рабо́чий день (ish kuni).', 'Muhim: «У меня́ есть стаж» — ish stajim bor. «Я в о́тпуске» — ta’tildaman.'] }],
      cards: [["брига'да", 'brigada'], ["сме'на", 'smena'], ["о'тпуск", 'ta’til'], ["пре'мия", 'mukofot'], ["стаж", 'ish staji'], ["нача'льник", 'boshliq'], ["колле'га", 'hamkasb'], ["рабо'чий день", 'ish kuni'], ["Я в о'тпуске.", 'Men ta’tildaman.'], ["У меня' есть стаж.", 'Mening ish stajim bor.'], ["Сего'дня рабо'чий день.", 'Bugun ish kuni.'], ["Э'то мой колле'га.", 'Bu mening hamkasbim.']],
      sentences: [["Я в о'тпуске.", ["Я", "в", "о'тпуске."], 'Men ta’tildaman.'], ["У меня' есть стаж.", ["У", "меня'", "есть", "стаж."], 'Mening ish stajim bor.']],
      dialog: [['A', "Где ваш нача'льник?", 'Boshliqingiz qayerda?'], ['B', "Он на заво'де.", 'U zavodda.'], ['A', "А ваш колле'га?", 'Hamkasbingiz-chi?'], ['B', "Он в о'тпуске.", 'U ta’tilda.']],
      writing: [['Ruscha «Men ta’tildaman» deb yozing', "Я в о'тпуске"], ['Ruscha «Mening ish stajim bor» deb yozing', "У меня' есть стаж"]],
    }),
  ],
};
