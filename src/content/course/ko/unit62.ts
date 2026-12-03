import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT62: LangModule = {
  id: 'ko.u62', titleUz: '62-unit: Fikr bildirish va yangiliklar', descUz: 'Fikr aytish, rozi bo‘lish/bo‘lmaslik va oddiy yangilikni tushunish.',
  lessons: [
    mk({
      id: 'ko.u62l1', titleUz: 'Fikr aytish: -다고 생각해요', canDoUz: 'o‘z fikringizni sababi bilan ayta olasiz', minutes: 9,
      blocks: [{ title: 'Fikr', body: ['-다고 생각해요 = “… deb o‘ylayman”: 한국어가 중요하다고 생각해요 — Koreys tili muhim deb o‘ylayman.', '제 생각에는 … — Menimcha … . 왜냐하면 …기 때문이에요 — Chunki … .'] }],
      cards: [['생각해요', 'o‘ylayman'], ['중요하다고 생각해요', 'Muhim deb o‘ylayman.'], ['한국어가 중요하다고 생각해요', 'Koreys tili muhim deb o‘ylayman.'], ['제 생각에는', 'menimcha'], ['왜냐하면', 'chunki'], ['일이 많기 때문이에요', 'Chunki ish ko‘p.'], ['의견', 'fikr'], ['좋다고 생각해요', 'Yaxshi deb o‘ylayman.']],
      sentences: [['한국어가 중요하다고 생각해요', ['한국어가', '중요하다고', '생각해요'], 'Koreys tili muhim deb o‘ylayman.'], ['제 생각에는 좋다고 생각해요', ['제', '생각에는', '좋다고', '생각해요'], 'Menimcha, yaxshi deb o‘ylayman.']],
      dialog: [['A', '의견이 뭐예요?', 'Sizning fikringiz qanday?'], ['B', '제 생각에는 한국어가 중요하다고 생각해요', 'Menimcha, koreys tili muhim.'], ['A', '왜요?', 'Nega?'], ['B', '왜냐하면 일할 때 한국어가 필요하기 때문이에요', 'Chunki ishlaganda koreys tili kerak.']],
      writing: [['Yozing: Koreys tili muhim deb o‘ylayman.', ['한국어가 중요하다고 생각해요']], ['Yozing: Yaxshi deb o‘ylayman.', ['좋다고 생각해요']]],
    }),
    mk({
      id: 'ko.u62l2', titleUz: 'Rozi bo‘lish va bo‘lmaslik', canDoUz: 'muloyim rozi bo‘lish yoki e’tiroz bildira olasiz', minutes: 9,
      blocks: [{ title: 'Rozilik', body: ['저도 그렇게 생각해요 — Men ham shunday o‘ylayman. 맞아요 — To‘g‘ri.', 'Muloyim e’tiroz: 글쎄요… — Bilmadim-da… 저는 좀 다르게 생각해요 — Men biroz boshqacha o‘ylayman.'] }],
      cards: [['저도 그렇게 생각해요', 'Men ham shunday o‘ylayman.'], ['맞아요', 'To‘g‘ri.'], ['글쎄요', 'Bilmadim-da…'], ['다르게', 'boshqacha'], ['저는 좀 다르게 생각해요', 'Men biroz boshqacha o‘ylayman.'], ['동의해요', 'Roziman.'], ['반대해요', 'Qarshiman.'], ['좋은 생각이에요', 'Yaxshi fikr.']],
      sentences: [['저도 그렇게 생각해요', ['저도', '그렇게', '생각해요'], 'Men ham shunday o‘ylayman.'], ['저는 좀 다르게 생각해요', ['저는', '좀', '다르게', '생각해요'], 'Men biroz boshqacha o‘ylayman.']],
      dialog: [['A', '주말에도 일하는 게 좋다고 생각해요', 'Dam olish kunlari ham ishlash yaxshi deb o‘ylayman.'], ['B', '글쎄요. 저는 좀 다르게 생각해요', 'Bilmadim-da. Men biroz boshqacha o‘ylayman.'], ['A', '왜요?', 'Nega?'], ['B', '쉬는 것도 중요하기 때문이에요', 'Chunki dam olish ham muhim.']],
      writing: [['Yozing: Men ham shunday o‘ylayman.', ['저도 그렇게 생각해요']], ['Yozing: Men biroz boshqacha o‘ylayman.', ['저는 좀 다르게 생각해요']]],
    }),
    mk({
      id: 'ko.u62l3', titleUz: 'Oddiy yangiliklar', canDoUz: 'ob-havo va jamiyat haqidagi qisqa xabarni tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Yangilik tili', body: ['Yangilikda rasmiy uslub: -ㅂ니다/습니다. 내일은 비가 오겠습니다 — Ertaga yomg‘ir yog‘adi (bashorat).', '뉴스 — yangiliklar, 사고 — hodisa, 교통 — transport (yo‘l harakati), 늘었습니다 — ko‘paydi, 줄었습니다 — kamaydi.'] }],
      cards: [['뉴스', 'yangiliklar'], ['내일은 비가 오겠습니다', 'Ertaga yomg‘ir yog‘adi.'], ['사고', 'hodisa, avariya'], ['교통사고가 났습니다', 'Yo‘l-transport hodisasi bo‘ldi.'], ['늘었습니다', 'Ko‘paydi.'], ['외국인 근로자가 늘었습니다', 'Chet ellik ishchilar ko‘paydi.'], ['줄었습니다', 'Kamaydi.'], ['물가가 올랐습니다', 'Narxlar oshdi.']],
      sentences: [['내일은 비가 오겠습니다', ['내일은', '비가', '오겠습니다'], 'Ertaga yomg‘ir yog‘adi.'], ['외국인 근로자가 늘었습니다', ['외국인', '근로자가', '늘었습니다'], 'Chet ellik ishchilar ko‘paydi.']],
      dialog: [['A', '오늘 뉴스 봤어요?', 'Bugun yangiliklarni ko‘rdingizmi?'], ['B', '네. 외국인 근로자가 늘었다고 해요', 'Ha. Chet ellik ishchilar ko‘paydi deyishyapti.'], ['A', '날씨는요?', 'Ob-havo-chi?'], ['B', '내일은 비가 온다고 해요', 'Ertaga yomg‘ir yog‘adi deyishyapti.']],
      writing: [['Yozing: Ertaga yomg‘ir yog‘adi.', ['내일은 비가 오겠습니다']], ['Yozing: Narxlar oshdi.', ['물가가 올랐습니다']]],
    }),
  ],
};
