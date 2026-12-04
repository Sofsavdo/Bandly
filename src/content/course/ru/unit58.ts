import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT58: LangModule = {
  id: 'ru.u58', titleUz: '58-unit: Ish hayoti (B2)', descUz: 'Rezyume va ish suhbati, maosh oshirishni so‘rash, jamoadagi nizo.',
  lessons: [
    mk({
      id: 'ru.u58l1', titleUz: 'Ish suhbati', canDoUz: 'ish suhbatida tajribangiz va kuchli tomonlaringiz haqida gapira olasiz',
      blocks: [{ title: 'Собесе́дование', body: ['Расскажи́те о себе́ — O‘zingiz haqingizda gapirib bering. У меня́ три го́да о́пыта — Uch yillik tajribam bor.', 'Мои́ си́льные стороны́ — kuchli tomonlarim. Почему́ вы хоти́те рабо́тать у нас? — Nega bizda ishlamoqchisiz?'] }],
      cards: [["собесе'дование", 'ish suhbati'], ["Расскажи'те о себе'.", 'O‘zingiz haqingizda gapirib bering.'], ["о'пыт", 'tajriba'], ["У меня' три го'да о'пыта.", 'Uch yillik tajribam bor.'], ["о'пыта", 'tajriba (qaratqich)'], ["си'льная сторона'", 'kuchli tomon'], ["Моя' си'льная сторона' — рабо'та в кома'нде.", 'Kuchli tomonim — jamoada ishlash.'], ["кома'нде", 'jamoada'], ["Почему' вы хоти'те рабо'тать у нас?", 'Nega bizda ishlamoqchisiz?'], ["развива'ться", 'rivojlanmoq'], ["Я хочу' развива'ться.", 'Rivojlanmoqchiman.'], ["резюме'", 'rezyume']],
      sentences: [["У меня' три го'да о'пыта.", ["У", "меня'", "три", "го'да", "о'пыта."], 'Uch yillik tajribam bor.'], ["Я хочу' развива'ться.", ["Я", "хочу'", "развива'ться."], 'Rivojlanmoqchiman.']],
      dialog: [['A', "Расскажи'те о себе'.", 'O‘zingiz haqingizda gapirib bering.'], ['B', "У меня' три го'да о'пыта. Моя' си'льная сторона' — рабо'та в кома'нде.", 'Uch yillik tajribam bor. Kuchli tomonim — jamoada ishlash.'], ['A', "Почему' вы хоти'те рабо'тать у нас?", 'Nega bizda ishlamoqchisiz?'], ['B', "Я хочу' развива'ться.", 'Rivojlanmoqchiman.']],
      writing: [['Ruscha «Uch yillik tajribam bor» deb yozing', "У меня' три го'да о'пыта"], ['Ruscha «Rivojlanmoqchiman» deb yozing', "Я хочу' развива'ться"]],
    }),
    mk({
      id: 'ru.u58l2', titleUz: 'Maosh oshirishni so‘rash', canDoUz: 'maosh oshirishni asoslab so‘ray olasiz',
      blocks: [{ title: 'Повыше́ние зарпла́ты', body: ['Я хоте́л бы обсуди́ть повыше́ние зарпла́ты — Maosh oshirishni muhokama qilmoqchi edim.', 'Dalil: Я вы́полнил все зада́чи — Barcha vazifalarni bajardim. Rozilik: Э́то справедли́во — Bu adolatli.'] }],
      cards: [["обсуди'ть", 'muhokama qilmoq'], ["повыше'ние зарпла'ты", 'maosh oshishi'], ["Я хоте'л бы обсуди'ть повыше'ние зарпла'ты.", 'Maosh oshirishni muhokama qilmoqchi edim.'], ["вы'полнил", 'bajardi'], ["зада'чи", 'vazifalar'], ["Я вы'полнил все зада'чи.", 'Barcha vazifalarni bajardim.'], ["все", 'hamma, barcha'], ["справедли'во", 'adolatli'], ["Э'то справедли'во.", 'Bu adolatli.'], ["рассмо'трим", 'ko‘rib chiqamiz'], ["Мы рассмо'трим ва'шу про'сьбу.", 'So‘rovingizni ko‘rib chiqamiz.'], ["про'сьбу", 'iltimos, so‘rov']],
      sentences: [["Я вы'полнил все зада'чи.", ["Я", "вы'полнил", "все", "зада'чи."], 'Barcha vazifalarni bajardim.'], ["Э'то справедли'во.", ["Э'то", "справедли'во."], 'Bu adolatli.']],
      dialog: [['A', "Я хоте'л бы обсуди'ть повыше'ние зарпла'ты.", 'Maosh oshirishni muhokama qilmoqchi edim.'], ['B', "Почему'?", 'Nega?'], ['A', "Я вы'полнил все зада'чи.", 'Barcha vazifalarni bajardim.'], ['B', "Хорошо', мы рассмо'трим ва'шу про'сьбу.", 'Yaxshi, so‘rovingizni ko‘rib chiqamiz.']],
      writing: [['Ruscha «Barcha vazifalarni bajardim» deb yozing', "Я вы'полнил все зада'чи"], ['Ruscha «Bu adolatli» deb yozing', "Э'то справедли'во"]],
    }),
    mk({
      id: 'ru.u58l3', titleUz: 'Jamoadagi nizo', canDoUz: 'muammoni muloyim aytib, yechim taklif qila olasiz',
      blocks: [{ title: 'Конфли́кт', body: ['Я не хочу́ жа́ловаться, но … — Shikoyat qilmoqchi emasman, lekin … Рабо́та распределена́ нера́вно — Ish notekis taqsimlangan.', 'Произошло́ недоразуме́ние — Tushunmovchilik bo‘ldi. Дава́йте вме́сте найдём реше́ние — Keling, birga yechim topaylik.'] }],
      cards: [["конфли'кт", 'nizo'], ["жа'ловаться", 'shikoyat qilmoq'], ["распределена'", 'taqsimlangan'], ["нера'вно", 'notekis'], ["Я не хочу' жа'ловаться, но рабо'та распределена' нера'вно.", 'Shikoyat qilmoqchi emasman, lekin ish notekis taqsimlangan.'], ["недоразуме'ние", 'tushunmovchilik'], ["Произошло' недоразуме'ние.", 'Tushunmovchilik bo‘ldi.'], ["реше'ние", 'yechim'], ["найдём", 'topamiz'], ["Дава'йте вме'сте найдём реше'ние.", 'Keling, birga yechim topaylik.'], ["вме'сте", 'birga'], ["Дава'йте обсу'дим.", 'Keling, muhokama qilaylik.']],
      sentences: [["Произошло' недоразуме'ние.", ["Произошло'", "недоразуме'ние."], 'Tushunmovchilik bo‘ldi.'], ["Дава'йте вме'сте найдём реше'ние.", ["Дава'йте", "вме'сте", "найдём", "реше'ние."], 'Keling, birga yechim topaylik.']],
      dialog: [['A', "Я не хочу' жа'ловаться, но рабо'та распределена' нера'вно.", 'Shikoyat qilmoqchi emasman, lekin ish notekis taqsimlangan.'], ['B', "Дава'йте обсу'дим.", 'Keling, muhokama qilaylik.'], ['A', "Мо'жет быть, произошло' недоразуме'ние.", 'Balki tushunmovchilik bo‘lgandir.'], ['B', "Дава'йте вме'сте найдём реше'ние.", 'Keling, birga yechim topaylik.']],
      writing: [['Ruscha «Tushunmovchilik bo‘ldi» deb yozing', "Произошло' недоразуме'ние"], ['Ruscha «Keling, birga yechim topaylik» deb yozing', "Дава'йте вме'сте найдём реше'ние"]],
    }),
  ],
};
