// 4-unit: narsalar va joylar. "Bu nima?", "Qayerda?", joylashuv so'zlari.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT4: LangModule = {
  id: 'ko.u4', titleUz: '4-unit: Narsalar va joylar', descUz: '“Bu nima?”, “Qayerda?”, “stol ustida”.',
  lessons: [
    mk({
      id: 'ko.u4l1', titleUz: 'Bu nima?', canDoUz: 'Narsalarni ko‘rsatib, “Bu nima?” deb so‘ray va javob bera olasiz', minutes: 9,
      blocks: [
        { title: '이것 / 그것 / 저것 — “bu / shu / anavi narsa”', body: ['Odam uchun 이 사람, narsa uchun 이것 (so‘zma-so‘z “bu narsa”). Uchlik o‘sha: 이것 (yaqin), 그것 (sizning tomoningizda), 저것 (uzoq).', 'Savol — 이것은 뭐예요? (“Bu nima?”). 뭐 — “nima”; o‘zbekchadagi savol so‘zi gapning ichida turgan joyida qoladi.'] },
        { title: 'Javob qolipi', body: ['“Bu — kitob” = 이것은 책이에요. Hamma narsa ayni shu qolipga tushadi: [ko‘rsatish so‘zi] + 은/는 + [narsa] + 이에요/예요.', 'Undosh bilan tugagan so‘z bilan 이에요 (책이에요), unli bilan tugagan bilan 예요 (의자예요) — o‘tgan darsdagi qoida.'] },
      ],
      cards: [['이것', 'bu (narsa)'], ['그것', 'shu (narsa)'], ['저것', 'anavi (narsa)'], ['뭐', 'nima'], ['책', 'kitob'], ['가방', 'sumka'], ['휴대폰', 'telefon'], ['책상', 'stol'], ['의자', 'stul'], ['문', 'eshik']],
      sentences: [['이것은 책이에요', ['이것은', '책', '이에요'], 'Bu — kitob.'], ['저것은 가방이에요', ['저것은', '가방', '이에요'], 'Anavi — sumka.']],
      dialog: [['A', '이것은 뭐예요?', 'Bu nima?'], ['B', '그것은 휴대폰이에요.', 'Bu — telefon.'], ['A', '저것은 뭐예요?', 'Anavi nima?'], ['B', '저것은 가방이에요.', 'Anavi — sumka.']],
      writing: [['Yozing: Bu nima?', ['이것은 뭐예요'], '이것은 + 뭐예요'], ['Yozing: Bu — kitob.', ['이것은 책이에요'], '책 + 이에요'], ['Yozing: Anavi — stul.', ['저것은 의자예요'], '의자 + 예요 (unli bilan tugaydi)']],
    }),
    mk({
      id: 'ko.u4l2', titleUz: 'Qayerda? Joy so‘zlari', canDoUz: '“Hojatxona qayerda?” deb so‘rab, “uydaman” deb ayta olasiz', minutes: 9,
      blocks: [
        { title: '어디 — “qayer?”', body: ['어디예요? — “Qayerda / qayer?”. 화장실은 어디예요? — “Hojatxona qayerda?”. Savol ohang bilan, so‘z tartibi o‘zbekchadagidek: egasi + savol so‘zi.', 'Joy so‘zlari: 여기 (bu yerda), 거기 (o‘sha yerda), 저기 (anavi yerda) — 이/그/저 uchligining joy shakli.'] },
        { title: '에 — “-da / -ga”', body: ['O‘zbekchadagi “-da” (turgan joy) va “-ga” (borish joyi) uchun bitta qo‘shimcha: 에. Ot oxiriga qo‘shiladi: 집에 있어요 — “uyda bor / uydaman”. 학교에 가요 — “maktabga boraman”.', 'Muhim: 에 so‘zdan keyin, o‘zbekcha qo‘shimcha kabi. Lekin 에 ni “yoniga” qo‘yish emas, so‘zga yopishtirib yoziladi.'] },
      ],
      cards: [['어디', 'qayer'], ['여기', 'bu yer'], ['거기', 'o‘sha yer'], ['저기', 'anavi yer'], ['집', 'uy'], ['학교', 'maktab'], ['회사', 'kompaniya'], ['화장실', 'hojatxona'], ['병원', 'kasalxona'], ['은행', 'bank']],
      sentences: [['화장실은 어디예요', ['화장실은', '어디', '예요'], 'Hojatxona qayerda?'], ['저는 집에 있어요', ['저는', '집에', '있어요'], 'Men uydaman.']],
      dialog: [['A', '화장실은 어디예요?', 'Hojatxona qayerda?'], ['B', '저기예요.', 'Anavi yerda.'], ['A', '병원은 어디예요?', 'Kasalxona qayerda?'], ['B', '저기에 있어요.', 'Anavi yerda.']],
      writing: [['Yozing: Hojatxona qayerda?', ['화장실은 어디예요'], '화장실은 + 어디예요'], ['Yozing: Men uydaman.', ['저는 집에 있어요', '집에 있어요'], '집 + 에 + 있어요'], ['Yozing: Anavi yerda.', ['저기예요'], '저기 + 예요']],
    }),
    mk({
      id: 'ko.u4l3', titleUz: 'Ustida, tagida, yonida', canDoUz: '“Telefon sumka ichida” kabi narsaning joyini aniq ayta olasiz', minutes: 9,
      blocks: [
        { title: 'O‘zbekchadagi kabi: avval ot, keyin joy so‘zi', body: ['O‘zbekchada “stol ustida”, “sumka ichida” deymiz. Koreyscha ham aynan shunday tartib: 책상 위 — “stol usti”, 가방 안 — “sumka ichi”.', 'Joy so‘zi + 에 + 있어요: 책은 책상 위에 있어요 — “Kitob stol ustida bor (turibdi)”.'] },
        { title: '6 ta kerakli so‘z', body: ['위 (usti), 아래 (osti), 앞 (old), 뒤 (orqa), 옆 (yon), 안 (ichi), 밖 (tashqari).', 'Bularni yodlab, har qanday narsaning joyini ayta olasiz: 문 앞, 의자 옆, 가방 안.'] },
      ],
      cards: [['위', 'usti'], ['아래', 'osti'], ['앞', 'old'], ['뒤', 'orqa'], ['옆', 'yon'], ['안', 'ichi'], ['밖', 'tashqari'], ['책상 위', 'stol usti'], ['가방 안', 'sumka ichi'], ['문 옆', 'eshik yoni']],
      sentences: [['책은 책상 위에 있어요', ['책은', '책상', '위에', '있어요'], 'Kitob stol ustida.'], ['휴대폰은 가방 안에 있어요', ['휴대폰은', '가방', '안에', '있어요'], 'Telefon sumka ichida.'], ['가방은 의자 아래에 있어요', ['가방은', '의자', '아래에', '있어요'], 'Sumka stul tagida.']],
      writing: [['Yozing: stol usti.', '책상 위', '책상 + 위'], ['Yozing: Telefon sumka ichida.', ['휴대폰은 가방 안에 있어요'], '… 안에 있어요'], ['Yozing: Kitob stol ustida.', ['책은 책상 위에 있어요'], '… 위에 있어요']],
    }),
  ],
};
