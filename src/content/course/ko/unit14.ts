// 14-unit (A2): ish joyida muloqot — savol, tushunish, va'da.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT14: LangModule = {
  id: 'ko.u14', titleUz: '25-unit: Ish joyida muloqot', descUz: 'Savol berish, tushunmaganingizni aytish, “men qilaman” deb va’da berish.',
  lessons: [
    mk({
      id: 'ko.u14l1', titleUz: 'Savol va yordam', canDoUz: '“Savolim bor”, “yordam kerak” deb aniq ayta olasiz', minutes: 9,
      blocks: [
        { title: 'Ish joyida eng kerakli uch so‘z', body: ['질문 (savol), 문제 (muammo), 도움 (yordam). Qolip bir xil: so‘z + 이/가 + 있어요 / 없어요 / 필요해요.', '질문이 있어요 — “Savolim bor”, 문제가 없어요 — “Muammo yo‘q”, 도움이 필요해요 — “Yordam kerak”.'] },
        { title: '필요해요 — “kerak”', body: ['필요해요 (kerak) bilan kerak bo‘lgan narsa 이/가 bilan keladi: 도움이 필요해요. O‘zbekchada “yordam kerak” — shunga o‘xshash tuzilma.', 'Qanday qilishni so‘rash: 어떻게 해요? — “Qanday qilaman?” (어떻게 — “qanday usulda”).'] },
      ],
      cards: [['질문', 'savol'], ['문제', 'muammo'], ['도움', 'yordam'], ['필요해요', 'kerak'], ['질문 있어요?', 'Savolingiz bormi?'], ['질문이 없어요', 'Savolim yo‘q.'], ['문제가 있어요', 'Muammo bor.'], ['문제가 없어요', 'Muammo yo‘q.'], ['도움이 필요해요', 'Yordam kerak.'], ['어떻게', 'qanday (usulda)'], ['어떻게 해요?', 'Qanday qilaman?']],
      sentences: [['질문이 있어요', ['질문이', '있어요'], 'Savolim bor.'], ['도움이 필요해요', ['도움이', '필요해요'], 'Yordam kerak.'], ['문제가 없어요', ['문제가', '없어요'], 'Muammo yo‘q.']],
      dialog: [['A', '질문 있어요?', 'Savolingiz bormi?'], ['B', '네, 질문이 있어요.', 'Ha, savolim bor.'], ['A', '뭐예요?', 'Nima?'], ['B', '이거 어떻게 해요?', 'Buni qanday qilaman?']],
      writing: [['Yozing: Savolim bor.', ['질문이 있어요'], '질문 + 이 + 있어요'], ['Yozing: Yordam kerak.', ['도움이 필요해요'], '도움 + 이 + 필요해요'], ['Yozing: Qanday qilaman?', ['어떻게 해요'], '어떻게 + 해요']],
    }),
    mk({
      id: 'ko.u14l2', titleUz: 'Tushundim / tushunmadim', canDoUz: 'Tushunmaganingizni aytib, tushuntirishni so‘ray olasiz', minutes: 10,
      blocks: [
        { title: '이해해요 — “tushunaman”', body: ['이해해요 (tushunaman), 이해했어요 (tushundim). Tushunmasangiz — 이해가 안 돼요 — so‘zma-so‘z “tushunish bo‘lmayapti”: 안 돼요 — “bo‘lmayapti”.', 'Bu “모르겠어요” (bilmayman) dan yumshoqroq: siz o‘zingizni emas, tushuntirishning yetarli emasligini aytyapsiz.'] },
        { title: 'Takrorlashni so‘rash', body: ['다시 한번 설명해 주세요 — “Yana bir marta tushuntirib bering” (다시 — yana, 한번 — bir marta, 설명해 주세요 — tushuntirib bering).', '무슨 말이에요? — “Nima demoqchisiz?” (so‘zma-so‘z: “qanday so‘z?”). Chalkashganda juda foydali.'] },
      ],
      cards: [['이해해요', 'tushunaman'], ['이해했어요', 'tushundim'], ['이해가 안 돼요', 'Tushunmayapman.'], ['설명해요', 'tushuntiradi'], ['설명해 주세요', 'Tushuntirib bering.'], ['한번', 'bir marta'], ['이제', 'endi'], ['무슨 말이에요?', 'Nima demoqchisiz?'], ['다시 한번 설명해 주세요', 'Yana bir marta tushuntirib bering.'], ['천천히 설명해 주세요', 'Sekin tushuntirib bering.']],
      sentences: [['이해가 안 돼요', ['이해가', '안', '돼요'], 'Tushunmayapman.'], ['다시 한번 설명해 주세요', ['다시', '한번', '설명해', '주세요'], 'Yana bir marta tushuntirib bering.'], ['무슨 말이에요', ['무슨', '말이에요'], 'Nima demoqchisiz?']],
      dialog: [['A', '이해했어요?', 'Tushundingizmi?'], ['B', '아니요, 이해가 안 돼요.', 'Yo‘q, tushunmadim.'], ['A', '네, 천천히 설명해요.', 'Mayli, sekin tushuntiraman.'], ['B', '이제 이해했어요.', 'Endi tushundim.']],
      writing: [['Yozing: Tushundim.', ['이해했어요'], '이해 + 했어요'], ['Yozing: Tushunmayapman.', ['이해가 안 돼요'], '이해 + 가 + 안 돼요'], ['Yozing: Nima demoqchisiz?', ['무슨 말이에요'], '무슨 + 말이에요']],
    }),
    mk({
      id: 'ko.u14l3', titleUz: 'Va’da: -(으)ㄹ게요', canDoUz: '“Men qilaman”, “ertaga erta kelaman” deb va’da bera olasiz', minutes: 10,
      blocks: [
        { title: '-(으)ㄹ게요 = “-aman (va’da)”', body: ['Gapirayotgan payt qaror yoki va’da: 제가 할게요 — “Men qilaman”, 내일 일찍 올게요 — “Ertaga erta kelaman”. O‘zbekchada “qilaman, kelaman” ga mos, lekin “men o‘z zimmamga olyapman” ma’nosi bor.', 'Negiz unli bilan tugasa -ㄹ게요 (하 → 할게요, 오 → 올게요), undosh bilan -을게요 (먹 → 먹을게요).'] },
        { title: '제가 — “men (ega)”', body: ['저 + 가 = 제가: “men (aynan men)”. 제가 할게요 — “Men qilaman (boshqa emas)”. Boshliqdan so‘rovga javob berish yoki yordam taklif qilish uchun qulay.', 'Tinchlantirish: 걱정하지 마세요 — “Xavotir olmang” (걱정 — xavotir; -지 마세요 — “-ma”).'] },
      ],
      cards: [['제가', 'men (ega)'], ['할게요', 'qilaman (va’da)'], ['갈게요', 'boraman (va’da)'], ['올게요', 'kelaman (va’da)'], ['도와줄게요', 'yordam beraman'], ['걱정', 'xavotir'], ['제가 할게요', 'Men qilaman.'], ['제가 도와줄게요', 'Men yordam beraman.'], ['일찍 올게요', 'Erta kelaman.'], ['걱정하지 마세요', 'Xavotir olmang.']],
      sentences: [['제가 할게요', ['제가', '할게요'], 'Men qilaman.'], ['내일 일찍 올게요', ['내일', '일찍', '올게요'], 'Ertaga erta kelaman.'], ['걱정하지 마세요', ['걱정하지', '마세요'], 'Xavotir olmang.']],
      dialog: [['A', '이거 옮겨 주세요.', 'Buni ko‘chirib bering.'], ['B', '네, 제가 할게요.', 'Mayli, men qilaman.'], ['A', '내일은 일찍 오세요.', 'Ertaga erta keling.'], ['B', '네, 일찍 올게요.', 'Mayli, erta kelaman.']],
      writing: [['Yozing: Men qilaman.', ['제가 할게요'], '제가 + 할게요'], ['Yozing: Erta kelaman.', ['일찍 올게요', '내일 일찍 올게요'], '일찍 + 올게요'], ['Yozing: Xavotir olmang.', ['걱정하지 마세요'], '걱정하지 + 마세요']],
    }),
  ],
};
