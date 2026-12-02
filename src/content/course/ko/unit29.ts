// His-tuyg'u va ahvol: 기뻐요, 슬퍼요, 배고파요, 졸려요 va «괜찮아요?».
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT29: LangModule = {
  id: 'ko.u29', titleUz: '12-unit: His-tuyg‘u va ahvol', descUz: 'Xursand, g‘amgin, xavotirda; och, chanqagan, uyqusi kelgan; «Nima bo‘ldi?» va tasalli.',
  lessons: [
    mk({
      id: 'ko.u29l1', titleUz: 'Xursand, g‘amgin, xavotirda', canDoUz: 'kayfiyatingizni aytasiz: 기뻐요, 슬퍼요, 행복해요, 걱정돼요', minutes: 8,
      blocks: [
        { title: 'Kayfiyat', body: ['기쁘다 → 기뻐요 (xursandman), 슬프다 → 슬퍼요 (g‘amginman), 무섭다 → 무서워요 (qo‘rqaman), 행복하다 → 행복해요 (baxtliman), 걱정되다 → 걱정돼요 (xavotirdaman). «ㅡ» tushadi: 기쁘 → 기뻐요, 슬프 → 슬퍼요.', '«화가 나요» — jahlim chiqyapti (so‘zma-so‘z «jahl chiqadi»). Savol: 기분이 어때요? (kayfiyatingiz qanday?)'],
          table: [{ a: '기뻐요', b: 'xursand' }, { a: '슬퍼요', b: 'g‘amgin' }, { a: '무서워요', b: 'qo‘rqaman' }, { a: '화가 나요', b: 'jahlim chiqdi' }] },
      ],
      cards: [['기분', 'kayfiyat'], ['기뻐요', 'xursandman'], ['슬퍼요', 'g‘amginman'], ['무서워요', 'qo‘rqaman'], ['행복해요', 'baxtliman'], ['걱정돼요', 'xavotirdaman'], ['화가 나요', 'jahlim chiqdi'], ['기분이 어때요?', 'Kayfiyatingiz qanday?'], ['오늘 기뻐요', 'Bugun xursandman.'], ['왜요?', 'Nega?'], ['그래서', 'shuning uchun']],
      sentences: [['기분이 어때요', ['기분이', '어때요'], 'Kayfiyatingiz qanday?'], ['오늘 정말 기뻐요', ['오늘', '정말', '기뻐요'], 'Bugun juda xursandman.']],
      dialog: [['A', '기분이 어때요?', 'Kayfiyatingiz qanday?'], ['B', '오늘 정말 기뻐요.', 'Bugun juda xursandman.'], ['A', '왜요?', 'Nega?'], ['B', '가족을 만나요. 그래서 행복해요.', 'Oilam bilan uchrashaman. Shuning uchun baxtliman.']],
      writing: [['Yozing: Kayfiyatingiz qanday?', ['기분이 어때요'], '기분 + 이 + 어때요'], ['Yozing: Xursandman.', ['기뻐요'], '기쁘 → 기뻐요'], ['Yozing: Xavotirdaman.', ['걱정돼요'], '걱정 + 돼요']],
    }),
    mk({
      id: 'ko.u29l2', titleUz: 'Och, chanqagan, uyqusi kelgan', canDoUz: 'jismoniy holatni aytasiz: 배고파요, 목말라요, 졸려요', minutes: 8,
      blocks: [
        { title: 'Jismoniy holat', body: ['배고프다 → 배고파요 (qornim och), 목마르다 → 목말라요 (chanqadim), 졸리다 → 졸려요 (uyqum kelyapti), 피곤하다 → 피곤해요 (charchadim). 목말라요 — «르» notekis fe’l: 르 oldiga ㄹ qo‘shiladi (목마르 → 목말라요).', 'Eslatma: 배가 고파요 — «qornim ochqadi»; kundalik nutqda 배고파요 deyiladi. Xizmat ko‘rsatuvchiga: 물 좀 주세요 (menga suv bering).'] },
      ],
      cards: [['배고파요', 'qornim och'], ['목말라요', 'chanqadim'], ['졸려요', 'uyqum kelyapti'], ['피곤해요', 'charchadim'], ['배불러요', 'to‘ydim'], ['너무 배고파요', 'Juda qornim och.'], ['목말라요. 물 주세요', 'Chanqadim. Suv bering.'], ['졸려요. 자고 싶어요', 'Uyqum kelyapti. Uxlagim keladi.']],
      sentences: [['너무 배고파요', ['너무', '배고파요'], 'Juda qornim och.'], ['목말라요 물 주세요', ['목말라요', '물', '주세요'], 'Chanqadim. Suv bering.']],
      dialog: [['A', '배고파요?', 'Qorningiz ochmi?'], ['B', '네, 너무 배고파요.', 'Ha, juda och.'], ['A', '그럼 밥 먹을까요?', 'Unda ovqatlanaylikmi?'], ['B', '좋아요. 그리고 목말라요.', 'Yaxshi. Va chanqadim ham.']],
      writing: [['Yozing: Juda qornim och.', ['너무 배고파요'], '너무 + 배고파요'], ['Yozing: Chanqadim.', ['목말라요'], '목마르 → 목말라요'], ['Yozing: Uyqum kelyapti.', ['졸려요'], '졸리 + 어요 → 졸려요']],
    }),
    mk({
      id: 'ko.u29l3', titleUz: 'Nima bo‘ldi? Tasalli', canDoUz: 'birovning ahvolini so‘raysiz va tasalli berasiz: 무슨 일이에요? 괜찮아요? 걱정하지 마세요', minutes: 9,
      blocks: [
        { title: 'So‘rash va tasalli', body: ['무슨 일이에요? — nima bo‘ldi? 괜찮아요? — yaxshimisiz? Javob: 괜찮아요 (yaxshiman) yoki 안 괜찮아요 (yaxshi emasman). Tasalli: 걱정하지 마세요 (xavotir olmang) — «-지 마세요» (qilmang) shaklidan.', 'Yordam taklifi: 도와 드릴까요? (yordam beraymi?) Rahmat: 고마워요.'] },
      ],
      cards: [['무슨 일이에요?', 'Nima bo‘ldi?'], ['괜찮아요?', 'Yaxshimisiz?'], ['괜찮아요', 'Yaxshiman, hechqisi yo‘q.'], ['안 괜찮아요', 'Yaxshi emasman.'], ['걱정하지 마세요', 'Xavotir olmang.'], ['도와 드릴까요?', 'Yordam beraymi?'], ['고마워요', 'Rahmat.'], ['많이 아파요', 'Juda og‘riyapti.']],
      sentences: [['무슨 일이에요', ['무슨', '일이에요'], 'Nima bo‘ldi?'], ['걱정하지 마세요', ['걱정하지', '마세요'], 'Xavotir olmang.']],
      dialog: [['A', '무슨 일이에요? 괜찮아요?', 'Nima bo‘ldi? Yaxshimisiz?'], ['B', '아니요, 많이 아파요.', 'Yo‘q, juda og‘riyapti.'], ['A', '걱정하지 마세요. 도와 드릴까요?', 'Xavotir olmang. Yordam beraymi?'], ['B', '네, 고마워요.', 'Ha, rahmat.']],
      writing: [['Yozing: Nima bo‘ldi?', ['무슨 일이에요'], '무슨 + 일이에요'], ['Yozing: Xavotir olmang.', ['걱정하지 마세요'], '걱정하 + 지 마세요'], ['Yozing: Yordam beraymi?', ['도와 드릴까요'], '도와 + 드릴까요']],
    }),
  ],
};
