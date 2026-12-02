import type { LangModule } from '../../../lang/types';
import { mk } from './make';

// Ixtiyoriy kasb moduli: haydovchi va ombor. Asosiy kursdan keyin ochiladi; boshqa kasb modullariga bog‘liq emas.
export const KASB_FAHRER: LangModule = {
  id: 'de.k3', titleUz: 'Kasb: haydovchi va ombor', descUz: 'Ixtiyoriy modul. Yuk mashinasi haydovchisi, kuryer va ombor ishchisi uchun: yo‘l, yetkazib berish, ombor va mijoz bilan aloqa.', level: 'A2', optional: true,
  lessons: [
    mk({
      id: 'de.k3l1', titleUz: 'Haydovchilik va yo‘l', canDoUz: 'haydovchilik guvohnomangiz va yo‘ldagi vaziyatni ayta olasiz',
      blocks: [
        { title: 'Haydovchi so‘zlari', body: ['der Führerschein = haydovchilik guvohnomasi; der Lkw = yuk mashinasi (Lastkraftwagen qisqartmasi, «el-ka-ve» deb o‘qiladi); die Tankstelle = yoqilg‘i quyish shoxobchasi; tanken = yoqilg‘i quymoq; die Autobahn = avtomagistral; der Stau = tirbandlik.', 'Foydali gaplar: «Ich habe einen Führerschein», «Ich fahre einen Lkw», «Ich muss tanken», «Auf der Autobahn ist Stau».'],
          table: [{ a: 'der Führerschein', b: 'haydovchilik guvohnomasi' }, { a: 'der Lkw', b: 'yuk mashinasi' }, { a: 'die Tankstelle', b: 'yoqilg‘i shoxobchasi' }, { a: 'der Stau', b: 'tirbandlik' }] },
      ],
      cards: [['der Führerschein', 'haydovchilik guvohnomasi'], ['der Lkw', 'yuk mashinasi'], ['die Tankstelle', 'yoqilg‘i quyish shoxobchasi'], ['die Autobahn', 'avtomagistral'], ['der Stau', 'tirbandlik'], ['Ich habe einen Führerschein.', 'Menda haydovchilik guvohnomasi bor.'], ['Ich fahre einen Lkw.', 'Men yuk mashinasi haydayman.'], ['Ich muss tanken.', 'Men yoqilg‘i quyishim kerak.'], ['Auf der Autobahn ist Stau.', 'Avtomagistralda tirbandlik.'], ['Wo ist die Tankstelle?', 'Yoqilg‘i quyish shoxobchasi qayerda?']],
      sentences: [['Ich fahre einen Lkw.', ['Ich', 'fahre', 'einen', 'Lkw.'], 'Men yuk mashinasi haydayman.'], ['Ich muss tanken.', ['Ich', 'muss', 'tanken.'], 'Men yoqilg‘i quyishim kerak.'], ['Auf der Autobahn ist Stau.', ['Auf', 'der', 'Autobahn', 'ist', 'Stau.'], 'Avtomagistralda tirbandlik.']],
      dialog: [['A', 'Haben Sie einen Führerschein?', 'Haydovchilik guvohnomangiz bormi?'], ['B', 'Ja, ich fahre einen Lkw.', 'Ha, men yuk mashinasi haydayman.'], ['A', 'Ich muss tanken. Wo ist die Tankstelle?', 'Men yoqilg‘i quyishim kerak. Shoxobcha qayerda?'], ['B', 'Dort. Aber auf der Autobahn ist Stau.', 'U yerda. Lekin avtomagistralda tirbandlik.']],
      writing: [['Nemischa «Men yuk mashinasi haydayman» deb yozing', 'Ich fahre einen Lkw'], ['Nemischa «Men yoqilg‘i quyishim kerak» deb yozing', 'Ich muss tanken']],
    }),
    mk({
      id: 'de.k3l2', titleUz: 'Ombor va yetkazib berish', canDoUz: 'omborda posilkalarni sanash, yuklash va yetkazma vaqti haqida gapira olasiz',
      blocks: [
        { title: 'Ombor so‘zlari', body: ['das Paket (ko‘plik: die Pakete) = posilka; die Lieferung = yetkazib berish; das Regal = javon; der Lagerarbeiter = ombor ishchisi. Fe’llar: zählen (sanamoq), laden (yuklamoq).', 'Foydali gaplar: «Wie viele Pakete?» (Nechta posilka?), «Ich zähle die Pakete» (Posilkalarni sanayman), «Die Lieferung kommt um zehn Uhr» (Yetkazma soat o‘nda keladi), «Ich lade die Pakete in den Lkw» (Posilkalarni yuk mashinasiga yuklayman).'],
          table: [{ a: 'das Paket / die Pakete', b: 'posilka / posilkalar' }, { a: 'die Lieferung', b: 'yetkazma' }, { a: 'das Regal', b: 'javon' }, { a: 'zählen', b: 'sanamoq' }] },
      ],
      cards: [['das Paket', 'posilka'], ['die Lieferung', 'yetkazib berish'], ['das Regal', 'javon'], ['der Lagerarbeiter', 'ombor ishchisi'], ['Die Lieferung kommt um zehn Uhr.', 'Yetkazma soat o‘nda keladi.'], ['Ich lade die Pakete in den Lkw.', 'Men posilkalarni yuk mashinasiga yuklayman.'], ['Die Pakete sind im Regal.', 'Posilkalar javonda.'], ['Wie viele Pakete?', 'Nechta posilka?'], ['Ich zähle die Pakete.', 'Men posilkalarni sanayman.'], ['Ich arbeite als Lagerarbeiter.', 'Men ombor ishchisi bo‘lib ishlayman.']],
      sentences: [['Ich zähle die Pakete.', ['Ich', 'zähle', 'die', 'Pakete.'], 'Men posilkalarni sanayman.'], ['Die Lieferung kommt um zehn Uhr.', ['Die', 'Lieferung', 'kommt', 'um', 'zehn', 'Uhr.'], 'Yetkazma soat o‘nda keladi.'], ['Ich lade die Pakete in den Lkw.', ['Ich', 'lade', 'die', 'Pakete', 'in', 'den', 'Lkw.'], 'Men posilkalarni yuk mashinasiga yuklayman.']],
      dialog: [['A', 'Wie viele Pakete sind im Regal?', 'Javonda nechta posilka bor?'], ['B', 'Ich zähle die Pakete. Es sind zwanzig.', 'Posilkalarni sanayman. Yigirmata.'], ['A', 'Die Lieferung kommt um zehn Uhr.', 'Yetkazma soat o‘nda keladi.'], ['B', 'Gut. Dann lade ich die Pakete in den Lkw.', 'Yaxshi. Unda posilkalarni yuk mashinasiga yuklayman.']],
      writing: [['Nemischa «Men posilkalarni sanayman» deb yozing', 'Ich zähle die Pakete'], ['Nemischa «Nechta posilka?» deb yozing', 'Wie viele Pakete']],
    }),
    mk({
      id: 'de.k3l3', titleUz: 'Manzil, marshrut va mijoz', canDoUz: 'kechikish va manzil haqida mijoz yoki dispetcherga qisqa xabar bera olasiz',
      blocks: [
        { title: 'Mijoz va vaqt', body: ['der Kunde = mijoz; die Adresse = manzil; die Route = marshrut. pünktlich = o‘z vaqtida; spät = kech; «zu spät» = kechikib.', 'Foydali gaplar: «Ich bin pünktlich» (O‘z vaqtida keldim), «Ich bin zu spät» (Kechikdim), «Ich bin im Stau» (Tirbandlikdaman), «Der Kunde wartet» (Mijoz kutyapti), «Wie ist die Adresse?» (Manzil qanday?).'],
          table: [{ a: 'pünktlich', b: 'o‘z vaqtida' }, { a: 'zu spät', b: 'kechikib' }, { a: 'der Kunde', b: 'mijoz' }, { a: 'die Adresse', b: 'manzil' }] },
      ],
      cards: [['der Kunde', 'mijoz'], ['die Adresse', 'manzil'], ['die Route', 'marshrut'], ['pünktlich', 'o‘z vaqtida'], ['Ich bin pünktlich.', 'Men o‘z vaqtida keldim.'], ['Ich bin zu spät.', 'Men kechikdim.'], ['Der Kunde wartet.', 'Mijoz kutyapti.'], ['Wie ist die Adresse?', 'Manzil qanday?'], ['Ich bin im Stau.', 'Men tirbandlikdaman.']],
      sentences: [['Der Kunde wartet.', ['Der', 'Kunde', 'wartet.'], 'Mijoz kutyapti.'], ['Ich bin im Stau.', ['Ich', 'bin', 'im', 'Stau.'], 'Men tirbandlikdaman.'], ['Wie ist die Adresse?', ['Wie', 'ist', 'die', 'Adresse?'], 'Manzil qanday?']],
      dialog: [['A', 'Wo sind Sie? Der Kunde wartet.', 'Qayerdasiz? Mijoz kutyapti.'], ['B', 'Ich bin im Stau. Leider bin ich zu spät.', 'Men tirbandlikdaman. Afsuski, kechikaman.'], ['A', 'Schade! Ich rufe ihn an.', 'Afsus! Unga qo‘ng‘iroq qilaman.'], ['B', 'Danke. Wie ist die Adresse?', 'Rahmat. Manzil qanday?']],
      writing: [['Nemischa «Mijoz kutyapti» deb yozing', 'Der Kunde wartet'], ['Nemischa «Men tirbandlikdaman» deb yozing', 'Ich bin im Stau']],
    }),
  ],
};
