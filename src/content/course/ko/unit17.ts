// 17-unit (A2): shahar ichida yurish — metro, taksi, ko'cha.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT17: LangModule = {
  id: 'ko.u17', titleUz: '22-unit: Shaharda yurish', descUz: 'Metro va transfer, taksi, ko‘chadan o‘tish va yo‘l so‘rash.',
  lessons: [
    mk({
      id: 'ko.u17l1', titleUz: 'Metro va transfer', canDoUz: 'Metroda liniya, chiqish va transferni so‘rab-tushuna olasiz', minutes: 10,
      blocks: [
        { title: 'Metro so‘zlari', body: ['호선 (liniya raqami), 출구 (chiqish), 표 (chipta), 환승 (transfer), 갈아타요 (almashib minadi). Liniya — xitoy-koreys raqami + 호선: 이 호선 (2-liniya).', 'Chiqish raqami ham shunday: 삼 번 출구 (3-chiqish), 번 — “raqam”. 출구로 나가세요 — “chiqishdan chiqing” (나가다 — chiqmoq).'] },
        { title: 'Yo‘l-yo‘riq berish', body: ['이 호선을 타세요 — “2-liniyaga o‘tiring”. 여기에서 갈아타세요 — “Shu yerda transfer qiling”. Hamma narsa -세요 shaklida.', 'Savol: 어디에서 갈아타요? — “Qayerda transfer qilaman?”, 몇 호선이에요? — “Nechanchi liniya?”.'] },
      ],
      cards: [['호선', 'liniya'], ['출구', 'chiqish'], ['표', 'chipta'], ['환승', 'transfer'], ['갈아타요', 'almashib minadi'], ['번', 'raqam'], ['몇 호선이에요?', 'Nechanchi liniya?'], ['이 호선을 타세요', '2-liniyaga o‘tiring.'], ['삼 번 출구로 나가세요', '3-chiqishdan chiqing.'], ['어디에서 갈아타요?', 'Qayerda transfer qilaman?'], ['시청역', 'Shahar hokimiyati bekati (Seul)'], ['내리세요', 'tushing']],
      sentences: [['이 호선을 타세요', ['이', '호선을', '타세요'], '2-liniyaga o‘tiring.'], ['여기에서 갈아타세요', ['여기에서', '갈아타세요'], 'Shu yerda transfer qiling.'], ['삼 번 출구로 나가세요', ['삼', '번', '출구로', '나가세요'], '3-chiqishdan chiqing.']],
      dialog: [['A', '시청역에 어떻게 가요?', 'Shahar hokimiyati bekatiga qanday boraman?'], ['B', '이 호선을 타세요.', '2-liniyaga o‘tiring.'], ['A', '어디에서 내려요?', 'Qayerda tushaman?'], ['B', '시청역에서 내리세요.', 'Shahar hokimiyati bekatida tushing.']],
      writing: [['Yozing: 2-liniyaga o‘tiring.', ['이 호선을 타세요'], '이 + 호선 + 을 + 타세요'], ['Yozing: Qayerda transfer qilaman?', ['어디에서 갈아타요'], '어디 + 에서 + 갈아타요'], ['Yozing: chiqish.', '출구']],
    }),
    mk({
      id: 'ko.u17l2', titleUz: 'Taksida', canDoUz: 'Taksi haydovchisiga manzilni aytib, “to‘xtating” deya olasiz', minutes: 9,
      blocks: [
        { title: 'Manzil aytish', body: ['기사님 (haydovchi; 님 — hurmat). Manzil: 공항에 가 주세요 — “Aeroportga olib boring” (가 주세요 — “borib bering”, ya’ni “olib boring”).', 'To‘xtatish: 여기에서 세워 주세요 — “Shu yerda to‘xtating” (세우다 — “to‘xtatmoq”).'] },
        { title: 'Tirbandlik va kechikish', body: ['길이 막혀요 — “yo‘l tirband” (막히다 — “tiqilmoq”). 늦었어요 — “kechikdim”. Shoshilsangiz: 빨리 가 주세요 — “Tezroq boring”.', 'Kechikish uchun uzr: 죄송해요 — “Kechirasiz” (죄송합니다 ning so‘zlashuv shakli).'] },
      ],
      cards: [['기사님', 'haydovchi'], ['세워 주세요', 'to‘xtating'], ['막혀요', 'tirband'], ['늦었어요', 'kechikdim'], ['죄송해요', 'Kechirasiz.'], ['가 주세요', 'olib boring'], ['길이 막혀요', 'Yo‘l tirband.'], ['공항에 가 주세요', 'Aeroportga olib boring.'], ['여기에서 세워 주세요', 'Shu yerda to‘xtating.'], ['빨리 가 주세요', 'Tezroq boring.']],
      sentences: [['공항에 가 주세요', ['공항에', '가', '주세요'], 'Aeroportga olib boring.'], ['여기에서 세워 주세요', ['여기에서', '세워', '주세요'], 'Shu yerda to‘xtating.'], ['길이 막혀요', ['길이', '막혀요'], 'Yo‘l tirband.']],
      dialog: [['A', '어디에 가요?', 'Qayerga borasiz?'], ['B', '공항에 가 주세요.', 'Aeroportga olib boring.'], ['A', '길이 막혀요.', 'Yo‘l tirband.'], ['B', '빨리 가 주세요. 늦었어요.', 'Tezroq boring. Kechikdim.']],
      writing: [['Yozing: Aeroportga olib boring.', ['공항에 가 주세요'], '공항 + 에 + 가 주세요'], ['Yozing: Shu yerda to‘xtating.', ['여기에서 세워 주세요'], '여기 + 에서 + 세워 주세요'], ['Yozing: Kechirasiz.', ['죄송해요', '죄송합니다'], '죄송 + 해요']],
    }),
    mk({
      id: 'ko.u17l3', titleUz: 'Ko‘chadan o‘tish va yo‘l', canDoUz: 'Chorraha va svetoforli yo‘l ko‘rsatmalarini tushunib, uchrashuv joyini ayta olasiz', minutes: 10,
      blocks: [
        { title: 'Ko‘cha so‘zlari', body: ['길 (yo‘l, ko‘cha), 사거리 (chorraha), 신호등 (svetofor), 횡단보도 (piyodalar o‘tish joyi), 건물 (bino), 건너요 (kesib o‘tadi). 길을 건너세요 — “Ko‘chadan o‘ting”.', 'Chorrahada: 사거리에서 왼쪽으로 가세요 — “Chorrahadan chapga boring”. Uchta qo‘shimcha (에서, 으로 / 로) bitta gapda ishlaydi: “qayerda” + “qayerga”.'] },
        { title: 'Uchrashish', body: ['-아/어요 “-aylik” ma’nosini ham beradi: 은행 앞에서 만나요 — “Bank oldida uchrashaylik”. 앞에서 — “oldida (harakat joyi)”.', 'Yo‘l so‘raganda ham, vaqt kelishganda ham — shu ikki qolip yetarli.'] },
      ],
      cards: [['길', 'yo‘l, ko‘cha'], ['사거리', 'chorraha'], ['신호등', 'svetofor'], ['횡단보도', 'piyodalar o‘tish joyi'], ['건너요', 'kesib o‘tadi'], ['건물', 'bino'], ['길을 건너세요', 'Ko‘chadan o‘ting.'], ['사거리에서 왼쪽으로 가세요', 'Chorrahadan chapga boring.'], ['신호등에서 오른쪽으로 가세요', 'Svetoforda o‘ngga boring.'], ['은행 앞에서 만나요', 'Bank oldida uchrashaylik.']],
      sentences: [['길을 건너세요', ['길을', '건너세요'], 'Ko‘chadan o‘ting.'], ['사거리에서 왼쪽으로 가세요', ['사거리에서', '왼쪽으로', '가세요'], 'Chorrahadan chapga boring.'], ['은행 앞에서 만나요', ['은행', '앞에서', '만나요'], 'Bank oldida uchrashaylik.']],
      dialog: [['A', '실례합니다. 은행이 어디예요?', 'Kechirasiz. Bank qayerda?'], ['B', '사거리에서 왼쪽으로 가세요.', 'Chorrahadan chapga boring.'], ['A', '얼마나 걸려요?', 'Qancha vaqt ketadi?'], ['B', '오 분 걸려요.', 'Besh daqiqa.']],
      writing: [['Yozing: Ko‘chadan o‘ting.', ['길을 건너세요'], '길 + 을 + 건너세요'], ['Yozing: Chorrahadan chapga boring.', ['사거리에서 왼쪽으로 가세요'], '사거리 + 에서 + 왼쪽으로 가세요'], ['Yozing: Bank oldida uchrashaylik.', ['은행 앞에서 만나요'], '은행 + 앞에서 + 만나요']],
    }),
  ],
};
