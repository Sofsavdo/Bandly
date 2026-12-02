import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT34: LangModule = {
  id: 'ru.u34', titleUz: '15-unit: Ranglar va kundalik narsalar', descUz: 'Ranglar, shaxsiy buyumlar (sumka, soat, kalit) va «Чей? Чья?» — «kimniki?» deb so‘rash.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u34l1', titleUz: 'Цвета: красный, синий, зелёный', canDoUz: 'ranglarni ayta olasiz va «Qanday rang?» deb so‘ray olasiz (Это красная машина)',
      blocks: [
        { title: 'Rang ham sifat — jinsga moslashadi', body: ['бе́лый (oq), чёрный (qora), кра́сный (qizil), си́ний (ko‘k), зелёный (yashil), жёлтый (sariq), се́рый (kulrang). Ayol jinsida -ая: кра́сная маши́на, си́няя ку́ртка, зелёная су́мка. Neutral: кра́сное, си́нее.', 'Savol: Како́й э́то цвет? (Bu qanday rang?) — Э́то кра́сный.'],
          table: [{ a: 'кра́сный дом', b: 'qizil uy', c: 'он' }, { a: 'кра́сная маши́на', b: 'qizil mashina', c: 'она́' }, { a: 'кра́сное окно́', b: 'qizil deraza', c: 'оно́' }] },
      ],
      cards: [["бе'лый", 'oq'], ["чёрный", 'qora'], ["кра'сный", 'qizil'], ["си'ний", 'ko‘k'], ["зелёный", 'yashil'], ["жёлтый", 'sariq'], ["се'рый", 'kulrang'], ['цвет', 'rang'], ["Како'й э'то цвет?", 'Bu qanday rang?'], ["Э'то кра'сная маши'на.", 'Bu qizil mashina.'], ["У меня' си'няя ку'ртка.", 'Mening ko‘k kurtkam bor.']],
      sentences: [["Э'то кра'сная маши'на.", ["Э'то", "кра'сная", "маши'на."], 'Bu qizil mashina.'], ["У меня' си'няя ку'ртка.", ['У', "меня'", "си'няя", "ку'ртка."], 'Mening ko‘k kurtkam bor.']],
      dialog: [['A', "Како'й э'то цвет?", 'Bu qanday rang?'], ['B', "Э'то зелёный цвет.", 'Bu yashil rang.'], ['A', "А ва'ша ку'ртка?", 'Sizning kurtkangiz-chi?'], ['B', "У меня' си'няя ку'ртка и кра'сная маши'на.", 'Mening ko‘k kurtkam va qizil mashinam bor.']],
      writing: [['Ruscha «Bu qizil mashina» deb yozing', "Э'то кра'сная маши'на"], ['Ruscha «Bu qanday rang?» deb yozing', "Како'й э'то цвет"], ['Ruscha «Mening ko‘k kurtkam bor» deb yozing', "У меня' си'няя ку'ртка"]],
    }),
    mk({
      id: 'ru.u34l2', titleUz: 'Sumka, soat, kalit, ko‘zoynak', canDoUz: 'shaxsiy buyumlarni nomlay olasiz va yo‘qotganingizni ayta olasiz: Я потеря́л су́мку',
      blocks: [
        { title: 'Faqat ko‘plikda keladigan so‘zlar', body: ['часы́ (soat) va очки́ (ko‘zoynak) rus tilida doim ko‘plikda: мои́ часы́, мои́ очки́. «Bu mening soatim» — Э́то мои́ часы́.', 'Yo‘qotish: Я потеря́л кошелёк. Где мои́ ключи́? (Kalitlarim qayerda?) Вот мои́ ключи́.'] },
      ],
      cards: [["су'мка", 'sumka'], ["часы'", 'soat'], ["очки'", 'ko‘zoynak'], ["ключи'", 'kalitlar'], ["кошелёк", 'hamyon'], ["заря'дка", 'zaryadka'], ["паке'т", 'paket'], ["Где мои' ключи'?", 'Kalitlarim qayerda?'], ["Э'то моя' су'мка.", 'Bu mening sumkam.'], ["Я потеря'л кошелёк.", 'Men hamyonimni yo‘qotdim.'], ["Мои' очки' на столе'.", 'Ko‘zoynagim stol ustida.']],
      sentences: [["Где мои' ключи'?", ['Где', "мои'", "ключи'?"], 'Kalitlarim qayerda?'], ["Я потеря'л кошелёк.", ['Я', "потеря'л", "кошелёк."], 'Men hamyonimni yo‘qotdim.']],
      dialog: [['A', "Скажи'те, пожа'луйста, где мои' ключи'?", 'Ayting-chi, iltimos, kalitlarim qayerda?'], ['B', "Вот ключи'. А э'то ва'ша су'мка?", 'Mana kalitlar. Bu sizning sumkangizmi?'], ['A', "Да, э'то моя' су'мка. Спаси'бо!", 'Ha, bu mening sumkam. Rahmat!'], ['B', "Пожа'луйста. Вот ваш кошелёк.", 'Marhamat. Mana sizning hamyoningiz.']],
      writing: [['Ruscha «Kalitlarim qayerda?» deb yozing', "Где мои' ключи'"], ['Ruscha «Men hamyonimni yo‘qotdim» deb yozing', "Я потеря'л кошелёк"], ['Ruscha «Bu mening sumkam» deb yozing', "Э'то моя' су'мка"]],
    }),
    mk({
      id: 'ru.u34l3', titleUz: 'Чей? Чья? Чьё? Чьи?', canDoUz: '«Bu kimniki?» deb so‘ray olasiz va javob bera olasiz: Чья э́то су́мка? — Э́то су́мка ма́мы',
      blocks: [
        { title: 'Kimniki? Jinsga moslashadi', body: ['чей (он), чья (она́), чьё (оно́), чьи (ko‘plik): Чей э́то телефо́н? Чья э́то су́мка? Чьи э́то ключи́?', 'Javob — egasining nomi -а/-ы bilan: Э́то су́мка ма́мы. Э́то телефо́н бра́та. Yoki: Э́то мой / моя́ / мои́.'] },
      ],
      cards: [["чей", 'kimning… (он)'], ["чья", 'kimning… (она́)'], ["чьё", 'kimning… (оно́)'], ["чьи", 'kimning… (ko‘plik)'], ["Чья э'то су'мка?", 'Bu kimning sumkasi?'], ["Чей э'то телефо'н?", 'Bu kimning telefoni?'], ["Чьи э'то ключи'?", 'Bu kimning kalitlari?'], ["Э'то су'мка ма'мы.", 'Bu onamning sumkasi.'], ["Э'то телефо'н бра'та.", 'Bu akamning telefoni.'], ["Э'то мои'.", 'Bular meniki.']],
      sentences: [["Чья э'то су'мка?", ['Чья', "э'то", "су'мка?"], 'Bu kimning sumkasi?'], ["Э'то телефо'н бра'та.", ["Э'то", "телефо'н", "бра'та."], 'Bu akamning telefoni.']],
      dialog: [['A', "Чья э'то су'мка?", 'Bu kimning sumkasi?'], ['B', "Э'то су'мка ма'мы.", 'Bu onamning sumkasi.'], ['A', "А чьи э'то очки'?", 'Bu ko‘zoynak kimniki?'], ['B', "Э'то мои'.", 'Bular meniki.']],
      writing: [['Ruscha «Bu kimning sumkasi?» deb yozing', "Чья э'то су'мка"], ['Ruscha «Bu akamning telefoni» deb yozing', "Э'то телефо'н бра'та"], ['Ruscha «Bu kimning kalitlari?» deb yozing', "Чьи э'то ключи'"]],
    }),
  ],
};
