import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT27: LangModule = {
  id: 'ru.u27', titleUz: '28-unit: Qanchalik tez-tez? Qachon? Vaqt ifodalari', descUz: 'всегда, иногда, никогда; «bir hafta oldin», «bir haftadan keyin»; uchrashuv kelishish: «Во сколько?».', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u27l1', titleUz: 'Всегда́, обы́чно, иногда́, никогда́', canDoUz: 'ish qanchalik tez-tez bo‘lishini ayta olasiz: всегда́, ча́сто, иногда́, ре́дко, никогда́ не',
      blocks: [
        { title: 'Tezlik so‘zlari va «никогда́ не»', body: ['Eng ko‘pdan eng kamgacha: всегда́ (doim) → обы́чно (odatda) → ча́сто (tez-tez) → иногда́ (ba’zan) → ре́дко (kam) → никогда́ (hech qachon).', 'Muhim: никогда́ bilan fe’l oldiga «не» qo‘yiladi (o‘zbekchadan farqli, rus tilida ikki inkor to‘g‘ri): Я никогда́ не опа́здываю. = Men hech qachon kechikmayman.'],
          table: [{ a: 'всегда́', b: 'doim' }, { a: 'ча́сто', b: 'tez-tez' }, { a: 'иногда́', b: 'ba’zan' }, { a: 'никогда́ не', b: 'hech qachon … emas' }] },
      ],
      cards: [["всегда'", 'doim'], ["обы'чно", 'odatda'], ["иногда'", 'ba’zan'], ["никогда'", 'hech qachon'], ["ка'ждое у'тро", 'har ertalab'], ["ка'ждую суббо'ту", 'har shanba'], ["Я всегда' рабо'таю.", 'Men doim ishlayman.'], ["Я обы'чно хожу' пешко'м.", 'Men odatda piyoda yuraman.'], ["Я иногда' чита'ю кни'гу.", 'Men ba’zan kitob o‘qiyman.'], ["Я никогда' не опа'здываю.", 'Men hech qachon kechikmayman.'], ["Он ре'дко звони'т.", 'U kam qo‘ng‘iroq qiladi.'], ["Вы ча'сто хо'дите в кино'?", 'Siz tez-tez kinoga borasizmi?']],
      sentences: [["Я обы'чно хожу' пешко'м.", ['Я', "обы'чно", "хожу'", "пешко'м."], 'Men odatda piyoda yuraman.'], ["Я никогда' не опа'здываю.", ['Я', "никогда'", 'не', "опа'здываю."], 'Men hech qachon kechikmayman.']],
      dialog: [['A', "Вы ча'сто хо'дите в кино'?", 'Siz tez-tez kinoga borasizmi?'], ['B', "Нет, я ре'дко хожу'. Я ка'ждый день рабо'таю.", 'Yo‘q, men kam boraman. Men har kuni ishlayman.'], ['A', "А в воскресе'нье?", 'Yakshanba-chi?'], ['B', "Я никогда' не рабо'таю в воскресе'нье.", 'Men yakshanba kuni hech qachon ishlamayman.']],
      writing: [['Ruscha «Men hech qachon kechikmayman» deb yozing', "Я никогда' не опа'здываю"], ['Ruscha «Men odatda piyoda yuraman» deb yozing', "Я обы'чно хожу' пешко'м"], ['Ruscha «har ertalab» deb yozing', "ка'ждое у'тро"]],
    }),
    mk({
      id: 'ru.u27l2', titleUz: 'Когда́? Через неделю, неделю назад', canDoUz: 'o‘tgan va kelgusi vaqtni ayta olasiz: через час, неделю назад, на следующей неделе, в прошлом году',
      blocks: [
        { title: 'Keyin: через. Oldin: назад', body: ['через + vaqt = shundan keyin: че́рез час (bir soatdan keyin), че́рез неде́лю (bir haftadan keyin). Vaqt + наза́д = shuncha oldin: неде́лю наза́д, два дня́ наза́д.', 'Hafta uchun «на» + -ой / -ей: на э́той неде́ле, на сле́дующей неде́ле, на про́шлой неде́ле. Yil uchun «в» + -ом: в э́том году́, в про́шлом году́, в сле́дующем году́.'],
          table: [{ a: 'че́рез неде́лю', b: 'bir haftadan keyin' }, { a: 'неде́лю наза́д', b: 'bir hafta oldin' }, { a: 'на э́той неде́ле', b: 'shu hafta' }, { a: 'в про́шлом году́', b: 'o‘tgan yili' }] },
      ],
      cards: [["че'рез неде'лю", 'bir haftadan keyin'], ["неде'лю наза'д", 'bir hafta oldin'], ["два дня' наза'д", 'ikki kun oldin'], ["на э'той неде'ле", 'shu hafta'], ["на про'шлой неде'ле", 'o‘tgan hafta'], ["на сле'дующей неде'ле", 'kelasi hafta'], ["в э'том году'", 'shu yili'], ["в про'шлом году'", 'o‘tgan yili'], ["в сле'дующем году'", 'kelasi yili'], ["с утра' до ве'чера", 'ertadan kechgacha']],
      sentences: [["Я позвоню' че'рез неде'лю.", ['Я', "позвоню'", "че'рез", "неде'лю."], 'Men bir haftadan keyin qo‘ng‘iroq qilaman.'], ["Я был там неде'лю наза'д.", ['Я', 'был', 'там', "неде'лю", "наза'д."], 'Men u yerda bir hafta oldin bo‘lgandim.']],
      dialog: [['A', "Когда' вы бы'ли в Москве'?", 'Moskvada qachon bo‘lgandingiz?'], ['B', "Неде'лю наза'д. Я рабо'тал там с утра' до ве'чера.", 'Bir hafta oldin. U yerda ertadan kechgacha ishladim.'], ['A', "А на сле'дующей неде'ле?", 'Kelasi hafta-chi?'], ['B', "Я бу'ду до'ма.", 'Men uyda bo‘laman.']],
      writing: [['Ruscha «bir haftadan keyin» deb yozing', "через неде'лю"], ['Ruscha «bir hafta oldin» deb yozing', "неде'лю наза'д"], ['Ruscha «kelasi hafta» deb yozing', "на сле'дующей неде'ле"]],
    }),
    mk({
      id: 'ru.u27l3', titleUz: 'Во ско́лько? Договори́лись!', canDoUz: 'uchrashuv vaqtini kelisha olasiz: Во ско́лько? — В пять часо́в. Договори́лись!',
      blocks: [
        { title: 'Uchrashuv', body: ['Vaqtni so‘rash: Во ско́лько? (Soat nechada?) Javob: В пять часо́в. (Soat beshda.) Kelishish: Дава́йте встре́тимся за́втра. — Договори́лись! (Kelishdik!)', 'Kechikayotgan bo‘lsangiz: Я опа́здываю на встре́чу. = Men uchrashuvga kechikyapman. «на» + «-у» (встре́ча → на встре́чу).'] },
      ],
      cards: [["встре'ча", 'uchrashuv'], ["договори'лись", 'kelishdik'], ['во', 'da (vaqtda)'], ["Во ско'лько?", 'Soat nechada?'], ["В пять часо'в.", 'Soat beshda.'], ["Дава'йте встре'тимся за'втра.", 'Ertaga uchrashaylik.'], ["Договори'лись!", 'Kelishdik!'], ["Я опа'здываю на встре'чу.", 'Men uchrashuvga kechikyapman.'], ["Не опа'здывайте!", 'Kechikmang!']],
      sentences: [["Дава'йте встре'тимся за'втра.", ["Дава'йте", "встре'тимся", "за'втра."], 'Ertaga uchrashaylik.'], ["Я опа'здываю на встре'чу.", ['Я', "опа'здываю", 'на', "встре'чу."], 'Men uchrashuvga kechikyapman.']],
      dialog: [['A', "Дава'йте встре'тимся за'втра.", 'Ertaga uchrashaylik.'], ['B', "Хорошо'. Во ско'лько?", 'Yaxshi. Soat nechada?'], ['A', "В пять часо'в.", 'Soat beshda.'], ['B', "Договори'лись! Не опа'здывайте.", 'Kelishdik! Kechikmang.'], ['A', "Я никогда' не опа'здываю!", 'Men hech qachon kechikmayman!']],
      writing: [['Ruscha «Soat nechada?» deb yozing', "Во ско'лько"], ['Ruscha «Kelishdik!» deb yozing', "Договори'лись"], ['Ruscha «Ertaga uchrashaylik» deb yozing', "Дава'йте встре'тимся за'втра"]],
    }),
  ],
};
