import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT8: LangModule = {
  id: 'ru.u8', titleUz: '8-unit: Ish va kasb', descUz: 'Kasbingizni ayting, hafta kunlari va ish jadvali haqida gapiring, nima qila olishingizni tushuntiring.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u8l1', titleUz: 'Kasblar: Кем вы рабо́таете?', canDoUz: 'kasbingizni ikki usulda ayta olasiz va boshqadan kasbini so‘ray olasiz',
      blocks: [
        { title: 'Kasbni aytish', body: ['Oddiy usul: Я врач = Men shifokorman. Ikkinchi usul: Я рабо́таю врачо́м = Shifokor bo‘lib ishlayman — bunda kasb oxiri -ом / -ем bo‘ladi (vosita kelishigi): врач → врачо́м, води́тель → води́телем.', 'Savol: Кем вы рабо́таете? = Kim bo‘lib ishlaysiz?'],
          table: [{ a: 'врач → врачо́м', b: 'shifokor bo‘lib' }, { a: 'води́тель → води́телем', b: 'haydovchi bo‘lib' }, { a: 'по́вар → по́варом', b: 'oshpaz bo‘lib' }] },
      ],
      cards: [['врач', 'shifokor'], ["учи'тель", 'o‘qituvchi'], ["води'тель", 'haydovchi'], ["строи'тель", 'quruvchi'], ["по'вар", 'oshpaz'], ["продаве'ц", 'sotuvchi'], ["инжене'р", 'muhandis'], ["медсестра'", 'hamshira'], ["Кем вы рабо'таете?", 'Kim bo‘lib ishlaysiz?'], ["Я рабо'таю води'телем.", 'Men haydovchi bo‘lib ishlayman.'], ["Я рабо'таю врачо'м.", 'Men shifokor bo‘lib ishlayman.'], ['Я врач.', 'Men shifokorman.']],
      sentences: [["Мой брат — води'тель.", ['Мой', 'брат', '—', "води'тель."], 'Akam haydovchi.'], ["Она' медсестра'.", ["Она'", "медсестра'."], 'U hamshira.']],
      dialog: [['A', "Кем вы рабо'таете?", 'Kim bo‘lib ishlaysiz?'], ['B', "Я рабо'таю води'телем. А вы?", 'Haydovchi bo‘lib ishlayman. Siz-chi?'], ['A', "Я врач.", 'Men shifokorman.'], ['B', "О'чень хорошо'!", 'Juda yaxshi!']],
      writing: [['Ruscha «Men shifokorman» deb yozing', 'Я врач'], ['Ruscha «Kim bo‘lib ishlaysiz?» deb yozing', "Кем вы рабо'таете?"], ['Ruscha «Men haydovchi bo‘lib ishlayman» deb yozing (-ем)', "Я рабо'таю води'телем"]],
    }),
    mk({
      id: 'ru.u8l2', titleUz: 'Hafta kunlari va ish jadvali', canDoUz: 'hafta kunlarini ayta olasiz; qaysi kuni ishlashingizni tushuntira olasiz',
      blocks: [
        { title: 'Hafta kunlari', body: ['Rus tilida kun nomlari kichik harf bilan yoziladi. «…kuni» — в + kun: в понеде́льник, во вто́рник, в сре́ду, в пя́тницу, в суббо́ту (ayol jinsidagi kunlar -у bilan).'],
          table: [{ a: 'понеде́льник', b: 'dushanba' }, { a: 'вто́рник', b: 'seshanba' }, { a: 'среда́', b: 'chorshanba' }, { a: 'четве́рг', b: 'payshanba' }, { a: 'пя́тница', b: 'juma' }, { a: 'суббо́та', b: 'shanba' }, { a: 'воскресе́нье', b: 'yakshanba' }] },
      ],
      cards: [["понеде'льник", 'dushanba'], ["вто'рник", 'seshanba'], ["среда'", 'chorshanba'], ["четве'рг", 'payshanba'], ["пя'тница", 'juma'], ["суббо'та", 'shanba'], ["воскресе'нье", 'yakshanba'], ["рабо'та", 'ish'], ["на рабо'те", 'ishda'], ["выходно'й", 'dam olish kuni'], ["в суббо'ту", 'shanba kuni'], ["в пя'тницу", 'juma kuni']],
      sentences: [["Сего'дня понеде'льник.", ["Сего'дня", "понеде'льник."], 'Bugun dushanba.'], ["В суббо'ту я не рабо'таю.", ['В', "суббо'ту", 'я', 'не', "рабо'таю."], 'Shanba kuni ishlamayman.']],
      dialog: [['A', "Ты сего'дня на рабо'те?", 'Bugun ishdamisan?'], ['B', "Да. Сего'дня пя'тница.", 'Ha. Bugun juma.'], ['A', "А за'втра?", 'Ertaga-chi?'], ['B', "За'втра суббо'та — выходно'й!", 'Ertaga shanba — dam olish kuni!']],
      writing: [['Ruscha «Bugun dushanba» deb yozing', "Сего'дня понеде'льник"], ['Ruscha «Men ishdaman» deb yozing', "Я на рабо'те"], ['Ruscha «shanba kuni» deb yozing (суббо́та → ?)', "в суббо'ту"]],
    }),
    mk({
      id: 'ru.u8l3', titleUz: 'Qila olaman: могу́, уме́ю', canDoUz: 'nima qila olishingizni va tajribangiz borligini tushuntira olasiz; qachon boshlash mumkinligini so‘ray olasiz',
      blocks: [
        { title: 'могу́ yoki уме́ю?', body: ['уме́ть — o‘rgangan, qo‘lidan keladi: Я уме́ю гото́вить (ovqat pishirishni bilaman). мочь — imkoni bor: Я могу́ рабо́тать в суббо́ту (shanba kuni ishlay olaman — vaqtim bor).', 'мочь: я могу́, ты мо́жешь, вы мо́жете. уме́ть: я уме́ю, вы уме́ете (1-tur).'] },
      ],
      cards: [["могу'", 'qila olaman (imkonim bor)'], ["Я могу' рабо'тать в суббо'ту.", 'Shanba kuni ishlay olaman.'], ["Вы мо'жете рабо'тать в суббо'ту?", 'Shanba kuni ishlay olasizmi?'], ["уме'ть", 'bilmoq, qo‘lidan kelmoq'], ["Я уме'ю гото'вить.", 'Men ovqat pishirishni bilaman.'], ["Что вы уме'ете?", 'Nimani qila olasiz?'], ["о'пыт", 'tajriba'], ["У меня' есть о'пыт.", 'Mening tajribam bor.'], ["зарпла'та", 'maosh'], ["когда'", 'qachon'], ["Когда' мо'жно начина'ть?", 'Qachon boshlasa bo‘ladi?']],
      sentences: [["Я уме'ю гото'вить.", ['Я', "уме'ю", "гото'вить."], 'Men ovqat pishirishni bilaman.'], ["У меня' есть о'пыт.", ['У', "меня'", 'есть', "о'пыт."], 'Mening tajribam bor.']],
      dialog: [['A', "Что вы уме'ете?", 'Nimani qila olasiz?'], ['B', "Я уме'ю гото'вить. У меня' есть о'пыт.", 'Ovqat pishirishni bilaman. Tajribam bor.'], ['A', "Вы мо'жете рабо'тать в суббо'ту?", 'Shanba kuni ishlay olasizmi?'], ['B', "Да, могу'. Когда' мо'жно начина'ть?", 'Ha, olaman. Qachon boshlasa bo‘ladi?'], ['A', "За'втра.", 'Ertaga.']],
      writing: [['Ruscha «Mening tajribam bor» deb yozing', "У меня' есть о'пыт"], ['Ruscha «Men ovqat pishirishni bilaman» deb yozing', "Я уме'ю гото'вить"]],
    }),
  ],
};
