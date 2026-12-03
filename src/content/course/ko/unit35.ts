// Sabab va maslahat: -아/어서, -는 게 좋아요, -(으)ㄴ 지 …됐어요.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT35: LangModule = {
  id: 'ko.u35', titleUz: '41-unit: Sabab, maslahat va vaqt', descUz: '“…-gani uchun”, “…-gan yaxshi”, “…-ganimga … bo‘ldi”: sabab, maslahat va o‘tgan vaqtni aytish.',
  lessons: [
    mk({
      id: 'ko.u35l1', titleUz: '-아/어서: sabab', canDoUz: 'sababni aytasiz: 아파서 병원에 갔어요, 늦어서 죄송해요', minutes: 9,
      blocks: [
        { title: 'Fe’l/sifat + -아/어서', body: ['-아/어서 — «…gani uchun / …ib». Qoida -아/어요 bilan bir xil: 아프다 → 아파서 (og‘riganim uchun), 늦다 → 늦어서 (kech qolganim uchun), 바쁘다 → 바빠서 (bandligim uchun). 하다 → 해서.', 'Muhim: -아/어서 dan keyin buyruq (-세요) va taklif (-ㅂ시다) kelmaydi; bunda -(으)니까 ishlatiladi. Faqat «sabab → natija»: 아파서 병원에 갔어요; 늦어서 죄송해요.'],
          table: [{ a: '아파서', b: 'og‘riganim uchun' }, { a: '늦어서', b: 'kech qolganim uchun' }, { a: '바빠서', b: 'bandligim uchun' }, { a: '피곤해서', b: 'charchaganim uchun' }] },
      ],
      cards: [['아파서', 'og‘riganim uchun'], ['늦어서', 'kech qolganim uchun'], ['바빠서', 'bandligim uchun'], ['피곤해서', 'charchaganim uchun'], ['아파서 병원에 갔어요', 'Og‘riganim uchun kasalxonaga bordim.'], ['늦어서 죄송해요', 'Kech qolganim uchun kechirasiz.'], ['바빠서 못 갔어요', 'Band bo‘lganim uchun bora olmadim.'], ['피곤해서 일찍 잤어요', 'Charchaganim uchun erta uxladim.']],
      sentences: [['아파서 병원에 갔어요', ['아파서', '병원에', '갔어요'], 'Og‘riganim uchun kasalxonaga bordim.'], ['늦어서 죄송해요', ['늦어서', '죄송해요'], 'Kech qolganim uchun kechirasiz.']],
      dialog: [['A', '어제 왜 안 왔어요?', 'Kecha nega kelmadingiz?'], ['B', '아파서 병원에 갔어요.', 'Og‘riganim uchun kasalxonaga bordim.'], ['A', '지금은 괜찮아요?', 'Hozir yaxshimisiz?'], ['B', '네, 괜찮아요. 늦어서 죄송해요.', 'Ha, yaxshiman. Kech qolganim uchun kechirasiz.']],
      writing: [['Yozing: Og‘riganim uchun kasalxonaga bordim.', ['아파서 병원에 갔어요'], '아프 → 아파서'], ['Yozing: Kech qolganim uchun kechirasiz.', ['늦어서 죄송해요'], '늦 + 어서'], ['Yozing: Band bo‘lganim uchun bora olmadim.', ['바빠서 못 갔어요'], '바쁘 → 바빠서']],
    }),
    mk({
      id: 'ko.u35l2', titleUz: '-는 게 좋아요: maslahat', canDoUz: 'maslahat bera olasiz: 일찍 자는 게 좋아요, 병원에 가는 게 좋아요', minutes: 9,
      blocks: [
        { title: 'Fe’l + -는 게 좋아요', body: ['-는 게 좋아요 — «…gan yaxshi» (maslahat). Fe’l negiziga -는 게 qo‘shiladi, so‘ng 좋아요: 가다 → 가는 게 좋아요 (borgan yaxshi), 쉬다 → 쉬는 게 좋아요 (dam olgan yaxshi).', 'Inkor maslahat: -지 않는 게 좋아요: 늦게 자지 않는 게 좋아요 — «kech yotmagan yaxshi». Qat’iyroq: -아/어야 해요 (kerak, 21-unit).'],
          table: [{ a: '가는 게 좋아요', b: 'borgan yaxshi' }, { a: '쉬는 게 좋아요', b: 'dam olgan yaxshi' }, { a: '자지 않는 게 좋아요', b: 'uxlamagan yaxshi' }] },
      ],
      cards: [['많이', 'ko‘p, ko‘proq'], ['가는 게 좋아요', 'Borgan yaxshi.'], ['쉬는 게 좋아요', 'Dam olgan yaxshi.'], ['병원에 가는 게 좋아요', 'Kasalxonaga borgan yaxshi.'], ['일찍 자는 게 좋아요', 'Erta uxlagan yaxshi.'], ['물을 많이 마시는 게 좋아요', 'Ko‘p suv ichgan yaxshi.']],
      sentences: [['병원에 가는 게 좋아요', ['병원에', '가는', '게', '좋아요'], 'Kasalxonaga borgan yaxshi.'], ['일찍 자는 게 좋아요', ['일찍', '자는', '게', '좋아요'], 'Erta uxlagan yaxshi.']],
      dialog: [['A', '머리가 아파요.', 'Boshim og‘riyapti.'], ['B', '병원에 가는 게 좋아요.', 'Kasalxonaga borgan yaxshi.'], ['A', '그리고 뭐가 좋아요?', 'Yana nima yaxshi?'], ['B', '물을 많이 마시는 게 좋아요.', 'Ko‘p suv ichgan yaxshi.']],
      writing: [['Yozing: Kasalxonaga borgan yaxshi.', ['병원에 가는 게 좋아요'], '가 + 는 게 좋아요'], ['Yozing: Erta uxlagan yaxshi.', ['일찍 자는 게 좋아요'], '자 + 는 게 좋아요'], ['Yozing: Dam olgan yaxshi.', ['쉬는 게 좋아요'], '쉬 + 는 게 좋아요']],
    }),
    mk({
      id: 'ko.u35l3', titleUz: '-(으)ㄴ 지 …됐어요: qancha vaqt o‘tdi', canDoUz: 'biror ish boshlanganiga qancha vaqt bo‘lganini ayta olasiz: 한국에 온 지 이 년 됐어요', minutes: 9,
      blocks: [
        { title: 'Fe’l + -(으)ㄴ 지 + vaqt + 됐어요', body: ['«…ganiga … bo‘ldi». Unli bilan tugasa -ㄴ 지: 오다 → 온 지; undosh bilan -은 지: 먹다 → 먹은 지. Keyin vaqt va 됐어요: 한국에 온 지 이 년 됐어요 — «Koreyaga kelganimga ikki yil bo‘ldi».', 'Ish bilan: 일한 지 삼 개월 됐어요 — «ishlaganimga uch oy bo‘ldi». Vaqt uchun xitoy-koreys son + 년 (yil), 개월 (oy), 주 (hafta), 일 (kun).'],
          table: [{ a: '온 지 이 년 됐어요', b: 'kelganimga 2 yil bo‘ldi' }, { a: '일한 지 삼 개월 됐어요', b: 'ishlaganimga 3 oy bo‘ldi' }, { a: '먹은 지 오래됐어요', b: 'yeganimga ancha bo‘ldi' }] },
      ],
      cards: [['년', 'yil (sanagich)'], ['개월', 'oy (sanagich)'], ['오래', 'uzoq vaqt'], ['온 지 이 년 됐어요', 'Kelganimga ikki yil bo‘ldi.'], ['일한 지 삼 개월 됐어요', 'Ishlaganimga uch oy bo‘ldi.'], ['한국어를 배운 지 오 개월 됐어요', 'Koreyscha o‘rganganimga besh oy bo‘ldi.'], ['먹은 지 오래됐어요', 'Yeganimga ancha bo‘ldi.']],
      sentences: [['한국에 온 지 이 년 됐어요', ['한국에', '온', '지', '이', '년', '됐어요'], 'Koreyaga kelganimga ikki yil bo‘ldi.'], ['일한 지 삼 개월 됐어요', ['일한', '지', '삼', '개월', '됐어요'], 'Ishlaganimga uch oy bo‘ldi.']],
      dialog: [['A', '한국에 온 지 얼마나 됐어요?', 'Koreyaga kelganingizga qancha bo‘ldi?'], ['B', '이 년 됐어요.', 'Ikki yil bo‘ldi.'], ['A', '일은 어때요?', 'Ish qanday?'], ['B', '일한 지 삼 개월 됐어요. 괜찮아요.', 'Ishlaganimga uch oy bo‘ldi. Yaxshi.']],
      writing: [['Yozing: Koreyaga kelganimga ikki yil bo‘ldi.', ['한국에 온 지 이 년 됐어요'], '오 + ㄴ 지'], ['Yozing: Ishlaganimga uch oy bo‘ldi.', ['일한 지 삼 개월 됐어요'], '일하 + ㄴ 지'], ['Yozing: Koreyscha o‘rganganimga besh oy bo‘ldi.', ['한국어를 배운 지 오 개월 됐어요'], '배우 + ㄴ 지']],
    }),
  ],
};
