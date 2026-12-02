import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT3: LangModule = {
  id: 'ru.u3', titleUz: '3-unit: Oila', descUz: 'Oilangizni tanishtiring, kimingiz borligini va yoshingizni ayting.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u3l1', titleUz: 'Mening oilam', canDoUz: 'oila a’zolarini nomlay va rasmda ko‘rsatib tanishtira olasiz',
      blocks: [
        { title: 'Oila a’zolari', body: ['па́па va ма́ма — erkalab (dada, oyi); оте́ц va мать — rasmiy (ota, ona). Rus tilida «aka» va «uka» bitta so‘z: брат; «opa» va «singil» — сестра́.', 'Jinsga e’tibor bering: мой оте́ц, мой муж, мой сын — lekin моя́ мать, моя́ жена́, моя́ дочь (мать va дочь -ь bilan tugaydi, lekin ayol jinsi).'],
          table: [{ a: 'оте́ц / мать', b: 'ota / ona' }, { a: 'муж / жена́', b: 'er / xotin' }, { a: 'сын / дочь', b: 'o‘g‘il / qiz' }, { a: 'ба́бушка / де́душка', b: 'buvi / bobo' }] },
      ],
      cards: [["оте'ц", 'ota'], ['мать', 'ona'], ["роди'тели", 'ota-ona'], ['сын', 'o‘g‘il'], ['дочь', 'qiz (farzand)'], ['муж', 'er'], ["жена'", 'xotin, rafiqa'], ["ба'бушка", 'buvi'], ["де'душка", 'bobo'], ["де'ти", 'bolalar, farzandlar'], ["Э'то моя' семья'.", 'Bu mening oilam.']],
      sentences: [["Э'то мой оте'ц.", ["Э'то", 'мой', "оте'ц."], 'Bu mening otam.'], ["Моя' мать тут.", ["Моя'", 'мать', 'тут.'], 'Onam shu yerda.']],
      dialog: [['A', "Кто э'то?", 'Bu kim?'], ['B', "Э'то мой оте'ц и моя' мать.", 'Bu mening otam va onam.'], ['A', "А э'то кто?", 'Bu-chi, bu kim?'], ['B', "Э'то моя' ба'бушка.", 'Bu mening buvim.']],
      writing: [['Ruscha «Bu mening otam» deb yozing', "Э'то мой оте'ц"], ['Ruscha «mening xotinim» deb yozing (jinsga e’tibor!)', "моя' жена'"]],
    }),
    mk({
      id: 'ru.u3l2', titleUz: 'Menda bor: У меня́ есть', canDoUz: 'kimingiz borligini va yo‘qligini ayta olasiz, boshqalardan so‘ray olasiz',
      blocks: [
        { title: 'У меня́ есть = menda bor', body: ['Rus tilida «menda bor» — У меня́ есть … (so‘zma-so‘z: «mening yonimda bor»). Savol: У тебя́ есть …? (senda), У вас есть …? (sizda).', 'Inkor: У меня́ нет … — bunda so‘z oxiri o‘zgaradi: брат → нет бра́та. Hozircha tayyor ibora sifatida yodlang.'],
          table: [{ a: 'У меня́ есть брат.', b: 'Mening akam (ukam) bor.' }, { a: 'У вас есть де́ти?', b: 'Farzandlaringiz bormi?' }, { a: 'У меня́ нет бра́та.', b: 'Mening akam yo‘q.' }] },
        { title: 'Aka yoki uka?', body: ['ста́рший брат = aka, мла́дший брат = uka; ста́ршая сестра́ = opa, мла́дшая сестра́ = singil. Sifat ham jinsga moslashadi: ста́рший (он) — ста́ршая (она́).'] },
      ],
      cards: [['есть', 'bor'], ['у', '…da (egalik: у меня — menda)'], ["У меня' есть брат.", 'Mening akam (ukam) bor.'], ["У тебя' есть сестра'?", 'Opang (singling) bormi?'], ["У вас есть де'ти?", 'Farzandlaringiz bormi?'], ['Да, есть.', 'Ha, bor.'], ["У меня' нет бра'та.", 'Mening akam (ukam) yo‘q.'], ["ста'рший брат", 'aka'], ["мла'дший брат", 'uka'], ["ста'ршая сестра'", 'opa'], ["мла'дшая сестра'", 'singil']],
      sentences: [["У меня' есть ста'рший брат.", ['У', "меня'", 'есть', "ста'рший", 'брат.'], 'Mening akam bor.'], ["У вас есть де'ти?", ['У', 'вас', 'есть', "де'ти?"], 'Farzandlaringiz bormi?']],
      dialog: [['A', "У вас есть де'ти?", 'Farzandlaringiz bormi?'], ['B', 'Да, есть. Сын и дочь.', 'Ha, bor. O‘g‘il va qiz.'], ['A', "А у вас есть брат?", 'Akangiz (ukangiz) bormi?'], ['B', "Да, у меня' есть ста'рший брат и мла'дшая сестра'.", 'Ha, akam va singlim bor.']],
      writing: [['Ruscha «Mening akam bor» deb yozing', "У меня' есть брат"], ['Ruscha «Farzandlaringiz bormi?» deb yozing', "У вас есть де'ти?"], ['Ruscha «singil» deb yozing (sifat jinsga moslashadi)', "мла'дшая сестра'"]],
    }),
    mk({
      id: 'ru.u3l3', titleUz: 'Yosh va ism: Ско́лько вам лет?', canDoUz: 'yoshingizni ayta olasiz, boshqaning ismi va yoshini so‘ray olasiz',
      blocks: [
        { title: 'Yosh: Мне 20 лет', body: ['Мне два́дцать лет = Men 20 yoshdaman (so‘zma-so‘z: «menga 20 yil»). Ско́лько вам лет? — Yoshingiz nechada? (siz); Ско́лько тебе́ лет? — (sen).', 'Raqamdan keyingi so‘z: 1 — год, 2–4 — го́да, 5–20 — лет. Masalan: оди́н год, три го́да, пять лет, два́дцать лет.'],
          table: [{ a: 'мне / тебе́ / вам', b: 'menga / senga / sizga' }, { a: 'ему́ / ей', b: 'unga (erkak) / unga (ayol)' }] },
        { title: 'Uning ismi', body: ['Его́ зову́т Ази́з = Uning (erkak) ismi Aziz. Её зову́т А́нна = Uning (ayol) ismi Anna. Его́ «yivo» deb o‘qiladi (г → v).'] },
      ],
      cards: [["Ско'лько вам лет?", 'Yoshingiz nechada?'], ["Ско'лько тебе' лет?", 'Yoshing nechada?'], ["Мне два'дцать лет.", 'Men yigirma yoshdaman.'], ['год', 'yil (1 yosh)'], ["го'да", 'yil (2–4 yosh)'], ['лет', 'yil, yosh (5 va undan ko‘p)'], ["два'дцать", 'yigirma (20)'], ["три'дцать", 'o‘ttiz (30)'], ["ему'", 'unga (erkak)'], ['ей', 'unga (ayol)'], ["Его' зову'т Ази'з.", 'Uning ismi Aziz.'], ["Её зову'т А'нна.", 'Uning ismi Anna.']],
      sentences: [["Мне три'дцать лет.", ['Мне', "три'дцать", 'лет.'], 'Men o‘ttiz yoshdaman.'], ["Ей три го'да.", ['Ей', 'три', "го'да."], 'U (qiz) uch yoshda.']],
      dialog: [['A', "Кто э'то?", 'Bu kim?'], ['B', "Э'то мой сын. Его' зову'т Ази'з.", 'Bu mening o‘g‘lim. Uning ismi Aziz.'], ['A', "Ско'лько ему' лет?", 'U necha yoshda?'], ['B', "Ему' пять лет. А моя' дочь — ей три го'да.", 'U besh yoshda. Qizim esa uch yoshda.']],
      writing: [['Ruscha «Men yigirma yoshdaman» deb yozing', "Мне два'дцать лет"], ['Ruscha «Uning (ayol) ismi Anna» deb yozing', "Её зову'т А'нна"], ['Ruscha «Yoshingiz nechada?» (siz) deb yozing', "Ско'лько вам лет?"]],
    }),
  ],
};
