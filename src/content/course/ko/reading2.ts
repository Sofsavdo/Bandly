// B1 o'qish va tinglash: uzunroq xabar, e'lon va maqola — fikrni va sababni tushunish.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const READ2: LangModule = {
  id: 'ko.r2', titleUz: 'B1: Uzunroq matnlarni o‘qish', descUz: 'Xabar, e’lon va qisqa maqola: asosiy fikr, sabab va tafsilotni topish.',
  lessons: [
    mk({
      id: 'ko.r2l1', titleUz: 'Ish va idora xabarlari', canDoUz: 'ish joyi va idoradan kelgan uzunroq xabarni tushuna olasiz', minutes: 10, typing: false,
      blocks: [{ title: 'Asosiy fikrni toping', body: ['B1 matnlari bir necha gapdan iborat. Avval birinchi va oxirgi gapni o‘qing: odatda asosiy fikr o‘sha yerda.', 'Sabab so‘zlariga e’tibor bering: -기 때문에, -아서/어서, 그래서. Savol ko‘pincha “nega?” deb so‘raydi.'] }],
      cards: [['쉽니다', 'dam oladi, ishlamaydi'], ['일합니다', 'ishlaydi'], ['여러분', 'hurmatli … (barchaga)'], ['싶으면', '…moqchi bo‘lsangiz'], ['전까지', '… oldin(gacha)'], ['합니다', 'qiladi, kerak (rasmiy)'], ['안내', 'ma’lumot, yo‘riqnoma'], ['점검', 'texnik ko‘rik'], ['공장', 'zavod'], ['직원', 'xodim'], ['기간', 'muddat'], ['미리', 'oldindan']],
      passages: [
        ['안내\n다음 주 월요일에 기계 점검이 있기 때문에 공장이 쉽니다\n화요일부터 다시 일합니다', 'Ma’lumot. Keyingi dushanba uskunalar ko‘rigi bo‘lgani uchun zavod ishlamaydi. Seshanbadan yana ishlanadi.', 'Nega dushanba kuni zavod ishlamaydi?', ['Bayram bo‘lgani uchun', 'Uskunalar ko‘rigi uchun', 'Yomg‘ir yog‘gani uchun', 'Xodimlar kam bo‘lgani uchun'], 1],
        ['직원 여러분\n휴가를 신청하고 싶으면 일주일 전까지 팀장님께 말하세요', 'Hurmatli xodimlar. Ta’tilga chiqmoqchi bo‘lsangiz, bir hafta oldin bo‘lim boshlig‘iga ayting.', 'Ta’til uchun qachongacha aytish kerak?', ['Bir kun oldin', 'Uch kun oldin', 'Bir hafta oldin', 'Bir oy oldin'], 2],
        ['비자 연장은 체류 기간이 끝나기 전에 신청해야 합니다\n미리 인터넷으로 예약하세요', 'Vizani uzaytirishga turish muddati tugashidan oldin ariza berish kerak. Oldindan internet orqali yoziling.', 'Avval nima qilish kerak?', ['Idoraga to‘g‘ridan-to‘g‘ri borish', 'Internet orqali yozilish', 'Telefon qilish', 'Pasport olish'], 1],
      ],
    }),
    mk({
      id: 'ko.r2l2', titleUz: 'Shaxsiy xabar va maqola', canDoUz: 'do‘st xabari va qisqa maqoladagi fikrni tushuna olasiz', minutes: 10, typing: false,
      blocks: [{ title: 'Fikr va istak', body: ['Shaxsiy xabarda istak (-았/었으면 좋겠어요) va reja (-(으)려고 해요) ko‘p uchraydi. Ularni topsangiz, yozuvchi nima xohlashini bilasiz.', 'Maqolada -다고 합니다 (… deyishadi) boshqa odam fikrini bildiradi, -다고 생각합니다 esa muallif fikrini.'] }],
      cards: [['생기면', 'paydo bo‘lsa, chiqsa'], ['합니다', 'deyishadi (rasmiy)'], ['시작한 후에', 'boshlagandan keyin'], ['요즘', 'hozirgi kunlarda'], ['건강', 'sog‘liq'], ['운동', 'sport, mashq'], ['조사', 'so‘rovnoma, tadqiqot'], ['결과', 'natija']],
      passages: [
        ['민수 씨, 요즘 일이 많아져서 많이 바빠요\n그래도 다음 달에 시간이 생기면 같이 등산했으면 좋겠어요', 'Minsu, hozir ish ko‘payib, juda bandman. Shunday bo‘lsa ham, keyingi oy vaqt chiqsa, birga tog‘ga chiqsak yaxshi bo‘lardi.', 'Yozuvchi nima xohlaydi?', ['Ishni tashlashni', 'Birga tog‘ga chiqishni', 'Ko‘chishni', 'Kasalxonaga borishni'], 1],
        ['조사 결과 한국에서 일하는 외국인 근로자가 늘었다고 합니다\n그래서 한국어를 배우는 사람도 많아졌습니다', 'So‘rovnoma natijasiga ko‘ra Koreyada ishlaydigan chet ellik ishchilar ko‘paygan. Shuning uchun koreys tilini o‘rganadiganlar ham ko‘paydi.', 'Nega koreys tilini o‘rganadiganlar ko‘paydi?', ['Narxlar oshgani uchun', 'Chet ellik ishchilar ko‘paygani uchun', 'Maktablar ko‘paygani uchun', 'Ob-havo yaxshi bo‘lgani uchun'], 1],
        ['저는 건강을 위해서 매일 아침 운동하는 편이에요\n운동을 시작한 후에 잠도 잘 자게 됐어요', 'Men sog‘ligim uchun odatda har kuni ertalab mashq qilaman. Mashqni boshlaganimdan keyin yaxshi uxlaydigan ham bo‘ldim.', 'Mashqdan keyin nima o‘zgardi?', ['Ko‘p yeydigan bo‘ldi', 'Yaxshi uxlaydigan bo‘ldi', 'Kech turadigan bo‘ldi', 'Ishni almashtirdi'], 1],
      ],
    }),
  ],
};
