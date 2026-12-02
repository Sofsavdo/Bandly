// 15-unit (A2): maosh, hujjat, ta'til — Koreyada ishlovchi uchun amaliy mavzular.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT15: LangModule = {
  id: 'ko.u15', titleUz: '20-unit: Maosh, hujjat, ta’til', descUz: 'Oylik, bank, pul jo‘natish, hujjatlar, sug‘urta va ta’til.',
  lessons: [
    mk({
      id: 'ko.u15l1', titleUz: 'Oylik va pul jo‘natish', canDoUz: 'Oylik haqida gapirib, oilaga pul jo‘natishni ayta olasiz', minutes: 9,
      blocks: [
        { title: 'Pul so‘zlari', body: ['돈 (pul), 통장 (bank hisobi, daftarcha), 계좌 (hisob raqami), 월급날 (oylik kuni), 매달 (har oy). Oylik olish — 월급을 받아요 (받다 — “olmoq, qabul qilmoq”).', 'Pul jo‘natish: 돈을 보내요 yoki 송금해요 (송금 — pul o‘tkazmasi). Qayerga — 에: 우즈베키스탄에 보내요.'] },
        { title: 'Sana va qolip', body: ['Oyning kuni: 매달 이십오 일이에요 — “Har oyning 25-kuni”. Xitoy-koreys sanog‘i + 일.', 'Qolip: nima + 을/를 + fe’l: 월급을 받아요, 돈을 보내요. Siz bu tuzilmani o‘rgangansiz, endi faqat yangi fe’llarni qo‘shyapsiz.'] },
      ],
      cards: [['돈', 'pul'], ['통장', 'bank hisobi (daftarcha)'], ['계좌', 'hisob raqami'], ['월급날', 'oylik kuni'], ['매달', 'har oy'], ['받아요', 'oladi'], ['보내요', 'jo‘natadi'], ['송금해요', 'pul o‘tkazadi'], ['월급을 받아요', 'Oylik olaman.'], ['돈을 보내요', 'Pul jo‘nataman.']],
      sentences: [['월급을 받아요', ['월급을', '받아요'], 'Oylik olaman.'], ['돈을 보내요', ['돈을', '보내요'], 'Pul jo‘nataman.'], ['매달 송금해요', ['매달', '송금해요'], 'Har oy pul o‘tkazaman.']],
      dialog: [['A', '월급날이 언제예요?', 'Oylik kuni qachon?'], ['B', '매달 이십오 일이에요.', 'Har oyning 25-kuni.'], ['A', '돈을 보내요?', 'Pul jo‘natasizmi?'], ['B', '네, 우즈베키스탄에 보내요.', 'Ha, O‘zbekistonga jo‘nataman.']],
      writing: [['Yozing: Oylik olaman.', ['월급을 받아요'], '월급 + 을 + 받아요'], ['Yozing: Pul jo‘nataman.', ['돈을 보내요'], '돈 + 을 + 보내요'], ['Yozing: Har oy.', '매달']],
    }),
    mk({
      id: 'ko.u15l2', titleUz: 'Hujjatlar', canDoUz: 'Hujjatlar nomini bilib, nima kerakligini tushuna olasiz', minutes: 10,
      blocks: [
        { title: 'Asosiy hujjatlar', body: ['여권 (pasport), 비자 (viza), 외국인등록증 (xorijiy ro‘yxatga olish kartasi, ARC), 계약서 (shartnoma), 서류 (hujjatlar).', 'Eng ko‘p ishlatiladigan gap: 여권이 필요해요 — “Pasport kerak”; 서류를 내요 — “Hujjat topshiraman” (내다 — topshirmoq, to‘lamoq).'] },
        { title: '하고 — “va / bilan”', body: ['하고 — ikki otni bog‘laydi: 여권하고 계약서 — “pasport va shartnoma”. O‘zbekchadagi “va / bilan” kabi: ikkalasi ham so‘zdan keyin turadi (bu yerda so‘zga yopishtiriladi).', 'Muhim: 비자가 끝나요 — “viza tugaydi” (끝나다 — tugamoq). Muddatini oldindan bilib qo‘ying.'] },
      ],
      cards: [['여권', 'pasport'], ['비자', 'viza'], ['외국인등록증', 'xorijiy ro‘yxatga olish kartasi'], ['계약서', 'shartnoma'], ['서류', 'hujjatlar'], ['신청해요', 'ariza beradi'], ['끝나요', 'tugaydi'], ['하고', '…va, …bilan'], ['여권이 필요해요', 'Pasport kerak.'], ['서류를 내요', 'Hujjat topshiraman.']],
      sentences: [['여권이 필요해요', ['여권이', '필요해요'], 'Pasport kerak.'], ['서류를 내요', ['서류를', '내요'], 'Hujjat topshiraman.'], ['비자가 끝나요', ['비자가', '끝나요'], 'Viza tugaydi.']],
      dialog: [['A', '서류가 필요해요.', 'Hujjat kerak.'], ['B', '뭐가 필요해요?', 'Nima kerak?'], ['A', '여권하고 계약서가 필요해요.', 'Pasport va shartnoma kerak.'], ['B', '네, 내일 낼게요.', 'Mayli, ertaga topshiraman.']],
      writing: [['Yozing: pasport.', '여권'], ['Yozing: Pasport kerak.', ['여권이 필요해요'], '여권 + 이 + 필요해요'], ['Yozing: Viza tugaydi.', ['비자가 끝나요'], '비자 + 가 + 끝나요']],
    }),
    mk({
      id: 'ko.u15l3', titleUz: 'Sug‘urta, soliq, ta’til', canDoUz: 'Sug‘urta va ta’til haqida oddiy savol-javob qila olasiz', minutes: 9,
      blocks: [
        { title: 'Maosh qismlari', body: ['보험 (sug‘urta), 건강보험 (sog‘liq sug‘urtasi), 세금 (soliq). 월급에서 세금을 내요 — “Oylikdan soliq to‘layman” (에서 — “-dan”: qayerdan).', 'Kimda bor-yo‘qligini aytish uchun: 건강보험이 있어요 — “Sog‘liq sug‘urtam bor”. Shifokorga borishda juda foydali.'] },
        { title: 'Ta’til va kunlar', body: ['휴가 (ta’til), 하루 (bir kun), 이틀 (ikki kun), 일주일 (bir hafta). Davomiylik kun nomi bilan aytiladi: 이틀 휴가예요 — “Ikki kun ta’til”.', 'Savol: 휴가는 며칠이에요? — “Ta’til necha kun?”. Bu so‘zlar sof koreys: ularni sanoq tizimidagidek o‘zgartirib bo‘lmaydi, shunchaki yodlang.'] },
      ],
      cards: [['보험', 'sug‘urta'], ['건강보험', 'sog‘liq sug‘urtasi'], ['세금', 'soliq'], ['휴가', 'ta’til'], ['하루', 'bir kun'], ['이틀', 'ikki kun'], ['일주일', 'bir hafta'], ['휴가를 써요', 'Ta’til olaman.'], ['세금을 내요', 'Soliq to‘layman.'], ['건강보험이 있어요', 'Sog‘liq sug‘urtam bor.']],
      sentences: [['세금을 내요', ['세금을', '내요'], 'Soliq to‘layman.'], ['건강보험이 있어요', ['건강보험이', '있어요'], 'Sog‘liq sug‘urtam bor.'], ['이틀 휴가예요', ['이틀', '휴가예요'], 'Ikki kun ta’til.']],
      dialog: [['A', '휴가는 며칠이에요?', 'Ta’til necha kun?'], ['B', '일주일이에요.', 'Bir hafta.'], ['A', '휴가에 뭐 해요?', 'Ta’tilda nima qilasiz?'], ['B', '우즈베키스탄에 가요.', 'O‘zbekistonga boraman.']],
      writing: [['Yozing: ta’til.', '휴가'], ['Yozing: Soliq to‘layman.', ['세금을 내요'], '세금 + 을 + 내요'], ['Yozing: Sog‘liq sug‘urtam bor.', ['건강보험이 있어요'], '건강보험 + 이 + 있어요']],
    }),
  ],
};
