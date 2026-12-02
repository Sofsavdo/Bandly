import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT9: LangModule = {
  id: 'ru.u9', titleUz: '9-unit: Salomatlik', descUz: 'Qayeringiz og‘riyotganini ayting, shifokor va dorixonada tushunib gaplashing, ahvolingizni tushuntiring.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u9l1', titleUz: 'Tana va og‘riq: боли́т', canDoUz: 'tana a’zolarini nomlay olasiz va qayeringiz og‘riyotganini ayta olasiz',
      blocks: [
        { title: 'У меня́ боли́т …', body: ['У меня́ боли́т голова́ = Boshim og‘riyapti (so‘zma-so‘z: «menda bosh og‘riyapti»). Shifokor so‘raydi: Что у вас боли́т? — Qayeringiz og‘riyapti?', 'Ahvol: Мне пло́хо = Ahvolim yomon (o‘zimni yomon his qilyapman). Я здоро́в (erkak) / Я здоро́ва (ayol) = Sog‘man.'] },
      ],
      cards: [["голова'", 'bosh'], ["го'рло", 'tomoq'], ["живо'т", 'qorin'], ['зуб', 'tish'], ["рука'", 'qo‘l'], ["нога'", 'oyoq'], ["спина'", 'bel, orqa'], ["боли'т", 'og‘riyapti'], ["У меня' боли'т голова'.", 'Boshim og‘riyapti.'], ["Что у вас боли'т?", 'Qayeringiz og‘riyapti?'], ["Мне пло'хо.", 'Ahvolim yomon.'], ["Я здоро'в.", 'Men sog‘man (erkak).'], ["Я здоро'ва.", 'Men sog‘man (ayol).']],
      sentences: [["У меня' боли'т го'рло.", ['У', "меня'", "боли'т", "го'рло."], 'Tomog‘im og‘riyapti.'], ["У меня' боли'т спина'.", ['У', "меня'", "боли'т", "спина'."], 'Belim og‘riyapti.']],
      dialog: [['A', "Здра'вствуйте! Что у вас боли'т?", 'Assalomu alaykum! Qayeringiz og‘riyapti?'], ['B', "У меня' боли'т голова' и го'рло.", 'Boshim va tomog‘im og‘riyapti.'], ['A', "А живо'т?", 'Qorningiz-chi?'], ['B', "Нет, живо'т не боли'т.", 'Yo‘q, qornim og‘rimayapti.']],
      writing: [['Ruscha «Boshim og‘riyapti» deb yozing', "У меня' боли'т голова'"], ['Ruscha «Qayeringiz og‘riyapti?» deb yozing', "Что у вас боли'т?"]],
    }),
    mk({
      id: 'ru.u9l2', titleUz: 'Shifokor va dorixona', canDoUz: 'belgilaringizni (isitma, yo‘tal) ayta olasiz, dorixonadan dori so‘ray olasiz, tez yordam chaqira olasiz',
      blocks: [
        { title: 'Kerakli iboralar', body: ['Мне ну́жен врач = Menga shifokor kerak. У меня́ температу́ра = Isitmam bor. Dorixonada: Да́йте, пожа́луйста, лека́рство от ка́шля = Yo‘talga dori bering, iltimos.', 'Favqulodda holatda: Вы́зовите ско́рую! = Tez yordam chaqiring! Rossiyada tez yordam raqami — 103 (yagona raqam — 112).'] },
      ],
      cards: [["температу'ра", 'harorat, isitma'], ["У меня' температу'ра.", 'Isitmam bor.'], ["ка'шель", 'yo‘tal'], ["на'сморк", 'tumov'], ["лека'рство", 'dori'], ["табле'тка", 'tabletka'], ["Да'йте, пожа'луйста, лека'рство от ка'шля.", 'Yo‘talga dori bering, iltimos.'], ["реце'пт", 'retsept'], ["Мне ну'жен врач.", 'Menga shifokor kerak.'], ["Вы'зовите ско'рую!", 'Tez yordam chaqiring!'], ["три ра'за в день", 'kuniga uch mahal']],
      sentences: [["У меня' ка'шель и на'сморк.", ['У', "меня'", "ка'шель", 'и', "на'сморк."], 'Menda yo‘tal va tumov bor.'], ["Мне ну'жен врач.", ['Мне', "ну'жен", 'врач.'], 'Menga shifokor kerak.']],
      dialog: [['A', "Здра'вствуйте! У меня' ка'шель и температу'ра.", 'Assalomu alaykum! Yo‘tal va isitmam bor.'], ['B', "Вот лека'рство. Три ра'за в день.", 'Mana dori. Kuniga uch mahal.'], ['A', "Спаси'бо! Ско'лько сто'ит?", 'Rahmat! Qancha turadi?'], ['B', "Пятьсо'т рубле'й.", 'Besh yuz rubl.']],
      writing: [['Ruscha «Menga shifokor kerak» deb yozing', "Мне ну'жен врач"], ['Ruscha «Isitmam bor» deb yozing', "У меня' температу'ра"], ['Ruscha «Tez yordam chaqiring!» deb yozing', "Вы'зовите ско'рую!"]],
    }),
    mk({
      id: 'ru.u9l3', titleUz: 'Ahvol: Как вы себя́ чу́вствуете?', canDoUz: 'o‘zingizni qanday his qilayotganingizni ayta olasiz, kasal odamga tilak bildira olasiz',
      blocks: [
        { title: 'His-tuyg‘u va ahvol', body: ['Как вы себя́ чу́вствуете? = O‘zingizni qanday his qilyapsiz? (чу́вствуете — «chustvuyete», birinchi «в» aytilmaydi). Javob: Я чу́вствую себя́ хорошо́ / пло́хо.', 'Jinsga e’tibor: Я уста́л (erkak) / Я уста́ла (ayol) = Charchadim. Kasal odamga: Выздора́вливайте! = Tuzalib keting!'] },
      ],
      cards: [["Как вы себя' чу'вствуете?", 'O‘zingizni qanday his qilyapsiz?'], ["Я чу'вствую себя' хорошо'.", 'O‘zimni yaxshi his qilyapman.'], ["пло'хо", 'yomon'], ["Я уста'л.", 'Charchadim (erkak).'], ["Я уста'ла.", 'Charchadim (ayol).'], ["отдыха'ть", 'dam olmoq'], ['спать', 'uxlamoq'], ["Мне ну'жно отдохну'ть.", 'Men dam olishim kerak.'], ["Выздора'вливайте!", 'Tuzalib keting!'], ["Всё хорошо'.", 'Hammasi yaxshi.']],
      sentences: [["Я уста'ла. Мне ну'жно отдохну'ть.", ['Я', "уста'ла.", 'Мне', "ну'жно", "отдохну'ть."], 'Charchadim. Dam olishim kerak.'], ["Всё хорошо', спаси'бо.", ['Всё', "хорошо',", "спаси'бо."], 'Hammasi yaxshi, rahmat.']],
      dialog: [['A', "Как вы себя' чу'вствуете?", 'O‘zingizni qanday his qilyapsiz?'], ['B', "Пло'хо. У меня' температу'ра.", 'Yomon. Isitmam bor.'], ['A', "Вам ну'жно отдыха'ть и спать. Выздора'вливайте!", 'Dam olishingiz va uxlashingiz kerak. Tuzalib keting!'], ['B', "Спаси'бо!", 'Rahmat!']],
      writing: [['Ruscha «Charchadim» deb yozing (ayol)', "Я уста'ла"], ['Ruscha «Tuzalib keting!» deb yozing', "Выздора'вливайте!"]],
    }),
  ],
};
