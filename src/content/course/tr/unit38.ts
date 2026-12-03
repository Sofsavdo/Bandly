import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT38: LangModule = {
  id: 'tr.u38', titleUz: '38-unit: Do‘konda: qaytarish va shikoyat', descUz: 'O‘lcham almashtirish, qaytarish, kafolat va muloyim shikoyat.',
  lessons: [
    mk({
      id: 'tr.u38l1', titleUz: 'Almashtirish', canDoUz: 'mahsulotni boshqa o‘lcham yoki rangga almashtira olasiz', minutes: 9,
      blocks: [{ title: 'Değiştirmek', body: ['değiştirmek — almashtirmoq: Bunu değiştirebilir miyim? — Buni almashtirsam bo‘ladimi?', 'büyük gelmek — katta kelmoq, dar gelmek — tor kelmoq: Bu pantolon bana dar geldi.'] }, { title: 'Bilasizmi?', body: ['Turkiyada ko‘p do‘konlarda kiyimni chekni ko‘rsatib, odatda 14–30 kun ichida almashtirish mumkin. Shuning uchun xarid chekini (fiş) tashlab yubormang.'] }],
      cards: [['değiştirmek', 'almashtirmoq'], ['Bunu değiştirebilir miyim?', 'Buni almashtirsam bo‘ladimi?'], ['fiş', 'chek'], ['Fişiniz var mı?', 'Chekingiz bormi?'], ['dar', 'tor'], ['bol', 'keng'], ['büyük geldi', 'katta keldi'], ['dar geldi', 'tor keldi'], ['bir beden büyük', 'bir o‘lcham katta'], ['başka renk', 'boshqa rang'], ['stok', 'omborda bor-yo‘qligi'], ['Stokta yok.', 'Omborda qolmagan.']],
      sentences: [['Bu pantolon bana dar geldi.', ['Bu', 'pantolon', 'bana', 'dar', 'geldi.'], 'Bu shim menga tor keldi.'], ['Bir beden büyüğünü alabilir miyim?', ['Bir', 'beden', 'büyüğünü', 'alabilir', 'miyim?'], 'Bir o‘lcham kattasini olsam bo‘ladimi?']],
      dialog: [['A', 'Merhaba, bu pantolonu değiştirebilir miyim? Dar geldi.', 'Salom, bu shimni almashtirsam bo‘ladimi? Tor keldi.'], ['B', 'Tabii. Fişiniz var mı?', 'Albatta. Chekingiz bormi?'], ['A', 'Evet, buyurun. Bir beden büyüğü var mı?', 'Ha, marhamat. Bir o‘lcham kattasi bormi?'], ['B', 'Maalesef stokta yok. Başka renk olur mu?', 'Afsuski, omborda qolmagan. Boshqa rang bo‘ladimi?']],
      writing: [['Turkcha «Bu shim menga tor keldi» deb yozing', 'Bu pantolon bana dar geldi'], ['Turkcha «Buni almashtirsam bo‘ladimi» deb yozing', 'Bunu değiştirebilir miyim'], ['Turkcha «chek» deb yozing', 'fiş']],
    }),
    mk({
      id: 'tr.u38l2', titleUz: 'Qaytarish va pulni olish', canDoUz: 'mahsulotni qaytarib, pulingizni so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'İade', body: ['iade etmek — qaytarmoq, para iadesi — pulni qaytarish: Parayı iade eder misiniz? — Pulni qaytarib bera olasizmi?', 'garanti — kafolat: Garantisi var mı? — Kafolati bormi? bozuk çıktı — buzuq chiqdi.'] }],
      cards: [['iade', 'qaytarish'], ['iade etmek', 'qaytarmoq'], ['para iadesi', 'pulni qaytarish'], ['garanti', 'kafolat'], ['Garantisi var mı?', 'Kafolati bormi?'], ['bozuk çıktı', 'buzuq chiqdi'], ['çalışmıyor', 'ishlamayapti'], ['kutu', 'quti'], ['kullanmak', 'ishlatmoq'], ['hiç kullanmadım', 'umuman ishlatmadim'], ['kartınıza iade', 'kartangizga qaytarish'], ['Parayı iade eder misiniz?', 'Pulni qaytarib bera olasizmi?']],
      sentences: [['Bu telefon bozuk çıktı.', ['Bu', 'telefon', 'bozuk', 'çıktı.'], 'Bu telefon buzuq chiqdi.'], ['Parayı iade eder misiniz?', ['Parayı', 'iade', 'eder', 'misiniz?'], 'Pulni qaytarib bera olasizmi?']],
      dialog: [['A', 'Dün bu kulaklığı aldım ama çalışmıyor.', 'Kecha bu quloqchinni oldim, lekin ishlamayapti.'], ['B', 'Kutusu ve fişi var mı?', 'Qutisi va cheki bormi?'], ['A', 'Evet. Hiç kullanmadım. Parayı iade eder misiniz?', 'Ha. Umuman ishlatmadim. Pulni qaytarib bera olasizmi?'], ['B', 'Tabii, kartınıza iade ediyoruz.', 'Albatta, kartangizga qaytaramiz.']],
      writing: [['Turkcha «Bu telefon buzuq chiqdi» deb yozing', 'Bu telefon bozuk çıktı'], ['Turkcha «Pulni qaytarib bera olasizmi» deb yozing', 'Parayı iade eder misiniz'], ['Turkcha «kafolat» deb yozing', 'garanti']],
    }),
    mk({
      id: 'tr.u38l3', titleUz: 'Muloyim shikoyat', canDoUz: 'xizmatdan norozilikni muloyim bildira olasiz', minutes: 9,
      blocks: [{ title: 'Şikayet etmek', body: ['şikayet etmek — shikoyat qilmoq. Muloyim boshlash: Kusura bakmayın ama… — Kechirasiz-u, lekin…', 'Müdürle görüşebilir miyim? — Boshliq bilan gaplashsam bo‘ladimi? memnun değilim — mamnun emasman.'] }],
      cards: [['şikayet', 'shikoyat'], ['şikayet etmek', 'shikoyat qilmoq'], ['Kusura bakmayın.', 'Kechirasiz (xafa bo‘lmang).'], ['memnun değilim', 'mamnun emasman'], ['hizmet', 'xizmat'], ['kötü', 'yomon'], ['soğuk geldi', 'sovuq keldi'], ['beklemek', 'kutmoq'], ['yarım saattir', 'yarim soatdan beri'], ['Müdürle görüşebilir miyim?', 'Boshliq bilan gaplashsam bo‘ladimi?'], ['hemen ilgileniyorum', 'darhol shug‘ullanaman'], ['özür', 'uzr']],
      sentences: [['Kusura bakmayın ama yemek soğuk geldi.', ['Kusura', 'bakmayın', 'ama', 'yemek', 'soğuk', 'geldi.'], 'Kechirasiz-u, lekin ovqat sovuq keldi.'], ['Yarım saattir bekliyoruz.', ['Yarım', 'saattir', 'bekliyoruz.'], 'Yarim soatdan beri kutyapmiz.']],
      dialog: [['A', 'Kusura bakmayın ama yarım saattir bekliyoruz.', 'Kechirasiz-u, lekin yarim soatdan beri kutyapmiz.'], ['B', 'Çok özür dilerim. Hemen ilgileniyorum.', 'Uzr so‘rayman. Darhol shug‘ullanaman.'], ['A', 'Yemek de soğuk geldi. Hizmetten memnun değilim.', 'Ovqat ham sovuq keldi. Xizmatdan mamnun emasman.'], ['B', 'Haklısınız. Yemeği değiştiriyoruz, tatlı da bizden.', 'Haqsiz. Ovqatni almashtiramiz, shirinlik ham bizdan.']],
      writing: [['Turkcha «Kechirasiz-u, lekin ovqat sovuq keldi» deb yozing', 'Kusura bakmayın ama yemek soğuk geldi'], ['Turkcha «Yarim soatdan beri kutyapmiz» deb yozing', 'Yarım saattir bekliyoruz'], ['Turkcha «shikoyat» deb yozing', 'şikayet']],
    }),
  ],
};
