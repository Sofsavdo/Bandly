import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT60: LangModule = {
  id: 'ko.u60', titleUz: '60-unit: Kasalxonada (B1)', descUz: 'Belgilarni batafsil aytish, tekshiruv va dori qabul qilish tartibi.',
  lessons: [
    mk({
      id: 'ko.u60l1', titleUz: 'Belgilarni batafsil aytish', canDoUz: 'og‘riq qachon boshlangani va qanday ekanini ayta olasiz', minutes: 9,
      blocks: [{ title: 'Shifokorga tushuntirish', body: ['Qachondan: 사흘 전부터 머리가 아파요 — Uch kundan beri boshim og‘riyapti. Qanday: 열이 나고 기침도 해요 — Isitmam bor, yo‘talyapman ham.', '밤에 더 심해져요 — Kechasi kuchayadi. 밥을 먹은 후에 배가 아파요 — Ovqatdan keyin qornim og‘riydi.'] }],
      cards: [['어디가 불편하세요?', 'Qayeringiz bezovta qilyapti?'], ['사흘', 'uch kun'], ['사흘 전부터 머리가 아파요', 'Uch kundan beri boshim og‘riyapti.'], ['열이 나요', 'Isitmam bor.'], ['기침', 'yo‘tal'], ['열이 나고 기침도 해요', 'Isitmam bor, yo‘talyapman ham.'], ['심해져요', 'Kuchayadi.'], ['밤에 더 심해져요', 'Kechasi kuchayadi.'], ['밥을 먹은 후에 배가 아파요', 'Ovqatdan keyin qornim og‘riydi.']],
      sentences: [['사흘 전부터 머리가 아파요', ['사흘', '전부터', '머리가', '아파요'], 'Uch kundan beri boshim og‘riyapti.'], ['밤에 더 심해져요', ['밤에', '더', '심해져요'], 'Kechasi kuchayadi.']],
      dialog: [['A', '어디가 불편하세요?', 'Qayeringiz bezovta qilyapti?'], ['B', '사흘 전부터 머리가 아파요. 열이 나고 기침도 해요', 'Uch kundan beri boshim og‘riyapti. Isitmam bor, yo‘talyapman ham.'], ['A', '언제 더 아파요?', 'Qachon ko‘proq og‘riydi?'], ['B', '밤에 더 심해져요', 'Kechasi kuchayadi.']],
      writing: [['Yozing: Uch kundan beri boshim og‘riyapti.', ['사흘 전부터 머리가 아파요']], ['Yozing: Kechasi kuchayadi.', ['밤에 더 심해져요']]],
    }),
    mk({
      id: 'ko.u60l2', titleUz: 'Tekshiruv va natija', canDoUz: 'tekshiruv topshirish va natijani so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Tekshiruv', body: ['검사 — tekshiruv, 피 검사 — qon tahlili, 결과 — natija, 입원하다 — kasalxonaga yotmoq.', '피 검사를 받아야 해요 — Qon tahlili topshirishingiz kerak. 결과는 언제 나와요? — Natija qachon chiqadi?'] }],
      cards: [['검사', 'tekshiruv'], ['피 검사', 'qon tahlili'], ['피 검사를 받아야 해요', 'Qon tahlili topshirishingiz kerak.'], ['결과', 'natija'], ['결과는 언제 나와요?', 'Natija qachon chiqadi?'], ['입원하다', 'kasalxonaga yotmoq'], ['입원해야 돼요?', 'Kasalxonaga yotishim kerakmi?'], ['큰 문제는 없어요', 'Katta muammo yo‘q.']],
      sentences: [['피 검사를 받아야 해요', ['피', '검사를', '받아야', '해요'], 'Qon tahlili topshirishingiz kerak.'], ['결과는 언제 나와요?', ['결과는', '언제', '나와요?'], 'Natija qachon chiqadi?']],
      dialog: [['A', '피 검사를 받아야 해요', 'Qon tahlili topshirishingiz kerak.'], ['B', '결과는 언제 나와요?', 'Natija qachon chiqadi?'], ['A', '내일 나와요. 큰 문제는 없어요', 'Ertaga chiqadi. Katta muammo yo‘q.'], ['B', '입원해야 돼요?', 'Kasalxonaga yotishim kerakmi?']],
      writing: [['Yozing: Natija qachon chiqadi?', ['결과는 언제 나와요']], ['Yozing: Katta muammo yo‘q.', ['큰 문제는 없어요']]],
    }),
    mk({
      id: 'ko.u60l3', titleUz: 'Dori va ko‘rsatmalar', canDoUz: 'dorixonadagi ko‘rsatmani tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Dori qabul qilish', body: ['하루에 세 번 — kuniga uch marta, 식후 삼십 분 — ovqatdan 30 daqiqa keyin, 처방전 — retsept.', '이 약은 하루에 세 번 드세요 — Bu dorini kuniga uch marta iching. 술을 마시지 마세요 — Spirtli ichimlik ichmang.'] }],
      cards: [['처방전', 'retsept'], ['하루에 세 번', 'kuniga uch marta'], ['이 약은 하루에 세 번 드세요', 'Bu dorini kuniga uch marta iching.'], ['식후', 'ovqatdan keyin'], ['식후 삼십 분', 'ovqatdan 30 daqiqa keyin'], ['드세요', 'iching, yeng (hurmat)'], ['술을 마시지 마세요', 'Spirtli ichimlik ichmang.'], ['부작용', 'nojo‘ya ta’sir']],
      sentences: [['이 약은 하루에 세 번 드세요', ['이', '약은', '하루에', '세', '번', '드세요'], 'Bu dorini kuniga uch marta iching.'], ['술을 마시지 마세요', ['술을', '마시지', '마세요'], 'Spirtli ichimlik ichmang.']],
      dialog: [['A', '처방전 여기 있어요', 'Mana retsept.'], ['B', '이 약은 하루에 세 번 드세요. 식후 삼십 분에 드세요', 'Bu dorini kuniga uch marta iching. Ovqatdan 30 daqiqa keyin iching.'], ['A', '부작용이 있어요?', 'Nojo‘ya ta’siri bormi?'], ['B', '졸릴 수 있어요. 술을 마시지 마세요', 'Uyqu kelishi mumkin. Spirtli ichimlik ichmang.']],
      writing: [['Yozing: Bu dorini kuniga uch marta iching.', ['이 약은 하루에 세 번 드세요']], ['Yozing: Spirtli ichimlik ichmang.', ['술을 마시지 마세요']]],
    }),
  ],
};
