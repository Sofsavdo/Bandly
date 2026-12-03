// 19-unit (A2): qobiliyat, tajriba, taxmin.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT19: LangModule = {
  id: 'ko.u19', titleUz: '30-unit: Qila olaman, qilib ko‘rganman', descUz: 'Qobiliyat, tajriba va taxmin — ish suhbati uchun asosiy qoliplar.',
  lessons: [
    mk({
      id: 'ko.u19l1', titleUz: 'Qila olaman: -(으)ㄹ 수 있어요', canDoUz: '“Haydayman, payvandlay olaman” kabi ko‘nikmalaringizni ayta olasiz', minutes: 10,
      blocks: [
        { title: '-(으)ㄹ 수 있어요 = “-a olaman”', body: ['Qobiliyat: 운전할 수 있어요 — “Haydashni bilaman”, 한국어를 할 수 있어요 — “Koreyscha gapira olaman”. Inkor: 할 수 없어요 — “qila olmayman”.', 'O‘zbekcha “-a olaman / -a olmayman” bilan mos. Qoida: negiz unli bilan tugasa -ㄹ 수, undosh bilan -을 수: 하 → 할 수, 먹 → 먹을 수.'] },
        { title: '못 bilan farqi', body: ['U9 da 못 가요 (“bora olmayman”) o‘rgangansiz. 갈 수 없어요 — xuddi shu ma’no, lekin rasmiyroq va ish suhbatida yaxshiroq eshitiladi.', 'Ish joyi uchun foydali ko‘nikmalar: 운전 (haydash), 용접 (payvandlash), 요리 (pishirish), 수영 (suzish). Hammasi + 해요: 용접해요.'] },
      ],
      cards: [['운전', 'haydash'], ['용접', 'payvandlash'], ['요리', 'pishirish'], ['수영', 'suzish'], ['운전해요', 'haydaydi'], ['한국어를 할 수 있어요', 'Koreyscha gapira olaman.'], ['운전할 수 있어요', 'Haydashni bilaman.'], ['용접할 수 있어요', 'Payvandlay olaman.'], ['수영할 수 없어요', 'Suzishni bilmayman.'], ['요리할 수 없어요', 'Ovqat pishira olmayman.']],
      sentences: [['운전할 수 있어요', ['운전할', '수', '있어요'], 'Haydashni bilaman.'], ['한국어를 할 수 있어요', ['한국어를', '할', '수', '있어요'], 'Koreyscha gapira olaman.'], ['수영할 수 없어요', ['수영할', '수', '없어요'], 'Suzishni bilmayman.']],
      dialog: [['A', '운전할 수 있어요?', 'Haydashni bilasizmi?'], ['B', '네, 할 수 있어요.', 'Ha, bilaman.'], ['A', '용접도 할 수 있어요?', 'Payvandlashni ham bilasizmi?'], ['B', '아니요, 할 수 없어요. 배우고 싶어요.', 'Yo‘q, bilmayman. O‘rganmoqchiman.']],
      writing: [['Yozing: Haydashni bilaman.', ['운전할 수 있어요'], '운전하 + ㄹ 수 있어요'], ['Yozing: Koreyscha gapira olaman.', ['한국어를 할 수 있어요'], '한국어 + 를 + 할 수 있어요'], ['Yozing: Payvandlay olmayman.', ['용접할 수 없어요'], '용접하 + ㄹ 수 없어요']],
    }),
    mk({
      id: 'ko.u19l2', titleUz: 'Sinab ko‘rish: -아/어 보다', canDoUz: '“Yeb ko‘rganman”, “bir bor kiyib ko‘ring” deb ayta olasiz', minutes: 9,
      blocks: [
        { title: '-아/어 봤어요 = “-ib ko‘rganman”', body: ['Tajriba: 김치를 먹어 봤어요 — “Kimchini yeb ko‘rganman”, 한국에 가 봤어요 — “Koreyaga borib ko‘rganman”. 보다 — “ko‘rmoq”, lekin bu yerda “sinab ko‘rmoq”.', 'O‘zbekcha “-ib ko‘rmoq” (“yeb ko‘rdim, borib ko‘rdim”) bilan aynan mos tushadi — bu eng yengil grammatikalardan.'] },
        { title: '-아/어 보세요 = “-ib ko‘ring”', body: ['Taklif: 한번 입어 보세요 — “Bir marta kiyib ko‘ring”, 먹어 보세요 — “Yeb ko‘ring”. Do‘konda va restoranda tez-tez eshitasiz.', 'O‘zingiz sinab ko‘rmoqchi bo‘lsangiz: 입어 볼게요 — “Kiyib ko‘raman” (-ㄹ게요 ni o‘rgangansiz).'] },
      ],
      cards: [['먹어 봤어요', 'yeb ko‘rganman'], ['가 봤어요', 'borib ko‘rganman'], ['해 봤어요', 'qilib ko‘rganman'], ['써 봤어요', 'ishlatib ko‘rganman'], ['먹어 보세요', 'yeb ko‘ring'], ['입어 보세요', 'kiyib ko‘ring'], ['한번 해 보세요', 'Bir marta qilib ko‘ring.'], ['한국에 가 봤어요', 'Koreyaga borganman.'], ['김치를 먹어 봤어요', 'Kimchini yeb ko‘rganman.'], ['입어 볼게요', 'Kiyib ko‘raman.']],
      sentences: [['김치를 먹어 봤어요', ['김치를', '먹어', '봤어요'], 'Kimchini yeb ko‘rganman.'], ['한번 입어 보세요', ['한번', '입어', '보세요'], 'Bir marta kiyib ko‘ring.'], ['한국에 가 봤어요', ['한국에', '가', '봤어요'], 'Koreyaga borib ko‘rganman.']],
      dialog: [['A', '김치를 먹어 봤어요?', 'Kimchini yeb ko‘rganmisiz?'], ['B', '네, 먹어 봤어요. 맛있어요.', 'Ha, yeb ko‘rganman. Mazali.'], ['A', '이 옷도 한번 입어 보세요.', 'Bu kiyimni ham bir kiyib ko‘ring.'], ['B', '네, 입어 볼게요.', 'Mayli, kiyib ko‘raman.']],
      writing: [['Yozing: Kimchini yeb ko‘rganman.', ['김치를 먹어 봤어요'], '김치 + 를 + 먹어 봤어요'], ['Yozing: Bir marta kiyib ko‘ring.', ['한번 입어 보세요', '입어 보세요'], '입어 + 보세요'], ['Yozing: Koreyaga borganman.', ['한국에 가 봤어요'], '한국 + 에 + 가 봤어요']],
    }),
    mk({
      id: 'ko.u19l3', titleUz: 'Taxmin: -(으)ㄹ 것 같아요', canDoUz: '“Yomg‘ir yog‘ar ekan”, “sovuq bo‘lsa kerak” deb taxmin qila olasiz', minutes: 9,
      blocks: [
        { title: '-(으)ㄹ 것 같아요 = “-sa kerak, -ar ekan”', body: ['Kelasi yoki ehtimol: 비가 올 것 같아요 — “Yomg‘ir yog‘adiganga o‘xshaydi”, 내일 추울 것 같아요 — “Ertaga sovuq bo‘lsa kerak”. 것 — “narsa”, 같아요 — “o‘xshaydi”: so‘zma-so‘z “… narsaga o‘xshaydi”.', 'Negiz unli bilan -ㄹ 것, undosh bilan -을 것: 오 → 올 것, 춥 → 추울 것, 맛있 → 맛있을 것.'] },
        { title: 'Muloyim fikr bildirish', body: ['Koreyslar qat’iy fikrni yumshatish uchun ham -것 같아요 ishlatadi: 괜찮을 것 같아요 — “Yaxshi bo‘lsa kerak”. Bu ish joyida o‘zingizni ehtiyotkor ko‘rsatishning odatiy usuli.', 'O‘zbekchada “bo‘lsa kerak, shekilli” ga mos keladi.'] },
      ],
      cards: [['것', 'narsa (taxmin so‘zida)'], ['같아요', 'o‘xshaydi'], ['비가 올 것 같아요', 'Yomg‘ir yog‘adiganga o‘xshaydi.'], ['내일 추울 것 같아요', 'Ertaga sovuq bo‘lsa kerak.'], ['맛있을 것 같아요', 'Mazali bo‘lsa kerak.'], ['늦을 것 같아요', 'Kechikadiganga o‘xshayman.'], ['괜찮을 것 같아요', 'Yaxshi bo‘lsa kerak.'], ['눈이 올 것 같아요', 'Qor yog‘adiganga o‘xshaydi.'], ['시간이 없을 것 같아요', 'Vaqt yetmasa kerak.'], ['시간', 'vaqt'], ['그러면', 'unda, u holda']],
      sentences: [['비가 올 것 같아요', ['비가', '올', '것', '같아요'], 'Yomg‘ir yog‘adiganga o‘xshaydi.'], ['내일 추울 것 같아요', ['내일', '추울', '것', '같아요'], 'Ertaga sovuq bo‘lsa kerak.'], ['맛있을 것 같아요', ['맛있을', '것', '같아요'], 'Mazali bo‘lsa kerak.']],
      dialog: [['A', '내일 날씨가 어때요?', 'Ertaga ob-havo qanday?'], ['B', '비가 올 것 같아요.', 'Yomg‘ir yog‘adiganga o‘xshaydi.'], ['A', '그러면 우산을 써야 해요.', 'Unda soyabon olishim kerak.'], ['B', '네, 추울 것 같아요. 옷도 입으세요.', 'Ha, sovuq bo‘lsa kerak. Kiyim ham kiying.']],
      writing: [['Yozing: Yomg‘ir yog‘adiganga o‘xshaydi.', ['비가 올 것 같아요'], '비 + 가 + 올 것 같아요'], ['Yozing: Ertaga sovuq bo‘lsa kerak.', ['내일 추울 것 같아요'], '내일 + 추울 것 같아요'], ['Yozing: Mazali bo‘lsa kerak.', ['맛있을 것 같아요'], '맛있 + 을 것 같아요']],
    }),
  ],
};
