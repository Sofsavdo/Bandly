import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT51: LangModule = {
  id: 'ko.u51', titleUz: '51-unit: Vaqt ravishlari', descUz: '벌써, 아직, 이미, 방금, 곧, 먼저, 다시, 계속: harakat vaqti haqida.',
  lessons: [
    mk({
      id: 'ko.u51l1', titleUz: 'Hozirgacha: 아직, 벌써, 이미', canDoUz: 'ish bajarilgan-bajarilmaganini ayta olasiz: 아직 안 왔어요, 벌써 갔어요', minutes: 8,
      blocks: [{ title: 'Ravishlar', body: ['아직 (hali) — inkor bilan: 아직 안 왔어요 (hali kelmadi). 벌써 (allaqachon): 벌써 갔어요 (allaqachon ketdi). 이미 (allaqachon): 이미 먹었어요.', 'Savol: 벌써 했어요? (allaqachon qildingizmi?) — Javob: 아직 안 했어요.'] }],
      cards: [['아직', 'hali'], ['벌써', 'allaqachon'], ['이미', 'allaqachon, oldinroq'], ['아직 안 왔어요', 'Hali kelmadi.'], ['벌써 갔어요', 'Allaqachon ketdi.'], ['이미 먹었어요', 'Allaqachon yedim.'], ['벌써 했어요?', 'Allaqachon qildingizmi?'], ['아직 안 했어요', 'Hali qilmadim.']],
      sentences: [['아직 안 왔어요', ['아직', '안', '왔어요'], 'Hali kelmadi.'], ['벌써 갔어요', ['벌써', '갔어요'], 'Allaqachon ketdi.']],
      dialog: [['A', '벌써 했어요?', 'Allaqachon qildingizmi?'], ['B', '아직 안 했어요', 'Hali qilmadim.'], ['A', '이미 먹었어요?', 'Allaqachon yedingizmi?']],
      writing: [['Yozing: Hali kelmadi.', ['아직 안 왔어요']], ['Yozing: Allaqachon ketdi.', ['벌써 갔어요']]],
    }),
    mk({
      id: 'ko.u51l2', titleUz: 'Hozir va yaqinda: 방금, 곧, 지금', canDoUz: 'yaqin vaqtni ayta olasiz: 방금 왔어요, 곧 와요', minutes: 8,
      blocks: [{ title: 'Yaqin vaqt', body: ['방금 (hozirgina) — o‘tgan zamon bilan: 방금 왔어요. 곧 (tez orada): 곧 와요. 지금 (hozir). 금방 (bir zumda): 금방 갈게요.', 'Savol: 언제 와요? Javob: 곧 와요.'] }],
      cards: [['방금', 'hozirgina'], ['곧', 'tez orada'], ['금방', 'bir zumda'], ['방금 왔어요', 'Hozirgina keldim.'], ['곧 와요', 'Tez orada keladi.'], ['금방 갈게요', 'Hozir boraman.'], ['언제 와요?', 'Qachon keladi?']],
      sentences: [['방금 왔어요', ['방금', '왔어요'], 'Hozirgina keldim.'], ['곧 와요', ['곧', '와요'], 'Tez orada keladi.']],
      dialog: [['A', '언제 와요?', 'Qachon keladi?'], ['B', '곧 와요', 'Tez orada keladi.'], ['A', '방금 왔어요?', 'Hozirgina keldimi?']],
      writing: [['Yozing: Hozirgina keldim.', ['방금 왔어요']], ['Yozing: Tez orada keladi.', ['곧 와요']]],
    }),
    mk({
      id: 'ko.u51l3', titleUz: 'Ketma-ketlik: 먼저, 다시, 계속', canDoUz: 'tartib va takrorni ayta olasiz: 먼저 가세요, 다시 해 주세요, 계속 일해요', minutes: 8,
      blocks: [{ title: 'Tartib', body: ['먼저 (avval): 먼저 가세요 (avval boring). 다시 (yana, qaytadan): 다시 해 주세요. 계속 (davomli): 계속 일해요. 갑자기 (to‘satdan): 갑자기 비가 와요.', '«나중에» (keyinroq) oldingi unitlarda; «먼저»–«나중에» juftligi.'] }],
      cards: [['먼저', 'avval'], ['다시', 'yana, qaytadan'], ['계속', 'to‘xtovsiz, davom etib'], ['갑자기', 'to‘satdan'], ['먼저 가세요', 'Avval boring.'], ['다시 해 주세요', 'Qaytadan qiling.'], ['계속 일해요', 'To‘xtovsiz ishlayman.'], ['갑자기 비가 와요', 'To‘satdan yomg‘ir yog‘yapti.']],
      sentences: [['먼저 가세요', ['먼저', '가세요'], 'Avval boring.'], ['다시 해 주세요', ['다시', '해', '주세요'], 'Qaytadan qiling.']],
      dialog: [['A', '먼저 가세요', 'Avval boring.'], ['B', '네, 먼저 갈게요', 'Mayli, avval boraman.'], ['A', '저는 계속 일해요', 'Men ishlashda davom etaman.']],
      writing: [['Yozing: Avval boring.', ['먼저 가세요']], ['Yozing: Qaytadan qiling.', ['다시 해 주세요']]],
    }),
  ],
};
