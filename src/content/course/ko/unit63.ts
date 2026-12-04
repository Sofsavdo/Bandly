import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT63: LangModule = {
  id: 'ko.u63', titleUz: '63-unit: Eslash va kuzatish: -더라고요, -던', descUz: 'O‘zingiz ko‘rgan-bilgan narsani aytib berish va o‘tmishdagi tugallanmagan harakat.',
  lessons: [
    mk({
      id: 'ko.u63l1', titleUz: '-더라고요 — …ekan (ko‘rdim)', canDoUz: 'o‘zingiz ko‘rib-bilgan narsani boshqaga aytib bera olasiz', minutes: 9,
      blocks: [{ title: '-더라고요', body: ['O‘zi bevosita ko‘rgan/his qilgan narsani hikoya qilish: 그 식당 정말 맛있더라고요 — U oshxona juda mazali ekan (borib ko‘rdim).', 'Faqat boshqa odam haqida yoki o‘z his-tuyg‘usi haqida: 부산은 바다가 정말 예쁘더라고요. 사람이 많더라고요.'] }],
      cards: [['사람이 많았어요?', 'Odam ko‘pmidi?'], ['더라고요', '…ekan (o‘zim ko‘rdim)'], ['맛있더라고요', 'mazali ekan'], ['그 식당 정말 맛있더라고요', 'U oshxona juda mazali ekan.'], ['바다', 'dengiz'], ['예쁘더라고요', 'chiroyli ekan'], ['부산은 바다가 정말 예쁘더라고요', 'Pusanda dengiz juda chiroyli ekan.'], ['많더라고요', 'ko‘p ekan'], ['주말이라서 사람이 많더라고요', 'Dam olish kuni bo‘lgani uchun odam ko‘p ekan.'], ['친절하더라고요', 'mehribon ekan'], ['새 팀장님이 친절하더라고요', 'Yangi bo‘lim boshlig‘i mehribon ekan.'], ['어땠어요?', 'Qanday bo‘ldi?']],
      sentences: [['그 식당 정말 맛있더라고요', ['그', '식당', '정말', '맛있더라고요'], 'U oshxona juda mazali ekan.'], ['새 팀장님이 친절하더라고요', ['새', '팀장님이', '친절하더라고요'], 'Yangi bo‘lim boshlig‘i mehribon ekan.']],
      dialog: [['A', '부산 여행 어땠어요?', 'Pusan sayohati qanday bo‘ldi?'], ['B', '부산은 바다가 정말 예쁘더라고요', 'Pusanda dengiz juda chiroyli ekan.'], ['A', '사람이 많았어요?', 'Odam ko‘pmidi?'], ['B', '네, 주말이라서 사람이 많더라고요', 'Ha, dam olish kuni bo‘lgani uchun odam ko‘p ekan.']],
      writing: [['Yozing: U oshxona juda mazali ekan.', ['그 식당 정말 맛있더라고요']], ['Yozing: Yangi bo‘lim boshlig‘i mehribon ekan.', ['새 팀장님이 친절하더라고요']]],
    }),
    mk({
      id: 'ko.u63l2', titleUz: '-던 — …ayotgan edi (tugallanmagan)', canDoUz: 'o‘tmishda boshlangan, tugallanmagan yoki odatiy harakatni ayta olasiz', minutes: 9,
      blocks: [{ title: '-던', body: ['Fe’l + 던 + ot = o‘tmishda boshlanib, tugallanmagan yoki takrorlangan: 어제 먹던 빵 — kecha yeb turgan (tugatmagan) non. 제가 쓰던 컴퓨터 — men ishlatib yurgan kompyuter.', '자주 가던 식당 — ilgari tez-tez boradigan oshxona.'] }],
      cards: [['같이 나갈까요?', 'Birga chiqamizmi?'], ['던', '…ayotgan edi, …ib yurgan'], ['어제 먹던 빵', 'kecha yeb turgan non'], ['어제 먹던 빵이 어디 있어요?', 'Kecha yeb turgan nonim qayerda?'], ['쓰던', 'ishlatib yurgan'], ['제가 쓰던 컴퓨터', 'men ishlatib yurgan kompyuter'], ['제가 쓰던 컴퓨터를 동생에게 줬어요', 'Ishlatib yurgan kompyuterimni ukamga berdim.'], ['자주 가던 식당', 'ilgari tez-tez boradigan oshxona'], ['자주 가던 식당이 없어졌어요', 'Ilgari tez-tez boradigan oshxonam yo‘qolib ketdi.'], ['없어졌어요', 'yo‘qolib ketdi'], ['하던 일', 'qilib turgan ish'], ['하던 일을 끝내고 갈게요', 'Qilib turgan ishimni tugatib boraman.']],
      sentences: [['어제 먹던 빵이 어디 있어요?', ['어제', '먹던', '빵이', '어디', '있어요?'], 'Kecha yeb turgan nonim qayerda?'], ['하던 일을 끝내고 갈게요', ['하던', '일을', '끝내고', '갈게요'], 'Qilib turgan ishimni tugatib boraman.']],
      dialog: [['A', '어제 먹던 빵이 어디 있어요?', 'Kecha yeb turgan nonim qayerda?'], ['B', '제가 먹었어요. 미안해요', 'Men yedim. Kechirasiz.'], ['A', '괜찮아요. 같이 나갈까요?', 'Hechqisi yo‘q. Birga chiqamizmi?'], ['B', '하던 일을 끝내고 갈게요', 'Qilib turgan ishimni tugatib boraman.']],
      writing: [['Yozing: Kecha yeb turgan nonim qayerda?', ['어제 먹던 빵이 어디 있어요']], ['Yozing: Qilib turgan ishimni tugatib boraman.', ['하던 일을 끝내고 갈게요']]],
    }),
    mk({
      id: 'ko.u63l3', titleUz: '-았/었던 — bir paytlar …gan', canDoUz: 'o‘tmishdagi tugagan tajribani eslay olasiz', minutes: 9,
      blocks: [{ title: '-았/었던', body: ['Tugallangan, hozir davom etmaydigan o‘tmish: 작년에 갔던 곳 — o‘tgan yili borgan joyim. 어렸을 때 살았던 동네 — bolaligimda yashagan mahalla.', '-던 dan farqi: -았/었던 harakat to‘liq tugaganini va endi yo‘qligini bildiradi.'] }],
      cards: [['다녀왔어요', 'borib keldim'], ['갔던', 'borgan (bir paytlar)'], ['작년에 갔던 곳', 'o‘tgan yili borgan joy'], ['작년에 갔던 곳에 다시 가고 싶어요', 'O‘tgan yili borgan joyimga yana borgim keladi.'], ['어렸을 때', 'bolaligimda'], ['살았던', 'yashagan (bir paytlar)'], ['어렸을 때 살았던 동네', 'bolaligimda yashagan mahalla'], ['어렸을 때 살았던 동네가 많이 변했어요', 'Bolaligimda yashagan mahalla ancha o‘zgaribdi.'], ['변했어요', 'o‘zgardi'], ['추억', 'xotira'], ['좋은 추억이에요', 'Yaxshi xotira.'], ['다시', 'yana, qaytadan']],
      sentences: [['작년에 갔던 곳에 다시 가고 싶어요', ['작년에', '갔던', '곳에', '다시', '가고', '싶어요'], 'O‘tgan yili borgan joyimga yana borgim keladi.'], ['어렸을 때 살았던 동네가 많이 변했어요', ['어렸을', '때', '살았던', '동네가', '많이', '변했어요'], 'Bolaligimda yashagan mahalla ancha o‘zgaribdi.']],
      dialog: [['A', '고향에 다녀왔어요?', 'Vataningizga borib keldingizmi?'], ['B', '네. 어렸을 때 살았던 동네가 많이 변했어요', 'Ha. Bolaligimda yashagan mahalla ancha o‘zgaribdi.'], ['A', '그래도 좋은 추억이에요', 'Baribir yaxshi xotira.'], ['B', '맞아요. 작년에 갔던 곳에 다시 가고 싶어요', 'To‘g‘ri. O‘tgan yili borgan joyimga yana borgim keladi.']],
      writing: [['Yozing: Yaxshi xotira.', ['좋은 추억이에요']], ['Yozing: Bolaligimda yashagan mahalla ancha o‘zgaribdi.', ['어렸을 때 살았던 동네가 많이 변했어요']]],
    }),
  ],
};
