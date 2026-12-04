import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT52: LangModule = {
  id: 'ru.u52', titleUz: '51-unit: Fikr va munozara', descUz: 'Fikr bildirish, rozilik va e’tiroz, ikki tomonlama baho.',
  lessons: [
    mk({
      id: 'ru.u52l1', titleUz: 'Fikr: по-мо́ему, я ду́маю, что', canDoUz: 'fikringizni sababi bilan ayta olasiz',
      blocks: [{ title: 'Fikr bildirish', body: ['по-мо́ему — menimcha, я ду́маю, что … — … deb o‘ylayman, мне ка́жется — menga shunday tuyuladi.', 'Sabab: потому́ что — chunki: Потому́ что без языка́ тру́дно — Chunki tilsiz qiyin.'] }],
      cards: [["по-мо'ему", 'menimcha'], ["я ду'маю, что", 'men … deb o‘ylayman'], ["язы'к", 'til'], ["ва'жен", 'muhim'], ["Я ду'маю, что ру'сский язы'к ва'жен.", 'Rus tili muhim deb o‘ylayman.'], ["хоро'шая иде'я", 'yaxshi g‘oya'], ["По-мо'ему, э'то хоро'шая иде'я.", 'Menimcha, bu yaxshi g‘oya.'], ["мне ка'жется", 'menga shunday tuyuladi'], ["прав", 'haq (erkak)'], ["Мне ка'жется, он прав.", 'Menimcha, u haq.'], ["без языка'", 'tilsiz'], ["тру'дно", 'qiyin'], ["Потому' что без языка' тру'дно.", 'Chunki tilsiz qiyin.'], ["Что вы ду'маете?", 'Siz nima deb o‘ylaysiz?']],
      sentences: [["Я ду'маю, что ру'сский язы'к ва'жен.", ["Я", "ду'маю,", "что", "ру'сский", "язы'к", "ва'жен."], 'Rus tili muhim deb o‘ylayman.'], ["По-мо'ему, э'то хоро'шая иде'я.", ["По-мо'ему,", "э'то", "хоро'шая", "иде'я."], 'Menimcha, bu yaxshi g‘oya.']],
      dialog: [['A', "Что вы ду'маете?", 'Siz nima deb o‘ylaysiz?'], ['B', "Я ду'маю, что ру'сский язы'к ва'жен.", 'Rus tili muhim deb o‘ylayman.'], ['A', "Почему'?", 'Nega?'], ['B', "Потому' что без языка' тру'дно.", 'Chunki tilsiz qiyin.']],
      writing: [['Ruscha «Rus tili muhim deb o‘ylayman» deb yozing', "Я ду'маю, что ру'сский язы'к ва'жен"], ['Ruscha «Menimcha bu yaxshi g‘oya» deb yozing', "По-мо'ему, э'то хоро'шая иде'я"]],
    }),
    mk({
      id: 'ru.u52l2', titleUz: 'Rozi bo‘lish va e’tiroz', canDoUz: 'muloyim rozi bo‘lish yoki e’tiroz bildira olasiz',
      blocks: [{ title: 'Согла́сен / не согла́сен', body: ['Я с ва́ми согла́сен (ayol: согла́сна) — Siz bilan roziman. Вы пра́вы — Siz haqsiz.', 'Muloyim e’tiroz: Я ду́маю ина́че — Men boshqacha o‘ylayman. Мо́жет быть — Balki. Э́то спо́рный вопро́с — Bu bahsli masala.'] }],
      cards: [["согла'сен", 'roziman (erkak)'], ["с ва'ми", 'siz bilan'], ["Я с ва'ми согла'сен.", 'Siz bilan roziman.'], ["Я не согла'сен.", 'Rozi emasman.'], ["Вы пра'вы.", 'Siz haqsiz.'], ["ина'че", 'boshqacha'], ["Я ду'маю ина'че.", 'Men boshqacha o‘ylayman.'], ["Мо'жет быть.", 'Balki.'], ["спо'рный вопро'с", 'bahsli masala'], ["Э'то спо'рный вопро'с.", 'Bu bahsli masala.'], ["о'тдых", 'dam olish'], ["то'же", 'ham'], ["Потому' что о'тдых то'же ва'жен.", 'Chunki dam olish ham muhim.'], ["По-мо'ему, мно'го рабо'тать хорошо'.", 'Menimcha, ko‘p ishlash yaxshi.']],
      sentences: [["Я с ва'ми согла'сен.", ["Я", "с", "ва'ми", "согла'сен."], 'Siz bilan roziman.'], ["Я ду'маю ина'че.", ["Я", "ду'маю", "ина'че."], 'Men boshqacha o‘ylayman.']],
      dialog: [['A', "По-мо'ему, мно'го рабо'тать хорошо'.", 'Menimcha, ko‘p ishlash yaxshi.'], ['B', "Я не согла'сен. Я ду'маю ина'че.", 'Rozi emasman. Men boshqacha o‘ylayman.'], ['A', "Почему'?", 'Nega?'], ['B', "Потому' что о'тдых то'же ва'жен.", 'Chunki dam olish ham muhim.']],
      writing: [['Ruscha «Siz bilan roziman» deb yozing', "Я с ва'ми согла'сен"], ['Ruscha «Men boshqacha o‘ylayman» deb yozing', "Я ду'маю ина'че"]],
    }),
    mk({
      id: 'ru.u52l3', titleUz: 'Bir tomondan … boshqa tomondan', canDoUz: 'afzallik va kamchilikni solishtira olasiz',
      blocks: [{ title: 'С одно́й стороны́…', body: ['с одно́й стороны́ — bir tomondan, с друго́й стороны́ — boshqa tomondan, плюс — afzallik, ми́нус — kamchilik.', 'Плю́сов бо́льше — Afzalliklari ko‘proq. В ма́леньком го́роде споко́йнее — Kichik shaharda tinchroq.'] }],
      cards: [["с одно'й стороны'", 'bir tomondan'], ["с друго'й стороны'", 'boshqa tomondan'], ["плюс", 'afzallik'], ["ми'нус", 'kamchilik'], ["жить в большо'м го'роде", 'katta shaharda yashash'], ["Как тебе' жить в большо'м го'роде?", 'Katta shaharda yashash senga qanday?'], ["рабо'ты мно'го", 'ish ko‘p'], ["жизнь дорога'я", 'hayot qimmat'], ["С одно'й стороны', рабо'ты мно'го, с друго'й стороны', жизнь дорога'я.", 'Bir tomondan ish ko‘p, boshqa tomondan hayot qimmat.'], ["плю'сов", 'afzalliklar (qaratqich)'], ["бо'льше", 'ko‘proq'], ["По-мо'ему, плю'сов бо'льше.", 'Menimcha, afzalliklari ko‘proq.'], ["споко'йнее", 'tinchroq'], ["В ма'леньком го'роде споко'йнее.", 'Kichik shaharda tinchroq.']],
      sentences: [["По-мо'ему, плю'сов бо'льше.", ["По-мо'ему,", "плю'сов", "бо'льше."], 'Menimcha, afzalliklari ko‘proq.'], ["В ма'леньком го'роде споко'йнее.", ["В", "ма'леньком", "го'роде", "споко'йнее."], 'Kichik shaharda tinchroq.']],
      dialog: [['A', "Как тебе' жить в большо'м го'роде?", 'Katta shaharda yashash senga qanday?'], ['B', "С одно'й стороны', рабо'ты мно'го, с друго'й стороны', жизнь дорога'я.", 'Bir tomondan ish ko‘p, boshqa tomondan hayot qimmat.'], ['A', "По-мо'ему, плю'сов бо'льше.", 'Menimcha, afzalliklari ko‘proq.'], ['B', "Я не согла'сен. В ма'леньком го'роде споко'йнее.", 'Rozi emasman. Kichik shaharda tinchroq.']],
      writing: [['Ruscha «Menimcha afzalliklari ko‘proq» deb yozing', "По-мо'ему, плю'сов бо'льше"], ['Ruscha «Kichik shaharda tinchroq» deb yozing', "В ма'леньком го'роде споко'йнее"]],
    }),
  ],
};
