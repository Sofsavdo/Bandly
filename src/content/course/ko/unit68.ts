import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT68: LangModule = {
  id: 'ko.u68', titleUz: '68-unit: Xulosa va ishonch', descUz: '-기 마련이다, -(으)ㄹ 수밖에 없다, -(으)ㄹ 리가 없다, -(으)ㄹ 뻔했다.',
  lessons: [
    mk({
      id: 'ko.u68l1', titleUz: '-기 마련이에요 — tabiiyki …adi', canDoUz: 'umumiy haqiqat va tabiiy holatni ayta olasiz', minutes: 9,
      blocks: [{ title: '-기 마련이다', body: ['“…ishi tabiiy, odatda shunday bo‘ladi”: 처음에는 누구나 실수하기 마련이에요 — Boshida har kim xato qiladi, bu tabiiy.', '시간이 지나면 잊기 마련이에요 — Vaqt o‘tsa, unutiladi.'] }],
      cards: [['마련이에요', 'tabiiyki …adi'], ['누구나', 'har kim'], ['실수하다', 'xato qilmoq'], ['처음에는 누구나 실수하기 마련이에요', 'Boshida har kim xato qiladi, bu tabiiy.'], ['지나다', 'o‘tmoq (vaqt)'], ['잊다', 'unutmoq'], ['시간이 지나면 잊기 마련이에요', 'Vaqt o‘tsa, unutiladi.'], ['익숙해지다', 'ko‘nikmoq'], ['곧 익숙해지기 마련이에요', 'Tez orada ko‘nikib ketasiz.'], ['너무 걱정하지 마세요', 'Ko‘p xavotir olmang.'], ['또 실수했어요', 'Yana xato qildim.']],
      sentences: [['처음에는 누구나 실수하기 마련이에요', ['처음에는', '누구나', '실수하기', '마련이에요'], 'Boshida har kim xato qiladi, bu tabiiy.'], ['곧 익숙해지기 마련이에요', ['곧', '익숙해지기', '마련이에요'], 'Tez orada ko‘nikib ketasiz.']],
      dialog: [['A', '또 실수했어요', 'Yana xato qildim.'], ['B', '처음에는 누구나 실수하기 마련이에요', 'Boshida har kim xato qiladi, bu tabiiy.'], ['A', '일이 아직 어려워요', 'Ish hali qiyin.'], ['B', '너무 걱정하지 마세요. 곧 익숙해지기 마련이에요', 'Ko‘p xavotir olmang. Tez orada ko‘nikib ketasiz.']],
      writing: [['Yozing: Boshida har kim xato qiladi, bu tabiiy.', ['처음에는 누구나 실수하기 마련이에요']], ['Yozing: Ko‘p xavotir olmang.', ['너무 걱정하지 마세요']]],
    }),
    mk({
      id: 'ko.u68l2', titleUz: '-(으)ㄹ 수밖에 없어요 — …dan boshqa iloj yo‘q', canDoUz: 'majburiy tanlovni ayta olasiz', minutes: 9,
      blocks: [{ title: '-(으)ㄹ 수밖에 없다', body: ['“…ishdan boshqa chora yo‘q”: 버스가 없어서 택시를 탈 수밖에 없었어요 — Avtobus yo‘q edi, taksiga chiqishdan boshqa iloj yo‘q edi.', '사람이 부족해서 주말에도 일할 수밖에 없어요 — Odam yetishmagani uchun dam olish kunlari ham ishlashdan boshqa iloj yo‘q.'] }],
      cards: [['수밖에 없어요', '…dan boshqa iloj yo‘q'], ['탈 수밖에 없었어요', 'chiqishdan boshqa iloj yo‘q edi'], ['버스가 없어서 택시를 탈 수밖에 없었어요', 'Avtobus yo‘q edi, taksiga chiqishdan boshqa iloj yo‘q edi.'], ['부족하다', 'yetishmaslik'], ['사람이 부족해서', 'odam yetishmagani uchun'], ['사람이 부족해서 주말에도 일할 수밖에 없어요', 'Odam yetishmagani uchun dam olish kunlari ham ishlashdan boshqa iloj yo‘q.'], ['기다릴 수밖에 없어요', 'kutishdan boshqa iloj yo‘q'], ['결과가 나올 때까지 기다릴 수밖에 없어요', 'Natija chiqquncha kutishdan boshqa iloj yo‘q.'], ['어쩔 수 없어요', 'Iloj yo‘q.'], ['어떻게 왔어요?', 'Qanday keldingiz?']],
      sentences: [['어쩔 수 없어요', ['어쩔', '수', '없어요'], 'Iloj yo‘q.'], ['결과가 나올 때까지 기다릴 수밖에 없어요', ['결과가', '나올', '때까지', '기다릴', '수밖에', '없어요'], 'Natija chiqquncha kutishdan boshqa iloj yo‘q.']],
      dialog: [['A', '어떻게 왔어요?', 'Qanday keldingiz?'], ['B', '버스가 없어서 택시를 탈 수밖에 없었어요', 'Avtobus yo‘q edi, taksiga chiqishdan boshqa iloj yo‘q edi.'], ['A', '이번 주말에도 일해요?', 'Bu dam olish kunlari ham ishlaysizmi?'], ['B', '네, 사람이 부족해서 주말에도 일할 수밖에 없어요', 'Ha, odam yetishmagani uchun dam olish kunlari ham ishlashdan boshqa iloj yo‘q.']],
      writing: [['Yozing: Iloj yo‘q.', ['어쩔 수 없어요']], ['Yozing: Natija chiqquncha kutishdan boshqa iloj yo‘q.', ['결과가 나올 때까지 기다릴 수밖에 없어요']]],
    }),
    mk({
      id: 'ko.u68l3', titleUz: '-(으)ㄹ 리가 없어요, -(으)ㄹ 뻔했어요', canDoUz: 'mumkin emasligini va oz qolganini ayta olasiz', minutes: 9,
      blocks: [{ title: 'Ishonch va “oz qoldi”', body: ['-(으)ㄹ 리가 없다 = “…ishi mumkin emas”: 그 사람이 거짓말을 할 리가 없어요 — U odam yolg‘on gapirishi mumkin emas.', '-(으)ㄹ 뻔했다 = “oz qoldi …”: 늦을 뻔했어요 — Kechikishimga oz qoldi. 넘어질 뻔했어요 — Yiqilishimga oz qoldi.'] }],
      cards: [['리가 없어요', '…ishi mumkin emas'], ['거짓말', 'yolg‘on'], ['그 사람이 거짓말을 할 리가 없어요', 'U odam yolg‘on gapirishi mumkin emas.'], ['벌써 끝났을 리가 없어요', 'Allaqachon tugagan bo‘lishi mumkin emas.'], ['뻔했어요', 'oz qoldi'], ['늦을 뻔했어요', 'Kechikishimga oz qoldi.'], ['넘어지다', 'yiqilmoq'], ['길이 미끄러워서 넘어질 뻔했어요', 'Yo‘l sirpanchiq bo‘lib, yiqilishimga oz qoldi.'], ['미끄럽다', 'sirpanchiq'], ['큰일 날 뻔했어요', 'Katta falokat bo‘lishiga oz qoldi.'], ['괜찮아요?', 'Yaxshimisiz?']],
      sentences: [['그 사람이 거짓말을 할 리가 없어요', ['그', '사람이', '거짓말을', '할', '리가', '없어요'], 'U odam yolg‘on gapirishi mumkin emas.'], ['늦을 뻔했어요', ['늦을', '뻔했어요'], 'Kechikishimga oz qoldi.']],
      dialog: [['A', '오늘 길이 미끄러워서 넘어질 뻔했어요', 'Bugun yo‘l sirpanchiq bo‘lib, yiqilishimga oz qoldi.'], ['B', '괜찮아요? 큰일 날 뻔했어요', 'Yaxshimisiz? Katta falokat bo‘lishiga oz qoldi.'], ['A', '민수 씨가 그 돈을 가져갔대요', 'Minsu o‘sha pulni olib ketgan emish.'], ['B', '그 사람이 거짓말을 할 리가 없어요', 'U odam yolg‘on gapirishi mumkin emas.']],
      writing: [['Yozing: Kechikishimga oz qoldi.', ['늦을 뻔했어요']], ['Yozing: U odam yolg‘on gapirishi mumkin emas.', ['그 사람이 거짓말을 할 리가 없어요']]],
    }),
  ],
};
