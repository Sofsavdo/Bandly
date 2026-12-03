import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT4: LangModule = {
  id: 'tr.u4', titleUz: '4-unit: Narsalar va joylar', descUz: '«Bu ne?», narsaning qayerdaligi (-da/-de) va ko‘plik (-lar/-ler).',
  lessons: [
    mk({
      id: 'tr.u4l1', titleUz: 'Bu nima?', canDoUz: 'atrofdagi narsalarni nomlay olasiz: Bu bir kalem, Bu kitap değil', minutes: 9,
      blocks: [{ title: 'Bu ne? — Bu bir …', body: ['Bu ne? — Bu nima? Bu bir kalem — Bu ruchka (bir — «bitta», ko‘pincha aytiladi).', 'Inkor: değil — emas. Bu kitap değil — Bu kitob emas.', 'Savol: Bu kitap mı? — Bu kitobmi?'] }, { title: 'Bilasizmi?', body: ['Turkcha va o‘zbekchada yuzlab umumiy so‘z bor: kitap — kitob, kalem — qalam, defter — daftar, hesap — hisob. Ko‘pi ikki tilga ham arab va fors tillaridan kirgan.'] }],
      cards: [['Bu ne?', 'Bu nima?'], ['kalem', 'ruchka, qalam'], ['defter', 'daftar'], ['masa', 'stol'], ['sandalye', 'stul'], ['çanta', 'sumka'], ['anahtar', 'kalit'], ['kapı', 'eshik'], ['pencere', 'deraza'], ['değil', 'emas'], ['Bu bir kalem.', 'Bu ruchka.'], ['Bu kitap mı?', 'Bu kitobmi?'], ['Bu kitap değil.', 'Bu kitob emas.']],
      sentences: [['Bu bir kalem.', ['Bu', 'bir', 'kalem.'], 'Bu ruchka.'], ['Bu kitap değil.', ['Bu', 'kitap', 'değil.'], 'Bu kitob emas.']],
      dialog: [['A', 'Bu ne?', 'Bu nima?'], ['B', 'Bu bir çanta.', 'Bu sumka.'], ['A', 'Bu kitap mı?', 'Bu kitobmi?'], ['B', 'Hayır, bu kitap değil. Bu defter.', 'Yo‘q, bu kitob emas. Bu daftar.']],
      writing: [['Turkcha «Bu ruchka» deb yozing', 'Bu bir kalem'], ['Turkcha «Bu kitob emas» deb yozing', 'Bu kitap değil'], ['Turkcha «kalit» deb yozing', 'anahtar'], ['Turkcha «stol» deb yozing', 'masa']],
    }),
    mk({
      id: 'tr.u4l2', titleUz: 'Qayerda? -da / -de', canDoUz: 'narsa qayerdaligini ayta olasiz: Anahtar çantada, Telefon masanın üstünde', minutes: 9,
      blocks: [{ title: 'Joy: -da/-de (-ta/-te)', body: ['Nerede? — Qayerda? Joy qo‘shimchasi: masa → masada (stolda), ev → evde (uyda). Jarangsiz undoshdan keyin -ta/-te: kitap → kitapta.', 'burada — bu yerda, orada — u yerda.', 'Aniq joy: masanın üstünde — stolning ustida, çantanın içinde — sumkaning ichida, masanın altında — stolning ostida, kapının yanında — eshikning yonida.'] }],
      cards: [['nerede', 'qayerda'], ['masada', 'stolda'], ['evde', 'uyda'], ['çantada', 'sumkada'], ['burada', 'bu yerda'], ['orada', 'u yerda'], ['içinde', 'ichida'], ['üstünde', 'ustida'], ['altında', 'ostida'], ['yanında', 'yonida'], ['Anahtar nerede?', 'Kalit qayerda?'], ['Kalem masada.', 'Ruchka stolda.']],
      sentences: [['Anahtar çantada.', ['Anahtar', 'çantada.'], 'Kalit sumkada.'], ['Telefon masanın üstünde.', ['Telefon', 'masanın', 'üstünde.'], 'Telefon stolning ustida.']],
      dialog: [['A', 'Anahtar nerede?', 'Kalit qayerda?'], ['B', 'Çantada mı?', 'Sumkadami?'], ['A', 'Hayır, çantada değil.', 'Yo‘q, sumkada emas.'], ['B', 'Burada! Masanın üstünde.', 'Mana! Stolning ustida.']],
      writing: [['Turkcha «Kalit sumkada» deb yozing', 'Anahtar çantada'], ['Turkcha «Telefon stolning ustida» deb yozing', 'Telefon masanın üstünde'], ['Turkcha «uyda» deb yozing', 'evde'], ['Turkcha «qayerda» deb yozing', 'nerede']],
    }),
    mk({
      id: 'tr.u4l3', titleUz: 'Ko‘plik: -lar / -ler', canDoUz: 'ko‘plik shaklini ishlata olasiz va «…da nechta … bor?» deb so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Ko‘plik', body: ['Yo‘g‘on unlidan keyin -lar: kitap → kitaplar, çocuk → çocuklar. Ingichka unlidan keyin -ler: ev → evler, kalem → kalemler.', 'Raqamdan keyin ko‘plik qo‘shilmaydi (o‘zbekchadagidek): on öğrenci — o‘nta talaba.', 'çok — ko‘p, az — oz: Burada çok kitap var — Bu yerda kitob ko‘p.'] }],
      cards: [['kitaplar', 'kitoblar'], ['kalemler', 'ruchkalar'], ['evler', 'uylar'], ['çocuklar', 'bolalar'], ['sınıf', 'sinf, sinfxona'], ['okul', 'maktab'], ['az', 'oz'], ['Sınıfta kaç öğrenci var?', 'Sinfda nechta talaba bor?'], ['Sınıfta on öğrenci var.', 'Sinfda o‘nta talaba bor.'], ['Burada çok kitap var.', 'Bu yerda kitob ko‘p.'], ['Okulda üç sınıf var.', 'Maktabda uchta sinf bor.']],
      sentences: [['Sınıfta on öğrenci var.', ['Sınıfta', 'on', 'öğrenci', 'var.'], 'Sinfda o‘nta talaba bor.'], ['Burada çok kitap var.', ['Burada', 'çok', 'kitap', 'var.'], 'Bu yerda kitob ko‘p.']],
      dialog: [['A', 'Okulda kaç sınıf var?', 'Maktabda nechta sinf bor?'], ['B', 'Okulda on sınıf var.', 'Maktabda o‘nta sinf bor.'], ['A', 'Sınıfta kaç öğrenci var?', 'Sinfda nechta talaba bor?'], ['B', 'Yirmi öğrenci var.', 'Yigirmata talaba bor.']],
      writing: [['Turkcha «Sinfda o‘nta talaba bor» deb yozing', 'Sınıfta on öğrenci var'], ['Turkcha «Bu yerda kitob ko‘p» deb yozing', 'Burada çok kitap var'], ['Turkcha «uylar» deb yozing', 'evler'], ['Turkcha «bolalar» deb yozing', 'çocuklar']],
    }),
  ],
};
