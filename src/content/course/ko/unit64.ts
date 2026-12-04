import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT64: LangModule = {
  id: 'ko.u64', titleUz: '64-unit: Taxmin va g‘amxo‘rlik: -(으)ㄹ 텐데, -(으)ㄹ 테니까', descUz: 'Kutilayotgan holatga asoslangan iltifot, taklif va va’da.',
  lessons: [
    mk({
      id: 'ko.u64l1', titleUz: '-(으)ㄹ 텐데 — …dir, ehtimol, shunga qaramay', canDoUz: 'boshqaning holatini taxmin qilib, minnatdorlik yoki xavotir bildira olasiz', minutes: 9,
      blocks: [{ title: '-(으)ㄹ 텐데', body: ['Taxmin + keyingi gapga zamin: 바쁘실 텐데 와 주셔서 감사합니다 — Band bo‘lsangiz kerak, kelganingiz uchun rahmat.', 'Xavotir: 비가 올 텐데 우산을 가져가세요 — Yomg‘ir yog‘sa kerak, soyabon oling.'] }],
      cards: [['텐데', '…dir (taxmin), lekin'], ['바쁘실 텐데', 'band bo‘lsangiz kerak'], ['와 주셔서 감사합니다', 'kelganingiz uchun rahmat'], ['바쁘실 텐데 와 주셔서 감사합니다', 'Band bo‘lsangiz ham kelganingiz uchun rahmat.'], ['비가 올 텐데', 'yomg‘ir yog‘sa kerak'], ['가져가세요', 'olib keting'], ['비가 올 텐데 우산을 가져가세요', 'Yomg‘ir yog‘sa kerak, soyabon olib keting.'], ['피곤할 텐데', 'charchagandirsiz'], ['피곤할 텐데 좀 쉬세요', 'Charchagandirsiz, biroz dam oling.'], ['힘들 텐데', 'qiyin bo‘lsa kerak'], ['혼자 하기 힘들 텐데 도와 드릴까요?', 'Yolg‘iz qilish qiyin bo‘lsa kerak, yordam beraymi?']],
      sentences: [['비가 올 텐데 우산을 가져가세요', ['비가', '올', '텐데', '우산을', '가져가세요'], 'Yomg‘ir yog‘sa kerak, soyabon olib keting.'], ['피곤할 텐데 좀 쉬세요', ['피곤할', '텐데', '좀', '쉬세요'], 'Charchagandirsiz, biroz dam oling.']],
      dialog: [['A', '바쁘실 텐데 와 주셔서 감사합니다', 'Band bo‘lsangiz ham kelganingiz uchun rahmat.'], ['B', '아니에요. 혼자 하기 힘들 텐데 도와 드릴까요?', 'Arzimaydi. Yolg‘iz qilish qiyin bo‘lsa kerak, yordam beraymi?'], ['A', '감사합니다. 그런데 비가 올 텐데 우산 있어요?', 'Rahmat. Lekin yomg‘ir yog‘sa kerak, soyaboningiz bormi?'], ['B', '네, 가져왔어요', 'Ha, olib keldim.']],
      writing: [['Yozing: Charchagandirsiz, biroz dam oling.', ['피곤할 텐데 좀 쉬세요']], ['Yozing: Yomg‘ir yog‘sa kerak, soyabon olib keting.', ['비가 올 텐데 우산을 가져가세요']]],
    }),
    mk({
      id: 'ko.u64l2', titleUz: '-(으)ㄹ 테니까 — men …aman, shuning uchun', canDoUz: 'o‘zingizning niyatingizni aytib, boshqaga taklif qila olasiz', minutes: 9,
      blocks: [{ title: '-(으)ㄹ 테니까', body: ['So‘zlovchining niyati + boshqaga taklif/buyruq: 제가 할 테니까 쉬세요 — Men qilaman, siz dam oling.', 'Taxmin + maslahat: 길이 막힐 테니까 지하철을 타세요 — Yo‘l tiqilsa kerak, metroga chiqing.'] }],
      cards: [['테니까', '…aman/…sa kerak, shuning uchun'], ['제가 할 테니까', 'men qilaman, shuning uchun'], ['제가 할 테니까 쉬세요', 'Men qilaman, siz dam oling.'], ['막힐 테니까', 'tiqilsa kerak'], ['길이 막힐 테니까 지하철을 타세요', 'Yo‘l tiqilsa kerak, metroga chiqing.'], ['기다릴 테니까', 'kutaman, shuning uchun'], ['기다릴 테니까 천천히 오세요', 'Kutib turaman, shoshilmay keling.'], ['천천히', 'sekin, shoshilmay'], ['살 테니까', 'olib beraman, shuning uchun'], ['오늘은 제가 살 테니까 많이 드세요', 'Bugun men mehmon qilaman, ko‘p yeng.'], ['정말요?', 'Rostdanmi?']],
      sentences: [['제가 할 테니까 쉬세요', ['제가', '할', '테니까', '쉬세요'], 'Men qilaman, siz dam oling.'], ['길이 막힐 테니까 지하철을 타세요', ['길이', '막힐', '테니까', '지하철을', '타세요'], 'Yo‘l tiqilsa kerak, metroga chiqing.']],
      dialog: [['A', '오늘은 제가 살 테니까 많이 드세요', 'Bugun men mehmon qilaman, ko‘p yeng.'], ['B', '정말요? 감사합니다', 'Rostdanmi? Rahmat.'], ['A', '길이 막힐 테니까 지하철을 타세요', 'Yo‘l tiqilsa kerak, metroga chiqing.'], ['B', '네, 기다릴 테니까 천천히 오세요', 'Xo‘p, kutib turaman, shoshilmay keling.']],
      writing: [['Yozing: Men qilaman, siz dam oling.', ['제가 할 테니까 쉬세요']], ['Yozing: Kutib turaman, shoshilmay keling.', ['기다릴 테니까 천천히 오세요']]],
    }),
    mk({
      id: 'ko.u64l3', titleUz: '-(으)ㄹ걸요, -았/었을 거예요', canDoUz: 'yumshoq taxmin va o‘tmishga oid taxmin ayta olasiz', minutes: 9,
      blocks: [{ title: 'Taxmin', body: ['-(으)ㄹ걸요 — yumshoq taxmin (aniq emas): 지금 회의 중일걸요 — Hozir yig‘ilishda bo‘lsa kerak.', 'O‘tmish: -았/었을 거예요: 벌써 도착했을 거예요 — Allaqachon yetib kelgan bo‘lsa kerak.'] }],
      cards: [['민수 씨는요?', 'Minsu-chi?'], ['걸요', '…dir (yumshoq taxmin)'], ['회의 중', 'yig‘ilishda'], ['지금 회의 중일걸요', 'Hozir yig‘ilishda bo‘lsa kerak.'], ['문을 닫았을걸요', 'Yopilgan bo‘lsa kerak.'], ['지금은 가게가 문을 닫았을걸요', 'Hozir do‘kon yopilgan bo‘lsa kerak.'], ['도착했을 거예요', 'yetib kelgan bo‘lsa kerak'], ['벌써 도착했을 거예요', 'Allaqachon yetib kelgan bo‘lsa kerak.'], ['들었을 거예요', 'eshitgan bo‘lsa kerak'], ['민수 씨도 그 소식을 들었을 거예요', 'Minsu ham u xabarni eshitgan bo‘lsa kerak.'], ['연락이 안 돼요', 'Bog‘lanib bo‘lmayapti.'], ['팀장님이 연락이 안 돼요', 'Bo‘lim boshlig‘i bilan bog‘lanib bo‘lmayapti.']],
      sentences: [['지금 회의 중일걸요', ['지금', '회의', '중일걸요'], 'Hozir yig‘ilishda bo‘lsa kerak.'], ['벌써 도착했을 거예요', ['벌써', '도착했을', '거예요'], 'Allaqachon yetib kelgan bo‘lsa kerak.']],
      dialog: [['A', '팀장님이 연락이 안 돼요', 'Bo‘lim boshlig‘i bilan bog‘lanib bo‘lmayapti.'], ['B', '지금 회의 중일걸요', 'Hozir yig‘ilishda bo‘lsa kerak.'], ['A', '민수 씨는요?', 'Minsu-chi?'], ['B', '벌써 도착했을 거예요', 'Allaqachon yetib kelgan bo‘lsa kerak.']],
      writing: [['Yozing: Hozir yig‘ilishda bo‘lsa kerak.', ['지금 회의 중일걸요']], ['Yozing: Allaqachon yetib kelgan bo‘lsa kerak.', ['벌써 도착했을 거예요']]],
    }),
  ],
};
