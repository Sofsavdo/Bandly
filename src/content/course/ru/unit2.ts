import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT2: LangModule = {
  id: 'ru.u2', titleUz: '2-unit: Bu kim? Bu nima?', descUz: 'Odam va narsalarni ko‘rsating, jins qoidasini (он, она, оно) o‘rganing, 0–10 gacha sanang.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u2l1', titleUz: 'Кто э́то? Что э́то?', canDoUz: 'odamlar va narsalarni ko‘rsatib, «bu kim?», «bu nima?» deb so‘ray va javob bera olasiz',
      blocks: [
        { title: 'Э́то = bu', body: ['Rus tilida hozirgi zamonda «…dir, …man» fe’li aytilmaydi: Э́то дом = Bu uy. Э́то мой брат = Bu mening akam (ukam).', 'Odam haqida — кто (kim), narsa haqida — что (nima; «shto» deb o‘qiladi). Hayvon haqida ham кто: Кто э́то? — Э́то кот.'],
          table: [{ a: 'Кто э́то?', b: 'Bu kim?' }, { a: 'Что э́то?', b: 'Bu nima?' }, { a: 'Э́то мой друг.', b: 'Bu mening do‘stim.' }] },
      ],
      cards: [["Кто э'то?", 'Bu kim?'], ["Что э'то?", 'Bu nima?'], ["Э'то мой друг.", 'Bu mening do‘stim.'], ["Э'то моя' ма'ма.", 'Bu mening onam.'], ['друг', 'do‘st (yigit)'], ["подру'га", 'dugona (qiz)'], ['брат', 'aka; uka'], ["телефо'н", 'telefon'], ["кни'га", 'kitob'], ['стол', 'stol'], ["ру'чка", 'ruchka']],
      sentences: [["Э'то мой брат.", ["Э'то", 'мой', 'брат.'], 'Bu mening akam.'], ["Э'то кни'га.", ["Э'то", "кни'га."], 'Bu kitob.']],
      dialog: [['A', "Кто э'то?", 'Bu kim?'], ['B', "Э'то моя' подру'га.", 'Bu mening dugonam.'], ['A', "А что э'то?", 'Bu-chi, bu nima?'], ['B', "Э'то мой телефо'н.", 'Bu mening telefonim.']],
      writing: [['Ruscha «Bu mening akam» deb yozing', "Э'то мой брат"], ['Ruscha «Bu nima?» deb yozing', "Что э'то?"]],
    }),
    mk({
      id: 'ru.u2l2', titleUz: 'Jins: он, она́, оно́', canDoUz: 'so‘z oxiriga qarab jinsini topa olasiz va «mening» so‘zini to‘g‘ri tanlaysiz (мой, моя́, моё)',
      blocks: [
        { title: 'Har bir ot — uch jinsdan birida', body: ['O‘zbek tilida bunday yo‘q, lekin qoida oson: so‘z oxiriga qarang. Narsa ham «u» deb ataladi: стол — он, кни́га — она́.'],
          table: [{ a: 'undosh: стол, дом, телефо́н', b: 'он (erkak jinsi)' }, { a: '-а, -я: кни́га, ма́ма, семья́', b: 'она́ (ayol jinsi)' }, { a: '-о, -е: окно́, молоко́, мо́ре', b: 'оно́ (o‘rta jins)' }] },
        { title: '«Mening» ham jinsga moslashadi', body: ['мой дом, моя́ кни́га, моё окно́. Yozganda shunga e’tibor bering: «моя дом» — xato, «мой дом» — to‘g‘ri.', 'Istisnolar ham bor: па́па (-a bilan tugaydi, lekin erkak — он). -ь bilan tugagan so‘zlarni lug‘at bilan yodlaymiz.'] },
      ],
      cards: [['он', 'u (erkak; erkak jinsidagi narsa)'], ["она'", 'u (ayol; ayol jinsidagi narsa)'], ["оно'", 'u (o‘rta jinsdagi narsa)'], ['мой', 'mening (он so‘zlar bilan)'], ["моя'", 'mening (она so‘zlar bilan)'], ['моё', 'mening (оно so‘zlar bilan)'], ["окно'", 'deraza'], ["мо'ре", 'dengiz'], ["ма'шина", 'mashina'], ['Где он?', 'U qayerda?'], ['Он тут.', 'U shu yerda.'], ["Она' там.", 'U u yerda.']],
      sentences: [["Э'то моя' ма'шина.", ["Э'то", "моя'", "ма'шина."], 'Bu mening mashinam.'], ['Мой дом там.', ['Мой', 'дом', 'там.'], 'Mening uyim u yerda.']],
      dialog: [['A', "Где мой телефо'н?", 'Telefonim qayerda?'], ['B', 'Он там.', 'U yerda.'], ['A', "А где моя' кни'га?", 'Kitobim-chi?'], ['B', "Она' тут.", 'U shu yerda.'], ['A', "Спаси'бо!", 'Rahmat!']],
      writing: [['Ruscha «Bu mening mashinam» deb yozing (jinsga e’tibor bering)', "Э'то моя' ма'шина"], ['Ruscha «Mening uyim u yerda» deb yozing', 'Мой дом там'], ['Ruscha «mening derazam» deb yozing (окно́ — qaysi jins?)', 'моё окно', 'окно́ -о bilan tugaydi — оно́']],
    }),
    mk({
      id: 'ru.u2l3', titleUz: 'Raqamlar 0–10', canDoUz: '0 dan 10 gacha sanay olasiz, «nechta?» deb so‘ray va telefon raqamini ayta olasiz',
      blocks: [
        { title: 'Sanash', body: ['0 — ноль, 1 — оди́н, 2 — два, 3 — три, 4 — четы́ре, 5 — пять, 6 — шесть, 7 — семь, 8 — во́семь, 9 — де́вять, 10 — де́сять.', '«1» ham jinsga moslashadi: оди́н дом (он), одна́ кни́га (она́), одно́ окно́ (оно́).'] },
      ],
      cards: [['ноль', 'nol (0)'], ["оди'н", 'bir (1)'], ['два', 'ikki (2)'], ['три', 'uch (3)'], ["четы'ре", 'to‘rt (4)'], ['пять', 'besh (5)'], ['шесть', 'olti (6)'], ['семь', 'yetti (7)'], ["во'семь", 'sakkiz (8)'], ["де'вять", 'to‘qqiz (9)'], ["де'сять", 'o‘n (10)'], ["Ско'лько?", 'Nechta? Qancha?'], ["одна'", 'bir (она so‘zlar bilan)']],
      sentences: [["Оди'н, два, три, четы'ре, пять.", ["Оди'н,", 'два,', 'три,', "четы'ре,", 'пять.'], 'Bir, ikki, uch, to‘rt, besh.'], ["Одна' кни'га и оди'н стол.", ["Одна'", "кни'га", 'и', "оди'н", 'стол.'], 'Bitta kitob va bitta stol.']],
      dialog: [['A', "Ско'лько?", 'Nechta?'], ['B', "Де'сять.", 'O‘nta.'], ['A', "Де'сять? Повтори'те, пожа'луйста.", 'O‘nta? Qaytaring, iltimos.'], ['B', "Де'сять: оди'н, ноль.", 'O‘n: bir, nol.']],
      writing: [['Ruscha «besh» deb yozing', 'пять'], ['Ruscha «o‘n» deb yozing', "де'сять"], ['Ruscha «bitta kitob» deb yozing (jinsga e’tibor bering)', "одна' кни'га"]],
    }),
  ],
};
