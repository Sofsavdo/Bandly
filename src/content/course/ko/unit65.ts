import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT65: LangModule = {
  id: 'ko.u65', titleUz: '65-unit: Salbiy natija sababi: -느라고, -는 바람에, -더니', descUz: 'Bir ish tufayli boshqasi bo‘lmagani, kutilmagan sabab va kuzatuvdan keyingi natija.',
  lessons: [
    mk({
      id: 'ko.u65l1', titleUz: '-느라고 — …ish bilan band bo‘lib', canDoUz: 'nima bilan band bo‘lganingiz uchun ish qilolmaganingizni ayta olasiz', minutes: 9,
      blocks: [{ title: '-느라고', body: ['Fe’l + 느라고 = “…ish bilan band bo‘lib (…a olmadim)”: 일하느라고 전화를 못 받았어요 — Ish bilan band bo‘lib qo‘ng‘iroqni ololmadim.', 'Ikkala gapning egasi bir xil, natija odatda salbiy: 숙제하느라고 잠을 못 잤어요.'] }],
      cards: [['느라고', '…ish bilan band bo‘lib'], ['일하느라고', 'ishlash bilan band bo‘lib'], ['전화를 못 받았어요', 'qo‘ng‘iroqni ololmadim'], ['일하느라고 전화를 못 받았어요', 'Ish bilan band bo‘lib qo‘ng‘iroqni ololmadim.'], ['숙제하느라고', 'uy vazifasi bilan band bo‘lib'], ['숙제하느라고 잠을 못 잤어요', 'Uy vazifasi bilan band bo‘lib uxlay olmadim.'], ['준비하느라고', 'tayyorlanish bilan band bo‘lib'], ['이사 준비하느라고 바빴어요', 'Ko‘chishga tayyorlanish bilan band edim.'], ['왜 전화를 안 받았어요?', 'Nega qo‘ng‘iroqqa javob bermadingiz?'], ['요즘 왜 안 보여요?', 'Hozir nega ko‘rinmayapsiz?']],
      sentences: [['일하느라고 전화를 못 받았어요', ['일하느라고', '전화를', '못', '받았어요'], 'Ish bilan band bo‘lib qo‘ng‘iroqni ololmadim.'], ['숙제하느라고 잠을 못 잤어요', ['숙제하느라고', '잠을', '못', '잤어요'], 'Uy vazifasi bilan band bo‘lib uxlay olmadim.']],
      dialog: [['A', '왜 전화를 안 받았어요?', 'Nega qo‘ng‘iroqqa javob bermadingiz?'], ['B', '일하느라고 전화를 못 받았어요', 'Ish bilan band bo‘lib qo‘ng‘iroqni ololmadim.'], ['A', '요즘 왜 안 보여요?', 'Hozir nega ko‘rinmayapsiz?'], ['B', '이사 준비하느라고 바빴어요', 'Ko‘chishga tayyorlanish bilan band edim.']],
      writing: [['Yozing: Ish bilan band bo‘lib qo‘ng‘iroqni ololmadim.', ['일하느라고 전화를 못 받았어요']], ['Yozing: Ko‘chishga tayyorlanish bilan band edim.', ['이사 준비하느라고 바빴어요']]],
    }),
    mk({
      id: 'ko.u65l2', titleUz: '-는 바람에 — kutilmaganda …gani uchun', canDoUz: 'kutilmagan sabab tufayli yuz bergan muammoni ayta olasiz', minutes: 9,
      blocks: [{ title: '-는 바람에', body: ['Kutilmagan sabab + salbiy natija (o‘tgan zamonda): 늦잠을 자는 바람에 지각했어요 — Uxlab qolganim uchun kechikdim.', '버스가 고장 나는 바람에 늦었어요 — Avtobus buzilib qolgani uchun kechikdim.'] }],
      cards: [['바람에', 'kutilmaganda …gani uchun'], ['늦잠을 자다', 'uxlab qolmoq'], ['지각했어요', 'kechikdim (ishga)'], ['늦잠을 자는 바람에 지각했어요', 'Uxlab qolganim uchun ishga kechikdim.'], ['고장 나는 바람에', 'buzilib qolgani uchun'], ['버스가 고장 나는 바람에 늦었어요', 'Avtobus buzilib qolgani uchun kechikdim.'], ['갑자기', 'birdaniga'], ['갑자기 비가 오는 바람에 옷이 다 젖었어요', 'Birdaniga yomg‘ir yog‘ib, kiyimim butunlay ho‘l bo‘ldi.'], ['젖었어요', 'ho‘l bo‘ldi'], ['왜 늦었어요?', 'Nega kechikdingiz?'], ['다음부터 조심하세요', 'Keyingi safar ehtiyot bo‘ling.']],
      sentences: [['늦잠을 자는 바람에 지각했어요', ['늦잠을', '자는', '바람에', '지각했어요'], 'Uxlab qolganim uchun ishga kechikdim.'], ['버스가 고장 나는 바람에 늦었어요', ['버스가', '고장', '나는', '바람에', '늦었어요'], 'Avtobus buzilib qolgani uchun kechikdim.']],
      dialog: [['A', '왜 늦었어요?', 'Nega kechikdingiz?'], ['B', '버스가 고장 나는 바람에 늦었어요', 'Avtobus buzilib qolgani uchun kechikdim.'], ['A', '어제도 늦었잖아요', 'Kecha ham kechikdingiz-ku.'], ['B', '죄송해요. 어제는 늦잠을 자는 바람에 지각했어요', 'Kechirasiz. Kecha uxlab qolganim uchun kechikdim.']],
      writing: [['Yozing: Uxlab qolganim uchun ishga kechikdim.', ['늦잠을 자는 바람에 지각했어요']], ['Yozing: Avtobus buzilib qolgani uchun kechikdim.', ['버스가 고장 나는 바람에 늦었어요']]],
    }),
    mk({
      id: 'ko.u65l3', titleUz: '-았/었더니 — …gan edim, natijada', canDoUz: 'o‘z harakatingiz va undan keyingi natijani ayta olasiz', minutes: 9,
      blocks: [{ title: '-았/었더니 va -더니', body: ['-았/었더니 (1-shaxs): harakat → natija: 열심히 공부했더니 시험에 합격했어요 — Qattiq o‘qigan edim, imtihondan o‘tdim.', '-더니 (boshqa odam, kuzatuv): 아침에는 맑더니 오후에 비가 와요 — Ertalab ochiq edi, tushdan keyin yomg‘ir yog‘yapti.'] }],
      cards: [['이상해요', 'g‘alati'], ['더니', '…gan edi, natijada'], ['공부했더니', 'o‘qigan edim'], ['열심히 공부했더니 시험에 합격했어요', 'Qattiq o‘qigan edim, imtihondan o‘tdim.'], ['약을 먹었더니', 'dori ichgan edim'], ['약을 먹었더니 좀 나아졌어요', 'Dori ichgan edim, biroz yaxshilandim.'], ['나아졌어요', 'yaxshilandi (sog‘liq)'], ['맑더니', 'ochiq edi, keyin'], ['아침에는 맑더니 오후에 비가 와요', 'Ertalab ochiq edi, tushdan keyin yomg‘ir yog‘yapti.'], ['운동을 했더니', 'sport qilgan edim'], ['매일 운동을 했더니 살이 빠졌어요', 'Har kuni sport qilgan edim, ozdim.'], ['살이 빠졌어요', 'ozdim']],
      sentences: [['열심히 공부했더니 시험에 합격했어요', ['열심히', '공부했더니', '시험에', '합격했어요'], 'Qattiq o‘qigan edim, imtihondan o‘tdim.'], ['약을 먹었더니 좀 나아졌어요', ['약을', '먹었더니', '좀', '나아졌어요'], 'Dori ichgan edim, biroz yaxshilandim.']],
      dialog: [['A', '감기는 어때요?', 'Shamollash qanday?'], ['B', '약을 먹었더니 좀 나아졌어요', 'Dori ichgan edim, biroz yaxshilandim.'], ['A', '날씨가 이상해요', 'Havo g‘alati.'], ['B', '네, 아침에는 맑더니 오후에 비가 와요', 'Ha, ertalab ochiq edi, tushdan keyin yomg‘ir yog‘yapti.']],
      writing: [['Yozing: Qattiq o‘qigan edim, imtihondan o‘tdim.', ['열심히 공부했더니 시험에 합격했어요']], ['Yozing: Dori ichgan edim, biroz yaxshilandim.', ['약을 먹었더니 좀 나아졌어요']]],
    }),
  ],
};
