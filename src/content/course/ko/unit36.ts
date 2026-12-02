// Ish sohalari: dehqonchilik, qurilish va zavod (EPS yo'nalishlari) — kundalik ish iboralari.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT36: LangModule = {
  id: 'ko.u36', titleUz: '36-unit: Dehqonchilik, qurilish va zavod ishi', descUz: 'Ferma, qurilish maydoni va zavodda kerak bo‘ladigan so‘zlar: «sug‘orish», «g‘isht terish», «qadoqlash».',
  lessons: [
    mk({
      id: 'ko.u36l1', titleUz: 'Ferma va dala', canDoUz: 'ferma va dala ishlarini nomlay olasiz: 밭에서 일해요, 물을 줘요, 수확해요', minutes: 9,
      blocks: [
        { title: 'Ferma so‘zlari', body: ['농장 — ferma, 밭 — dala (ekin yeri), 비닐하우스 — issiqxona, 씨앗 — urug‘, 소 — sigir, 닭 — tovuq. Ishlar: 물을 줘요 (sug‘oraman), 수확해요 (hosil yig‘aman), 씨앗을 심어요 (urug‘ ekaman).', 'Qolip: joy + 에서 + 일해요 — «…da ishlayman»: 밭에서 일해요, 농장에서 일해요, 비닐하우스에서 일해요.'] },
      ],
      cards: [['농장', 'ferma'], ['밭', 'dala'], ['비닐하우스', 'issiqxona'], ['씨앗', 'urug‘'], ['소', 'sigir, mol'], ['닭', 'tovuq'], ['밭에서 일해요', 'Dalada ishlayman.'], ['물을 줘요', 'Sug‘oraman.'], ['수확해요', 'Hosil yig‘aman.'], ['씨앗을 심어요', 'Urug‘ ekaman.']],
      sentences: [['밭에서 일해요', ['밭에서', '일해요'], 'Dalada ishlayman.'], ['아침에 물을 줘요', ['아침에', '물을', '줘요'], 'Ertalab sug‘oraman.']],
      dialog: [['A', '어디에서 일해요?', 'Qayerda ishlaysiz?'], ['B', '농장에서 일해요.', 'Fermada ishlayman.'], ['A', '무슨 일을 해요?', 'Qanday ish qilasiz?'], ['B', '아침에 물을 주고 오후에 수확해요.', 'Ertalab sug‘oraman, tushdan keyin hosil yig‘aman.']],
      writing: [['Yozing: Dalada ishlayman.', ['밭에서 일해요'], '밭 + 에서 + 일해요'], ['Yozing: Sug‘oraman.', ['물을 줘요'], '물 + 을 + 줘요'], ['Yozing: Hosil yig‘aman.', ['수확해요'], '수확 + 해요']],
    }),
    mk({
      id: 'ko.u36l2', titleUz: 'Qurilish maydoni', canDoUz: 'qurilishdagi ishlarni nomlay olasiz: 벽돌을 쌓아요, 시멘트를 섞어요, 용접해요', minutes: 9,
      blocks: [
        { title: 'Qurilish so‘zlari', body: ['건설 현장 — qurilish maydoni, 벽돌 — g‘isht, 시멘트 — tsement, 철근 — armatura, 용접 — payvandlash, 페인트 — bo‘yoq. Ishlar: 벽돌을 쌓아요 (g‘isht teraman), 시멘트를 섞어요 (tsement aralashtiraman), 용접해요 (payvandlayman), 페인트를 칠해요 (bo‘yayman).', 'Xavfsizlik: 안전모를 써요 (kaska kiyaman) — 13-unitdan eslang.'] },
      ],
      cards: [['건설 현장', 'qurilish maydoni'], ['벽돌', 'g‘isht'], ['시멘트', 'tsement'], ['철근', 'armatura'], ['용접', 'payvandlash'], ['벽돌을 쌓아요', 'G‘isht teraman.'], ['시멘트를 섞어요', 'Tsement aralashtiraman.'], ['용접해요', 'Payvandlayman.'], ['페인트를 칠해요', 'Bo‘yayman.']],
      sentences: [['벽돌을 쌓아요', ['벽돌을', '쌓아요'], 'G‘isht teraman.'], ['시멘트를 섞어요', ['시멘트를', '섞어요'], 'Tsement aralashtiraman.']],
      dialog: [['A', '오늘 뭐 해요?', 'Bugun nima qilasiz?'], ['B', '건설 현장에서 벽돌을 쌓아요.', 'Qurilish maydonida g‘isht teraman.'], ['A', '안전모를 써요?', 'Kaska kiyasizmi?'], ['B', '네, 항상 써요.', 'Ha, doim kiyaman.']],
      writing: [['Yozing: G‘isht teraman.', ['벽돌을 쌓아요'], '벽돌 + 을 + 쌓아요'], ['Yozing: Payvandlayman.', ['용접해요'], '용접 + 해요'], ['Yozing: Tsement aralashtiraman.', ['시멘트를 섞어요'], '시멘트 + 를 + 섞어요']],
    }),
    mk({
      id: 'ko.u36l3', titleUz: 'Zavod: qadoqlash, yig‘ish, tekshirish', canDoUz: 'zavoddagi ishlarni nomlay olasiz: 포장해요, 조립해요, 검사해요, 불량이에요', minutes: 9,
      blocks: [
        { title: 'Zavod so‘zlari', body: ['공장 — zavod, 포장 — qadoqlash, 조립 — yig‘ish (montaj), 검사 — tekshirish, 불량 — brak (nuqsonli). Ishlar: 포장해요 (qadoqlayman), 조립해요 (yig‘aman), 검사해요 (tekshiraman). Hammasi «ot + 해요» qolipi.', 'Nuqson haqida: 불량이에요 — «brak». 불량이 있어요 — «brak bor». Boshliqqa xabar: 불량이 있어요. 확인해 주세요. (Brak bor. Tekshirib bering.)'] },
      ],
      cards: [['공장', 'zavod'], ['포장', 'qadoqlash'], ['조립', 'yig‘ish (montaj)'], ['검사', 'tekshirish'], ['불량', 'brak'], ['포장해요', 'Qadoqlayman.'], ['조립해요', 'Yig‘aman.'], ['검사해요', 'Tekshiraman.'], ['불량이 있어요', 'Brak bor.']],
      sentences: [['불량이 있어요', ['불량이', '있어요'], 'Brak bor.'], ['공장에서 포장해요', ['공장에서', '포장해요'], 'Zavodda qadoqlayman.']],
      dialog: [['A', '무슨 일을 해요?', 'Qanday ish qilasiz?'], ['B', '공장에서 포장하고 검사해요.', 'Zavodda qadoqlayman va tekshiraman.'], ['A', '문제 없어요?', 'Muammo yo‘qmi?'], ['B', '불량이 있어요. 확인해 주세요.', 'Brak bor. Tekshirib bering.']],
      writing: [['Yozing: Zavodda qadoqlayman.', ['공장에서 포장해요'], '공장 + 에서 + 포장해요'], ['Yozing: Brak bor.', ['불량이 있어요'], '불량 + 이 + 있어요'], ['Yozing: Tekshiraman.', ['검사해요'], '검사 + 해요']],
    }),
  ],
};
