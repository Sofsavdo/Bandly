import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT69: LangModule = {
  id: 'ko.u69', titleUz: '69-unit: Ish joyida (B2)', descUz: 'Ish hisobotini og‘zaki berish, yig‘ilishni olib borish va taklif kiritish.',
  lessons: [
    mk({
      id: 'ko.u69l1', titleUz: 'Ish natijasini xabar qilish', canDoUz: 'bajarilgan ishni rasmiy uslubda xabar qila olasiz', minutes: 9,
      blocks: [{ title: '업무 보고', body: ['Rasmiy uslub -습니다/ㅂ니다: 오늘 작업을 모두 마쳤습니다 — Bugungi ishni to‘liq tugatdim.', '문제가 발생했습니다 — Muammo yuzaga keldi. 내일까지 처리하겠습니다 — Ertagacha hal qilaman.'] }],
      cards: [['업무', 'ish, vazifa'], ['보고하다', 'hisobot bermoq'], ['작업', 'ish (bajariladigan)'], ['마쳤습니다', 'tugatdim (rasmiy)'], ['오늘 작업을 모두 마쳤습니다', 'Bugungi ishni to‘liq tugatdim.'], ['발생하다', 'yuzaga kelmoq'], ['문제가 발생했습니다', 'Muammo yuzaga keldi.'], ['처리하다', 'hal qilmoq, bajarmoq'], ['내일까지 처리하겠습니다', 'Ertagacha hal qilaman.'], ['진행 상황', 'ish borishi'], ['진행 상황을 알려 주세요', 'Ish qanday ketayotganini xabar qiling.']],
      sentences: [['오늘 작업을 모두 마쳤습니다', ['오늘', '작업을', '모두', '마쳤습니다'], 'Bugungi ishni to‘liq tugatdim.'], ['내일까지 처리하겠습니다', ['내일까지', '처리하겠습니다'], 'Ertagacha hal qilaman.']],
      dialog: [['A', '진행 상황을 알려 주세요', 'Ish qanday ketayotganini xabar qiling.'], ['B', '오늘 작업을 모두 마쳤습니다. 그런데 문제가 발생했습니다', 'Bugungi ishni to‘liq tugatdim. Lekin muammo yuzaga keldi.'], ['A', '무슨 문제예요?', 'Qanday muammo?'], ['B', '기계 문제입니다. 내일까지 처리하겠습니다', 'Uskuna muammosi. Ertagacha hal qilaman.']],
      writing: [['Yozing: Muammo yuzaga keldi.', ['문제가 발생했습니다']], ['Yozing: Ertagacha hal qilaman.', ['내일까지 처리하겠습니다']]],
    }),
    mk({
      id: 'ko.u69l2', titleUz: 'Yig‘ilishda gapirish', canDoUz: 'yig‘ilishda fikr aytib, boshqani tinglay olasiz', minutes: 9,
      blocks: [{ title: '회의 진행', body: ['회의를 시작하겠습니다 — Yig‘ilishni boshlaymiz. 의견 있으신 분? — Fikri borlar bormi?', '제 생각을 말씀드리겠습니다 — Fikrimni aytib o‘taman. 다른 의견도 들어 보겠습니다 — Boshqa fikrlarni ham eshitamiz.'] }],
      cards: [['좋습니다', 'Yaxshi (rasmiy).'], ['회의를 시작하겠습니다', 'Yig‘ilishni boshlaymiz.'], ['의견', 'fikr'], ['의견 있으신 분?', 'Fikri borlar bormi?'], ['말씀드리다', 'aytmoq (hurmat bilan)'], ['제 생각을 말씀드리겠습니다', 'Fikrimni aytib o‘taman.'], ['다른 의견', 'boshqa fikr'], ['다른 의견도 들어 보겠습니다', 'Boshqa fikrlarni ham eshitamiz.'], ['안건', 'kun tartibidagi masala'], ['오늘의 안건은 안전 교육입니다', 'Bugungi masala — xavfsizlik bo‘yicha o‘qitish.'], ['안전 교육', 'xavfsizlik bo‘yicha o‘qitish'], ['이상입니다', 'Shu bilan tugatdim.']],
      sentences: [['회의를 시작하겠습니다', ['회의를', '시작하겠습니다'], 'Yig‘ilishni boshlaymiz.'], ['제 생각을 말씀드리겠습니다', ['제', '생각을', '말씀드리겠습니다'], 'Fikrimni aytib o‘taman.']],
      dialog: [['A', '회의를 시작하겠습니다. 오늘의 안건은 안전 교육입니다', 'Yig‘ilishni boshlaymiz. Bugungi masala — xavfsizlik bo‘yicha o‘qitish.'], ['B', '제 생각을 말씀드리겠습니다. 교육이 더 자주 필요합니다', 'Fikrimni aytib o‘taman. O‘qitish tez-tez kerak.'], ['A', '좋습니다. 다른 의견도 들어 보겠습니다', 'Yaxshi. Boshqa fikrlarni ham eshitamiz.'], ['B', '이상입니다', 'Shu bilan tugatdim.']],
      writing: [['Yozing: Yig‘ilishni boshlaymiz.', ['회의를 시작하겠습니다']], ['Yozing: Fikrimni aytib o‘taman.', ['제 생각을 말씀드리겠습니다']]],
    }),
    mk({
      id: 'ko.u69l3', titleUz: 'Taklif kiritish', canDoUz: 'ish sharoitini yaxshilash bo‘yicha muloyim taklif bera olasiz', minutes: 9,
      blocks: [{ title: '건의', body: ['Muloyim taklif: -는 게 어떨까요? — …sak qanday bo‘ladi? 휴식 시간을 늘리는 게 어떨까요?', '-(으)면 좋겠습니다 — …sa yaxshi bo‘lardi (rasmiy). 개선하다 — yaxshilamoq.'] }],
      cards: [['있습니다', 'bor (rasmiy)'], ['건의하다', 'taklif kiritmoq'], ['늘리다', 'ko‘paytirmoq'], ['휴식 시간', 'tanaffus vaqti'], ['휴식 시간을 늘리는 게 어떨까요?', 'Tanaffus vaqtini ko‘paytirsak qanday bo‘ladi?'], ['개선하다', 'yaxshilamoq'], ['작업 환경', 'ish sharoiti'], ['작업 환경을 개선하면 좋겠습니다', 'Ish sharoitini yaxshilasak yaxshi bo‘lardi.'], ['검토하다', 'ko‘rib chiqmoq'], ['검토해 보겠습니다', 'Ko‘rib chiqamiz.'], ['좋은 제안이에요', 'Yaxshi taklif.'], ['제안', 'taklif']],
      sentences: [['휴식 시간을 늘리는 게 어떨까요?', ['휴식', '시간을', '늘리는', '게', '어떨까요?'], 'Tanaffus vaqtini ko‘paytirsak qanday bo‘ladi?'], ['작업 환경을 개선하면 좋겠습니다', ['작업', '환경을', '개선하면', '좋겠습니다'], 'Ish sharoitini yaxshilasak yaxshi bo‘lardi.']],
      dialog: [['A', '건의할 것이 있습니다', 'Taklifim bor.'], ['B', '말씀하세요', 'Gapiring.'], ['A', '휴식 시간을 늘리는 게 어떨까요?', 'Tanaffus vaqtini ko‘paytirsak qanday bo‘ladi?'], ['B', '좋은 제안이에요. 검토해 보겠습니다', 'Yaxshi taklif. Ko‘rib chiqamiz.']],
      writing: [['Yozing: Yaxshi taklif.', ['좋은 제안이에요']], ['Yozing: Ko‘rib chiqamiz.', ['검토해 보겠습니다']]],
    }),
  ],
};
