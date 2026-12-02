// Bozor: meva-sabzavot, miqdor (개, 병, 봉지, 킬로) va savdolashish.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT34: LangModule = {
  id: 'ko.u34', titleUz: '13-unit: Bozor: meva, sabzavot, miqdor', descUz: 'Bozor va do‘kon lug‘ati: meva-sabzavot, sanagichlar (개, 병, 봉지, 킬로), «arzonroq bering» va «yangimi?».',
  lessons: [
    mk({
      id: 'ko.u34l1', titleUz: 'Meva va sabzavotlar', canDoUz: 'bozorda meva-sabzavotni nomlay olasiz va so‘ray olasiz: 사과 주세요', minutes: 8,
      blocks: [
        { title: 'Bozor so‘zlari', body: ['Meva: 사과 (olma), 바나나 (banan), 포도 (uzum), 수박 (tarvuz), 배 (nok). Sabzavot: 감자 (kartoshka), 양파 (piyoz), 당근 (sabzi), 오이 (bodring), 토마토 (pomidor).', 'So‘rash: 사과 주세요 — «olma bering». Ot + 주세요 — eng foydali qolip (5-unitdan). Yoqtirish: 사과를 좋아해요.'] },
      ],
      cards: [['사과', 'olma'], ['바나나', 'banan'], ['포도', 'uzum'], ['수박', 'tarvuz'], ['배', 'nok'], ['감자', 'kartoshka'], ['양파', 'piyoz'], ['당근', 'sabzi'], ['오이', 'bodring'], ['토마토', 'pomidor'], ['사과 주세요', 'Olma bering.'], ['또', 'yana'], ['필요하세요?', 'Kerakmi? (hurmat)']],
      sentences: [['사과 주세요', ['사과', '주세요'], 'Olma bering.'], ['포도를 좋아해요', ['포도를', '좋아해요'], 'Uzumni yaxshi ko‘raman.']],
      dialog: [['A', '어서 오세요. 뭐 드릴까요?', 'Xush kelibsiz. Nima beray?'], ['B', '사과 주세요.', 'Olma bering.'], ['A', '또 필요하세요?', 'Yana nima kerak?'], ['B', '감자와 양파도 주세요.', 'Kartoshka va piyoz ham bering.']],
      writing: [['Yozing: Olma bering.', ['사과 주세요'], '사과 + 주세요'], ['Yozing: tarvuz.', ['수박'], '수박'], ['Yozing: kartoshka.', ['감자'], '감자']],
    }),
    mk({
      id: 'ko.u34l2', titleUz: 'Sanagichlar: 개, 병, 봉지, 킬로', canDoUz: 'miqdorni ayta olasiz: 사과 세 개, 우유 한 병, 감자 일 킬로', minutes: 9,
      blocks: [
        { title: 'Sanagich + sof koreys son', body: ['Narsani sanashda sof koreys son va sanagich ishlatiladi: 개 (dona), 병 (shisha), 봉지 (xalta), 킬로 (kilogramm). Tartib: ot + son + sanagich: 사과 세 개 (3 ta olma), 우유 한 병 (1 shisha sut).', 'Sonlar sanagich oldida qisqaradi: 하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네. Kilogramm uchun xitoy-koreys son: 일 킬로, 이 킬로.'],
          table: [{ a: '사과 세 개', b: '3 ta olma' }, { a: '우유 한 병', b: '1 shisha sut' }, { a: '감자 일 킬로', b: '1 kg kartoshka' }, { a: '두 봉지', b: '2 xalta' }] },
      ],
      cards: [['개', 'dona'], ['병', 'shisha'], ['봉지', 'xalta'], ['킬로', 'kilogramm'], ['사과 세 개', '3 ta olma'], ['우유 한 병', '1 shisha sut'], ['감자 일 킬로', '1 kg kartoshka'], ['양파 두 봉지', '2 xalta piyoz'], ['사과 세 개 주세요', '3 ta olma bering.'], ['우유 한 병 주세요', '1 shisha sut bering.']],
      sentences: [['사과 세 개 주세요', ['사과', '세', '개', '주세요'], '3 ta olma bering.'], ['감자 일 킬로 주세요', ['감자', '일', '킬로', '주세요'], '1 kg kartoshka bering.']],
      dialog: [['A', '뭐 드릴까요?', 'Nima beray?'], ['B', '사과 세 개, 우유 한 병 주세요.', '3 ta olma va 1 shisha sut bering.'], ['A', '또 필요하세요?', 'Yana nima kerak?'], ['B', '감자 일 킬로도 주세요.', '1 kg kartoshka ham bering.']],
      writing: [['Yozing: 3 ta olma bering.', ['사과 세 개 주세요'], '세(3) + 개'], ['Yozing: 1 shisha sut bering.', ['우유 한 병 주세요'], '한(1) + 병'], ['Yozing: 1 kg kartoshka bering.', ['감자 일 킬로 주세요'], '일 킬로']],
    }),
    mk({
      id: 'ko.u34l3', titleUz: 'Bozorda savdolashish', canDoUz: 'bozorda narxni pasaytirishni so‘ray olasiz: 깎아 주세요, 더 주세요, 신선해요?', minutes: 9,
      blocks: [
        { title: 'Savdolashish', body: ['깎아 주세요 — «arzonroq qiling». 더 주세요 — «yana bering / ko‘proq bering». 신선해요? — «yangimi?». 비싸요 (qimmat) deb, so‘ng 깎아 주세요 deyiladi. Katta xaridda: 많이 샀으니까 깎아 주세요 (ko‘p oldim, arzonroq qiling).', 'Odob: 조금만 깎아 주세요 (ozgina arzonroq qiling). Rahmat: 감사합니다, 또 올게요 (yana kelaman).'] },
      ],
      cards: [['깎아 주세요', 'Arzonroq qiling.'], ['더 주세요', 'Yana bering.'], ['신선해요?', 'Yangimi?'], ['신선해요', 'Yangi.'], ['조금만 깎아 주세요', 'Ozgina arzonroq qiling.'], ['너무 비싸요', 'Juda qimmat.'], ['또 올게요', 'Yana kelaman.'], ['이거 신선해요?', 'Bu yangimi?']],
      sentences: [['조금만 깎아 주세요', ['조금만', '깎아', '주세요'], 'Ozgina arzonroq qiling.'], ['이거 신선해요', ['이거', '신선해요'], 'Bu yangi.']],
      dialog: [['A', '이거 신선해요?', 'Bu yangimi?'], ['B', '네, 아주 신선해요.', 'Ha, juda yangi.'], ['A', '너무 비싸요. 조금만 깎아 주세요.', 'Juda qimmat. Ozgina arzonroq qiling.'], ['B', '그럼 더 드릴게요.', 'Unda ko‘proq beraman.']],
      writing: [['Yozing: Ozgina arzonroq qiling.', ['조금만 깎아 주세요'], '조금만 + 깎아 주세요'], ['Yozing: Bu yangimi?', ['이거 신선해요'], '이거 + 신선해요'], ['Yozing: Yana kelaman.', ['또 올게요'], '또 + 올게요']],
    }),
  ],
};
