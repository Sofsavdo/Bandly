import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT52: LangModule = {
  id: 'ko.u52', titleUz: '52-unit: Sabab: -기 때문에, 때문에', descUz: 'Rasmiy va aniq sabab: -기 때문에, ot + 때문에, -(으)니까 bilan farqi.',
  lessons: [
    mk({
      id: 'ko.u52l1', titleUz: 'Fe’l + -기 때문에', canDoUz: 'sababni rasmiyroq ayta olasiz: 비가 오기 때문에 못 가요', minutes: 8,
      blocks: [{ title: '-기 때문에', body: ['Fe’l/sifat negizi + -기 때문에 = “…gani uchun”. 비가 오기 때문에 못 가요 — Yomg‘ir yog‘ayotgani uchun bora olmayman.', 'O‘tgan zamon: -았/었기 때문에: 늦게 잤기 때문에 피곤해요. Buyruq va taklif bilan ishlatilmaydi (u yerda -(으)니까).'] }],
      cards: [['때문에', 'sababli, uchun'], ['비가 오기 때문에', 'yomg‘ir yog‘ayotgani uchun'], ['비가 오기 때문에 못 가요', 'Yomg‘ir yog‘ayotgani uchun bora olmayman.'], ['바쁘기 때문에', 'band bo‘lgani uchun'], ['일이 많기 때문에', 'ish ko‘p bo‘lgani uchun'], ['일이 많기 때문에 늦게 퇴근해요', 'Ish ko‘p bo‘lgani uchun ishdan kech chiqaman.'], ['늦게 잤기 때문에', 'kech uxlagani uchun'], ['늦게 잤기 때문에 피곤해요', 'Kech uxlaganim uchun charchadim.'], ['피곤해요', 'Charchadim.']],
      sentences: [['비가 오기 때문에 못 가요', ['비가', '오기', '때문에', '못', '가요'], 'Yomg‘ir yog‘ayotgani uchun bora olmayman.'], ['늦게 잤기 때문에 피곤해요', ['늦게', '잤기', '때문에', '피곤해요'], 'Kech uxlaganim uchun charchadim.']],
      dialog: [['A', '오늘 왜 피곤해요?', 'Bugun nega charchadingiz?'], ['B', '늦게 잤기 때문에 피곤해요', 'Kech uxlaganim uchun charchadim.'], ['A', '왜 늦게 잤어요?', 'Nega kech uxladingiz?'], ['B', '일이 많기 때문에 늦게 퇴근해요', 'Ish ko‘p bo‘lgani uchun ishdan kech chiqaman.']],
      writing: [['Yozing: Yomg‘ir yog‘ayotgani uchun bora olmayman.', ['비가 오기 때문에 못 가요']], ['Yozing: Charchadim.', ['피곤해요']]],
    }),
    mk({
      id: 'ko.u52l2', titleUz: 'Ot + 때문에', canDoUz: 'ot bilan sabab ayta olasiz: 눈 때문에 길이 막혀요', minutes: 8,
      blocks: [{ title: 'Ot + 때문에', body: ['Ot + 때문에 = “… tufayli”: 눈 때문에 — qor tufayli, 감기 때문에 — shamollash tufayli, 일 때문에 — ish tufayli.', '눈 때문에 길이 막혀요 — Qor tufayli yo‘l tirband. 저 때문에 늦었어요? — Men tufayli kechikdingizmi?'] }],
      cards: [['눈 때문에', 'qor tufayli'], ['길이 막혀요', 'Yo‘l tirband.'], ['눈 때문에 길이 막혀요', 'Qor tufayli yo‘l tirband.'], ['감기 때문에', 'shamollash tufayli'], ['감기 때문에 회사에 못 갔어요', 'Shamollash tufayli ishga bora olmadim.'], ['일 때문에', 'ish tufayli'], ['일 때문에 한국에 왔어요', 'Ish tufayli Koreyaga keldim.'], ['저 때문에', 'men tufayli'], ['저 때문에 늦었어요?', 'Men tufayli kechikdingizmi?']],
      sentences: [['눈 때문에 길이 막혀요', ['눈', '때문에', '길이', '막혀요'], 'Qor tufayli yo‘l tirband.'], ['일 때문에 한국에 왔어요', ['일', '때문에', '한국에', '왔어요'], 'Ish tufayli Koreyaga keldim.']],
      dialog: [['A', '어제 왜 회사에 안 왔어요?', 'Kecha nega ishga kelmadingiz?'], ['B', '감기 때문에 회사에 못 갔어요', 'Shamollash tufayli ishga bora olmadim.'], ['A', '오늘은 괜찮아요?', 'Bugun yaxshimisiz?'], ['B', '네, 괜찮아요. 그런데 눈 때문에 길이 막혀요', 'Ha, yaxshiman. Lekin qor tufayli yo‘l tirband.']],
      writing: [['Yozing: Qor tufayli yo‘l tirband.', ['눈 때문에 길이 막혀요']], ['Yozing: Ish tufayli Koreyaga keldim.', ['일 때문에 한국에 왔어요']]],
    }),
    mk({
      id: 'ko.u52l3', titleUz: '-기 때문에 yoki -(으)니까?', canDoUz: 'ikki sabab qolipini to‘g‘ri tanlay olasiz', minutes: 8,
      blocks: [{ title: 'Farqi', body: ['-기 때문에 — rasmiy, aniq sabab; buyruq/taklif bilan EMAS: 시간이 없기 때문에 택시를 탔어요.', '-(으)니까 — buyruq va taklif bilan ham bo‘ladi: 시간이 없으니까 택시를 탈까요? (Vaqt yo‘q, taksi olaylikmi?)'] }],
      cards: [['시간이 없기 때문에', 'vaqt yo‘qligi uchun'], ['택시를 탔어요', 'Taksiga chiqdim.'], ['시간이 없기 때문에 택시를 탔어요', 'Vaqt yo‘qligi uchun taksiga chiqdim.'], ['시간이 없으니까', 'vaqt yo‘q, shuning uchun'], ['택시를 탈까요?', 'Taksiga chiqaylikmi?'], ['시간이 없으니까 택시를 탈까요?', 'Vaqt yo‘q, taksiga chiqaylikmi?'], ['추우니까', 'sovuq, shuning uchun'], ['추우니까 옷을 많이 입으세요', 'Sovuq, ko‘p kiyim kiying.'], ['옷을 많이 입으세요', 'Ko‘p kiyim kiying.']],
      sentences: [['시간이 없기 때문에 택시를 탔어요', ['시간이', '없기', '때문에', '택시를', '탔어요'], 'Vaqt yo‘qligi uchun taksiga chiqdim.'], ['추우니까 옷을 많이 입으세요', ['추우니까', '옷을', '많이', '입으세요'], 'Sovuq, ko‘p kiyim kiying.']],
      dialog: [['A', '벌써 여덟 시예요', 'Allaqachon soat sakkiz.'], ['B', '시간이 없으니까 택시를 탈까요?', 'Vaqt yo‘q, taksiga chiqaylikmi?'], ['A', '좋아요. 그리고 추우니까 옷을 많이 입으세요', 'Yaxshi. Va sovuq, ko‘p kiyim kiying.'], ['B', '네, 알겠어요', 'Ha, tushundim.']],
      writing: [['Yozing: Vaqt yo‘qligi uchun taksiga chiqdim.', ['시간이 없기 때문에 택시를 탔어요']], ['Yozing: Ko‘p kiyim kiying.', ['옷을 많이 입으세요']]],
    }),
  ],
};
