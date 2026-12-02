import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT13: LangModule = {
  id: 'ru.u13', titleUz: '18-unit: Harakat fe’llari', descUz: 'Borish va kelish: идти́ / ходи́ть, е́хать / е́здить, «qayerga?» va qo‘shimchalar (пришёл, ушёл, прие́хал).', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u13l1', titleUz: 'Piyoda: идти́ — ходи́ть', canDoUz: 'hozir qayerga ketayotganingizni va muntazam qayerga borishingizni farqlab ayta olasiz',
      blocks: [
        { title: 'Ikki xil «bormoq»', body: ['идти́ — hozir, bir yo‘nalishda: Я иду́ домо́й (hozir uyga ketyapman). ходи́ть — muntazam yoki borib-kelish: Я хожу́ в шко́лу ка́ждый день (har kuni maktabga boraman).', 'Ikkalasi ham piyoda. Transport uchun boshqa juftlik bor (keyingi dars).'],
          table: [{ a: 'я иду́, ты идёшь, он идёт', b: 'мы идём, вы идёте, они́ иду́т' }, { a: 'я хожу́, ты хо́дишь, он хо́дит', b: 'мы хо́дим, вы хо́дите, они́ хо́дят' }] },
      ],
      cards: [["идти'", 'bormoq (hozir, piyoda)'], ["Я иду' домо'й.", 'Uyga ketyapman.'], ["Куда' вы идёте?", 'Qayerga ketyapsiz?'], ['Мы идём в парк.', 'Biz parkka ketyapmiz.'], ['парк', 'park'], ["ходи'ть", 'bormoq (muntazam, piyoda)'], ["Я хожу' в шко'лу.", 'Men maktabga boraman (muntazam).'], ["ка'ждый день", 'har kuni'], ["пешко'м", 'piyoda'], ["Он хо'дит на рабо'ту пешко'м.", 'U ishga piyoda boradi.'], ["Я иду' в магази'н.", 'Do‘konga ketyapman.']],
      sentences: [["Я хожу' в шко'лу ка'ждый день.", ['Я', "хожу'", 'в', "шко'лу", "ка'ждый", 'день.'], 'Har kuni maktabga boraman.'], ["Мы идём в парк.", ['Мы', 'идём', 'в', 'парк.'], 'Parkka ketyapmiz.']],
      dialog: [['A', "Куда' вы идёте?", 'Qayerga ketyapsiz?'], ['B', "Мы идём в парк. А вы?", 'Parkka ketyapmiz. Siz-chi?'], ['A', "Я иду' в магази'н. Я хожу' в магази'н ка'ждый день.", 'Do‘konga ketyapman. Har kuni do‘konga boraman.'], ['B', "Хорошо'! Пока'!", 'Yaxshi! Xayr!']],
      writing: [['Ruscha «Uyga ketyapman» deb yozing', "Я иду' домо'й"], ['Ruscha «Har kuni maktabga boraman» deb yozing', "Я хожу' в шко'лу ка'ждый день"]],
    }),
    mk({
      id: 'ru.u13l2', titleUz: 'Transportda: е́хать — е́здить; Куда́? Где?', canDoUz: 'transportda qayerga borishingizni ayta olasiz; «qayerga?» va «qayerda?» kelishiklarini farqlaysiz',
      blocks: [
        { title: 'Куда́? yoki Где?', body: ['Куда́? (qayerga) — в / на + tushum: в Москву́, в шко́лу, на рабо́ту. Где? (qayerda) — в / на + -е: в Москве́, в шко́ле, на рабо́те.', 'е́хать — hozir, bir yo‘nalishda: Мы е́дем в Ташке́нт. е́здить — muntazam: Я е́зжу на рабо́ту на авто́бусе. ча́сто — tez-tez, ре́дко — kamdan-kam.'],
          table: [{ a: 'Куда́? → в Москву́', b: 'Moskvaga' }, { a: 'Где? → в Москве́', b: 'Moskvada' }, { a: 'Куда́? → в шко́лу', b: 'maktabga' }, { a: 'Где? → в шко́ле', b: 'maktabda' }] },
      ],
      cards: [["Мы е'дем в Ташке'нт.", 'Toshkentga ketyapmiz.'], ["Они' е'дут на по'езде.", 'Ular poyezdda ketyapti.'], ["е'здить", 'bormoq (muntazam, transportda)'], ["Я е'зжу на рабо'ту на авто'бусе.", 'Ishga avtobusda boraman.'], ["Ты ча'сто е'здишь в Москву'?", 'Moskvaga tez-tez borasanmi?'], ["ча'сто", 'tez-tez'], ["ре'дко", 'kamdan-kam'], ["в Москву'", 'Moskvaga'], ["в Ташке'нт", 'Toshkentga'], ["в шко'лу", 'maktabga']],
      sentences: [["Мы е'дем в Москву'.", ['Мы', "е'дем", 'в', "Москву'."], 'Moskvaga ketyapmiz.'], ["Я ре'дко е'зжу в Ташке'нт.", ['Я', "ре'дко", "е'зжу", 'в', "Ташке'нт."], 'Toshkentga kamdan-kam boraman.']],
      dialog: [['A', "Ты ча'сто е'здишь в Москву'?", 'Moskvaga tez-tez borasanmi?'], ['B', "Нет, ре'дко. Я живу' в Ташке'нте.", 'Yo‘q, kamdan-kam. Toshkentda yashayman.'], ['A', "А на рабо'ту?", 'Ishga-chi?'], ['B', "Я е'зжу на рабо'ту на авто'бусе.", 'Ishga avtobusda boraman.']],
      writing: [['Ruscha «Toshkentga ketyapmiz» deb yozing', "Мы е'дем в Ташке'нт"], ['Ruscha «Ishga avtobusda boraman» deb yozing', "Я е'зжу на рабо'ту на авто'бусе"], ['Ruscha «Moskvaga» deb yozing (Куда́?)', "в Москву'"]],
    }),
    mk({
      id: 'ru.u13l3', titleUz: 'Keldi, ketdi: пришёл, ушёл, прие́хал', canDoUz: 'kim kelgani, kim ketganini va qachon kelishini ayta olasiz',
      blocks: [
        { title: 'Qo‘shimcha ma’noni o‘zgartiradi', body: ['при- = kelmoq: прийти́ (piyoda), прие́хать (transportda). у- = ketmoq: уйти́, уе́хать. Bular natija fe’llari: o‘tgan zamonda — keldi/ketdi, hozirgi shaklda — kelaman/ketaman.', 'Diqqat: o‘tgan zamon o‘ziga xos: он пришёл, она́ пришла́; он ушёл, она́ ушла́. Kelasi: я приду́, он придёт.'] },
      ],
      cards: [["прийти'", 'kelmoq (piyoda)'], ['Он пришёл.', 'U keldi.'], ["Она' пришла'.", 'U (ayol) keldi.'], ["уйти'", 'ketmoq'], ["Он ушёл домо'й.", 'U uyga ketdi.'], ["прие'хать", 'kelmoq (transportda)'], ["Мы прие'хали в Москву'.", 'Moskvaga keldik.'], ["уе'хать", 'jo‘nab ketmoq (transportda)'], ["Брат уе'хал в Ташке'нт.", 'Akam Toshkentga jo‘nab ketdi.'], ["Когда' он придёт?", 'U qachon keladi?'], ["Я приду' в семь часо'в.", 'Soat yettida kelaman.']],
      sentences: [["Он ушёл на рабо'ту.", ['Он', 'ушёл', 'на', "рабо'ту."], 'U ishga ketdi.'], ["Мы прие'хали в Москву'.", ['Мы', "прие'хали", 'в', "Москву'."], 'Moskvaga keldik.']],
      dialog: [['A', "Па'па до'ма?", 'Dadang uydami?'], ['B', "Нет, он ушёл на рабо'ту.", 'Yo‘q, u ishga ketdi.'], ['A', "Когда' он придёт?", 'U qachon keladi?'], ['B', "Он придёт ве'чером. А брат уе'хал в Ташке'нт.", 'Kechqurun keladi. Akam esa Toshkentga jo‘nab ketdi.']],
      writing: [['Ruscha «U uyga ketdi» deb yozing (erkak)', "Он ушёл домо'й"], ['Ruscha «Moskvaga keldik» deb yozing', "Мы прие'хали в Москву'"]],
    }),
  ],
};
