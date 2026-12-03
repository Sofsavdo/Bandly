// 22-unit (B1): shart, maqsad, ketma-ketlik: -(으)면, -(으)러/-(으)려고, -기 전에 / -(으)ㄴ 후에.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT22: LangModule = {
  id: 'ko.u22', titleUz: '33-unit: Shart, maqsad, tartib', descUz: '“Agar…”, “…uchun kelganman”, “…dan oldin / keyin” — fikrni bog‘lash.',
  lessons: [
    mk({
      id: 'ko.u22l1', titleUz: 'Agar: -(으)면', canDoUz: '“Agar yomg‘ir yog‘sa bormayman” kabi shartli gaplarni tuza olasiz', minutes: 9,
      blocks: [
        { title: '-(으)면 = “-sa”', body: ['Shart: 비가 오면 안 가요 — “Yomg‘ir yog‘sa bormayman”. O‘zbekchadagi “-sa” qo‘shimchasi bilan aynan mos: fe’l negiziga -면 (unli) yoki -으면 (undosh) qo‘shiladi.', 'Bu shaklni siz 들어가면 안 돼요 (“kirsa bo‘lmaydi”) da ko‘rgansiz — o‘sha -(으)면, endi uni boshqa gaplarda ham ishlatamiz.'] },
        { title: 'Maslahat va ko‘rsatma', body: ['아프면 병원에 가세요 — “Og‘risangiz kasalxonaga boring”. 모르면 물어보세요 — “Bilmasangiz so‘rang” (물어보다 — so‘ramoq). Shartli gap + -세요: eng ko‘p ishlatiladigan maslahat qolipi.', '피곤해요 (charchadim): 피곤하면 쉬세요 — “Charchasangiz dam oling”. Gapning ikkinchi qismi har qanday shaklda bo‘lishi mumkin.'] },
      ],
      cards: [['시간이 있으면', 'vaqtingiz bo‘lsa'], ['비가 오면', 'yomg‘ir yog‘sa'], ['피곤해요', 'charchagan'], ['피곤하면', 'charchasangiz'], ['아프면', 'og‘risangiz'], ['모르면', 'bilmasangiz'], ['물어보세요', 'so‘rang'], ['비가 오면 안 가요', 'Yomg‘ir yog‘sa bormayman.'], ['아프면 병원에 가세요', 'Og‘risangiz kasalxonaga boring.'], ['모르면 물어보세요', 'Bilmasangiz so‘rang.']],
      sentences: [['비가 오면 안 가요', ['비가', '오면', '안', '가요'], 'Yomg‘ir yog‘sa bormayman.'], ['아프면 병원에 가세요', ['아프면', '병원에', '가세요'], 'Og‘risangiz kasalxonaga boring.'], ['모르면 물어보세요', ['모르면', '물어보세요'], 'Bilmasangiz so‘rang.']],
      dialog: [['A', '내일 같이 갈까요?', 'Ertaga birga boraylikmi?'], ['B', '시간이 있으면 같이 가요.', 'Vaqtim bo‘lsa birga boramiz.'], ['A', '비가 오면 어떻게 해요?', 'Yomg‘ir yog‘sa nima qilamiz?'], ['B', '비가 오면 안 가요.', 'Yomg‘ir yog‘sa bormaymiz.']],
      writing: [['Yozing: Yomg‘ir yog‘sa bormayman.', ['비가 오면 안 가요'], '비가 오 + 면 + 안 가요'], ['Yozing: Bilmasangiz so‘rang.', ['모르면 물어보세요'], '모르 + 면 + 물어보세요'], ['Yozing: Og‘risangiz kasalxonaga boring.', ['아프면 병원에 가세요'], '아프 + 면 + 병원에 가세요']],
    }),
    mk({
      id: 'ko.u22l2', titleUz: 'Maqsad: -(으)러 / -(으)려고', canDoUz: '“Ishlash uchun keldim”, “ovqatlanishga boraman” deb maqsadni ayta olasiz', minutes: 10,
      blocks: [
        { title: '-(으)러 가요 = “-gani boraman”', body: ['Harakatdan maqsad: 밥을 먹으러 가요 — “Ovqatlangani boraman”. Faqat 가다, 오다 (va ularning hosilalari) bilan ishlatiladi: 보러 가요 (ko‘rgani boraman), 사러 가요 (sotib olgani boraman).', 'Negiz unli bilan tugasa -러 (보 → 보러), undosh bilan -으러 (먹 → 먹으러).'] },
        { title: '-(으)려고 = “-ish uchun”', body: ['Maqsad (kengroq): 일하려고 한국에 왔어요 — “Ishlash uchun Koreyaga keldim”. 왜 왔어요? — “Nega keldingiz?”. Javob: …려고 왔어요.', '돈을 벌려고 왔어요 — “Pul topish uchun keldim” (벌다 — topmoq, ㄹ-negiz: 벌 + 려고). Bu savolga ish suhbatida ko‘p duch kelasiz.'] },
      ],
      cards: [['왜', 'nega'], ['일하러 가요', 'ishlagani boraman'], ['먹으러 가요', 'ovqatlangani boraman'], ['보러 가요', 'ko‘rgani boraman'], ['사러 가요', 'sotib olgani boraman'], ['만나러 가요', 'uchrashgani boraman'], ['벌어요', 'topadi (pul)'], ['일하려고 왔어요', 'Ishlash uchun keldim.'], ['돈을 벌려고 왔어요', 'Pul topish uchun keldim.'], ['왜 한국에 왔어요?', 'Nega Koreyaga keldingiz?']],
      sentences: [['밥을 먹으러 가요', ['밥을', '먹으러', '가요'], 'Ovqatlangani boraman.'], ['일하려고 한국에 왔어요', ['일하려고', '한국에', '왔어요'], 'Ishlash uchun Koreyaga keldim.'], ['돈을 벌려고 왔어요', ['돈을', '벌려고', '왔어요'], 'Pul topish uchun keldim.']],
      dialog: [['A', '왜 한국에 왔어요?', 'Nega Koreyaga keldingiz?'], ['B', '일하려고 왔어요.', 'Ishlash uchun keldim.'], ['A', '어디에 가요?', 'Qayerga borasiz?'], ['B', '은행에 돈을 보내러 가요.', 'Bankka pul jo‘natgani boraman.']],
      writing: [['Yozing: Ovqatlangani boraman.', ['밥을 먹으러 가요', '먹으러 가요'], '먹 + 으러 + 가요'], ['Yozing: Ishlash uchun keldim.', ['일하려고 왔어요', '일하려고 한국에 왔어요'], '일하 + 려고 + 왔어요'], ['Yozing: Nega keldingiz?', ['왜 왔어요', '왜 한국에 왔어요'], '왜 + 왔어요']],
    }),
    mk({
      id: 'ko.u22l3', titleUz: 'Oldin va keyin: -기 전에, -(으)ㄴ 후에', canDoUz: 'Kun tartibini “…dan oldin / keyin” bilan aniq ayta olasiz', minutes: 9,
      blocks: [
        { title: '-기 전에 = “-ishdan oldin”', body: ['Fe’l negiziga -기 qo‘shiladi (u fe’lni otga aylantiradi), keyin 전에 (“oldin”): 자기 전에 — “uxlashdan oldin”, 일하기 전에 — “ishlashdan oldin”. Negiz undosh yoki unli — farqi yo‘q.', 'O‘zbekchadagi “uxlashdan oldin” bilan tartib bir xil: fe’l + “oldin”.'] },
        { title: '-(으)ㄴ 후에 = “-gandan keyin”', body: ['Fe’lning o‘tgan zamon -(으)ㄴ shakli + 후에: 퇴근한 후에 — “ishdan chiqqandan keyin”, 밥을 먹은 후에 — “ovqatlangandan keyin”. Siz bu shaklni oldingi unitda o‘rgangansiz.', '퇴근한 후에는요? — “Ishdan keyin-chi?” (-는요 — “…-chi?”, savolni davom ettirish).'] },
      ],
      cards: [['전', 'oldin'], ['후', 'keyin'], ['자기 전에', 'uxlashdan oldin'], ['일하기 전에', 'ishlashdan oldin'], ['먹기 전에', 'ovqatlanishdan oldin'], ['먹은 후에', 'ovqatlangandan keyin'], ['퇴근한 후에', 'ishdan chiqqandan keyin'], ['출근하기 전에 아침을 먹어요', 'Ishga borishdan oldin nonushta qilaman.'], ['퇴근한 후에 운동해요', 'Ishdan keyin mashq qilaman.'], ['퇴근한 후에는요?', 'Ishdan keyin-chi?']],
      sentences: [['자기 전에 씻어요', ['자기', '전에', '씻어요'], 'Uxlashdan oldin yuvinaman.'], ['퇴근한 후에 운동해요', ['퇴근한', '후에', '운동해요'], 'Ishdan keyin mashq qilaman.'], ['밥을 먹기 전에 손을 씻어요', ['밥을', '먹기', '전에', '손을', '씻어요'], 'Ovqatlanishdan oldin qo‘limni yuvaman.']],
      dialog: [['A', '출근하기 전에 뭐 해요?', 'Ishga borishdan oldin nima qilasiz?'], ['B', '아침을 먹어요.', 'Nonushta qilaman.'], ['A', '퇴근한 후에는요?', 'Ishdan keyin-chi?'], ['B', '운동해요.', 'Mashq qilaman.']],
      writing: [['Yozing: uxlashdan oldin.', ['자기 전에'], '자 + 기 + 전에'], ['Yozing: ishdan chiqqandan keyin.', ['퇴근한 후에'], '퇴근하 + ㄴ + 후에'], ['Yozing: Uxlashdan oldin yuvinaman.', ['자기 전에 씻어요'], '자기 전에 + 씻어요']],
    }),
  ],
};
