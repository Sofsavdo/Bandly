import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT56: LangModule = {
  id: 'de.u56', titleUz: '55-unit: Juft bog‘lovchilar', descUz: 'je … desto, sowohl … als auch, weder … noch, nicht nur … sondern auch, entweder … oder; stattdessen, ansonsten, dennoch.', level: 'B2',
  lessons: [
    mk({
      id: 'de.u56l1', titleUz: 'je … desto', canDoUz: 'ikki narsaning bir-biriga bog‘liq o‘zgarishini ayta olasiz',
      blocks: [{ title: 'je … desto / umso', body: ['je + qiyosiy daraja (fe’l oxirida), desto + qiyosiy daraja (fe’l keyin): Je mehr ich übe, desto besser spreche ich.', 'Qisqa: Je früher, desto besser — Qancha erta bo‘lsa, shuncha yaxshi. desto o‘rniga umso ham ishlatiladi.'] }],
      cards: [['je', 'qancha'], ['desto', 'shuncha'], ['üben', 'mashq qilmoq'], ['Je mehr ich übe, desto besser spreche ich.', 'Qancha ko‘p mashq qilsam, shuncha yaxshi gapiraman.'], ['Je früher, desto besser.', 'Qancha erta bo‘lsa, shuncha yaxshi.'], ['länger', 'uzoqroq'], ['Je länger ich hier wohne, desto mehr gefällt es mir.', 'Bu yerda qancha uzoq yashasam, shuncha ko‘proq yoqadi.'], ['umso', 'shunchalik'], ['älter', 'kattaroq, keksaroq'], ['klüger', 'donoroq'], ['Je älter, umso klüger.', 'Qancha keksa, shuncha dono.'], ['Dein Deutsch wird immer besser!', 'Nemis tiling tobora yaxshilanyapti!'], ['Wann fangen wir mit dem Projekt an?', 'Loyihani qachon boshlaymiz?']],
      sentences: [['Je früher, desto besser.', ['Je', 'früher,', 'desto', 'besser.'], 'Qancha erta bo‘lsa, shuncha yaxshi.'], ['Je mehr ich übe, desto besser spreche ich.', ['Je', 'mehr', 'ich', 'übe,', 'desto', 'besser', 'spreche', 'ich.'], 'Qancha ko‘p mashq qilsam, shuncha yaxshi gapiraman.']],
      dialog: [['A', 'Dein Deutsch wird immer besser!', 'Nemis tiling tobora yaxshilanyapti!'], ['B', 'Danke! Je mehr ich übe, desto besser spreche ich.', 'Rahmat! Qancha ko‘p mashq qilsam, shuncha yaxshi gapiraman.'], ['A', 'Wann fangen wir mit dem Projekt an?', 'Loyihani qachon boshlaymiz?'], ['B', 'Je früher, desto besser.', 'Qancha erta bo‘lsa, shuncha yaxshi.']],
      writing: [['Nemischa «Qancha erta bo‘lsa, shuncha yaxshi» deb yozing', 'Je früher, desto besser'], ['Nemischa «Qancha ko‘p mashq qilsam, shuncha yaxshi gapiraman» deb yozing', 'Je mehr ich übe, desto besser spreche ich']],
    }),
    mk({
      id: 'de.u56l2', titleUz: 'sowohl … als auch, weder … noch', canDoUz: 'ikki narsani birga qo‘shib yoki ikkalasini inkor qilib ayta olasiz',
      blocks: [{ title: 'Juft bog‘lovchilar', body: ['sowohl … als auch — ham …, ham; weder … noch — na …, na; nicht nur … sondern auch — nafaqat …, balki; entweder … oder — yo …, yo.', 'Ich habe weder Zeit noch Geld — Menda na vaqt, na pul bor.'] }],
      cards: [['sowohl', 'ham'], ['Ich spreche sowohl Deutsch als auch Russisch.', 'Men ham nemischa, ham ruscha gapiraman.'], ['Russisch', 'rus tili'], ['weder', 'na'], ['noch', 'na; hali'], ['Ich habe weder Zeit noch Geld.', 'Menda na vaqt, na pul bor.'], ['sondern', 'balki'], ['fleißig', 'tirishqoq'], ['Er ist nicht nur freundlich, sondern auch fleißig.', 'U nafaqat mehribon, balki tirishqoq ham.'], ['entweder', 'yo'], ['Entweder heute oder morgen.', 'Yo bugun, yo ertaga.'], ['Welche Sprachen sprichst du?', 'Qaysi tillarda gapirasan?'], ['Kommst du heute mit ins Kino?', 'Bugun kinoga birga borasanmi?']],
      sentences: [['Ich habe weder Zeit noch Geld.', ['Ich', 'habe', 'weder', 'Zeit', 'noch', 'Geld.'], 'Menda na vaqt, na pul bor.'], ['Entweder heute oder morgen.', ['Entweder', 'heute', 'oder', 'morgen.'], 'Yo bugun, yo ertaga.']],
      dialog: [['A', 'Welche Sprachen sprichst du?', 'Qaysi tillarda gapirasan?'], ['B', 'Ich spreche sowohl Deutsch als auch Russisch.', 'Men ham nemischa, ham ruscha gapiraman.'], ['A', 'Kommst du heute mit ins Kino?', 'Bugun kinoga birga borasanmi?'], ['B', 'Leider nicht. Ich habe weder Zeit noch Geld.', 'Afsuski, yo‘q. Menda na vaqt, na pul bor.']],
      writing: [['Nemischa «Menda na vaqt, na pul bor» deb yozing', 'Ich habe weder Zeit noch Geld'], ['Nemischa «Yo bugun, yo ertaga» deb yozing', 'Entweder heute oder morgen']],
    }),
    mk({
      id: 'de.u56l3', titleUz: 'stattdessen, ansonsten, dennoch', canDoUz: 'muqobil, ogohlantirish va qarama-qarshilikni bog‘lay olasiz',
      blocks: [{ title: 'Bog‘lovchi ravishlar', body: ['Bular gapning birinchi o‘rnida turadi, fe’l darhol keladi: Stattdessen hat mein Kollege geholfen. Ansonsten verpassen wir den Zug.', 'dennoch — shunga qaramay: Es regnet, dennoch gehen wir spazieren.'] }],
      cards: [['stattdessen', 'uning o‘rniga'], ['Stattdessen hat mein Kollege geholfen.', 'Uning o‘rniga hamkasbim yordam berdi.'], ['ansonsten', 'aks holda'], ['verpassen', 'ulgurmaslik, boy bermoq'], ['sich beeilen', 'shoshilmoq'], ['Beeil dich, ansonsten verpassen wir den Zug.', 'Shoshil, aks holda poyezdga ulgurmaymiz.'], ['dennoch', 'shunga qaramay'], ['spazieren', 'sayr qilmoq'], ['Es regnet, dennoch gehen wir spazieren.', 'Yomg‘ir yog‘yapti, shunga qaramay sayrga chiqamiz.'], ['Hat der Chef dir geholfen?', 'Xo‘jayin senga yordam berdimi?'], ['Nein, er hatte keine Zeit.', 'Yo‘q, uning vaqti yo‘q edi.'], ['Ich komme gleich!', 'Hozir kelaman!']],
      sentences: [['Es regnet, dennoch gehen wir spazieren.', ['Es', 'regnet,', 'dennoch', 'gehen', 'wir', 'spazieren.'], 'Yomg‘ir yog‘yapti, shunga qaramay sayrga chiqamiz.'], ['Stattdessen hat mein Kollege geholfen.', ['Stattdessen', 'hat', 'mein', 'Kollege', 'geholfen.'], 'Uning o‘rniga hamkasbim yordam berdi.']],
      dialog: [['A', 'Hat der Chef dir geholfen?', 'Xo‘jayin senga yordam berdimi?'], ['B', 'Nein, er hatte keine Zeit. Stattdessen hat mein Kollege geholfen.', 'Yo‘q, uning vaqti yo‘q edi. Uning o‘rniga hamkasbim yordam berdi.'], ['A', 'Beeil dich, ansonsten verpassen wir den Zug.', 'Shoshil, aks holda poyezdga ulgurmaymiz.'], ['B', 'Ich komme gleich!', 'Hozir kelaman!']],
      writing: [['Nemischa «Yomg‘ir yog‘yapti, shunga qaramay sayrga chiqamiz» deb yozing', 'Es regnet, dennoch gehen wir spazieren'], ['Nemischa «Shoshil, aks holda poyezdga ulgurmaymiz» deb yozing', 'Beeil dich, ansonsten verpassen wir den Zug']],
    }),
  ],
};
