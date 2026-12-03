import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT45: LangModule = {
  id: 'ko.u45', titleUz: '47-unit: Salomatlik: dorixona va shifokor', descUz: 'Dorixona, dori, shamollash, isitma, ukol: shifokor va dorixonada kerakli so‘zlar.',
  lessons: [
    mk({
      id: 'ko.u45l1', titleUz: 'Dorixona va dori', canDoUz: 'dorixonada kerakli dorini so‘ray olasiz', minutes: 8,
      blocks: [{ title: 'Dorixona', body: ['약국 (dorixona), 약 (dori), 감기약 (shamollash dorisi), 두통약 (bosh og‘riq dorisi), 소화제 (hazm dorisi), 연고 (malham), 반창고 (plastir), 마스크 (niqob), 체온계 (termometr).', 'Qolip: 감기약 주세요 (shamollash dorisini bering). 하루에 세 번 드세요 (kuniga uch marta iching).'] }],
      cards: [['약국', 'dorixona'], ['약', 'dori'], ['감기약', 'shamollash dorisi'], ['두통약', 'bosh og‘riq dorisi'], ['소화제', 'hazm dorisi'], ['연고', 'malham'], ['반창고', 'plastir'], ['마스크', 'niqob'], ['감기약 주세요', 'Shamollash dorisini bering.'], ['하루에 세 번 드세요', 'Kuniga uch marta iching.'], ['식사 후에 드세요', 'Ovqatdan keyin iching.']],
      sentences: [['감기약 주세요', ['감기약', '주세요'], 'Shamollash dorisini bering.'], ['식사 후에 드세요', ['식사', '후에', '드세요'], 'Ovqatdan keyin iching.']],
      dialog: [['A', '어디가 아파요?', 'Qayeringiz og‘riyapti?'], ['B', '감기약 주세요', 'Shamollash dorisini bering.'], ['A', '하루에 세 번 드세요', 'Kuniga uch marta iching.']],
      writing: [['Yozing: Shamollash dorisini bering.', ['감기약 주세요']], ['Yozing: Ovqatdan keyin iching.', ['식사 후에 드세요']]],
    }),
    mk({
      id: 'ko.u45l2', titleUz: 'Kasallik belgilari', canDoUz: 'kasallik belgilarini ayta olasiz: 열이 나요, 기침해요, 어지러워요', minutes: 8,
      blocks: [{ title: 'Belgilar', body: ['감기 (shamollash), 열 (isitma), 기침 (yo‘tal), 콧물 (burun oqishi), 어지럽다 → 어지러워요 (boshim aylanyapti), 토하다 → 토해요 (qusaman), 설사 (ich ketishi), 알레르기 (allergiya).', 'Qolip: 열이 나요 (isitmam bor). 기침해요 (yo‘talaman). 어지러워요 (boshim aylanyapti).'] }],
      cards: [['감기', 'shamollash'], ['열', 'isitma'], ['기침', 'yo‘tal'], ['콧물', 'burun oqishi'], ['어지러워요', 'boshim aylanyapti'], ['토해요', 'qusaman'], ['설사', 'ich ketishi'], ['알레르기', 'allergiya'], ['열이 나요', 'Isitmam bor.'], ['기침해요', 'Yo‘talaman.'], ['감기에 걸렸어요', 'Shamollab qoldim.']],
      sentences: [['열이 나요', ['열이', '나요'], 'Isitmam bor.'], ['감기에 걸렸어요', ['감기에', '걸렸어요'], 'Shamollab qoldim.']],
      dialog: [['A', '어떻게 아파요?', 'Qanday og‘riyapti?'], ['B', '열이 나요', 'Isitmam bor.'], ['A', '감기에 걸렸어요', 'Shamollab qoldim.']],
      writing: [['Yozing: Isitmam bor.', ['열이 나요']], ['Yozing: Shamollab qoldim.', ['감기에 걸렸어요']]],
    }),
    mk({
      id: 'ko.u45l3', titleUz: 'Shifokorda', canDoUz: 'shifokorga ahvolni ayta olasiz va ko‘rsatmani tushunasiz', minutes: 8,
      blocks: [{ title: 'Shifokor ko‘rsatmasi', body: ['진료 (ko‘rik), 검사 (tahlil), 주사 (ukol), 수술 (operatsiya), 처방전 (retsept), 입원 (kasalxonaga yotish), 진단서 (ma’lumotnoma), 쉬세요 (dam oling).', 'Shifokor: 푹 쉬세요 (yaxshilab dam oling), 물을 많이 드세요 (ko‘p suv iching). Siz: 진단서가 필요해요 (ma’lumotnoma kerak).'] }],
      cards: [['진료', 'ko‘rik'], ['검사', 'tahlil'], ['주사', 'ukol'], ['수술', 'operatsiya'], ['처방전', 'retsept'], ['입원', 'kasalxonaga yotish'], ['진단서', 'ma’lumotnoma'], ['푹 쉬세요', 'Yaxshilab dam oling.'], ['물을 많이 드세요', 'Ko‘p suv iching.'], ['진단서가 필요해요', 'Ma’lumotnoma kerak.']],
      sentences: [['푹 쉬세요', ['푹', '쉬세요'], 'Yaxshilab dam oling.'], ['진단서가 필요해요', ['진단서가', '필요해요'], 'Ma’lumotnoma kerak.']],
      dialog: [['A', '어디가 아파요?', 'Qayeringiz og‘riyapti?'], ['B', '진단서가 필요해요', 'Ma’lumotnoma kerak.'], ['A', '푹 쉬세요', 'Yaxshilab dam oling.']],
      writing: [['Yozing: Yaxshilab dam oling.', ['푹 쉬세요']], ['Yozing: Ma’lumotnoma kerak.', ['진단서가 필요해요']]],
    }),
  ],
};
