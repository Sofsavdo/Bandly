// 7-unit: transport va yo'l so'rash. Qayerdan/qayerga, yo'l ko'rsatish, necha daqiqa.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT7: LangModule = {
  id: 'ko.u7', titleUz: '7-unit: Transport va yo‘l', descUz: 'Avtobus-metro, “qayerdan keldingiz?”, yo‘l so‘rash va tushunish.',
  lessons: [
    mk({
      id: 'ko.u7l1', titleUz: 'Transport', canDoUz: '“Metroda boraman”, “bekatda tushaman” deb ayta olasiz', minutes: 9,
      blocks: [
        { title: 'Transport nomlari', body: ['버스 (avtobus), 지하철 (metro), 택시 (taksi), 기차 (poyezd), 비행기 (samolyot) — bularning ko‘pi ingliz tilidan o‘zlashgan, shuning uchun eslash oson.', 'Joylar: 역 (bekat, vokzal), 정류장 (avtobus bekati), 공항 (aeroport).'] },
        { title: '타요 va 내려요', body: ['Transportga minish — 타요, tushish — 내려요. Qolip: transport + 을/를 + 타요: 버스를 타요 — “Avtobusga minaman”.', 'Tushish joyi — ot + 에서: 역에서 내려요 — “Bekatda tushaman”. 에서 — “-da/-dan” (harakat sodir bo‘ladigan joy), keyingi darsda batafsil.'] },
      ],
      cards: [['버스', 'avtobus'], ['지하철', 'metro'], ['택시', 'taksi'], ['기차', 'poyezd'], ['비행기', 'samolyot'], ['역', 'bekat, vokzal'], ['공항', 'aeroport'], ['정류장', 'avtobus bekati'], ['타요', 'minadi'], ['내려요', 'tushadi']],
      sentences: [['저는 지하철을 타요', ['저는', '지하철을', '타요'], 'Men metroga minaman.'], ['저는 버스를 타요', ['저는', '버스를', '타요'], 'Men avtobusga minaman.'], ['역에서 내려요', ['역에서', '내려요'], 'Bekatda tushaman.']],
      writing: [['Yozing: avtobus.', '버스'], ['Yozing: Men metroga minaman.', ['저는 지하철을 타요', '지하철을 타요'], '지하철 + 을 + 타요'], ['Yozing: Bekatda tushaman.', ['역에서 내려요'], '역 + 에서 + 내려요']],
    }),
    mk({
      id: 'ko.u7l2', titleUz: 'Qayerdan keldingiz?', canDoUz: '“Qayerdansiz?”, “qayerda ishlaysiz?” savollariga javob bera olasiz', minutes: 10,
      blocks: [
        { title: '에서 — “-dan” va “-da”', body: ['에서 ikki vazifa bajaradi: (1) “-dan” — qayerdan: 우즈베키스탄에서 왔어요 — “O‘zbekistondan keldim”; (2) “-da” — harakat qayerda bo‘ladi: 한국에서 일해요 — “Koreyada ishlayman”.', 'Solishtiring: 에 — “-ga” va turgan joy (집에 있어요), 에서 — “-dan” va harakat joyi (회사에서 일해요).'] },
        { title: 'Savol: 어디', body: ['어디에서 왔어요? — “Qayerdan keldingiz?”; 어디에서 일해요? — “Qayerda ishlaysiz?”; 어디에 가요? — “Qayerga borasiz?”.', 'Uchala savolda 어디 bir xil, farqi qo‘shimchada: -에서 (qayerdan / qayerda), -에 (qayerga).'] },
      ],
      cards: [['어디에서 왔어요?', 'Qayerdan keldingiz?'], ['우즈베키스탄에서 왔어요', 'O‘zbekistondan keldim.'], ['어디에 가요?', 'Qayerga borasiz?'], ['회사에 가요', 'Kompaniyaga boraman.'], ['어디에서 일해요?', 'Qayerda ishlaysiz?'], ['한국에서 일해요', 'Koreyada ishlayman.'], ['학교에서 공부해요', 'Maktabda o‘qiyman.'], ['멀어요', 'uzoq'], ['가까워요', 'yaqin']],
      sentences: [['저는 우즈베키스탄에서 왔어요', ['저는', '우즈베키스탄에서', '왔어요'], 'Men O‘zbekistondan keldim.'], ['저는 한국에서 일해요', ['저는', '한국에서', '일해요'], 'Men Koreyada ishlayman.']],
      dialog: [['A', '어디에서 왔어요?', 'Qayerdan keldingiz?'], ['B', '우즈베키스탄에서 왔어요.', 'O‘zbekistondan keldim.'], ['A', '어디에서 일해요?', 'Qayerda ishlaysiz?'], ['B', '한국에서 일해요.', 'Koreyada ishlayman.']],
      writing: [['Yozing: Qayerdan keldingiz?', ['어디에서 왔어요'], '어디 + 에서 + 왔어요'], ['Yozing: O‘zbekistondan keldim.', ['우즈베키스탄에서 왔어요', '저는 우즈베키스탄에서 왔어요'], '… + 에서 + 왔어요'], ['Yozing: Koreyada ishlayman.', ['한국에서 일해요', '저는 한국에서 일해요'], '한국 + 에서 + 일해요']],
    }),
    mk({
      id: 'ko.u7l3', titleUz: 'Yo‘l so‘rash', canDoUz: 'Notanish odamdan yo‘l so‘rab, “o‘ngga, to‘g‘ri” javobini tushuna olasiz', minutes: 10,
      blocks: [
        { title: 'Yo‘l ko‘rsatish so‘zlari', body: ['오른쪽 (o‘ng tomon), 왼쪽 (chap tomon), 똑바로 (to‘g‘ri). “-(으)로” — “tomon”: 오른쪽으로 가세요 — “O‘ng tomonga boring”.', '가세요 — 가요 ning hurmat shakli: “boring”. Yo‘l ko‘rsatuvchi odam aynan shu shaklda gapiradi.'] },
        { title: 'Muloyim murojaat', body: ['Notanish odamni to‘xtatganda — 실례합니다 (“Kechirasiz”; so‘zma-so‘z “odobni buzaman”). Shundan keyin savol: 지하철역이 어디예요? — “Metro bekati qayerda?”. (Faqat 역이 deyish [여기] — “bu yer” kabi eshitiladi, shuning uchun 지하철역 deyish aniqroq.)', 'Necha daqiqa yo‘l: 얼마나 걸려요? — “Qancha vaqt ketadi?”; 십 분 걸려요 — “O‘n daqiqa ketadi”.'] },
      ],
      cards: [['실례합니다', 'Kechirasiz (murojaat)'], ['오른쪽', 'o‘ng tomon'], ['왼쪽', 'chap tomon'], ['똑바로', 'to‘g‘ri'], ['오른쪽으로 가세요', 'O‘ngga boring.'], ['똑바로 가세요', 'To‘g‘ri boring.'], ['지하철역이 어디예요?', 'Metro bekati qayerda?'], ['얼마나 걸려요?', 'Qancha vaqt ketadi?'], ['십 분 걸려요', 'O‘n daqiqa ketadi.']],
      sentences: [['오른쪽으로 가세요', ['오른쪽으로', '가세요'], 'O‘ngga boring.'], ['똑바로 가세요', ['똑바로', '가세요'], 'To‘g‘ri boring.'], ['역이 어디예요', ['역이', '어디', '예요'], 'Bekat qayerda?']],
      dialog: [['A', '실례합니다. 지하철역이 어디예요?', 'Kechirasiz. Metro bekati qayerda?'], ['B', '똑바로 가세요.', 'To‘g‘ri boring.'], ['A', '얼마나 걸려요?', 'Qancha vaqt ketadi?'], ['B', '십 분 걸려요.', 'O‘n daqiqa ketadi.']],
      writing: [['Yozing: Kechirasiz.', '실례합니다'], ['Yozing: Metro bekati qayerda?', ['지하철역이 어디예요'], '지하철역 + 이 + 어디예요'], ['Yozing: To‘g‘ri boring.', ['똑바로 가세요'], '똑바로 + 가세요']],
    }),
  ],
};
