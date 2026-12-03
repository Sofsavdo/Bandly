// Reja va qaror: -기로 했어요, -게 됐어요, -(으)ㄹ까 해요.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT32: LangModule = {
  id: 'ko.u32', titleUz: '39-unit: Reja va qaror', descUz: '“…ishga kelishdik”, “…bo‘lib qoldi”, “…qilsam deb o‘ylayapman”: qaror va rejalarni aytish.',
  lessons: [
    mk({
      id: 'ko.u32l1', titleUz: '-기로 했어요: “…ishga kelishdik”', canDoUz: 'qaror yoki kelishuvni ayta olasiz: 내일 친구를 만나기로 했어요', minutes: 9,
      blocks: [
        { title: 'Fe’l + -기로 했어요', body: ['-기로 하다 — «…ishga qaror qilmoq / kelishmoq». Fe’l negiziga -기로 qo‘shiladi, so‘ng 했어요 (o‘tgan zamon, chunki qaror allaqachon qilingan): 만나다 → 만나기로 했어요 (uchrashishga kelishdik), 가다 → 가기로 했어요 (borishga qaror qildim).', 'Inkor: -지 않기로 했어요 yoki 안 -기로 했어요: 술을 안 마시기로 했어요 — «ichmaslikka qaror qildim».'],
          table: [{ a: '만나기로 했어요', b: 'uchrashishga kelishdik' }, { a: '가기로 했어요', b: 'borishga qaror qildim' }, { a: '안 마시기로 했어요', b: 'ichmaslikka qaror qildim' }] },
      ],
      cards: [['약속', 'va’da, kelishuv'], ['만나기로 했어요', 'Uchrashishga kelishdik.'], ['가기로 했어요', 'Borishga qaror qildim.'], ['내일 친구를 만나기로 했어요', 'Ertaga do‘stim bilan uchrashishga kelishdik.'], ['같이 운동하기로 했어요', 'Birga mashq qilishga kelishdik.'], ['술을 안 마시기로 했어요', 'Ichmaslikka qaror qildim.'], ['일찍 자기로 했어요', 'Erta uxlashga qaror qildim.']],
      sentences: [['내일 친구를 만나기로 했어요', ['내일', '친구를', '만나기로', '했어요'], 'Ertaga do‘stim bilan uchrashishga kelishdik.'], ['일찍 자기로 했어요', ['일찍', '자기로', '했어요'], 'Erta uxlashga qaror qildim.']],
      dialog: [['A', '내일 뭐 해요?', 'Ertaga nima qilasiz?'], ['B', '친구를 만나기로 했어요.', 'Do‘stim bilan uchrashishga kelishdik.'], ['A', '저도 같이 가도 돼요?', 'Men ham birga borsam bo‘ladimi?'], ['B', '네, 같이 가요.', 'Ha, birga boramiz.']],
      writing: [['Yozing: Uchrashishga kelishdik.', ['만나기로 했어요'], '만나 + 기로 했어요'], ['Yozing: Erta uxlashga qaror qildim.', ['일찍 자기로 했어요'], '자 + 기로 했어요'], ['Yozing: Birga mashq qilishga kelishdik.', ['같이 운동하기로 했어요'], '운동하 + 기로 했어요']],
    }),
    mk({
      id: 'ko.u32l2', titleUz: '-게 됐어요: “…bo‘lib qoldi”', canDoUz: 'sharoit o‘zgarganini ayta olasiz: 한국에서 일하게 됐어요', minutes: 9,
      blocks: [
        { title: 'Fe’l + -게 됐어요', body: ['-게 되다 — «…bo‘lib qoldi / …ga to‘g‘ri keldi» (o‘z xohishingiz bilan emas, sharoit tufayli). 일하다 → 일하게 됐어요 (ishlaydigan bo‘lib qoldim), 가다 → 가게 됐어요 (borishga to‘g‘ri keldi).', '-기로 했어요 — o‘zingiz qaror qilgansiz; -게 됐어요 — sharoit hal qilgan. Sifat bilan ham: 한국어를 잘하게 됐어요 — «koreyschani yaxshi biladigan bo‘ldim».'],
          table: [{ a: '일하게 됐어요', b: 'ishlaydigan bo‘lib qoldim' }, { a: '가게 됐어요', b: 'borishga to‘g‘ri keldi' }, { a: '잘하게 됐어요', b: 'yaxshi qiladigan bo‘ldim' }] },
      ],
      cards: [['요즘', 'hozir, shu kunlarda'], ['일하게 됐어요', 'Ishlaydigan bo‘lib qoldim.'], ['가게 됐어요', 'Borishga to‘g‘ri keldi.'], ['한국에서 일하게 됐어요', 'Koreyada ishlaydigan bo‘ldim.'], ['한국어를 잘하게 됐어요', 'Koreyschani yaxshi biladigan bo‘ldim.'], ['이사하게 됐어요', 'Ko‘chishga to‘g‘ri keldi.'], ['친구가 됐어요', 'Do‘st bo‘ldik.'], ['요즘 어떻게 지내요?', 'Shu kunlarda qanday yuribsiz?']],
      sentences: [['한국에서 일하게 됐어요', ['한국에서', '일하게', '됐어요'], 'Koreyada ishlaydigan bo‘ldim.'], ['한국어를 잘하게 됐어요', ['한국어를', '잘하게', '됐어요'], 'Koreyschani yaxshi biladigan bo‘ldim.']],
      dialog: [['A', '요즘 어떻게 지내요?', 'Shu kunlarda qanday yuribsiz?'], ['B', '한국에서 일하게 됐어요.', 'Koreyada ishlaydigan bo‘ldim.'], ['A', '한국어는요?', 'Koreyscha-chi?'], ['B', '조금씩 잘하게 됐어요.', 'Asta-sekin yaxshi biladigan bo‘ldim.']],
      writing: [['Yozing: Koreyada ishlaydigan bo‘ldim.', ['한국에서 일하게 됐어요'], '일하 + 게 됐어요'], ['Yozing: Borishga to‘g‘ri keldi.', ['가게 됐어요'], '가 + 게 됐어요'], ['Yozing: Do‘st bo‘ldik.', ['친구가 됐어요'], '친구 + 가 + 됐어요']],
    }),
    mk({
      id: 'ko.u32l3', titleUz: '-(으)ㄹ까 해요: “…desam deb o‘ylayapman”', canDoUz: 'hali aniq bo‘lmagan rejani ayta olasiz: 집에서 쉴까 해요', minutes: 9,
      blocks: [
        { title: 'Fe’l + -(으)ㄹ까 해요', body: ['-(으)ㄹ까 하다 — «…sammikin deb o‘ylayapman» (reja hali aniq emas). Unli bilan tugasa -ㄹ까: 가다 → 갈까 해요; undosh bilan -을까: 먹다 → 먹을까 해요. ㄹ-fe’llarda ㄹ tushmaydi: 놀다 → 놀까 해요.', 'Ishonchli reja uchun -(으)ㄹ 거예요 (6-unit); bu esa «ehtimol, ikkilanyapman». 아직 잘 모르겠어요 — hali aniq bilmayman.'],
          table: [{ a: '갈까 해요', b: 'borsam deb o‘ylayapman' }, { a: '먹을까 해요', b: 'yesam deb o‘ylayapman' }, { a: '쉴까 해요', b: 'dam olsam deb o‘ylayapman' }] },
      ],
      cards: [['아직', 'hali'], ['갈까 해요', 'Borsam deb o‘ylayapman.'], ['먹을까 해요', 'Yesam deb o‘ylayapman.'], ['쉴까 해요', 'Dam olsam deb o‘ylayapman.'], ['집에서 쉴까 해요', 'Uyda dam olsam deb o‘ylayapman.'], ['영화를 볼까 해요', 'Film ko‘rsam deb o‘ylayapman.'], ['아직 잘 모르겠어요', 'Hali aniq bilmayman.']],
      sentences: [['집에서 쉴까 해요', ['집에서', '쉴까', '해요'], 'Uyda dam olsam deb o‘ylayapman.'], ['영화를 볼까 해요', ['영화를', '볼까', '해요'], 'Film ko‘rsam deb o‘ylayapman.']],
      dialog: [['A', '주말에 뭐 할 거예요?', 'Dam olish kunlari nima qilasiz?'], ['B', '아직 잘 모르겠어요. 집에서 쉴까 해요.', 'Hali aniq bilmayman. Uyda dam olsam deb o‘ylayapman.'], ['A', '저는 영화를 볼까 해요.', 'Men film ko‘rsam deb o‘ylayapman.'], ['B', '그럼 같이 가요!', 'Unda birga boraylik!']],
      writing: [['Yozing: Uyda dam olsam deb o‘ylayapman.', ['집에서 쉴까 해요'], '쉬 + ㄹ까 해요'], ['Yozing: Film ko‘rsam deb o‘ylayapman.', ['영화를 볼까 해요'], '보 + ㄹ까 해요'], ['Yozing: Hali aniq bilmayman.', ['아직 잘 모르겠어요'], '아직 + 잘 모르겠어요']],
    }),
  ],
};
