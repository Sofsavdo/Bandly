// B2 o'qish va tinglash: rasmiy e'lon, maqola va fikr matni — asosiy fikr, sabab va muallif nuqtai nazari.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const READ3: LangModule = {
  id: 'ko.r3', titleUz: 'B2: Rasmiy va publitsistik matnlar', descUz: 'E’lon, maqola va fikr matni: asosiy fikr, sabab va muallif pozitsiyasini topish.',
  lessons: [
    mk({
      id: 'ko.r3l1', titleUz: 'Rasmiy e’lonlar', canDoUz: 'rasmiy e’londagi talab, muddat va sababni topa olasiz', minutes: 10, typing: false,
      blocks: [{ title: 'Rasmiy matn', body: ['Rasmiy e’lonlar -습니다/ㅂ니다 va -(으)시기 바랍니다 bilan yoziladi. Avval kimga qaratilganini, keyin nima talab qilinayotganini toping.', 'Sabab: -(으)로 인해, -기 때문에. Shart: -(으)ㄹ 경우.'] }],
      cards: [['참석하다', 'qatnashmoq'], ['가능합니다', 'mumkin (rasmiy)'], ['인해', '… tufayli (rasmiy)'], ['공사', 'qurilish ishlari'], ['운행', 'qatnov'], ['중단되다', 'to‘xtatilmoq'], ['이용하다', 'foydalanmoq'], ['대상', 'kimga tegishli'], ['기간', 'muddat']],
      passages: [
        ['안내\n도로 공사로 인해 다음 주 월요일부터 버스 운행이 중단됩니다\n지하철을 이용하시기 바랍니다', 'E’lon. Yo‘l qurilishi tufayli keyingi dushanbadan avtobus qatnovi to‘xtatiladi. Metrodan foydalanishingizni so‘raymiz.', 'Nega avtobus qatnovi to‘xtatiladi?', ['Bayram tufayli', 'Yo‘l qurilishi tufayli', 'Qor tufayli', 'Haydovchilar yetishmagani uchun'], 1],
        ['외국인 근로자 안전 교육 안내\n대상은 모든 외국인 근로자입니다\n교육에 참석하지 않을 경우 일을 할 수 없습니다', 'Chet ellik ishchilar uchun xavfsizlik o‘qitish e’loni. Barcha chet ellik ishchilarga tegishli. O‘qitishda qatnashmasangiz, ishlay olmaysiz.', 'O‘qitishda qatnashmasa nima bo‘ladi?', ['Maoshi oshadi', 'Ishlay olmaydi', 'Ta’tilga chiqadi', 'Hech narsa bo‘lmaydi'], 1],
        ['카드를 분실했을 경우 바로 은행에 신고하시기 바랍니다\n신고는 이십사 시간 가능합니다', 'Kartani yo‘qotsangiz darhol bankka xabar bering. Xabar berish 24 soat mumkin.', 'Kartani yo‘qotganda nima qilish kerak?', ['Ertasi kuni bankka borish', 'Darhol bankka xabar berish', 'Politsiyaga borish', 'Yangi karta sotib olish'], 1],
      ],
    }),
    mk({
      id: 'ko.r3l2', titleUz: 'Maqola va fikr matni', canDoUz: 'maqoladagi muammo, sabab va muallif fikrini tushuna olasiz', minutes: 10, typing: false,
      blocks: [{ title: 'Muallif fikri', body: ['Muallif fikri -다고 봅니다, -아/어야 합니다, -는 것이 중요합니다 bilan bildiriladi — odatda matn oxirida.', 'Bog‘lovchilarga qarang: 반면에 (aksincha), 따라서 (shuning uchun), 그러나 (biroq).'] }],
      cards: [['많다고', 'ko‘p deb'], ['따라서', 'shuning uchun (rasmiy)'], ['그러나', 'biroq'], ['노력', 'harakat, sa’y'], ['정부', 'hukumat'], ['개인', 'shaxs, har bir kishi'], ['함께', 'birga']],
      passages: [
        ['출산율이 낮아지면서 한국의 인구가 줄고 있습니다\n따라서 일할 사람이 부족해지고 외국인 근로자가 늘고 있습니다', 'Tug‘ilish kamayishi bilan Koreya aholisi kamaymoqda. Shuning uchun ishlaydigan odam yetishmayapti va chet ellik ishchilar ko‘paymoqda.', 'Nega chet ellik ishchilar ko‘paymoqda?', ['Maosh pasaygani uchun', 'Ishlaydigan odam yetishmagani uchun', 'Turizm rivojlangani uchun', 'Narxlar tushgani uchun'], 1],
        ['재택근무는 시간을 아낄 수 있는 반면에 외로울 수 있습니다\n그러나 균형을 잘 맞추면 장점이 더 많다고 봅니다', 'Uydan ishlash vaqtni tejaydi, aksincha yolg‘izlik keltirishi mumkin. Biroq muvozanatni to‘g‘ri saqlasa, afzalliklari ko‘proq deb hisoblayman.', 'Muallifning fikri qanday?', ['Uydan ishlash yomon', 'Muvozanat bo‘lsa afzalliklari ko‘p', 'Faqat ofisda ishlash kerak', 'Hech qanday fikri yo‘q'], 1],
        ['환경 오염이 심각합니다\n정부의 노력도 필요하지만 개인이 일회용품 사용을 줄이는 것이 중요합니다', 'Atrof-muhit ifloslanishi jiddiy. Hukumat sa’yi ham kerak, lekin har bir kishi bir martalik buyumlardan foydalanishni kamaytirishi muhim.', 'Muallif nimani muhim deb biladi?', ['Faqat hukumat ishini', 'Har bir kishining harakatini', 'Yangi zavodlarni', 'Chiqindini yoqishni'], 1],
      ],
    }),
  ],
};
