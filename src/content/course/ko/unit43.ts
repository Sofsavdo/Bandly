import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT43: LangModule = {
  id: 'ko.u43', titleUz: '45-unit: Kurs va o‘qish', descUz: 'Maktab, kurs, imtihon, uy vazifasi, lug‘at: koreys tilini o‘rganish so‘zlari.',
  lessons: [
    mk({
      id: 'ko.u43l1', titleUz: 'Kurs va dars', canDoUz: 'o‘qish so‘zlarini ishlata olasiz', minutes: 8,
      blocks: [{ title: 'O‘qish so‘zlari', body: ['학원 (kurs, o‘quv markazi), 수업 (dars), 시험 (imtihon), 숙제 (uy vazifasi), 사전 (lug‘at), 공책 (daftar), 교과서 (darslik), 문법 (grammatika), 단어 (so‘z), 발음 (talaffuz).', '«시험이 있어요» — imtihon bor. «숙제가 많아요» — uy vazifasi ko‘p.'] }],
      cards: [['학원', 'kurs, o‘quv markazi'], ['수업', 'dars'], ['시험', 'imtihon'], ['숙제', 'uy vazifasi'], ['사전', 'lug‘at'], ['공책', 'daftar'], ['교과서', 'darslik'], ['문법', 'grammatika'], ['단어', 'so‘z'], ['발음', 'talaffuz'], ['시험이 있어요', 'Imtihon bor.'], ['숙제가 많아요', 'Uy vazifasi ko‘p.']],
      sentences: [['시험이 있어요', ['시험이', '있어요'], 'Imtihon bor.'], ['숙제가 많아요', ['숙제가', '많아요'], 'Uy vazifasi ko‘p.']],
      dialog: [['A', '내일 뭐 해요?', 'Ertaga nima qilasiz?'], ['B', '시험이 있어요', 'Imtihon bor.'], ['A', '숙제가 많아요?', 'Uy vazifasi ko‘pmi?']],
      writing: [['Yozing: Imtihon bor.', ['시험이 있어요']], ['Yozing: Uy vazifasi ko‘p.', ['숙제가 많아요']]],
    }),
    mk({
      id: 'ko.u43l2', titleUz: 'Yodlash va takrorlash', canDoUz: 'o‘rganish haqida gapira olasiz: 단어를 외워요, 복습해요', minutes: 8,
      blocks: [{ title: 'O‘rganish fe’llari', body: ['외우다 → 외워요 (yodlayman), 복습하다 → 복습해요 (takrorlayman), 연습하다 → 연습해요 (mashq qilaman), 잊다 → 잊어버렸어요 (unutdim), 기억하다 → 기억해요 (eslayman).', 'Qolip: 단어를 외워요. 매일 연습해요. 단어를 잊어버렸어요.'] }],
      cards: [['외워요', 'yodlayman'], ['복습해요', 'takrorlayman'], ['연습해요', 'mashq qilaman'], ['기억해요', 'eslayman'], ['단어를 외워요', 'So‘zlarni yodlayman.'], ['매일 연습해요', 'Har kuni mashq qilaman.'], ['수업을 복습해요', 'Darsni takrorlayman.'], ['단어를 잊어버렸어요', 'So‘zni unutdim.'], ['기억해요?', 'Eslaysizmi?']],
      sentences: [['단어를 외워요', ['단어를', '외워요'], 'So‘zlarni yodlayman.'], ['매일 연습해요', ['매일', '연습해요'], 'Har kuni mashq qilaman.']],
      dialog: [['A', '뭐 해요?', 'Nima qilyapsiz?'], ['B', '단어를 외워요', 'So‘zlarni yodlayapman.'], ['A', '기억해요?', 'Eslaysizmi?']],
      writing: [['Yozing: So‘zlarni yodlayman.', ['단어를 외워요']], ['Yozing: Har kuni mashq qilaman.', ['매일 연습해요']]],
    }),
    mk({
      id: 'ko.u43l3', titleUz: 'O‘qish, yozish, tinglash', canDoUz: 'to‘rt ko‘nikma haqida gapira olasiz: 읽기, 쓰기, 듣기, 말하기', minutes: 8,
      blocks: [{ title: 'To‘rt ko‘nikma', body: ['읽기 (o‘qish), 쓰기 (yozish), 듣기 (tinglash), 말하기 (gapirish). Fe’l: 읽어요, 써요, 들어요, 말해요.', 'Qolip: 책을 읽어요, 편지를 써요, 음악을 들어요, 한국어로 말해요 (koreyschada gapiraman).'] }],
      cards: [['읽기', 'o‘qish'], ['쓰기', 'yozish'], ['듣기', 'tinglash'], ['말하기', 'gapirish'], ['책을 읽어요', 'Kitob o‘qiyman.'], ['편지를 써요', 'Xat yozaman.'], ['음악을 들어요', 'Musiqa tinglayman.'], ['한국어로 말해요', 'Koreyschada gapiraman.'], ['듣기가 어려워요', 'Tinglash qiyin.']],
      sentences: [['책을 읽어요', ['책을', '읽어요'], 'Kitob o‘qiyman.'], ['한국어로 말해요', ['한국어로', '말해요'], 'Koreyschada gapiraman.']],
      dialog: [['A', '뭐가 어려워요?', 'Nima qiyin?'], ['B', '듣기가 어려워요', 'Tinglash qiyin.'], ['A', '책을 읽어요?', 'Kitob o‘qiysizmi?']],
      writing: [['Yozing: Kitob o‘qiyman.', ['책을 읽어요']], ['Yozing: Koreyschada gapiraman.', ['한국어로 말해요']]],
    }),
  ],
};
