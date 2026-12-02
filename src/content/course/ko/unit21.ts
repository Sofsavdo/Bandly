// 21-unit (B1): otni izohlovchi shakllar (-(으)ㄴ / -는 / -(으)ㄹ) — «katta xona», «ishlaydigan odam», «kecha yegan taom».
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT21: LangModule = {
  id: 'ko.u21', titleUz: '21-unit: Ot oldidagi shakllar', descUz: '“Katta xona”, “ishlaydigan odam”, “kecha yegan taom” — koreyscha gapning eng muhim qurilish bloki.',
  lessons: [
    mk({
      id: 'ko.u21l1', titleUz: 'Sifat + ot: katta xona', canDoUz: '“Katta xona”, “mazali taom” kabi sifat bilan ot birikmalarini tuza olasiz', minutes: 10,
      blocks: [
        { title: 'Koreyscha sifat ot oldida shaklini o‘zgartiradi', body: ['O‘zbekchada “katta xona” — sifat o‘zgarmaydi. Koreyscha esa sifat negiziga -(으)ㄴ qo‘shiladi: 크다 → 큰 방, 비싸다 → 비싼 옷. Tartib o‘zbekchadagidek: avval sifat, keyin ot.', 'Qoida: negiz unli bilan tugasa -ㄴ (크 → 큰, 싸 → 싼), undosh bilan tugasa -은 (좋 → 좋은, 작 → 작은, 많 → 많은).'] },
        { title: 'Istisnolar: -는 va ㅂ-o‘zgaruvchilar', body: ['있다 / 없다 bilan tugagan sifatlar -는 oladi: 맛있다 → 맛있는 음식, 재미있다 → 재미있는 영화. ㅂ-o‘zgaruvchi sifatlar -운 bo‘ladi: 무겁다 → 무거운 가방, 춥다 → 추운 날씨, 덥다 → 더운 날씨.', '-하다 sifatlari: 깨끗하다 → 깨끗한 방, 따뜻하다 → 따뜻한 물. Shuni yodlab oling — bular ko‘p uchraydi.'] },
      ],
      cards: [['큰 방', 'katta xona'], ['작은 방', 'kichik xona'], ['좋은 사람', 'yaxshi odam'], ['비싼 옷', 'qimmat kiyim'], ['싼 옷', 'arzon kiyim'], ['깨끗한 방', 'toza xona'], ['따뜻한 물', 'iliq suv'], ['맛있는 음식', 'mazali taom'], ['무거운 가방', 'og‘ir sumka'], ['추운 날씨', 'sovuq ob-havo'], ['많은 사람', 'ko‘p odam'], ['어떤', 'qanday (qaysi xil)']],
      sentences: [['큰 방이 있어요', ['큰', '방이', '있어요'], 'Katta xona bor.'], ['맛있는 음식을 먹어요', ['맛있는', '음식을', '먹어요'], 'Mazali taom yeyman.'], ['싼 옷을 사요', ['싼', '옷을', '사요'], 'Arzon kiyim sotib olaman.']],
      dialog: [['A', '어떤 방이 좋아요?', 'Qanday xona yoqadi?'], ['B', '깨끗한 방이 좋아요.', 'Toza xona yoqadi.'], ['A', '큰 방도 좋아요?', 'Katta xona ham yoqadimi?'], ['B', '네, 큰 방이 좋아요.', 'Ha, katta xona yoqadi.']],
      writing: [['Yozing: katta xona.', ['큰 방'], '크 + ㄴ → 큰'], ['Yozing: mazali taom.', ['맛있는 음식'], '맛있 + 는'], ['Yozing: toza xona.', ['깨끗한 방'], '깨끗하 + ㄴ → 깨끗한']],
    }),
    mk({
      id: 'ko.u21l2', titleUz: 'Fe’l + ot: ishlaydigan odam', canDoUz: '“Ishlaydigan odam”, “yashaydigan joy”, “yoqtirgan taomim” kabi birikmalarni aytasiz', minutes: 10,
      blocks: [
        { title: 'Hozirgi zamon: -는', body: ['O‘zbekchada “-adigan, -ayotgan”: “ishlaydigan odam”, “o‘qiydigan talaba”. Koreyscha fe’l negiziga oddiygina -는 qo‘shiladi: 일하다 → 일하는 사람, 먹다 → 먹는 음식, 가다 → 가는 길.', 'Qoida har fe’lga bir xil, undosh yoki unli farqi yo‘q. Faqat ㄹ bilan tugaydigan fe’lda ㄹ tushadi: 살다 → 사는 곳 (yashaydigan joy).'] },
        { title: 'Foydali qolip: “… bo‘lgan …”', body: ['제가 좋아하는 음식 — “men yoqtiradigan taom” (좋아하다 — yoqtirmoq). Bu qolip bilan har qanday izohni otga bog‘lash mumkin: 제가 사는 곳, 제가 일하는 회사.', 'Savol: 사는 곳이 어디예요? — “Yashaydigan joyingiz qayerda?” (곳 — joy).'] },
      ],
      cards: [['일하는 사람', 'ishlaydigan odam'], ['먹는 음식', 'yeyiladigan taom'], ['가는 길', 'boriladigan yo‘l'], ['공부하는 학생', 'o‘qiyotgan talaba'], ['사는 곳', 'yashaydigan joy'], ['좋아하는 음식', 'yoqtirgan taom'], ['듣는 음악', 'tinglanadigan musiqa'], ['음악', 'musiqa'], ['곳', 'joy'], ['서울', 'Seul']],
      sentences: [['일하는 사람은 알리예요', ['일하는', '사람은', '알리예요'], 'Ishlayotgan odam — Ali.'], ['제가 좋아하는 음식은 김치예요', ['제가', '좋아하는', '음식은', '김치예요'], 'Men yoqtiradigan taom — kimchi.'], ['사는 곳이 어디예요', ['사는', '곳이', '어디', '예요'], 'Yashaydigan joyingiz qayerda?']],
      dialog: [['A', '사는 곳이 어디예요?', 'Yashaydigan joyingiz qayerda?'], ['B', '서울에 살아요.', 'Seulda yashayman.'], ['A', '좋아하는 음식이 뭐예요?', 'Yoqtirgan taomingiz nima?'], ['B', '김치를 좋아해요.', 'Kimchini yoqtiraman.']],
      writing: [['Yozing: ishlaydigan odam.', ['일하는 사람'], '일하 + 는'], ['Yozing: yashaydigan joy.', ['사는 곳'], '살 → 사 + 는'], ['Yozing: yoqtirgan taom.', ['좋아하는 음식'], '좋아하 + 는']],
    }),
    mk({
      id: 'ko.u21l3', titleUz: 'O‘tgan va kelasi: yegan, qiladigan', canDoUz: '“Kecha ko‘rgan filmim”, “ertaga qiladigan ish” deb ayta olasiz', minutes: 10,
      blocks: [
        { title: 'O‘tgan zamon: -(으)ㄴ', body: ['Bajarilgan harakat: 어제 먹은 음식 — “kecha yegan taomim”, 어제 본 영화 — “kecha ko‘rgan filmim”. Negiz unli bilan tugasa -ㄴ (보 → 본, 만나 → 만난), undosh bilan -은 (먹 → 먹은, 읽 → 읽은).', 'Siz 일한 적이 있어요 (“ishlagan edim”) iborasida shu shaklni ko‘rgansiz — u ham aynan shu.'] },
        { title: 'Kelasi zamon: -(으)ㄹ', body: ['Hali bo‘lmagan harakat: 내일 할 일 — “ertaga qiladigan ish”, 갈 곳 — “boradigan joy”, 먹을 음식 — “yeyiladigan taom”. Negiz unli bilan -ㄹ (하 → 할), undosh bilan -을 (먹 → 먹을).', 'Uch zamonni qiyoslang: 먹는 (yeyotgan), 먹은 (yegan), 먹을 (yeydigan). Faqat oxirgi qo‘shimcha o‘zgaradi — qolgani bir xil.'] },
      ],
      cards: [['먹은 음식', 'yegan taomim'], ['만난 사람', 'uchrashgan odam'], ['본 영화', 'ko‘rgan film'], ['읽은 책', 'o‘qigan kitob'], ['할 일', 'qiladigan ish'], ['갈 곳', 'boradigan joy'], ['먹을 음식', 'yeyiladigan taom'], ['많아요', 'ko‘p'], ['어땠어요?', 'Qanday edi?'], ['어제 본 영화', 'kecha ko‘rgan film']],
      sentences: [['어제 먹은 음식이 맛있었어요', ['어제', '먹은', '음식이', '맛있었어요'], 'Kecha yegan taomim mazali edi.'], ['내일 할 일이 많아요', ['내일', '할', '일이', '많아요'], 'Ertaga qiladigan ishim ko‘p.'], ['어제 본 영화가 재미있었어요', ['어제', '본', '영화가', '재미있었어요'], 'Kecha ko‘rgan filmim qiziq edi.']],
      dialog: [['A', '내일 할 일이 많아요?', 'Ertaga qiladigan ishingiz ko‘pmi?'], ['B', '네, 많아요.', 'Ha, ko‘p.'], ['A', '어제 본 영화는 어땠어요?', 'Kecha ko‘rgan filmingiz qanday edi?'], ['B', '재미있었어요.', 'Qiziq edi.']],
      writing: [['Yozing: kecha ko‘rgan film.', ['어제 본 영화'], '보 + ㄴ → 본'], ['Yozing: ertaga qiladigan ish.', ['내일 할 일'], '하 + ㄹ → 할'], ['Yozing: yegan taomim.', ['먹은 음식'], '먹 + 은']],
    }),
  ],
};
