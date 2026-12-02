// 11–1000 va pul: xitoy-koreys sonlari 10 dan 1000 gacha, «원», 11–50 sof koreys sonlari va yosh.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT26: LangModule = {
  id: 'ko.u26', titleUz: '9-unit: 11–1000 va pul', descUz: 'Narx, telefon va yosh uchun katta sonlar: 십, 백, 천, 만, «원» va yosh (스물다섯 살).',
  lessons: [
    mk({
      id: 'ko.u26l1', titleUz: '11 dan 100 gacha (Xitoy-koreys sanog‘i)', canDoUz: '11 dan 100 gacha sanay olasiz va daqiqa, narx kabi ma’lumotlarni ayta olasiz', minutes: 8,
      blocks: [
        { title: 'Sonlarni yig‘ish', body: ['Xitoy-koreys sanog‘i 1 dan 10 gacha o‘rganilgan: 일, 이, 삼 … 십. 11 dan boshlab ular qo‘shiladi: 십일 (10+1 = 11), 십이 (12), 이십 (2×10 = 20), 이십오 (25), 삼십 (30), 구십 (90), 백 (100).', 'Bu sanoq daqiqa (이십오 분), narx, telefon raqami, oy va sana uchun ishlatiladi.'],
          table: [{ a: '십일', b: '11' }, { a: '이십', b: '20' }, { a: '이십오', b: '25' }, { a: '백', b: '100' }] },
      ],
      cards: [['십일', 'o‘n bir (11)'], ['십이', 'o‘n ikki (12)'], ['십오', 'o‘n besh (15)'], ['이십', 'yigirma (20)'], ['이십오', 'yigirma besh (25)'], ['삼십', 'o‘ttiz (30)'], ['사십', 'qirq (40)'], ['오십', 'ellik (50)'], ['육십', 'oltmish (60)'], ['칠십', 'yetmish (70)'], ['팔십', 'sakson (80)'], ['구십', 'to‘qson (90)'], ['백', 'yuz (100)'], ['이십오 분이에요', 'Yigirma besh daqiqa.']],
      sentences: [['지금 세 시 이십오 분이에요', ['지금', '세', '시', '이십오', '분이에요'], 'Hozir soat uch, yigirma besh daqiqa.'], ['십오 분 걸려요', ['십오', '분', '걸려요'], 'O‘n besh daqiqa ketadi.']],
      dialog: [['A', '몇 분 걸려요?', 'Necha daqiqa ketadi?'], ['B', '이십오 분 걸려요.', 'Yigirma besh daqiqa ketadi.'], ['A', '지금 몇 시예요?', 'Hozir soat necha?'], ['B', '세 시 반이에요.', 'Soat uch yarim.']],
      writing: [['Yozing: yigirma besh.', ['이십오'], '이(2) + 십(10) + 오(5)'], ['Yozing: o‘n besh daqiqa.', ['십오 분'], '십오 + 분'], ['Yozing: ellik.', ['오십'], '오(5) + 십(10)']],
    }),
    mk({
      id: 'ko.u26l2', titleUz: '백, 천, 만 va 원: narx', canDoUz: 'narxni ayta olasiz: 삼천 원, 오천 원, 이만 오천 원, 십만 원', minutes: 9,
      blocks: [
        { title: 'Pul: 원 (von)', body: ['Koreyada pul birligi — 원 (von). 백 (100), 천 (1 000), 만 (10 000). 천 (1 000) oldidan «일» aytilmaydi: 천 원 (1 000 von), lekin 이천 (2 000), 오천 (5 000), 만 원 (10 000), 이만 원 (20 000), 십만 원 (100 000).', 'Murakkab narx: 이만 오천 원 = 25 000 von. Katta qismdan kichigiga: 만 → 천 → 백. Savol: 얼마예요? (qancha?)'],
          table: [{ a: '천 원', b: '1 000 von' }, { a: '오천 원', b: '5 000 von' }, { a: '만 원', b: '10 000 von' }, { a: '이만 오천 원', b: '25 000 von' }] },
      ],
      cards: [['이백', 'ikki yuz (200)'], ['오백', 'besh yuz (500)'], ['천', 'ming (1 000)'], ['이천', 'ikki ming (2 000)'], ['오천', 'besh ming (5 000)'], ['만', 'o‘n ming (10 000)'], ['이만', 'yigirma ming (20 000)'], ['십만', 'yuz ming (100 000)'], ['원', 'von (pul birligi)'], ['천 원', 'ming von'], ['오천 원', 'besh ming von'], ['만 원', 'o‘n ming von'], ['이만 오천 원', 'yigirma besh ming von']],
      sentences: [['이것은 삼천 원이에요', ['이것은', '삼천', '원이에요'], 'Bu uch ming von.'], ['저것은 이만 오천 원이에요', ['저것은', '이만', '오천', '원이에요'], 'U yigirma besh ming von.']],
      dialog: [['A', '이거 얼마예요?', 'Bu qancha?'], ['B', '오천 원이에요.', 'Besh ming von.'], ['A', '저것은요?', 'U-chi?'], ['B', '이만 오천 원이에요.', 'Yigirma besh ming von.']],
      writing: [['Yozing: besh ming von.', ['오천 원'], '오(5) + 천(1000) + 원'], ['Yozing: o‘n ming von.', ['만 원'], '만(10 000) + 원'], ['Yozing: yigirma besh ming von.', ['이만 오천 원'], '이만(20 000) + 오천(5 000) + 원']],
    }),
    mk({
      id: 'ko.u26l3', titleUz: 'Yosh: 스물, 서른, 마흔 (sof koreys sonlari)', canDoUz: 'yoshingizni aytasiz (저는 스물다섯 살이에요) va boshqalarning yoshini so‘raysiz', minutes: 9,
      blocks: [
        { title: 'Yosh uchun sof koreys sonlari', body: ['Yosh va narsalarni sanash uchun sof koreys sonlari ishlatiladi: 열 (10), 스물 (20), 서른 (30), 마흔 (40), 쉰 (50). 11–19: 열하나, 열둘 … 21–29: 스물하나, 스물다섯 (25). «살» — yosh sanagich: 스물다섯 살.', '«스물» sanagich oldidan 스무 bo‘ladi: 스무 살 (20 yosh). Savol: 몇 살이에요? (necha yoshdasiz?). Hurmat bilan: 나이가 어떻게 되세요?'] },
      ],
      cards: [['열하나', 'o‘n bir (sof koreys)'], ['스물', 'yigirma (sof koreys)'], ['서른', 'o‘ttiz (sof koreys)'], ['마흔', 'qirq (sof koreys)'], ['쉰', 'ellik (sof koreys)'], ['스물다섯', 'yigirma besh (sof koreys)'], ['살', 'yosh (sanagich)'], ['스무 살', 'yigirma yosh'], ['서른 살', 'o‘ttiz yosh'], ['몇 살이에요?', 'Necha yoshdasiz?'], ['저는 스물다섯 살이에요', 'Men yigirma besh yoshdaman.'], ['마흔 살이에요', 'Qirq yoshda.'], ['그래요?', 'Shundaymi?'], ['반가워요', 'Tanishganimdan xursandman.']],
      sentences: [['저는 스물다섯 살이에요', ['저는', '스물다섯', '살이에요'], 'Men yigirma besh yoshdaman.'], ['동생은 스무 살이에요', ['동생은', '스무', '살이에요'], 'Ukam yigirma yoshda.']],
      dialog: [['A', '몇 살이에요?', 'Necha yoshdasiz?'], ['B', '저는 스물다섯 살이에요. 선생님은요?', 'Men yigirma besh yoshdaman. Siz-chi?'], ['A', '저는 서른 살이에요.', 'Men o‘ttiz yoshdaman.'], ['B', '아, 그래요? 반가워요.', 'Ha, shunaqami? Tanishganimdan xursandman.']],
      writing: [['Yozing: Men yigirma besh yoshdaman.', ['저는 스물다섯 살이에요'], '스물 + 다섯 + 살'], ['Yozing: Necha yoshdasiz?', ['몇 살이에요'], '몇 + 살'], ['Yozing: yigirma yosh.', ['스무 살'], '스물 → 스무 + 살']],
    }),
  ],
};
