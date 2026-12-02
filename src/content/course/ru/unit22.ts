import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT22: LangModule = {
  id: 'ru.u22', titleUz: '12-unit: Mening, sening, bizning: egalik va savol so‘zlari', descUz: 'Egalik olmoshlari (мой, твой, наш, ваш, его, её, их) va asosiy savol so‘zlari: почему, какой.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u22l1', titleUz: 'Мой, твой: mening, sening', canDoUz: 'narsa yoki kishi kimniki ekanini ayta olasiz (мой дом, твоя машина) va «seniki-mi?» deb so‘ray olasiz',
      blocks: [
        { title: 'Egalik narsaning jinsiga moslashadi', body: ['«Mening» so‘zi egasiga emas, narsaning jinsiga qarab o‘zgaradi: мой дом (он), моя́ кни́га (она́), моё окно́ (оно́), мои́ роди́тели (ko‘plik). Xuddi shunday: твой, твоя́, твоё, твои́ (sening).', 'Ular «ты» bilan gaplashadigan yaqinlar uchun. «Sizning» uchun keyingi darsdagi «ваш» ishlatiladi.'],
          table: [{ a: 'мой дом', b: 'mening uyim', c: 'он' }, { a: 'моя́ кни́га', b: 'mening kitobim', c: 'она́' }, { a: 'моё окно́', b: 'mening oynam', c: 'оно́' }, { a: 'мои́ роди́тели', b: 'mening ota-onam', c: 'ko‘plik' }] },
      ],
      cards: [["мои'", 'mening… (ko‘plik)'], ['твой', 'sening… (он)'], ["твоя'", 'sening… (она́)'], ['твоё', 'sening… (оно́)'], ["твои'", 'sening… (ko‘plik)'], ["Э'то мой брат.", 'Bu mening akam.'], ["Э'то мои' роди'тели.", 'Bular mening ota-onam.'], ["Где твоя' ма'ма?", 'Onang qayerda?'], ["Э'то твой телефо'н?", 'Bu sening telefoningmi?'], ["Э'то моё и'мя.", 'Bu mening ismim.'], ["Э'то твоя' маши'на?", 'Bu sening mashinangmi?']],
      sentences: [["Э'то моя' ма'ма.", ["Э'то", "моя'", "ма'ма."], 'Bu mening onam.'], ["Где твой телефо'н?", ['Где', 'твой', "телефо'н?"], 'Telefoning qayerda?']],
      dialog: [['A', "Э'то твоя' маши'на?", 'Bu sening mashinangmi?'], ['B', "Нет, э'то маши'на бра'та.", 'Yo‘q, bu akamning mashinasi.'], ['A', "А где твой телефо'н?", 'Telefoning-chi, qayerda?'], ['B', "Вот мой телефо'н.", 'Mana mening telefonim.']],
      writing: [['Ruscha «Bu mening akam» deb yozing', "Э'то мой брат"], ['Ruscha «Telefoning qayerda?» deb yozing', "Где твой телефо'н"], ['Ruscha «Bu mening onam» deb yozing', "Э'то моя' ма'ма"]],
    }),
    mk({
      id: 'ru.u22l2', titleUz: 'Наш, ваш, его, её, их', canDoUz: '«bizning», «sizning», «uning», «ularning» deb ayta olasiz; его, её, их o‘zgarmasligini bilasiz',
      blocks: [
        { title: 'Наш va ваш — jinsga moslashadi, его / её / их — yo‘q', body: ['наш дом, на́ша кварти́ра, на́ше окно́, на́ши де́ти (bizning). ваш дом, ва́ша кварти́ра, ва́ше окно́, ва́ши де́ти (sizning).', 'его́ (uning, erkak), её (uning, ayol), их (ularning) hech qachon o‘zgarmaydi: его́ жена́, её муж, их дом. Eslatma: «ваш» — hurmat bilan «siz» deyilganda ham shu so‘z.'],
          table: [{ a: 'наш дом', b: 'bizning uy', c: 'он' }, { a: 'ва́ша кварти́ра', b: 'sizning kvartira', c: 'она́' }, { a: 'его́ жена́', b: 'uning (erkak) rafiqasi' }, { a: 'её муж', b: 'uning (ayol) eri' }] },
      ],
      cards: [['наш', 'bizning… (он)'], ["на'ша", 'bizning… (она́)'], ["на'ши", 'bizning… (ko‘plik)'], ['ваш', 'sizning… (он)'], ["ва'ша", 'sizning… (она́)'], ["ва'ши", 'sizning… (ko‘plik)'], ['их', 'ularning'], ["Э'то наш дом.", 'Bu bizning uy.'], ["Где ва'ша кварти'ра?", 'Sizning kvartirangiz qayerda?'], ["Его' жена' - врач.", 'Uning (erkak) rafiqasi — shifokor.'], ["Её муж - строи'тель.", 'Uning (ayol) eri — quruvchi.'], ["Их дом далеко'.", 'Ularning uyi uzoqda.']],
      sentences: [["Э'то наш дом.", ["Э'то", 'наш', 'дом.'], 'Bu bizning uy.'], ["Где ва'ши де'ти?", ['Где', "ва'ши", "де'ти?"], 'Sizning bolalaringiz qayerda?']],
      dialog: [['A', "Здра'вствуйте! Где ва'ша кварти'ра?", 'Salom! Sizning kvartirangiz qayerda?'], ['B', "Э'то наш дом. Мы живём здесь.", 'Bu bizning uy. Biz shu yerda yashaymiz.'], ['A', "А где их дом?", 'Ularning uyi qayerda?'], ['B', "Их дом далеко'. Её муж рабо'тает там.", 'Ularning uyi uzoqda. Uning eri o‘sha yerda ishlaydi.']],
      writing: [['Ruscha «Bu bizning uy» deb yozing', "Э'то наш дом"], ['Ruscha «Sizning kvartirangiz qayerda?» deb yozing', "Где ва'ша кварти'ра"], ['Ruscha «Ularning uyi uzoqda» deb yozing', "Их дом далеко'"]],
    }),
    mk({
      id: 'ru.u22l3', titleUz: 'Почему́? Како́й?', canDoUz: '«nega?», «qanday?» deb so‘ray olasiz va «chunki…» bilan javob bera olasiz',
      blocks: [
        { title: 'Nega? — Chunki…', body: ['Почему́? = Nega? Javob: потому́ что = chunki. «Почему́ вы здесь?» — «Потому́ что я рабо́таю здесь.»', 'Како́й? = qanday? Ham jinsga moslashadi: како́й дом? кака́я у́лица? како́е окно́? каки́е лю́ди?'] },
      ],
      cards: [["почему'", 'nega?'], ["потому' что", 'chunki'], ["како'й", 'qanday? qaysi? (он)'], ["кака'я", 'qanday? qaysi? (она́)'], ["како'е", 'qanday? qaysi? (оно́)'], ["каки'е", 'qanday? qaysi? (ko‘plik)'], ["го'род", 'shahar'], ["Почему' вы здесь?", 'Nega siz bu yerdasiz?'], ["Потому' что я здесь рабо'таю.", 'Chunki men bu yerda ishlayman.'], ["Како'й э'то го'род?", 'Bu qanday shahar? / Bu qaysi shahar?'], ["Кака'я э'то у'лица?", 'Bu qaysi ko‘cha?'], ["Како'й ваш а'дрес?", 'Manzilingiz qanday?']],
      sentences: [["Почему' вы здесь?", ["Почему'", 'вы', 'здесь?'], 'Nega siz bu yerdasiz?'], ["Како'й э'то го'род?", ["Како'й", "э'то", "го'род?"], 'Bu qaysi shahar?']],
      dialog: [['A', "Почему' вы здесь?", 'Nega siz bu yerdasiz?'], ['B', "Потому' что я здесь рабо'таю.", 'Chunki men bu yerda ishlayman.'], ['A', "Како'й э'то го'род?", 'Bu qaysi shahar?'], ['B', "Э'то Ташке'нт.", 'Bu Toshkent.'], ['A', "А кака'я э'то у'лица?", 'Bu qaysi ko‘cha-chi?']],
      writing: [['Ruscha «Nega siz bu yerdasiz?» deb yozing', "Почему' вы здесь"], ['Ruscha «Chunki men bu yerda ishlayman» deb yozing', "Потому' что я здесь рабо'таю"], ['Ruscha «Bu qaysi ko‘cha?» deb yozing', "Кака'я э'то у'лица"]],
    }),
  ],
};
