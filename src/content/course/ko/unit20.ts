// 20-unit (A2): o'zingiz haqingizda va ish suhbati.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT20: LangModule = {
  id: 'ko.u20', titleUz: '20-unit: O‘zingiz haqingizda, suhbat', descUz: 'Yosh, oilaviy holat, tajriba va ish suhbatida o‘zingizni tanishtirish.',
  lessons: [
    mk({
      id: 'ko.u20l1', titleUz: 'Yosh va oilaviy holat', canDoUz: 'Yoshingiz, oilaviy holatingiz haqida savollarga javob bera olasiz', minutes: 10,
      blocks: [
        { title: 'Yosh: sof koreys sanog‘i + 살', body: ['Yosh sof koreys sanog‘i bilan aytiladi: 스물 (20), 서른 (30), 마흔 (40) va 11–19 uchun 열하나, 열둘… 스물다섯 (25) = 스물 + 다섯. 살 — “yosh”. 20 yosh — 스무 살 (스물 → 스무 hisob so‘zi oldida).', 'Savol: 몇 살이에요? — “Necha yoshdasiz?”. Javob: 스물다섯 살이에요 — “25 yoshdaman”.'] },
        { title: 'Oilaviy holat', body: ['결혼했어요 — “Uylanganman / turmush qurganman”, 결혼 안 했어요 — “Uylanmaganman”; 아직 — “hali”: 아직 결혼 안 했어요 — “Hali turmush qurmaganman”.', 'Kasb so‘rash: 무슨 일을 해요? — “Nima ish qilasiz?” (직업 — kasb).'] },
      ],
      cards: [['나이', 'yosh'], ['살', 'yosh (hisob so‘zi)'], ['몇 살이에요?', 'Necha yoshdasiz?'], ['스무 살', '20 yosh'], ['스물다섯 살', '25 yosh'], ['서른 살', '30 yosh'], ['결혼했어요', 'turmush qurgan'], ['아직', 'hali'], ['직업', 'kasb'], ['무슨 일을 해요?', 'Nima ish qilasiz?']],
      sentences: [['스물다섯 살이에요', ['스물다섯', '살이에요'], '25 yoshdaman.'], ['저는 서른 살이에요', ['저는', '서른', '살이에요'], 'Men 30 yoshdaman.'], ['아직 결혼 안 했어요', ['아직', '결혼', '안', '했어요'], 'Hali turmush qurmaganman.']],
      dialog: [['A', '몇 살이에요?', 'Necha yoshdasiz?'], ['B', '스물다섯 살이에요.', '25 yoshdaman.'], ['A', '결혼했어요?', 'Turmush qurganmisiz?'], ['B', '아니요, 아직 결혼 안 했어요.', 'Yo‘q, hali turmush qurmaganman.']],
      writing: [['Yozing: Necha yoshdasiz?', ['몇 살이에요'], '몇 + 살이에요'], ['Yozing: 25 yoshdaman.', ['스물다섯 살이에요'], '스물다섯 + 살이에요'], ['Yozing: Hali turmush qurmaganman.', ['아직 결혼 안 했어요'], '아직 + 결혼 안 했어요']],
    }),
    mk({
      id: 'ko.u20l2', titleUz: 'Ish tajribasi', canDoUz: 'Qayerda necha yil ishlaganingizni ayta olasiz', minutes: 10,
      blocks: [
        { title: 'Muddat: 년 va 개월', body: ['Yil — 년 (xitoy-koreys sanog‘i bilan): 일 년, 이 년, 삼 년. Oy — 개월: 삼 개월 (3 oy), 오 개월 (5 oy). Eslab qoling: yil va oy uchun xitoy-koreys raqamlari, soat uchun sof koreys.', 'Savol: 몇 년 일했어요? — “Necha yil ishladingiz?”. Javob: 삼 년 일했어요.'] },
        { title: '-ㄴ 적이 있어요 = “-gan edim”', body: ['Tajriba: 일한 적이 있어요 — “Ishlagan edim (ishlagan tajribam bor)”. 적 — “marta, holat”; -ㄴ 적이 있어요 — fe’l negizi + ㄴ/은 + 적이 있어요.', '경력 (ish tajribasi), 경험 (tajriba). Ish suhbatida: 공장에서 일한 적이 있어요 — “Zavodda ishlagan edim”.'] },
      ],
      cards: [['경력', 'ish tajribasi'], ['경험', 'tajriba'], ['년', 'yil'], ['개월', 'oy (muddat)'], ['삼 년', '3 yil'], ['삼 개월', '3 oy'], ['일한 적이 있어요', 'Ishlagan edim.'], ['공장에서 일한 적이 있어요', 'Zavodda ishlagan edim.'], ['한국에서 삼 년 일했어요', 'Koreyada 3 yil ishladim.'], ['몇 년 일했어요?', 'Necha yil ishladingiz?']],
      sentences: [['공장에서 일한 적이 있어요', ['공장에서', '일한', '적이', '있어요'], 'Zavodda ishlagan edim.'], ['한국에서 삼 년 일했어요', ['한국에서', '삼', '년', '일했어요'], 'Koreyada 3 yil ishladim.'], ['삼 개월 공부했어요', ['삼', '개월', '공부했어요'], '3 oy o‘qidim.']],
      dialog: [['A', '일한 적이 있어요?', 'Ishlagan tajribangiz bormi?'], ['B', '네, 공장에서 일한 적이 있어요.', 'Ha, zavodda ishlaganman.'], ['A', '몇 년 일했어요?', 'Necha yil ishladingiz?'], ['B', '삼 년 일했어요.', '3 yil ishladim.']],
      writing: [['Yozing: Zavodda ishlagan edim.', ['공장에서 일한 적이 있어요'], '공장 + 에서 + 일한 적이 있어요'], ['Yozing: Koreyada 3 yil ishladim.', ['한국에서 삼 년 일했어요'], '한국 + 에서 + 삼 년 + 일했어요'], ['Yozing: Necha yil ishladingiz?', ['몇 년 일했어요'], '몇 + 년 + 일했어요']],
    }),
    mk({
      id: 'ko.u20l3', titleUz: 'Ish suhbati', canDoUz: 'Suhbatda o‘zingizni tanishtirib, “mehnat qilaman” deb va’da bera olasiz', minutes: 10,
      blocks: [
        { title: 'Rasmiy shakl: -습니다 / -ㅂ니다', body: ['Ish suhbatida va rasmiy vaziyatda -요 emas, 1-unitda ko‘rgan -ㅂ니다 / -습니다 shakli ishlatiladi: 왔습니다 (keldim), 일했습니다 (ishladim), 하겠습니다 (qilaman, va’da).', '-겠습니다 — qat’iy niyat yoki va’da: 열심히 하겠습니다 — “Astoydil mehnat qilaman”. Suhbat oxirida shuni aytish odat.'] },
        { title: 'Tayyor qolip', body: ['1) 제 이름은 ___입니다. 2) 우즈베키스탄에서 왔습니다. 3) ___에서 ___ 년 일했습니다. 4) 열심히 하겠습니다. 5) 잘 부탁드립니다 — “Yaxshi munosabatda bo‘laylik, ko‘makdosh bo‘ling” (kutilgan yakuniy ibora).', 'Buni jim emas, ovoz chiqarib mashq qiling: bu darsdagi “Gapirish” mashqi aynan shu uchun.'] },
      ],
      cards: [['면접', 'ish suhbati'], ['자기소개', 'o‘zini tanishtirish'], ['열심히', 'astoydil'], ['열심히 하겠습니다', 'Astoydil mehnat qilaman.'], ['잘 부탁드립니다', 'Yaxshi munosabatda bo‘laylik (rasmiy).'], ['자기소개를 해 주세요', 'O‘zingizni tanishtiring.'], ['우즈베키스탄에서 왔습니다', 'O‘zbekistondan keldim (rasmiy).'], ['삼 년 일했습니다', '3 yil ishladim (rasmiy).'], ['한국어를 열심히 공부했습니다', 'Koreys tilini astoydil o‘rgandim.'], ['면접을 봐요', 'Suhbatdan o‘taman.']],
      sentences: [['열심히 하겠습니다', ['열심히', '하겠습니다'], 'Astoydil mehnat qilaman.'], ['우즈베키스탄에서 왔습니다', ['우즈베키스탄에서', '왔습니다'], 'O‘zbekistondan keldim.'], ['잘 부탁드립니다', ['잘', '부탁드립니다'], 'Yaxshi munosabatda bo‘laylik.']],
      dialog: [['A', '자기소개를 해 주세요.', 'O‘zingizni tanishtiring.'], ['B', '제 이름은 알리입니다. 우즈베키스탄에서 왔습니다.', 'Mening ismim Ali. O‘zbekistondan keldim.'], ['A', '어디에서 일했어요?', 'Qayerda ishladingiz?'], ['B', '공장에서 삼 년 일했습니다. 열심히 하겠습니다.', 'Zavodda 3 yil ishladim. Astoydil mehnat qilaman.']],
      writing: [['Yozing: Astoydil mehnat qilaman.', ['열심히 하겠습니다'], '열심히 + 하겠습니다'], ['Yozing: O‘zbekistondan keldim.', ['우즈베키스탄에서 왔습니다'], '우즈베키스탄 + 에서 + 왔습니다'], ['Yozing: Yaxshi munosabatda bo‘laylik.', ['잘 부탁드립니다'], '잘 + 부탁드립니다']],
    }),
  ],
};
