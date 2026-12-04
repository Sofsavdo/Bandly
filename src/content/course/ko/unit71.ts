import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT71: LangModule = {
  id: 'ko.u71', titleUz: '71-unit: Fikrni tartibli bayon qilish', descUz: 'Kirish, dalillar va xulosa: 첫째, 둘째, 결론적으로; -다고 봅니다; 반대 의견.',
  lessons: [
    mk({
      id: 'ko.u71l1', titleUz: 'Dalillarni tartiblash', canDoUz: 'fikringizni bir nechta dalil bilan tartibli ayta olasiz', minutes: 9,
      blocks: [{ title: '첫째, 둘째', body: ['첫째 — birinchidan, 둘째 — ikkinchidan, 마지막으로 — va nihoyat, 결론적으로 — xulosa qilib.', 'Rasmiy fikr: -다고 봅니다 — … deb hisoblayman: 외국어 공부가 중요하다고 봅니다.'] }],
      cards: [['이유', 'sabab'], ['첫째', 'birinchidan'], ['둘째', 'ikkinchidan'], ['마지막으로', 'va nihoyat'], ['결론적으로', 'xulosa qilib'], ['봅니다', 'hisoblayman (rasmiy)'], ['외국어 공부가 중요하다고 봅니다', 'Chet tilini o‘rganish muhim deb hisoblayman.'], ['외국어', 'chet tili'], ['첫째, 일자리를 찾기 쉽습니다', 'Birinchidan, ish topish oson.'], ['둘째, 다른 문화를 이해할 수 있습니다', 'Ikkinchidan, boshqa madaniyatni tushunish mumkin.'], ['문화', 'madaniyat'], ['결론적으로 외국어는 꼭 필요합니다', 'Xulosa qilib aytganda, chet tili albatta kerak.']],
      sentences: [['외국어 공부가 중요하다고 봅니다', ['외국어', '공부가', '중요하다고', '봅니다'], 'Chet tilini o‘rganish muhim deb hisoblayman.'], ['결론적으로 외국어는 꼭 필요합니다', ['결론적으로', '외국어는', '꼭', '필요합니다'], 'Xulosa qilib aytganda, chet tili albatta kerak.']],
      dialog: [['A', '외국어 공부가 중요하다고 봅니다', 'Chet tilini o‘rganish muhim deb hisoblayman.'], ['B', '이유가 뭐예요?', 'Sababi nima?'], ['A', '첫째, 일자리를 찾기 쉽습니다. 둘째, 다른 문화를 이해할 수 있습니다', 'Birinchidan, ish topish oson. Ikkinchidan, boshqa madaniyatni tushunish mumkin.'], ['B', '좋은 의견이네요', 'Yaxshi fikr ekan.']],
      writing: [['Yozing: Chet tilini o‘rganish muhim deb hisoblayman.', ['외국어 공부가 중요하다고 봅니다']], ['Yozing: Xulosa qilib aytganda, chet tili albatta kerak.', ['결론적으로 외국어는 꼭 필요합니다']]],
    }),
    mk({
      id: 'ko.u71l2', titleUz: 'Afzallik va kamchilik', canDoUz: 'bir masalaning ikki tomonini solishtira olasiz', minutes: 9,
      blocks: [{ title: '장점과 단점', body: ['장점 — afzallik, 단점 — kamchilik. 재택근무의 장점은 시간을 아낄 수 있다는 것입니다 — Uydan ishlashning afzalligi — vaqtni tejash mumkinligi.', 'Kamchilik: 반면에 사람들과 만날 기회가 적습니다 — Boshqa tomondan, odamlar bilan uchrashish imkoni kam.'] }],
      cards: [['장점', 'afzallik'], ['단점', 'kamchilik'], ['재택근무', 'uydan ishlash'], ['재택근무의 장점은 시간을 아낄 수 있다는 것입니다', 'Uydan ishlashning afzalligi — vaqtni tejash mumkinligi.'], ['기회', 'imkoniyat'], ['반면에 사람들과 만날 기회가 적습니다', 'Boshqa tomondan, odamlar bilan uchrashish imkoni kam.'], ['외롭다', 'yolg‘izlik his qilmoq'], ['외로울 수 있습니다', 'Yolg‘izlik his qilish mumkin.'], ['균형', 'muvozanat'], ['균형이 중요합니다', 'Muvozanat muhim.'], ['어떻게 생각하세요?', 'Qanday fikrdasiz?']],
      sentences: [['균형이 중요합니다', ['균형이', '중요합니다'], 'Muvozanat muhim.'], ['외로울 수 있습니다', ['외로울', '수', '있습니다'], 'Yolg‘izlik his qilish mumkin.']],
      dialog: [['A', '재택근무에 대해 어떻게 생각하세요?', 'Uydan ishlash haqida qanday fikrdasiz?'], ['B', '재택근무의 장점은 시간을 아낄 수 있다는 것입니다', 'Uydan ishlashning afzalligi — vaqtni tejash mumkinligi.'], ['A', '단점은요?', 'Kamchiligi-chi?'], ['B', '반면에 사람들과 만날 기회가 적습니다. 외로울 수 있습니다', 'Boshqa tomondan, odamlar bilan uchrashish imkoni kam. Yolg‘izlik his qilish mumkin.']],
      writing: [['Yozing: Muvozanat muhim.', ['균형이 중요합니다']], ['Yozing: Qanday fikrdasiz?', ['어떻게 생각하세요']]],
    }),
    mk({
      id: 'ko.u71l3', titleUz: 'Muloyim e’tiroz', canDoUz: 'boshqa fikrni hurmat qilgan holda e’tiroz bildira olasiz', minutes: 9,
      blocks: [{ title: '반대 의견', body: ['말씀하신 것도 맞지만 … — Aytganingiz ham to‘g‘ri, lekin … 제 생각은 조금 다릅니다 — Mening fikrim biroz boshqacha.', 'Murosa: 두 의견 모두 일리가 있습니다 — Ikkala fikrda ham jon bor.'] }],
      cards: [['말씀하신 것도 맞지만', 'aytganingiz ham to‘g‘ri, lekin'], ['제 생각은 조금 다릅니다', 'Mening fikrim biroz boshqacha.'], ['일리가 있다', 'jon bor, asosli'], ['두 의견 모두 일리가 있습니다', 'Ikkala fikrda ham jon bor.'], ['반대하다', 'qarshi bo‘lmoq'], ['저는 그 의견에 반대합니다', 'Men bu fikrga qarshiman.'], ['찬성하다', 'qo‘llab-quvvatlamoq'], ['저는 찬성합니다', 'Men qo‘llab-quvvatlayman.'], ['왜냐하면 비용이 너무 많이 들기 때문입니다', 'Chunki xarajat juda ko‘p.'], ['비용', 'xarajat'], ['들다', 'sarflanmoq (pul)']],
      sentences: [['제 생각은 조금 다릅니다', ['제', '생각은', '조금', '다릅니다'], 'Mening fikrim biroz boshqacha.'], ['두 의견 모두 일리가 있습니다', ['두', '의견', '모두', '일리가', '있습니다'], 'Ikkala fikrda ham jon bor.']],
      dialog: [['A', '새 기계를 사는 게 좋겠습니다', 'Yangi uskuna sotib olgan yaxshi.'], ['B', '말씀하신 것도 맞지만 제 생각은 조금 다릅니다', 'Aytganingiz ham to‘g‘ri, lekin mening fikrim biroz boshqacha.'], ['A', '왜요?', 'Nega?'], ['B', '왜냐하면 비용이 너무 많이 들기 때문입니다', 'Chunki xarajat juda ko‘p.']],
      writing: [['Yozing: Mening fikrim biroz boshqacha.', ['제 생각은 조금 다릅니다']], ['Yozing: Ikkala fikrda ham jon bor.', ['두 의견 모두 일리가 있습니다']]],
    }),
  ],
};
