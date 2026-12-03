import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT59: LangModule = {
  id: 'ko.u59', titleUz: '59-unit: Ish joyida (B1)', descUz: 'Yig‘ilish, hisobot, ta’til so‘rash va muammoni xabar qilish.',
  lessons: [
    mk({
      id: 'ko.u59l1', titleUz: 'Yig‘ilish va hisobot', canDoUz: 'yig‘ilish va hisobot haqida gapira olasiz', minutes: 9,
      blocks: [{ title: 'Ish so‘zlari', body: ['회의 — yig‘ilish, 보고서 — hisobot, 제출하다 — topshirmoq, 마감 — muddat, 일정 — reja/jadval.', '보고서를 내일까지 제출해야 해요 — Hisobotni ertagacha topshirishim kerak. 회의가 연기됐어요 — Yig‘ilish ko‘chirildi.'] }],
      cards: [['회의', 'yig‘ilish'], ['보고서', 'hisobot'], ['제출하다', 'topshirmoq'], ['보고서를 내일까지 제출해야 해요', 'Hisobotni ertagacha topshirishim kerak.'], ['마감', 'muddat (oxirgi)'], ['일정', 'reja, jadval'], ['연기됐어요', 'Ko‘chirildi.'], ['회의가 연기됐어요', 'Yig‘ilish ko‘chirildi.'], ['회의실', 'yig‘ilish xonasi']],
      sentences: [['보고서를 내일까지 제출해야 해요', ['보고서를', '내일까지', '제출해야', '해요'], 'Hisobotni ertagacha topshirishim kerak.'], ['회의가 연기됐어요', ['회의가', '연기됐어요'], 'Yig‘ilish ko‘chirildi.']],
      dialog: [['A', '오늘 회의가 있어요?', 'Bugun yig‘ilish bormi?'], ['B', '아니요, 회의가 연기됐어요', 'Yo‘q, yig‘ilish ko‘chirildi.'], ['A', '그럼 보고서는요?', 'Unda hisobot-chi?'], ['B', '보고서를 내일까지 제출해야 해요', 'Hisobotni ertagacha topshirishim kerak.']],
      writing: [['Yozing: Yig‘ilish ko‘chirildi.', ['회의가 연기됐어요']], ['Yozing: Hisobotni ertagacha topshirishim kerak.', ['보고서를 내일까지 제출해야 해요']]],
    }),
    mk({
      id: 'ko.u59l2', titleUz: 'Ta’til va ruxsat so‘rash', canDoUz: 'ta’til yoki ruxsatni muloyim so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Ruxsat so‘rash', body: ['휴가 — ta’til, 휴가를 신청하다 — ta’tilga ariza bermoq, 조퇴하다 — ishdan erta ketmoq, 결근하다 — ishga kelmaslik.', '다음 주에 휴가를 신청하고 싶어요. 오늘 조퇴해도 될까요? — Bugun erta ketsam bo‘ladimi?'] }],
      cards: [['휴가', 'ta’til'], ['휴가를 신청하고 싶어요', 'Ta’tilga ariza bermoqchiman.'], ['다음 주에 휴가를 신청하고 싶어요', 'Keyingi hafta ta’tilga chiqmoqchiman.'], ['조퇴하다', 'ishdan erta ketmoq'], ['오늘 조퇴해도 될까요?', 'Bugun ishdan erta ketsam bo‘ladimi?'], ['결근하다', 'ishga kelmaslik'], ['병원에 가야 해서요', 'Kasalxonaga borishim kerak edi-da.'], ['허락', 'ruxsat']],
      sentences: [['오늘 조퇴해도 될까요?', ['오늘', '조퇴해도', '될까요?'], 'Bugun ishdan erta ketsam bo‘ladimi?'], ['다음 주에 휴가를 신청하고 싶어요', ['다음', '주에', '휴가를', '신청하고', '싶어요'], 'Keyingi hafta ta’tilga chiqmoqchiman.']],
      dialog: [['A', '팀장님, 오늘 조퇴해도 될까요?', 'Boshliq, bugun ishdan erta ketsam bo‘ladimi?'], ['B', '무슨 일 있어요?', 'Biror gap bormi?'], ['A', '병원에 가야 해서요', 'Kasalxonaga borishim kerak edi-da.'], ['B', '알겠어요. 조심히 가세요', 'Tushunarli. Ehtiyot bo‘lib boring.']],
      writing: [['Yozing: Bugun ishdan erta ketsam bo‘ladimi?', ['오늘 조퇴해도 될까요']], ['Yozing: Ta’tilga ariza bermoqchiman.', ['휴가를 신청하고 싶어요']]],
    }),
    mk({
      id: 'ko.u59l3', titleUz: 'Muammoni xabar qilish', canDoUz: 'ishdagi muammoni boshliqqa aniq aytib bera olasiz', minutes: 9,
      blocks: [{ title: 'Muammo', body: ['문제가 생겼어요 — Muammo chiqdi. 기계가 고장 났어요 — Uskuna buzildi. 제품에 문제가 있어요 — Mahsulotda muammo bor.', '어떻게 해야 돼요? — Nima qilishim kerak? 바로 보고하세요 — Darhol xabar bering.'] }],
      cards: [['한 시간 전부터요', 'Bir soat oldindan.'], ['수리 기사를 부를게요', 'Ta’mirlash ustasini chaqiraman.'], ['문제가 생겼어요', 'Muammo chiqdi.'], ['기계가 고장 났어요', 'Uskuna buzildi.'], ['제품', 'mahsulot'], ['제품에 문제가 있어요', 'Mahsulotda muammo bor.'], ['어떻게 해야 돼요?', 'Nima qilishim kerak?'], ['바로 보고하세요', 'Darhol xabar bering.'], ['보고하다', 'xabar bermoq, hisobot bermoq'], ['수리 기사', 'ta’mirlash ustasi']],
      sentences: [['기계가 고장 났어요', ['기계가', '고장', '났어요'], 'Uskuna buzildi.'], ['제품에 문제가 있어요', ['제품에', '문제가', '있어요'], 'Mahsulotda muammo bor.']],
      dialog: [['A', '팀장님, 문제가 생겼어요. 기계가 고장 났어요', 'Boshliq, muammo chiqdi. Uskuna buzildi.'], ['B', '언제부터요?', 'Qachondan beri?'], ['A', '한 시간 전부터요. 어떻게 해야 돼요?', 'Bir soat oldindan. Nima qilishim kerak?'], ['B', '수리 기사를 부를게요', 'Ta’mirlash ustasini chaqiraman.']],
      writing: [['Yozing: Uskuna buzildi.', ['기계가 고장 났어요']], ['Yozing: Mahsulotda muammo bor.', ['제품에 문제가 있어요']]],
    }),
  ],
};
