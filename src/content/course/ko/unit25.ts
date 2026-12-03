// 25-unit (B1): ish muhiti odobi — hurmat darajalari, kundalik odob iboralari, xabar va uzr.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT25: LangModule = {
  id: 'ko.u25', titleUz: '36-unit: Odob va muloqot madaniyati', descUz: 'Hurmat darajalari, ish joyidagi odatiy iboralar, uzr va xabar yozish.',
  lessons: [
    mk({
      id: 'ko.u25l1', titleUz: 'Hurmat darajalari', canDoUz: 'Kimga qanday shaklda murojaat qilishni bilib, 씨 va 님 ni to‘g‘ri ishlata olasiz', minutes: 9,
      blocks: [
        { title: 'Uch daraja', body: ['Koreyscha gap uch xil “ohangda” bo‘ladi: rasmiy (-ㅂ니다), muloyim (-요), norasmiy (반말: 먹었어?). Siz hozirgacha deyarli faqat birinchi ikkitasini o‘rgandingiz — chet ellik uchun xavfsiz yo‘l ham shu.', '반말 (norasmiy) faqat yaqin do‘st va yoshi kichik odamga, ikkala tomon rozi bo‘lgandan keyin. Notanish yoki katta odamga ishlatsangiz, qo‘pol eshitiladi.'] },
        { title: 'Ismga murojaat', body: ['O‘zbekchada “Ali aka”, “Ali ustoz”, koreyscha — ism + 씨 (teng yoshli yoki notanish): 알리 씨. Lavozim bilan: 사장님 (boshliq), 선배님 (katta hamkasb, “ustoz”).', 'Ism bilan to‘g‘ridan-to‘g‘ri (“알리!”) faqat yaqinlar orasida va katta odam kichikka. Siz uchun qoida: shubha bo‘lsa — 씨 yoki 님 + -요.'] },
      ],
      cards: [['존댓말', 'hurmat shakli'], ['반말', 'norasmiy shakl'], ['씨', 'janob/xonim (ismdan keyin)'], ['알리 씨', 'Ali janob'], ['선배', 'katta hamkasb, yuqori kursdagi'], ['후배', 'kichik hamkasb'], ['고마워', 'rahmat (norasmiy)'], ['미안해', 'kechir (norasmiy)'], ['괜찮아', 'hechqisi yo‘q (norasmiy)'], ['알았어', 'tushundim (norasmiy)']],
      sentences: [['알리 씨는 학생이에요', ['알리', '씨는', '학생이에요'], 'Ali janob talaba.'], ['선배님 감사합니다', ['선배님', '감사합니다'], 'Hurmatli hamkasb, rahmat.'], ['알리 씨 안녕하세요', ['알리', '씨', '안녕하세요'], 'Ali janob, salom.']],
      dialog: [['A', '알리 씨, 안녕하세요?', 'Ali janob, salom!'], ['B', '안녕하세요, 선배님.', 'Salom, hurmatli hamkasb.'], ['A', '밥 먹었어요?', 'Ovqat yedingizmi?'], ['B', '네, 먹었어요.', 'Ha, yedim.']],
      writing: [['Yozing: Ali janob, salom.', ['알리 씨 안녕하세요'], '알리 + 씨 + 안녕하세요'], ['Yozing: norasmiy shakl.', '반말'], ['Yozing: Hurmatli hamkasb, rahmat.', ['선배님 감사합니다'], '선배님 + 감사합니다']],
    }),
    mk({
      id: 'ko.u25l2', titleUz: 'Ish joyidagi odat iboralari', canDoUz: '“Rahmat, charchamang”, “yegan ovqat uchun rahmat” kabi odat iboralarini o‘z o‘rnida ayta olasiz', minutes: 10,
      blocks: [
        { title: 'Koreys ish madaniyatining iboralari', body: ['수고하셨습니다 — “Mehnatingiz uchun rahmat” (ish tugagach, hamkasbga). 고생하셨습니다 — “Qiyin ishni bajardingiz” (og‘ir ish tugagach). 먼저 퇴근하겠습니다 — “Birinchi ketaman” (boshqalardan oldin ishdan chiqayotganda).', 'Bu iboralar “kerak bo‘lganda aytiladigan” emas, odat: aytmasangiz — beadablik. Ketayotganda 먼저 퇴근하겠습니다 deb, hamkasbdan 수고하셨습니다 eshitasiz.'] },
        { title: 'Ovqat va uchrashuv', body: ['잘 먹겠습니다 — ovqatlanishdan oldin (“yaxshi yeyman”), 잘 먹었습니다 — ovqatdan keyin (“yaxshi yedim, rahmat”). Taklif qilgan odamga shuni aytish — minnatdorchilik.', '처음 뵙겠습니다 — “Birinchi marta ko‘rishyapman” (rasmiy tanishuv), 오랜만입니다 — “Ancha bo‘ldi ko‘rishmaganimizga”, 축하합니다 — “Tabriklayman”.'] },
      ],
      cards: [['수고하셨습니다', 'Mehnatingiz uchun rahmat.'], ['고생하셨습니다', 'Ko‘p qiynaldingiz, rahmat.'], ['먼저 퇴근하겠습니다', 'Oldinroq ketaman.'], ['잘 먹겠습니다', 'Yaxshi yeyman (ovqat oldidan).'], ['잘 먹었습니다', 'Yaxshi yedim (ovqatdan keyin).'], ['처음 뵙겠습니다', 'Tanishganimdan xursandman (rasmiy).'], ['오랜만입니다', 'Ancha vaqt bo‘ldi.'], ['축하합니다', 'Tabriklayman.'], ['내일 뵙겠습니다', 'Ertaga ko‘rishamiz.'], ['오늘도 수고하셨습니다', 'Bugun ham mehnatingiz uchun rahmat.']],
      sentences: [['잘 먹겠습니다', ['잘', '먹겠습니다'], 'Yaxshi yeyman.'], ['먼저 퇴근하겠습니다', ['먼저', '퇴근하겠습니다'], 'Oldinroq ketaman.'], ['오늘도 수고하셨습니다', ['오늘도', '수고하셨습니다'], 'Bugun ham mehnatingiz uchun rahmat.']],
      dialog: [['A', '먼저 퇴근하겠습니다.', 'Oldinroq ketaman.'], ['B', '네, 수고하셨습니다.', 'Mayli, mehnatingiz uchun rahmat.'], ['A', '내일 뵙겠습니다.', 'Ertaga ko‘rishamiz.'], ['B', '안녕히 가세요.', 'Xayr.']],
      writing: [['Yozing: Oldinroq ketaman.', ['먼저 퇴근하겠습니다'], '먼저 + 퇴근하겠습니다'], ['Yozing: Yaxshi yeyman.', ['잘 먹겠습니다'], '잘 + 먹겠습니다'], ['Yozing: Mehnatingiz uchun rahmat.', ['수고하셨습니다'], '수고 + 하셨습니다']],
    }),
    mk({
      id: 'ko.u25l3', titleUz: 'Uzr, xabar va tasdiq', canDoUz: 'Kech qolganingiz uchun uzr so‘rab, xabarni tasdiqlay olasiz', minutes: 10,
      blocks: [
        { title: 'Uzr so‘rash: -아서/어서 + 죄송합니다', body: ['“…-gani uchun kechirasiz”: 늦어서 죄송합니다 — “Kech qolganim uchun kechirasiz”, 못 가서 죄송합니다 — “Bora olmaganim uchun kechirasiz”. 아서/어서 — sababni bildiradi (9-unit), 죄송합니다 — rasmiy uzr.', 'Sabab bilan uzr aytilganda yumshoq va ishonchli eshitiladi. Faqat “죄송합니다” deyish quruq bo‘ladi.'] },
        { title: 'Xabar va tasdiq', body: ['연락 (aloqa), 답장 (javob xati), 확인 (tekshirish, tasdiq). 연락해 주세요 — “Aloqaga chiqing”, 연락드리겠습니다 — “Aloqaga chiqaman” (boshliq yoki mijozga), 확인했습니다 — “Tekshirdim / tushundim” (xabarga javob), 확인해 보겠습니다 — “Tekshirib ko‘raman”.', 'Ish chatida (KakaoTalk) “확인했습니다” — xabarni ko‘rganingizni bildiruvchi odatiy javob.'] },
      ],
      cards: [['연락', 'aloqa'], ['답장', 'javob xati'], ['확인', 'tekshirish, tasdiq'], ['늦어서 죄송합니다', 'Kech qolganim uchun kechirasiz.'], ['못 가서 죄송합니다', 'Bora olmaganim uchun kechirasiz.'], ['연락해 주세요', 'Aloqaga chiqing.'], ['연락드리겠습니다', 'Aloqaga chiqaman (rasmiy).'], ['확인했습니다', 'Tekshirdim, tushundim.'], ['확인해 보겠습니다', 'Tekshirib ko‘raman.'], ['문자를 보내요', 'Xabar yuboraman.']],
      sentences: [['늦어서 죄송합니다', ['늦어서', '죄송합니다'], 'Kech qolganim uchun kechirasiz.'], ['연락해 주세요', ['연락해', '주세요'], 'Aloqaga chiqing.'], ['확인해 보겠습니다', ['확인해', '보겠습니다'], 'Tekshirib ko‘raman.']],
      dialog: [['A', '왜 늦었어요?', 'Nega kech qoldingiz?'], ['B', '길이 막혀서 늦었습니다. 죄송합니다.', 'Yo‘l tirband bo‘lgani uchun kech qoldim. Kechirasiz.'], ['A', '다음에는 일찍 오세요.', 'Keyingi safar erta keling.'], ['B', '네, 알겠습니다.', 'Mayli, tushundim.']],
      writing: [['Yozing: Kech qolganim uchun kechirasiz.', ['늦어서 죄송합니다'], '늦 + 어서 + 죄송합니다'], ['Yozing: Tekshirdim.', ['확인했습니다'], '확인 + 했습니다'], ['Yozing: Aloqaga chiqing.', ['연락해 주세요'], '연락 + 해 주세요']],
    }),
  ],
};
