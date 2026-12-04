import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT48: LangModule = {
  id: 'ru.u48', titleUz: '47-unit: Vaqt bog‘lovchilari', descUz: 'пока́, пока́ не; по́сле того́ как, пе́ред тем как, до того́ как; как то́лько, с тех пор как.',
  lessons: [
    mk({
      id: 'ru.u48l1', titleUz: 'пока́ va пока́ не', canDoUz: 'bir vaqtda bo‘lgan ishlarni va chegara vaqtni ayta olasiz',
      blocks: [{ title: 'пока́', body: ['пока́ = “…ayotganda”: Пока́ я гото́вил у́жин, он смотре́л телеви́зор.', 'пока́ не = “…maguncha”: Подожди́, пока́ я не верну́сь — Men qaytmagunimcha kutib tur.'] }],
      cards: [["пока'", '…ayotganda'], ["гото'вил", 'pishirdim (erkak)'], ["у'жин", 'kechki ovqat'], ["смотре'л", 'ko‘rdi (erkak)'], ["телеви'зор", 'televizor'], ["Пока' я гото'вил у'жин, он смотре'л телеви'зор.", 'Men kechki ovqat pishirayotganimda u televizor ko‘rdi.'], ["пока' не", '…maguncha'], ["подожди'", 'kutib tur'], ["верну'сь", 'qaytaman'], ["Подожди', пока' я не верну'сь.", 'Men qaytmagunimcha kutib tur.'], ["Что ты де'лал вчера' ве'чером?", 'Kecha kechqurun nima qilding?'], ["Я гото'вил у'жин.", 'Kechki ovqat pishirdim.'], ["А брат?", 'Akang-chi?']],
      sentences: [["Подожди', пока' я не верну'сь.", ["Подожди',", "пока'", "я", "не", "верну'сь."], 'Men qaytmagunimcha kutib tur.'], ["Я гото'вил у'жин.", ["Я", "гото'вил", "у'жин."], 'Kechki ovqat pishirdim.']],
      dialog: [['A', "Что ты де'лал вчера' ве'чером?", 'Kecha kechqurun nima qilding?'], ['B', "Я гото'вил у'жин.", 'Kechki ovqat pishirdim.'], ['A', "А брат?", 'Akang-chi?'], ['B', "Пока' я гото'вил у'жин, он смотре'л телеви'зор.", 'Men kechki ovqat pishirayotganimda u televizor ko‘rdi.']],
      writing: [['Ruscha «Men qaytmagunimcha kutib tur» deb yozing', "Подожди', пока' я не верну'сь"], ['Ruscha «Kechki ovqat pishirdim» deb yozing', "Я гото'вил у'жин"]],
    }),
    mk({
      id: 'ru.u48l2', titleUz: '…gandan keyin va …dan oldin', canDoUz: 'ishlarning ketma-ketligini ayta olasiz',
      blocks: [{ title: 'по́сле того́ как / пе́ред тем как / до того́ как', body: ['по́сле того́ как = “…gandan keyin”: По́сле того́ как я зако́нчил рабо́ту, я пошёл домо́й.', 'пе́ред тем как = “…dan oldin (darhol)”: Мо́йте ру́ки пе́ред тем как есть. до того́ как = “…gunga qadar”: Я жил в дере́вне до того́ как прие́хал сюда́.'] }],
      cards: [["по'сле того' как", '…gandan keyin'], ["зако'нчил", 'tugatdim (erkak)'], ["рабо'ту", 'ishni'], ["домо'й", 'uyga'], ["По'сле того' как я зако'нчил рабо'ту, я пошёл домо'й.", 'Ishni tugatganimdan keyin uyga ketdim.'], ["пе'ред тем как", '…dan oldin'], ["мо'йте", 'yuving'], ["ру'ки", 'qo‘llar'], ["есть", 'yemoq'], ["Мо'йте ру'ки пе'ред тем как есть.", 'Ovqatlanishdan oldin qo‘lingizni yuving.'], ["до того' как", '…gunga qadar'], ["жил", 'yashadim (erkak)'], ["в дере'вне", 'qishloqda'], ["сюда'", 'bu yerga'], ["Я жил в дере'вне до того' как прие'хал сюда'.", 'Bu yerga kelgunimga qadar qishloqda yashardim.'], ["Ты всегда' жил здесь?", 'Doim shu yerda yashaganmisan?']],
      sentences: [["Мо'йте ру'ки пе'ред тем как есть.", ["Мо'йте", "ру'ки", "пе'ред", "тем", "как", "есть."], 'Ovqatlanishdan oldin qo‘lingizni yuving.'], ["По'сле того' как я зако'нчил рабо'ту, я пошёл домо'й.", ["По'сле", "того'", "как", "я", "зако'нчил", "рабо'ту,", "я", "пошёл", "домо'й."], 'Ishni tugatganimdan keyin uyga ketdim.']],
      dialog: [['A', "Что ты де'лал вчера' ве'чером?", 'Kecha kechqurun nima qilding?'], ['B', "По'сле того' как я зако'нчил рабо'ту, я пошёл домо'й.", 'Ishni tugatganimdan keyin uyga ketdim.'], ['A', "Ты всегда' жил здесь?", 'Doim shu yerda yashaganmisan?'], ['B', "Нет, я жил в дере'вне до того' как прие'хал сюда'.", 'Yo‘q, bu yerga kelgunimga qadar qishloqda yashardim.']],
      writing: [['Ruscha «Ovqatlanishdan oldin qo‘lingizni yuving» deb yozing', "Мо'йте ру'ки пе'ред тем как есть"], ['Ruscha «Uyga ketdim» deb yozing', "Я пошёл домо'й"]],
    }),
    mk({
      id: 'ru.u48l3', titleUz: 'как то́лько va с тех пор как', canDoUz: '“…ishi bilanoq” va “…gandan beri” deya olasiz',
      blocks: [{ title: 'как то́лько / с тех пор как', body: ['как то́лько = “…ishi bilanoq”: Как то́лько я прие́ду, я позвоню́ — Yetib borishim bilan qo‘ng‘iroq qilaman.', 'с тех пор как = “…gandan beri”: С тех пор как я здесь, я учу́ ру́сский. уже́ два го́да — allaqachon ikki yildan beri.'] }],
      cards: [["как то'лько", '…ishi bilanoq'], ["прие'ду", 'yetib boraman'], ["Как то'лько я прие'ду, я позвоню'.", 'Yetib borishim bilan qo‘ng‘iroq qilaman.'], ["с тех пор как", '…gandan beri'], ["учу'", 'o‘rganyapman'], ["ру'сский", 'rus tili'], ["С тех пор как я здесь, я учу' ру'сский.", 'Shu yerga kelganimdan beri rus tilini o‘rganyapman.'], ["позвони'", 'qo‘ng‘iroq qil'], ["смо'жешь", 'qila olasan'], ["Позвони', как то'лько смо'жешь.", 'Imkoning bo‘lishi bilan qo‘ng‘iroq qil.'], ["давно'", 'ancha vaqtdan beri'], ["Ты давно' здесь?", 'Bu yerda ancha bo‘ldimi?'], ["уже' два го'да", 'allaqachon ikki yildan beri'], ["Я здесь уже' два го'да.", 'Men bu yerda ikki yildan beriman.']],
      sentences: [["Как то'лько я прие'ду, я позвоню'.", ["Как", "то'лько", "я", "прие'ду,", "я", "позвоню'."], 'Yetib borishim bilan qo‘ng‘iroq qilaman.'], ["Я здесь уже' два го'да.", ["Я", "здесь", "уже'", "два", "го'да."], 'Men bu yerda ikki yildan beriman.']],
      dialog: [['A', "Ты давно' здесь?", 'Bu yerda ancha bo‘ldimi?'], ['B', "Я здесь уже' два го'да.", 'Men bu yerda ikki yildan beriman.'], ['A', "Позвони', как то'лько смо'жешь.", 'Imkoning bo‘lishi bilan qo‘ng‘iroq qil.'], ['B', "Хорошо'. Как то'лько я прие'ду, я позвоню'.", 'Yaxshi. Yetib borishim bilan qo‘ng‘iroq qilaman.']],
      writing: [['Ruscha «Yetib borishim bilan qo‘ng‘iroq qilaman» deb yozing', "Как то'лько я прие'ду, я позвоню'"], ['Ruscha «Men bu yerda ikki yildan beriman» deb yozing', "Я здесь уже' два го'да"]],
    }),
  ],
};
