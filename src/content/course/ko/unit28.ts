// Qanchalik tez-tez, hobbi, yoqtirish: 자주/가끔/항상/보통, 취미, 좋아해요/싫어해요, 잘해요/못해요.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT28: LangModule = {
  id: 'ko.u28', titleUz: '11-unit: Qanchalik tez-tez, hobbi, yoqtirish', descUz: '항상, 자주, 가끔; hobbi; «yaxshi ko‘raman», «yoqtirmayman»; «yaxshi qilaman», «qila olmayman».',
  lessons: [
    mk({
      id: 'ko.u28l1', titleUz: 'Doim, tez-tez, ba’zan', canDoUz: 'ish qanchalik tez-tez bo‘lishini ayta olasiz: 항상, 보통, 자주, 가끔', minutes: 8,
      blocks: [
        { title: 'Tezlik so‘zlari fe’ldan oldin turadi', body: ['항상 (doim) → 보통 (odatda) → 자주 (tez-tez) → 가끔 (ba’zan). Gapda fe’ldan oldin turadi: 저는 항상 일찍 와요 — «Men doim erta kelaman». 매일 (har kuni) ham shu o‘rinda.', 'Inkor bilan: 거의 안 해요 (deyarli qilmayman) va 전혀 안 해요 (umuman qilmayman).'],
          table: [{ a: '항상', b: 'doim' }, { a: '보통', b: 'odatda' }, { a: '자주', b: 'tez-tez' }, { a: '가끔', b: 'ba’zan' }] },
      ],
      cards: [['항상', 'doim'], ['보통', 'odatda'], ['자주', 'tez-tez'], ['가끔', 'ba’zan'], ['일찍', 'erta'], ['거의 안 해요', 'deyarli qilmayman'], ['저는 항상 일찍 와요', 'Men doim erta kelaman.'], ['보통 일곱 시에 일어나요', 'Odatda soat yettida turaman.'], ['가끔 영화를 봐요', 'Ba’zan film ko‘raman.'], ['자주 만나요', 'Tez-tez uchrashamiz.']],
      sentences: [['저는 항상 일찍 와요', ['저는', '항상', '일찍', '와요'], 'Men doim erta kelaman.'], ['가끔 영화를 봐요', ['가끔', '영화를', '봐요'], 'Ba’zan film ko‘raman.'], ['보통 일곱 시에 일어나요', ['보통', '일곱', '시에', '일어나요'], 'Odatda soat yettida turaman.']],
      dialog: [['A', '보통 몇 시에 일어나요?', 'Odatda soat nechada turasiz?'], ['B', '보통 일곱 시에 일어나요. 항상 일찍 와요.', 'Odatda soat yettida turaman. Doim erta kelaman.'], ['A', '영화를 자주 봐요?', 'Film tez-tez ko‘rasizmi?'], ['B', '아니요, 가끔 봐요.', 'Yo‘q, ba’zan ko‘raman.']],
      writing: [['Yozing: Men doim erta kelaman.', ['저는 항상 일찍 와요'], '항상 + 일찍 + 와요'], ['Yozing: Ba’zan film ko‘raman.', ['가끔 영화를 봐요'], '가끔 + 영화를 + 봐요'], ['Yozing: Odatda soat yettida turaman.', ['보통 일곱 시에 일어나요'], '보통 + 일곱 시에 + 일어나요']],
    }),
    mk({
      id: 'ko.u28l2', titleUz: 'Hobbi: 취미가 뭐예요?', canDoUz: 'hobbingizni aytasiz va so‘raysiz: 제 취미는 축구예요', minutes: 8,
      blocks: [
        { title: 'Hobbi', body: ['취미 — hobbi. Savol: 취미가 뭐예요? Javob: 제 취미는 축구예요. («Mening hobbim — futbol».) Mashhur hobbilar: 축구 (futbol), 요리 (pazandalik), 여행 (sayohat), 노래 (qo‘shiq), 영화 (kino), 운동 (mashq).', '«…해요» fe’li ko‘pincha: 요리해요 (pishiraman), 운동해요 (mashq qilaman), 여행해요 (sayohat qilaman).'] },
      ],
      cards: [['취미', 'hobbi'], ['축구', 'futbol'], ['요리', 'pazandalik'], ['여행', 'sayohat'], ['운동', 'mashq, sport'], ['취미가 뭐예요?', 'Hobbingiz nima?'], ['제 취미는 축구예요', 'Mening hobbim — futbol.'], ['요리해요', 'Pishiraman.'], ['여행해요', 'Sayohat qilaman.'], ['같이', 'birga']],
      sentences: [['제 취미는 축구예요', ['제', '취미는', '축구예요'], 'Mening hobbim — futbol.'], ['주말에 운동해요', ['주말에', '운동해요'], 'Dam olish kunlari mashq qilaman.']],
      dialog: [['A', '취미가 뭐예요?', 'Hobbingiz nima?'], ['B', '제 취미는 요리예요. 선생님은요?', 'Mening hobbim — pazandalik. Siz-chi?'], ['A', '저는 축구를 좋아해요.', 'Men futbolni yaxshi ko‘raman.'], ['B', '주말에 같이 해요!', 'Dam olish kunlari birga qilaylik!']],
      writing: [['Yozing: Hobbingiz nima?', ['취미가 뭐예요'], '취미 + 가 + 뭐예요'], ['Yozing: Mening hobbim — futbol.', ['제 취미는 축구예요'], '제 + 취미는 + 축구예요'], ['Yozing: Pishiraman.', ['요리해요'], '요리 + 해요']],
    }),
    mk({
      id: 'ko.u28l3', titleUz: 'Yoqtirish va qila olish: 좋아해요, 잘해요', canDoUz: 'nimani yoqtirishingizni va nimani yaxshi qila olishingizni ayta olasiz', minutes: 9,
      blocks: [
        { title: 'Yoqtirish: ot + 을/를 + 좋아해요', body: ['Yoqtirish: 축구를 좋아해요 (futbolni yaxshi ko‘raman). Yoqtirmaslik: 싫어해요 (yoqtirmayman). Unli bilan tugasa 를 (요리를), undosh bilan 을 (밥을).', 'Qobiliyat: 잘해요 (yaxshi qilaman) va 못해요 (qila olmayman): 한국어를 잘해요, 요리를 못해요. «잘» — yaxshi, «못» — ham «qila olmayman» uchun fe’l oldidan qo‘yiladi.'],
          table: [{ a: '축구를 좋아해요', b: 'futbolni yaxshi ko‘raman' }, { a: '커피를 싫어해요', b: 'qahvani yoqtirmayman' }, { a: '한국어를 잘해요', b: 'koreyschani yaxshi bilaman' }, { a: '요리를 못해요', b: 'pishira olmayman' }] },
      ],
      cards: [['좋아해요', 'yaxshi ko‘raman'], ['싫어해요', 'yoqtirmayman'], ['잘해요', 'yaxshi qilaman'], ['못해요', 'qila olmayman'], ['축구를 좋아해요', 'Futbolni yaxshi ko‘raman.'], ['커피를 싫어해요', 'Qahvani yoqtirmayman.'], ['한국어를 잘해요', 'Koreyschani yaxshi bilaman.'], ['요리를 못해요', 'Pishira olmayman.'], ['노래를 잘해요', 'Yaxshi qo‘shiq aytaman.'], ['그런데', 'lekin'], ['부러워요', 'havasim keladi']],
      sentences: [['축구를 좋아해요', ['축구를', '좋아해요'], 'Futbolni yaxshi ko‘raman.'], ['한국어를 잘해요', ['한국어를', '잘해요'], 'Koreyschani yaxshi bilaman.'], ['요리를 못해요', ['요리를', '못해요'], 'Pishira olmayman.']],
      dialog: [['A', '한국어를 잘해요?', 'Koreyschani yaxshi bilasizmi?'], ['B', '조금 잘해요. 그런데 요리를 못해요.', 'Biroz yaxshi bilaman. Lekin pishira olmayman.'], ['A', '저는 요리를 좋아해요.', 'Men pazandalikni yaxshi ko‘raman.'], ['B', '우와, 부러워요!', 'Voy, havasim keladi!']],
      writing: [['Yozing: Futbolni yaxshi ko‘raman.', ['축구를 좋아해요'], '축구 + 를 + 좋아해요'], ['Yozing: Koreyschani yaxshi bilaman.', ['한국어를 잘해요'], '한국어 + 를 + 잘해요'], ['Yozing: Pishira olmayman.', ['요리를 못해요'], '요리 + 를 + 못해요']],
    }),
  ],
};
