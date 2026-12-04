import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT66: LangModule = {
  id: 'ko.u66', titleUz: '66-unit: Qarama-qarshilik va yon berish', descUz: '-(으)ㄴ/는 반면에, -(으)ㄴ/는데도, -더라도, -아/어도.',
  lessons: [
    mk({
      id: 'ko.u66l1', titleUz: '-는 반면에 — …sa, aksincha', canDoUz: 'ikki xususiyatni qarama-qarshi qo‘yib solishtira olasiz', minutes: 9,
      blocks: [{ title: '반면에', body: ['Fe’l -는 반면에, sifat -(으)ㄴ 반면에: 월급이 많은 반면에 일이 힘들어요 — Maosh ko‘p, aksincha ish og‘ir.', '서울은 편리한 반면에 집값이 비싸요 — Seul qulay, lekin uy narxi qimmat.'] }],
      cards: [['반면에', '…sa, aksincha'], ['월급이 많은 반면에', 'maosh ko‘p, aksincha'], ['월급이 많은 반면에 일이 힘들어요', 'Maosh ko‘p, aksincha ish og‘ir.'], ['편리하다', 'qulay'], ['집값', 'uy narxi'], ['서울은 편리한 반면에 집값이 비싸요', 'Seul qulay, lekin uy narxi qimmat.'], ['시골', 'qishloq'], ['조용한 반면에', 'tinch, aksincha'], ['시골은 조용한 반면에 일자리가 적어요', 'Qishloq tinch, lekin ish o‘rni kam.'], ['일자리', 'ish o‘rni'], ['적어요', 'kam']],
      sentences: [['월급이 많은 반면에 일이 힘들어요', ['월급이', '많은', '반면에', '일이', '힘들어요'], 'Maosh ko‘p, aksincha ish og‘ir.'], ['서울은 편리한 반면에 집값이 비싸요', ['서울은', '편리한', '반면에', '집값이', '비싸요'], 'Seul qulay, lekin uy narxi qimmat.']],
      dialog: [['A', '새 회사는 어때요?', 'Yangi kompaniya qanday?'], ['B', '월급이 많은 반면에 일이 힘들어요', 'Maosh ko‘p, aksincha ish og‘ir.'], ['A', '서울 생활은요?', 'Seuldagi hayot-chi?'], ['B', '서울은 편리한 반면에 집값이 비싸요', 'Seul qulay, lekin uy narxi qimmat.']],
      writing: [['Yozing: Maosh ko‘p, aksincha ish og‘ir.', ['월급이 많은 반면에 일이 힘들어요']], ['Yozing: Qishloq tinch, lekin ish o‘rni kam.', ['시골은 조용한 반면에 일자리가 적어요']]],
    }),
    mk({
      id: 'ko.u66l2', titleUz: '-는데도 — …ga qaramay', canDoUz: 'kutilgan natija bo‘lmaganini ayta olasiz', minutes: 9,
      blocks: [{ title: '-(으)ㄴ/는데도', body: ['Haqiqiy holatga qaramay natija boshqacha: 약을 먹었는데도 안 나아요 — Dori ichganimga qaramay tuzalmayapman.', '열심히 일하는데도 돈이 모이지 않아요 — Qattiq ishlayotganimga qaramay pul yig‘ilmayapti.'] }],
      cards: [['그럴게요', 'Shunday qilaman.'], ['는데도', '…ga qaramay'], ['약을 먹었는데도', 'dori ichganimga qaramay'], ['약을 먹었는데도 안 나아요', 'Dori ichganimga qaramay tuzalmayapman.'], ['나아요', 'tuzalyapman'], ['열심히 일하는데도', 'qattiq ishlayotganimga qaramay'], ['모이다', 'yig‘ilmoq'], ['열심히 일하는데도 돈이 모이지 않아요', 'Qattiq ishlayotganimga qaramay pul yig‘ilmayapti.'], ['설명했는데도', 'tushuntirganimga qaramay'], ['여러 번 설명했는데도 이해를 못 해요', 'Bir necha marta tushuntirganimga qaramay tushunmayapti.'], ['여러 번', 'bir necha marta'], ['이해', 'tushunish']],
      sentences: [['약을 먹었는데도 안 나아요', ['약을', '먹었는데도', '안', '나아요'], 'Dori ichganimga qaramay tuzalmayapman.'], ['여러 번 설명했는데도 이해를 못 해요', ['여러', '번', '설명했는데도', '이해를', '못', '해요'], 'Bir necha marta tushuntirganimga qaramay tushunmayapti.']],
      dialog: [['A', '아직도 아파요?', 'Hali ham og‘riyaptimi?'], ['B', '네, 약을 먹었는데도 안 나아요', 'Ha, dori ichganimga qaramay tuzalmayapman.'], ['A', '병원에 다시 가 보세요', 'Kasalxonaga yana borib ko‘ring.'], ['B', '그럴게요', 'Shunday qilaman.']],
      writing: [['Yozing: Dori ichganimga qaramay tuzalmayapman.', ['약을 먹었는데도 안 나아요']], ['Yozing: Qattiq ishlayotganimga qaramay pul yig‘ilmayapti.', ['열심히 일하는데도 돈이 모이지 않아요']]],
    }),
    mk({
      id: 'ko.u66l3', titleUz: '-더라도 — hatto …sa ham', canDoUz: 'qat’iy niyat yoki shartdan qat’i nazar maslahat bera olasiz', minutes: 9,
      blocks: [{ title: '-더라도', body: ['Taxminiy holat bo‘lsa ham: 힘들더라도 포기하지 마세요 — Qiyin bo‘lsa ham taslim bo‘lmang.', '-아/어도 dan kuchliroq, rasmiyroq: 비가 오더라도 행사는 진행됩니다 — Yomg‘ir yog‘sa ham tadbir o‘tkaziladi.'] }],
      cards: [['더라도', 'hatto …sa ham'], ['힘들더라도', 'qiyin bo‘lsa ham'], ['포기하다', 'taslim bo‘lmoq, voz kechmoq'], ['힘들더라도 포기하지 마세요', 'Qiyin bo‘lsa ham taslim bo‘lmang.'], ['오더라도', 'yog‘sa ham'], ['행사', 'tadbir'], ['진행됩니다', 'o‘tkaziladi'], ['비가 오더라도 행사는 진행됩니다', 'Yomg‘ir yog‘sa ham tadbir o‘tkaziladi.'], ['바쁘더라도', 'band bo‘lsangiz ham'], ['바쁘더라도 아침은 꼭 드세요', 'Band bo‘lsangiz ham nonushtani albatta qiling.'], ['꼭', 'albatta']],
      sentences: [['힘들더라도 포기하지 마세요', ['힘들더라도', '포기하지', '마세요'], 'Qiyin bo‘lsa ham taslim bo‘lmang.'], ['비가 오더라도 행사는 진행됩니다', ['비가', '오더라도', '행사는', '진행됩니다'], 'Yomg‘ir yog‘sa ham tadbir o‘tkaziladi.']],
      dialog: [['A', '한국어 공부가 너무 힘들어요', 'Koreys tilini o‘rganish juda qiyin.'], ['B', '힘들더라도 포기하지 마세요', 'Qiyin bo‘lsa ham taslim bo‘lmang.'], ['A', '내일 행사는 해요?', 'Ertangi tadbir bo‘ladimi?'], ['B', '네, 비가 오더라도 행사는 진행됩니다', 'Ha, yomg‘ir yog‘sa ham tadbir o‘tkaziladi.']],
      writing: [['Yozing: Qiyin bo‘lsa ham taslim bo‘lmang.', ['힘들더라도 포기하지 마세요']], ['Yozing: Band bo‘lsangiz ham nonushtani albatta qiling.', ['바쁘더라도 아침은 꼭 드세요']]],
    }),
  ],
};
