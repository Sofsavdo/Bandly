// 11-unit (A2): sana, ob-havo, ish jadvali.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT11: LangModule = {
  id: 'ko.u11', titleUz: '16-unit: Sana, ob-havo, ish jadvali', descUz: 'Bugun nechanchi? Ob-havo qanday? Ishga nechada kelasiz?',
  lessons: [
    mk({
      id: 'ko.u11l1', titleUz: 'Oy va sana', canDoUz: 'Sanani so‘rab, o‘z tug‘ilgan kuningizni ayta olasiz', minutes: 9,
      blocks: [
        { title: 'Oylar — xitoy-koreys sanog‘i + 월', body: ['Oyning nomi — raqam + 월: 일월 (yanvar), 이월 (fevral), 삼월 (mart)… 십이월 (dekabr). Kun — raqam + 일: 이 일 (2-kun), 오 일 (5-kun).', 'O‘zbekchadan farqi: tartib katta birlikdan kichikka: avval oy, keyin kun: 삼월 오 일 — “mart, besh” (5-mart).'] },
        { title: 'Savollar', body: ['“Bugun nechanchi?” — 오늘은 며칠이에요? (며칠 — “nechanchi kun”). “Tug‘ilgan kuningiz qachon?” — 생일이 언제예요? (언제 — “qachon”; 생일 — tug‘ilgan kun).', 'Javob: 오늘은 십이월 이 일이에요 — “Bugun 2-dekabr”.'] },
      ],
      cards: [['일월', 'yanvar'], ['삼월', 'mart'], ['유월', 'iyun', 'Oy nomlarida 6 va 10 istisno: 육월 emas, 유월; 십월 emas, 시월'], ['십이월', 'dekabr'], ['며칠', 'nechanchi kun'], ['언제', 'qachon'], ['생일', 'tug‘ilgan kun'], ['오늘은 며칠이에요?', 'Bugun nechanchi?'], ['생일이 언제예요?', 'Tug‘ilgan kuningiz qachon?'], ['삼월 오 일이에요', 'Beshinchi mart.']],
      sentences: [['오늘은 십이월 이 일이에요', ['오늘은', '십이월', '이', '일이에요'], 'Bugun 2-dekabr.'], ['생일은 삼월 오 일이에요', ['생일은', '삼월', '오', '일이에요'], 'Tug‘ilgan kunim 5-mart.']],
      dialog: [['A', '생일이 언제예요?', 'Tug‘ilgan kuningiz qachon?'], ['B', '삼월 오 일이에요.', '5-mart.'], ['A', '오늘은 며칠이에요?', 'Bugun nechanchi?'], ['B', '오늘은 십이월 이 일이에요.', 'Bugun 2-dekabr.']],
      writing: [['Yozing: Bugun nechanchi?', ['오늘은 며칠이에요', '며칠이에요'], '며칠 + 이에요'], ['Yozing: Dekabr.', '십이월'], ['Yozing: Tug‘ilgan kuningiz qachon?', ['생일이 언제예요'], '생일 + 이 + 언제예요']],
    }),
    mk({
      id: 'ko.u11l2', titleUz: 'Ob-havo va fasllar', canDoUz: '“Bugun havo qanday?” savoliga javob berib, ertangi ob-havoni ayta olasiz', minutes: 9,
      blocks: [
        { title: 'Ob-havo so‘zlari', body: ['날씨 (ob-havo), 더워요 (issiq), 추워요 (sovuq), 따뜻해요 (iliq), 시원해요 (salqin), 맑아요 (ochiq), 비가 와요 (yomg‘ir yog‘yapti), 눈이 와요 (qor yog‘yapti).', '“Yog‘moq” — 오다 (kelmoq) bilan ifodalanadi: yomg‘ir “keladi”. Bu o‘zbekchadan farq, lekin qolip yodlab olinadi.'] },
        { title: 'Savol va kelasi zamon', body: ['날씨가 어때요? — “Havo qanday?”. 어때요 — “qanday?” (so‘rov so‘zi). Ertangi ob-havo: 내일은 맑을 거예요 — “Ertaga ochiq bo‘ladi” (-ㄹ 거예요 — kelasi zamon).', 'Ba’zi sifatlar o‘zgaradi: 덥다 → 더워요, 춥다 → 추워요. Bularni ham chunk sifatida yodlang.'] },
      ],
      cards: [['날씨', 'ob-havo'], ['더워요', 'issiq'], ['추워요', 'sovuq'], ['따뜻해요', 'iliq'], ['시원해요', 'salqin'], ['맑아요', 'ochiq (havo)'], ['비가 와요', 'Yomg‘ir yog‘yapti.'], ['눈이 와요', 'Qor yog‘yapti.'], ['여름', 'yoz'], ['겨울', 'qish'], ['어때요?', 'Qanday? (holat, fikr so‘rash)']],
      sentences: [['오늘 날씨가 더워요', ['오늘', '날씨가', '더워요'], 'Bugun havo issiq.'], ['한국 겨울은 추워요', ['한국', '겨울은', '추워요'], 'Koreyada qish sovuq.'], ['내일 비가 올 거예요', ['내일', '비가', '올', '거예요'], 'Ertaga yomg‘ir yog‘adi.']],
      dialog: [['A', '오늘 날씨가 어때요?', 'Bugun havo qanday?'], ['B', '비가 와요. 추워요.', 'Yomg‘ir yog‘yapti. Sovuq.'], ['A', '내일은 어때요?', 'Ertaga-chi?'], ['B', '내일은 맑을 거예요.', 'Ertaga ochiq bo‘ladi.']],
      writing: [['Yozing: Bugun havo qanday?', ['오늘 날씨가 어때요', '날씨가 어때요'], '날씨 + 가 + 어때요'], ['Yozing: Sovuq.', '추워요'], ['Yozing: Yomg‘ir yog‘yapti.', ['비가 와요'], '비 + 가 + 와요']],
    }),
    mk({
      id: 'ko.u11l3', titleUz: 'Ish jadvali', canDoUz: 'Ishga nechada kelib-ketishingizni aytib, jadvalni so‘ray olasiz', minutes: 10,
      blocks: [
        { title: '부터 / 까지 = “-dan / -gacha”', body: ['Vaqt oralig‘i: 아홉 시부터 여섯 시까지 일해요 — “9 dan 6 gacha ishlayman”. Qo‘shimchalar so‘zga yopishtiriladi, o‘zbekchadagi “-dan / -gacha” kabi.', 'Aniq vaqt nuqtasi — 에: 여덟 시에 출근해요 — “Soat 8 da ishga kelaman”. Esda tuting: soat — sof koreys sanog‘i (여덟, 아홉, 여섯).'] },
        { title: 'Ish so‘zlari', body: ['출근해요 — “ishga keladi”, 퇴근해요 — “ishdan ketadi”, 야근 — “qo‘shimcha ish (kechgacha)”, 점심 — “tushlik”, 휴일 — “dam olish kuni”.', 'Savol: 몇 시에 출근해요? — “Soat nechada ishga kelasiz?”; 몇 시부터 몇 시까지 일해요? — “Nechadan nechagacha ishlaysiz?”.'] },
      ],
      cards: [['출근', 'ishga kelish'], ['퇴근', 'ishdan ketish'], ['야근', 'qo‘shimcha (kechki) ish'], ['점심', 'tushlik'], ['휴일', 'dam olish kuni'], ['몇 시에 출근해요?', 'Soat nechada ishga kelasiz?'], ['여덟 시에 출근해요', 'Soat 8 da ishga kelaman.'], ['여섯 시에 퇴근해요', 'Soat 6 da ishdan ketaman.'], ['몇 시부터 몇 시까지 일해요?', 'Nechadan nechagacha ishlaysiz?'], ['아홉 시부터 여섯 시까지 일해요', '9 dan 6 gacha ishlayman.']],
      sentences: [['아홉 시부터 여섯 시까지 일해요', ['아홉', '시부터', '여섯', '시까지', '일해요'], '9 dan 6 gacha ishlayman.'], ['여덟 시에 출근해요', ['여덟', '시에', '출근해요'], 'Soat 8 da ishga kelaman.'], ['여섯 시에 퇴근해요', ['여섯', '시에', '퇴근해요'], 'Soat 6 da ishdan ketaman.']],
      dialog: [['A', '몇 시에 출근해요?', 'Soat nechada ishga kelasiz?'], ['B', '여덟 시에 출근해요.', 'Soat 8 da.'], ['A', '몇 시에 퇴근해요?', 'Soat nechada ketasiz?'], ['B', '여섯 시에 퇴근해요.', 'Soat 6 da.']],
      writing: [['Yozing: Soat 8 da ishga kelaman.', ['여덟 시에 출근해요'], '여덟 + 시에 + 출근해요'], ['Yozing: Soat nechada ishga kelasiz?', ['몇 시에 출근해요'], '몇 + 시에 + 출근해요'], ['Yozing: Soat 6 da ishdan ketaman.', ['여섯 시에 퇴근해요'], '여섯 + 시에 + 퇴근해요']],
    }),
  ],
};
