// Suhbat tuslari: -네요 (taassurot), -죠 (tasdiq), -거든요 (izoh).
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT33: LangModule = {
  id: 'ko.u33', titleUz: '34-unit: Suhbat tuslari: -네요, -죠, -거든요', descUz: 'Tabiiy gapirish: “Voy, …ekan!”, “…-ku, to‘g‘rimi?”, “…chunki…” — koreyslar nutqidagi eng ko‘p ishlatiladigan oxirlar.',
  lessons: [
    mk({
      id: 'ko.u33l1', titleUz: '-네요: “Voy, …ekan!”', canDoUz: 'ko‘rgan yoki bilib qolgan narsangizga munosabat bildira olasiz: 비가 오네요, 예쁘네요', minutes: 8,
      blocks: [
        { title: 'Fe’l/sifat + -네요', body: ['-네요 — hozir ko‘rgan yoki bilib olgan narsaga taajjub yoki oddiy munosabat: 비가 오네요 («Voy, yomg‘ir yog‘ayotgan ekan»), 예쁘네요 («Qanday chiroyli ekan»), 한국어를 잘하시네요 («Koreyschani yaxshi bilar ekansiz»).', 'Negizga to‘g‘ridan-to‘g‘ri qo‘shiladi: 오 + 네요, 예쁘 + 네요, 맛있 + 네요. Maqtashda juda foydali: 요리를 잘하네요! (Yaxshi pishirarkansiz!)'],
          table: [{ a: '비가 오네요', b: 'yomg‘ir yog‘ayapti-ku!' }, { a: '예쁘네요', b: 'qanday chiroyli!' }, { a: '맛있네요', b: 'mazali ekan!' }] },
      ],
      cards: [['벌써', 'allaqachon'], ['비가 오네요', 'Yomg‘ir yog‘ayapti-ku!'], ['예쁘네요', 'Qanday chiroyli!'], ['맛있네요', 'Mazali ekan!'], ['한국어를 잘하시네요', 'Koreyschani yaxshi bilar ekansiz.'], ['벌써 열 시네요', 'Allaqachon soat o‘n bo‘libdi-ku.'], ['날씨가 좋네요', 'Havo yaxshi ekan.']],
      sentences: [['비가 오네요', ['비가', '오네요'], 'Yomg‘ir yog‘ayapti-ku!'], ['한국어를 잘하시네요', ['한국어를', '잘하시네요'], 'Koreyschani yaxshi bilar ekansiz.']],
      dialog: [['A', '밖에 비가 오네요.', 'Tashqarida yomg‘ir yog‘ayapti-ku.'], ['B', '그래요? 우산이 없어요.', 'Shundaymi? Soyabonim yo‘q.'], ['A', '제 우산 쓰세요. 한국어를 잘하시네요!', 'Mening soyabonimni oling. Koreyschani yaxshi bilar ekansiz!'], ['B', '감사합니다.', 'Rahmat.']],
      writing: [['Yozing: Yomg‘ir yog‘ayapti-ku!', ['비가 오네요'], '오 + 네요'], ['Yozing: Qanday chiroyli!', ['예쁘네요'], '예쁘 + 네요'], ['Yozing: Mazali ekan!', ['맛있네요'], '맛있 + 네요']],
    }),
    mk({
      id: 'ko.u33l2', titleUz: '-죠: “…-ku, to‘g‘rimi?”', canDoUz: 'tasdiq so‘ray olasiz va bilgan narsangizni eslatasiz: 맞죠? 그렇죠?', minutes: 8,
      blocks: [
        { title: '-죠 (= -지요)', body: ['-죠 — suhbatdoshning ham biladigan narsasini tasdiqlash: «…, to‘g‘rimi?» yoki «albatta…». 맞죠? — to‘g‘rimi? 그렇죠? — shundaymi? 한국 사람이시죠? — Siz koreyssiz-a? Ohang ko‘tarilsa — so‘rov, tushsa — tasdiq.', 'Negizga qo‘shiladi: 가 + 죠 → 가죠, 먹 + 죠 → 먹죠. «네, 맞아요» deb javob beriladi. Qisqa va do‘stona.'],
          table: [{ a: '맞죠?', b: 'to‘g‘rimi?' }, { a: '그렇죠?', b: 'shundaymi?' }, { a: '가죠?', b: 'boramiz-a?' }] },
      ],
      cards: [['산책', 'sayr'], ['맞죠?', 'To‘g‘rimi?'], ['그렇죠?', 'Shundaymi?'], ['네, 맞아요', 'Ha, to‘g‘ri.'], ['오늘 날씨가 좋죠?', 'Bugun havo yaxshi, shunday emasmi?'], ['한국어가 어렵죠?', 'Koreyscha qiyin, shundaymi?'], ['같이 가죠', 'Birga boraylik.']],
      sentences: [['오늘 날씨가 좋죠', ['오늘', '날씨가', '좋죠'], 'Bugun havo yaxshi, shunday emasmi?'], ['한국어가 어렵죠', ['한국어가', '어렵죠'], 'Koreyscha qiyin, shundaymi?']],
      dialog: [['A', '한국어가 어렵죠?', 'Koreyscha qiyin, shundaymi?'], ['B', '네, 맞아요. 조금 어려워요.', 'Ha, to‘g‘ri. Biroz qiyin.'], ['A', '오늘 날씨가 좋죠?', 'Bugun havo yaxshi, shunday emasmi?'], ['B', '그렇죠. 같이 산책해요.', 'Shunday. Birga sayr qilaylik.']],
      writing: [['Yozing: To‘g‘rimi?', ['맞죠'], '맞 + 죠'], ['Yozing: Koreyscha qiyin, shundaymi?', ['한국어가 어렵죠'], '어렵 + 죠'], ['Yozing: Ha, to‘g‘ri.', ['네 맞아요'], '맞 + 아요']],
    }),
    mk({
      id: 'ko.u33l3', titleUz: '-거든요: sababni tushuntirish', canDoUz: 'sababni tushuntira olasiz: 늦었어요. 길이 막혔거든요', minutes: 9,
      blocks: [
        { title: '-거든요 = «chunki…» (suhbatda)', body: ['-거든요 — asosiy gapdan keyin sabab yoki izoh qo‘shish: 늦었어요. 길이 막혔거든요. (Kech qoldim. Chunki yo‘l tiqilib qolgan edi.) Bu -(으)니까 ga o‘xshaydi, lekin suhbatda tabiiyroq va izoh sifatida alohida aytiladi.', 'Odatda o‘tgan zamonda: 막혔거든요 (tiqilgan edi), 바빴거든요 (band edim), 아팠거든요 (kasal edim). Hozirgi zamonda ham bo‘ladi: 바쁘거든요 (bandman, shuning uchun).'],
          table: [{ a: '막혔거든요', b: 'chunki tiqilgan edi' }, { a: '바빴거든요', b: 'chunki band edim' }, { a: '아팠거든요', b: 'chunki kasal edim' }] },
      ],
      cards: [['길', 'yo‘l, ko‘cha'], ['막혔거든요', 'Chunki tiqilgan edi.'], ['바빴거든요', 'Chunki band edim.'], ['아팠거든요', 'Chunki kasal edim.'], ['길이 막혔어요', 'Yo‘l tiqilib qoldi.'], ['늦었어요. 길이 막혔거든요', 'Kech qoldim. Yo‘l tiqilgan edi.'], ['못 갔어요. 아팠거든요', 'Bora olmadim. Kasal edim.']],
      sentences: [['늦었어요 길이 막혔거든요', ['늦었어요', '길이', '막혔거든요'], 'Kech qoldim. Yo‘l tiqilgan edi.'], ['못 갔어요 아팠거든요', ['못', '갔어요', '아팠거든요'], 'Bora olmadim. Kasal edim.']],
      dialog: [['A', '왜 늦었어요?', 'Nega kech qoldingiz?'], ['B', '죄송해요. 길이 막혔거든요.', 'Kechirasiz. Yo‘l tiqilgan edi.'], ['A', '어제는 왜 안 왔어요?', 'Kecha nega kelmadingiz?'], ['B', '아팠거든요.', 'Kasal edim.']],
      writing: [['Yozing: Kech qoldim. Yo‘l tiqilgan edi.', ['늦었어요 길이 막혔거든요', '늦었어요. 길이 막혔거든요'], '막히 + 었 + 거든요'], ['Yozing: Chunki band edim.', ['바빴거든요'], '바쁘 + 았 + 거든요'], ['Yozing: Chunki kasal edim.', ['아팠거든요'], '아프 + 았 + 거든요']],
    }),
  ],
};
