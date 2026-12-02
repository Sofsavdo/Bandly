import type { LangModule } from '../../../lang/types';
import { mk } from './make';

// Ixtiyoriy kasb moduli: oshxona, restoran va mehmonxona. Asosiy kursdan keyin ochiladi; boshqa kasb modullariga bog‘liq emas.
export const KASB_GASTRO: LangModule = {
  id: 'de.k4', titleUz: 'Kasb: oshxona, restoran va mehmonxona', descUz: 'Ixtiyoriy modul. Oshpaz, ofitsiant, mehmonxona xodimi va tozalovchi uchun: oshxona asboblari, buyurtma qabul qilish, xonalar bilan ishlash.', level: 'A2', optional: true,
  lessons: [
    mk({
      id: 'de.k4l1', titleUz: 'Oshxonada ishlash', canDoUz: 'oshxonada asboblar va oddiy ish jarayonlarini nemischa ayta olasiz',
      blocks: [
        { title: 'Oshxona so‘zlari', body: ['die Küche = oshxona; das Messer = pichoq; der Topf = kastryul; die Pfanne = tova; das Gemüse = sabzavot; das Fleisch = go‘sht.', 'Ish jarayoni: «Ich schneide das Gemüse» (Sabzavotni to‘g‘rayman), «Ich brate das Fleisch in der Pfanne» (Go‘shtni tovada qovuraman), «Das Essen ist fertig» (Ovqat tayyor).'],
          table: [{ a: 'das Messer', b: 'pichoq' }, { a: 'der Topf', b: 'kastryul' }, { a: 'die Pfanne', b: 'tova' }, { a: 'das Gemüse', b: 'sabzavot' }] },
      ],
      cards: [['die Küche', 'oshxona'], ['das Messer', 'pichoq'], ['der Topf', 'kastryul'], ['die Pfanne', 'tova'], ['das Gemüse', 'sabzavot'], ['das Fleisch', 'go‘sht'], ['Ich schneide das Gemüse.', 'Men sabzavotni to‘g‘rayman.'], ['Ich brate das Fleisch in der Pfanne.', 'Men go‘shtni tovada qovuraman.'], ['Das Essen ist fertig.', 'Ovqat tayyor.'], ['Wo ist das Messer?', 'Pichoq qayerda?']],
      sentences: [['Ich schneide das Gemüse.', ['Ich', 'schneide', 'das', 'Gemüse.'], 'Men sabzavotni to‘g‘rayman.'], ['Ich brate das Fleisch in der Pfanne.', ['Ich', 'brate', 'das', 'Fleisch', 'in', 'der', 'Pfanne.'], 'Men go‘shtni tovada qovuraman.'], ['Wo ist das Messer?', ['Wo', 'ist', 'das', 'Messer?'], 'Pichoq qayerda?']],
      dialog: [['A', 'Was machen wir heute?', 'Bugun nima qilamiz?'], ['B', 'Ich schneide das Gemüse. Und Sie?', 'Men sabzavotni to‘g‘rayman. O‘zingiz-chi?'], ['A', 'Ich brate das Fleisch in der Pfanne.', 'Men go‘shtni tovada qovuraman.'], ['B', 'Gut. Das Essen ist bald fertig.', 'Yaxshi. Ovqat tez orada tayyor bo‘ladi.']],
      writing: [['Nemischa «Pichoq qayerda?» deb yozing', 'Wo ist das Messer'], ['Nemischa «Ovqat tayyor» deb yozing', 'Das Essen ist fertig']],
    }),
    mk({
      id: 'de.k4l2', titleUz: 'Restoranda xizmat ko‘rsatish', canDoUz: 'mehmonni kutib olib, menyu bera va buyurtma qabul qila olasiz',
      blocks: [
        { title: 'Ofitsiant iboralari', body: ['der Kellner / die Kellnerin = ofitsiant (erkak / ayol); die Speisekarte = menyu; bestellen = buyurtma bermoq; reservieren = band qilmoq.', 'Mehmonga: «Was möchten Sie bestellen?» (Nima buyurtma qilmoqchisiz?), «Ich bringe die Speisekarte» (Menyuni olib kelaman), «Der Tisch ist reserviert» (Stol band qilingan). Mehmon: «Die Rechnung, bitte» (Hisobni keltiring).'],
          table: [{ a: 'der Kellner / die Kellnerin', b: 'ofitsiant' }, { a: 'die Speisekarte', b: 'menyu' }, { a: 'Die Rechnung, bitte.', b: 'Hisobni keltiring.' }] },
      ],
      cards: [['der Kellner', 'ofitsiant (erkak)'], ['die Kellnerin', 'ofitsiant (ayol)'], ['die Speisekarte', 'menyu'], ['Was möchten Sie bestellen?', 'Nima buyurtma qilmoqchisiz?'], ['Ich bringe die Speisekarte.', 'Men menyuni olib kelaman.'], ['Der Tisch ist reserviert.', 'Stol band qilingan.'], ['Ich möchte einen Tisch reservieren.', 'Men stol band qilmoqchiman.'], ['Die Rechnung, bitte.', 'Hisobni keltiring, iltimos.'], ['Ich arbeite als Kellner.', 'Men ofitsiant bo‘lib ishlayman.']],
      sentences: [['Ich bringe die Speisekarte.', ['Ich', 'bringe', 'die', 'Speisekarte.'], 'Men menyuni olib kelaman.'], ['Der Tisch ist reserviert.', ['Der', 'Tisch', 'ist', 'reserviert.'], 'Stol band qilingan.'], ['Was möchten Sie bestellen?', ['Was', 'möchten', 'Sie', 'bestellen?'], 'Nima buyurtma qilmoqchisiz?']],
      dialog: [['A', 'Guten Abend! Der Tisch ist reserviert. Ich bringe die Speisekarte.', 'Xayrli kech! Stol band qilingan. Menyuni olib kelaman.'], ['B', 'Danke schön.', 'Katta rahmat.'], ['A', 'Was möchten Sie bestellen?', 'Nima buyurtma qilmoqchisiz?'], ['B', 'Eine Suppe, bitte.', 'Bitta sho‘rva, iltimos.']],
      writing: [['Nemischa «Men menyuni olib kelaman» deb yozing', 'Ich bringe die Speisekarte'], ['Nemischa «Stol band qilingan» deb yozing', 'Der Tisch ist reserviert']],
    }),
    mk({
      id: 'de.k4l3', titleUz: 'Mehmonxona va tozalash', canDoUz: 'mehmonxonada xonani tozalash va mehmon talabini nemischa ayta olasiz',
      blocks: [
        { title: 'Mehmonxona so‘zlari', body: ['das Hotel = mehmonxona; die Rezeption = qabulxona (resepshn); der Gast = mehmon; das Zimmer = xona; das Bett = karavot; das Handtuch = sochiq; putzen = tozalamoq; sauber = toza.', 'Foydali gaplar: «Ich putze das Zimmer» (Xonani tozalayman), «Der Gast braucht ein Handtuch» (Mehmonga sochiq kerak), «Ich arbeite an der Rezeption» (Resepshnda ishlayman).'],
          table: [{ a: 'das Hotel', b: 'mehmonxona' }, { a: 'der Gast', b: 'mehmon' }, { a: 'das Handtuch', b: 'sochiq' }, { a: 'das Bett', b: 'karavot' }] },
      ],
      cards: [['das Hotel', 'mehmonxona'], ['die Rezeption', 'qabulxona (resepshn)'], ['der Gast', 'mehmon'], ['das Bett', 'karavot'], ['das Handtuch', 'sochiq'], ['Ich putze das Zimmer.', 'Men xonani tozalayman.'], ['Der Gast braucht ein Handtuch.', 'Mehmonga sochiq kerak.'], ['Ich arbeite an der Rezeption.', 'Men resepshnda ishlayman.'], ['Das Bett ist sauber.', 'Karavot toza.'], ['Zimmer fünf ist frei.', 'Beshinchi xona bo‘sh.']],
      sentences: [['Ich putze das Zimmer.', ['Ich', 'putze', 'das', 'Zimmer.'], 'Men xonani tozalayman.'], ['Der Gast braucht ein Handtuch.', ['Der', 'Gast', 'braucht', 'ein', 'Handtuch.'], 'Mehmonga sochiq kerak.'], ['Das Bett ist sauber.', ['Das', 'Bett', 'ist', 'sauber.'], 'Karavot toza.']],
      dialog: [['A', 'Guten Tag! Brauchen Sie Hilfe?', 'Xayrli kun! Yordam kerakmi?'], ['B', 'Ja, der Gast in Zimmer fünf braucht ein Handtuch.', 'Ha, beshinchi xonadagi mehmonga sochiq kerak.'], ['A', 'Ich putze das Zimmer und bringe das Handtuch.', 'Men xonani tozalayman va sochiqni olib boraman.'], ['B', 'Danke! Das Bett ist sauber.', 'Rahmat! Karavot toza.']],
      writing: [['Nemischa «Men xonani tozalayman» deb yozing', 'Ich putze das Zimmer'], ['Nemischa «Mehmonga sochiq kerak» deb yozing', 'Der Gast braucht ein Handtuch']],
    }),
  ],
};
