import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT57: LangModule = {
  id: 'ko.u57', titleUz: '57-unit: Odat va qo‘shimcha: -는 편이에요, -기도 해요, -(으)ㄹ 뿐만 아니라', descUz: 'Moyillik, ba’zan bo‘ladigan narsa va “nafaqat …, balki …”.',
  lessons: [
    mk({
      id: 'ko.u57l1', titleUz: '-는 편이에요 — odatda …roq', canDoUz: 'o‘zingizning moyilligingizni yumshoq ayta olasiz', minutes: 8,
      blocks: [{ title: '-는 편이에요', body: ['Fe’l + -는 편이에요: 저는 일찍 자는 편이에요 — Men odatda ertaroq yotaman.', 'Sifat + -(으)ㄴ 편이에요: 이 동네는 조용한 편이에요 — Bu mahalla ancha tinch. Qat’iy emas, yumshoq baho.'] }],
      cards: [['편이에요', '…roq (moyillik)'], ['일찍 자는 편이에요', 'Odatda ertaroq yotaman.'], ['저는 일찍 자는 편이에요', 'Men odatda ertaroq yotaman.'], ['조용한 편이에요', 'Ancha tinch.'], ['이 동네는 조용한 편이에요', 'Bu mahalla ancha tinch.'], ['동네', 'mahalla'], ['많이 먹는 편이에요', 'Ko‘proq yeyman.'], ['키가 큰 편이에요', 'Bo‘yi balandroq.']],
      sentences: [['저는 일찍 자는 편이에요', ['저는', '일찍', '자는', '편이에요'], 'Men odatda ertaroq yotaman.'], ['이 동네는 조용한 편이에요', ['이', '동네는', '조용한', '편이에요'], 'Bu mahalla ancha tinch.']],
      dialog: [['A', '보통 몇 시에 자요?', 'Odatda soat nechada yotasiz?'], ['B', '저는 일찍 자는 편이에요. 열 시쯤 자요', 'Men odatda ertaroq yotaman. Soat o‘nlarda yotaman.'], ['A', '집은 어때요?', 'Uy qanday?'], ['B', '이 동네는 조용한 편이에요', 'Bu mahalla ancha tinch.']],
      writing: [['Yozing: Men odatda ertaroq yotaman.', ['저는 일찍 자는 편이에요']], ['Yozing: Bu mahalla ancha tinch.', ['이 동네는 조용한 편이에요']]],
    }),
    mk({
      id: 'ko.u57l2', titleUz: '-기도 해요 — ba’zan … ham', canDoUz: 'ba’zan bo‘ladigan narsani qo‘shimcha qila olasiz', minutes: 8,
      blocks: [{ title: '-기도 하다', body: ['Fe’l + -기도 해요 = “… ham qilaman / ba’zan …”: 주말에는 등산을 하기도 해요 — Dam olish kunlari tog‘ga ham chiqaman.', '가끔 혼자 영화를 보기도 해요 — Ba’zan yolg‘iz kino ham ko‘raman.'] }],
      cards: [['하기도 해요', '… ham qilaman'], ['등산', 'tog‘ga chiqish'], ['주말에는 등산을 하기도 해요', 'Dam olish kunlari tog‘ga ham chiqaman.'], ['보기도 해요', '… ham ko‘raman'], ['혼자', 'yolg‘iz'], ['가끔 혼자 영화를 보기도 해요', 'Ba’zan yolg‘iz kino ham ko‘raman.'], ['요리하기도 해요', 'Ovqat ham pishiraman.'], ['집에서 요리하기도 해요', 'Uyda ovqat ham pishiraman.']],
      sentences: [['주말에는 등산을 하기도 해요', ['주말에는', '등산을', '하기도', '해요'], 'Dam olish kunlari tog‘ga ham chiqaman.'], ['가끔 혼자 영화를 보기도 해요', ['가끔', '혼자', '영화를', '보기도', '해요'], 'Ba’zan yolg‘iz kino ham ko‘raman.']],
      dialog: [['A', '주말에 보통 뭐 해요?', 'Dam olish kunlari odatda nima qilasiz?'], ['B', '쉬어요. 주말에는 등산을 하기도 해요', 'Dam olaman. Dam olish kunlari tog‘ga ham chiqaman.'], ['A', '친구하고 영화를 봐요?', 'Do‘st bilan kino ko‘rasizmi?'], ['B', '가끔 혼자 영화를 보기도 해요', 'Ba’zan yolg‘iz kino ham ko‘raman.']],
      writing: [['Yozing: Dam olish kunlari tog‘ga ham chiqaman.', ['주말에는 등산을 하기도 해요']], ['Yozing: Uyda ovqat ham pishiraman.', ['집에서 요리하기도 해요']]],
    }),
    mk({
      id: 'ko.u57l3', titleUz: '-(으)ㄹ 뿐만 아니라 — nafaqat …, balki', canDoUz: 'ikki afzallikni birga ayta olasiz', minutes: 8,
      blocks: [{ title: '-(으)ㄹ 뿐만 아니라', body: ['“Nafaqat …, balki … ham”: 이 식당은 맛있을 뿐만 아니라 싸요 — Bu oshxona nafaqat mazali, balki arzon ham.', 'Ot + 뿐만 아니라: 한국어뿐만 아니라 영어도 해요 — Nafaqat koreyscha, balki inglizcha ham gapiraman.'] }],
      cards: [['뿐만 아니라', 'nafaqat …, balki'], ['맛있을 뿐만 아니라', 'nafaqat mazali'], ['이 식당은 맛있을 뿐만 아니라 싸요', 'Bu oshxona nafaqat mazali, balki arzon ham.'], ['한국어뿐만 아니라', 'nafaqat koreyscha'], ['한국어뿐만 아니라 영어도 해요', 'Nafaqat koreyscha, balki inglizcha ham gapiraman.'], ['친절할 뿐만 아니라', 'nafaqat mehribon'], ['그 의사는 친절할 뿐만 아니라 잘 설명해요', 'U shifokor nafaqat mehribon, balki yaxshi tushuntiradi ham.'], ['설명해요', 'tushuntiradi']],
      sentences: [['이 식당은 맛있을 뿐만 아니라 싸요', ['이', '식당은', '맛있을', '뿐만', '아니라', '싸요'], 'Bu oshxona nafaqat mazali, balki arzon ham.'], ['한국어뿐만 아니라 영어도 해요', ['한국어뿐만', '아니라', '영어도', '해요'], 'Nafaqat koreyscha, balki inglizcha ham gapiraman.']],
      dialog: [['A', '이 식당 어때요?', 'Bu oshxona qanday?'], ['B', '이 식당은 맛있을 뿐만 아니라 싸요', 'Bu oshxona nafaqat mazali, balki arzon ham.'], ['A', '새 동료는 어때요?', 'Yangi hamkasb qanday?'], ['B', '한국어뿐만 아니라 영어도 해요', 'Nafaqat koreyscha, balki inglizcha ham gapiradi.']],
      writing: [['Yozing: Bu oshxona nafaqat mazali, balki arzon ham.', ['이 식당은 맛있을 뿐만 아니라 싸요']], ['Yozing: Nafaqat koreyscha, balki inglizcha ham gapiraman.', ['한국어뿐만 아니라 영어도 해요']]],
    }),
  ],
};
