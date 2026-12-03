import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT49: LangModule = {
  id: 'ru.u49', titleUz: '49-unit: Ish joyida (B1)', descUz: 'Yig‘ilish va hisobot, ta’til va ruxsat so‘rash, muammoni xabar qilish.',
  lessons: [
    mk({
      id: 'ru.u49l1', titleUz: 'Yig‘ilish va hisobot', canDoUz: 'yig‘ilish va muddatlar haqida gapira olasiz',
      blocks: [{ title: 'Ofis so‘zlari', body: ['совеща́ние — yig‘ilish, отчёт — hisobot, сдать отчёт — hisobotni topshirmoq, срок — muddat.', 'Совеща́ние перенесли́ — Yig‘ilishni ko‘chirishdi. Мне ну́жно сдать отчёт до пя́тницы — Hisobotni jumagacha topshirishim kerak.'] }],
      cards: [["совеща'ние", 'yig‘ilish'], ["отчёт", 'hisobot'], ["сдать отчёт", 'hisobotni topshirmoq'], ["ну'жно", 'kerak'], ["до пя'тницы", 'jumagacha'], ["Мне ну'жно сдать отчёт до пя'тницы.", 'Hisobotni jumagacha topshirishim kerak.'], ["перенесли'", 'ko‘chirishdi'], ["Совеща'ние перенесли'.", 'Yig‘ilishni ko‘chirishdi.'], ["срок", 'muddat'], ["Како'й срок?", 'Muddat qanday?'], ["колле'га", 'hamkasb'], ["прийти'", 'kelmoq'], ["на совеща'ние", 'yig‘ilishga'], ["Я не смогу' прийти' на совеща'ние.", 'Yig‘ilishga kela olmayman.'], ["Сего'дня есть совеща'ние?", 'Bugun yig‘ilish bormi?'], ["А отчёт?", 'Hisobot-chi?']],
      sentences: [["Совеща'ние перенесли'.", ["Совеща'ние", "перенесли'."], 'Yig‘ilishni ko‘chirishdi.'], ["Мне ну'жно сдать отчёт до пя'тницы.", ["Мне", "ну'жно", "сдать", "отчёт", "до", "пя'тницы."], 'Hisobotni jumagacha topshirishim kerak.']],
      dialog: [['A', "Сего'дня есть совеща'ние?", 'Bugun yig‘ilish bormi?'], ['B', "Нет, совеща'ние перенесли'.", 'Yo‘q, yig‘ilishni ko‘chirishdi.'], ['A', "А отчёт?", 'Hisobot-chi?'], ['B', "Мне ну'жно сдать отчёт до пя'тницы.", 'Hisobotni jumagacha topshirishim kerak.']],
      writing: [['Ruscha «Yig‘ilishni ko‘chirishdi» deb yozing', "Совеща'ние перенесли'"], ['Ruscha «Yig‘ilishga kela olmayman» deb yozing', "Я не смогу' прийти' на совеща'ние"]],
    }),
    mk({
      id: 'ru.u49l2', titleUz: 'Ta’til va ruxsat so‘rash', canDoUz: 'boshliqdan muloyim ruxsat so‘ray olasiz',
      blocks: [{ title: 'О́тпуск', body: ['о́тпуск — ta’til, взять о́тпуск — ta’til olmoq, больни́чный — kasallik varaqasi, заявле́ние — ariza.', 'Мо́жно сего́дня уйти́ пора́ньше? — Bugun ertaroq ketsam bo‘ladimi? Напиши́те заявле́ние — Ariza yozing.'] }],
      cards: [["о'тпуск", 'ta’til'], ["взять", 'olmoq'], ["Я хочу' взять о'тпуск.", 'Ta’til olmoqchiman.'], ["больни'чный", 'kasallik varaqasi'], ["У меня' больни'чный.", 'Menda kasallik varaqasi bor.'], ["уйти'", 'ketmoq'], ["пора'ньше", 'ertaroq'], ["Мо'жно сего'дня уйти' пора'ньше?", 'Bugun ertaroq ketsam bo‘ladimi?'], ["заявле'ние", 'ariza'], ["напиши'те", 'yozing'], ["Напиши'те заявле'ние.", 'Ariza yozing.'], ["подписа'л", 'imzoladi'], ["Нача'льник подписа'л заявле'ние.", 'Boshliq arizani imzoladi.'], ["Что случи'лось?", 'Nima bo‘ldi?'], ["Мне ну'жно к врачу'.", 'Shifokorga borishim kerak.']],
      sentences: [["Я хочу' взять о'тпуск.", ["Я", "хочу'", "взять", "о'тпуск."], 'Ta’til olmoqchiman.'], ["Мо'жно сего'дня уйти' пора'ньше?", ["Мо'жно", "сего'дня", "уйти'", "пора'ньше?"], 'Bugun ertaroq ketsam bo‘ladimi?']],
      dialog: [['A', "Мо'жно сего'дня уйти' пора'ньше?", 'Bugun ertaroq ketsam bo‘ladimi?'], ['B', "Что случи'лось?", 'Nima bo‘ldi?'], ['A', "Мне ну'жно к врачу'.", 'Shifokorga borishim kerak.'], ['B', "Хорошо'. Напиши'те заявле'ние.", 'Yaxshi. Ariza yozing.']],
      writing: [['Ruscha «Ta’til olmoqchiman» deb yozing', "Я хочу' взять о'тпуск"], ['Ruscha «Bugun ertaroq ketsam bo‘ladimi» deb yozing', "Мо'жно сего'дня уйти' пора'ньше"]],
    }),
    mk({
      id: 'ru.u49l3', titleUz: 'Muammoni xabar qilish', canDoUz: 'ishdagi muammoni aniq xabar qila olasiz',
      blocks: [{ title: 'Пробле́ма', body: ['У нас пробле́ма — Bizda muammo bor. Стано́к слома́лся — Stanok buzildi. В проду́кции брак — Mahsulotda nuqson bor.', 'Что мне де́лать? — Nima qilishim kerak? Сро́чно сообщи́те нача́льнику — Zudlik bilan boshliqqa xabar bering.'] }],
      cards: [["пробле'ма", 'muammo'], ["У нас пробле'ма.", 'Bizda muammo bor.'], ["стано'к", 'stanok, uskuna'], ["слома'лся", 'buzildi'], ["Стано'к слома'лся.", 'Stanok buzildi.'], ["брак", 'nuqsonli mahsulot'], ["в проду'кции", 'mahsulotda'], ["В проду'кции брак.", 'Mahsulotda nuqson bor.'], ["сро'чно", 'zudlik bilan'], ["сообщи'те", 'xabar bering'], ["нача'льнику", 'boshliqqa'], ["Сро'чно сообщи'те нача'льнику.", 'Zudlik bilan boshliqqa xabar bering.'], ["Что мне де'лать?", 'Nima qilishim kerak?'], ["час наза'д", 'bir soat oldin'], ["Давно'?", 'Ancha bo‘ldimi?']],
      sentences: [["Стано'к слома'лся.", ["Стано'к", "слома'лся."], 'Stanok buzildi.'], ["У нас пробле'ма.", ["У", "нас", "пробле'ма."], 'Bizda muammo bor.']],
      dialog: [['A', "У нас пробле'ма. Стано'к слома'лся.", 'Bizda muammo bor. Stanok buzildi.'], ['B', "Давно'?", 'Ancha bo‘ldimi?'], ['A', "Час наза'д. Что мне де'лать?", 'Bir soat oldin. Nima qilishim kerak?'], ['B', "Сро'чно сообщи'те нача'льнику.", 'Zudlik bilan boshliqqa xabar bering.']],
      writing: [['Ruscha «Stanok buzildi» deb yozing', "Стано'к слома'лся"], ['Ruscha «Bizda muammo bor» deb yozing', "У нас пробле'ма"]],
    }),
  ],
};
