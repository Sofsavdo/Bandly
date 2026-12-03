import type { LangModule } from '../../../lang/types';
import { mk } from './make';

// B1 o‘qish va tinglash: rasmiy xatlar, ish e’lonlari, kasalxona qaydlari. Matndagi har bir so‘z shu yoki oldingi darslarda o‘rgatilgan (test tekshiradi).
export const READ3: LangModule = {
  id: 'de.r3', titleUz: 'O‘qish va tinglash (B1)', descUz: 'Rasmiy xatlar, ish e’lonlari va kasalxona qaydlari: batafsil o‘qib aniq ma’lumotni topish.', level: 'B1',
  lessons: [
    mk({
      id: 'de.r3l1', titleUz: 'Rasmiy xatlar', canDoUz: 'idoradan kelgan xatda nima so‘ralayotganini va muddatni topa olasiz',
      blocks: [{ title: 'Xatni o‘qish usuli', body: ['Avval mavzu (Betreff) va oxirgi gaplarni o‘qing: u yerda nima qilish kerakligi va muddat yoziladi.', 'Kalit so‘zlar: bitte, müssen, bis (…gacha), die Frist (muddat), die Unterlagen (hujjatlar).'] }],
      cards: [['bis Freitag', 'jumagacha'], ['schicken Sie', 'yuboring'], ['Bitte schicken Sie die Unterlagen bis Freitag.', 'Iltimos, hujjatlarni jumagacha yuboring.'], ['Ihr Antrag', 'arizangiz'], ['ist angekommen', 'yetib keldi'], ['Ihr Antrag ist angekommen.', 'Arizangiz yetib keldi.'], ['es fehlt', 'yetishmaydi'], ['Es fehlt ein Foto.', 'Bitta surat yetishmaydi.'], ['die Antwort', 'javob'], ['Wir warten auf Ihre Antwort.', 'Javobingizni kutamiz.'], ['Ihre', 'sizning']],
      sentences: [['Ihr Antrag ist angekommen.', ['Ihr', 'Antrag', 'ist', 'angekommen.'], 'Arizangiz yetib keldi.'], ['Es fehlt ein Foto.', ['Es', 'fehlt', 'ein', 'Foto.'], 'Bitta surat yetishmaydi.']],
      dialog: [['A', 'Ich habe eine E-Mail von der Behörde.', 'Idoradan e-mail keldi.'], ['B', 'Was steht in der E-Mail?', 'E-mailda nima yozilgan?'], ['A', 'Ihr Antrag ist angekommen. Es fehlt ein Foto.', 'Arizangiz yetib keldi. Bitta surat yetishmaydi.'], ['B', 'Bitte schicken Sie die Unterlagen bis Freitag.', 'Iltimos, hujjatlarni jumagacha yuboring.']],
      writing: [['Nemischa «Arizangiz yetib keldi» deb yozing', 'Ihr Antrag ist angekommen'], ['Nemischa «Javobingizni kutamiz» deb yozing', 'Wir warten auf Ihre Antwort']],
      passages: [
        ['Sehr geehrter Herr Klein, Ihr Antrag ist angekommen. Es fehlt ein Foto. Bitte schicken Sie die Unterlagen bis Freitag. Mit freundlichen Grüßen', 'Hurmatli Klyayn janob, arizangiz yetib keldi. Bitta surat yetishmaydi. Iltimos, hujjatlarni jumagacha yuboring. Hurmat bilan', 'Nima yetishmaydi?', ['Pasport', 'Surat', 'Shartnoma', 'Rezyume'], 1],
        ['Sehr geehrter Herr Klein, bitte schicken Sie die Unterlagen bis Freitag. Wir warten auf Ihre Antwort.', 'Hurmatli Klyayn janob, iltimos, hujjatlarni jumagacha yuboring. Javobingizni kutamiz.', 'Muddat qachongacha?', ['Dushanbagacha', 'Ertagacha', 'Jumagacha', 'Bir oygacha'], 2],
        ['Leider kann ich den Termin am Montag nicht wahrnehmen. Ich bin krank geworden. Könnten Sie mir einen neuen Termin geben?', 'Afsuski, dushanbadagi uchrashuvga kela olmayman. Kasal bo‘lib qoldim. Yangi vaqt bera olarmidingiz?', 'Nega u kela olmaydi?', ['Ishi ko‘p', 'Kasal bo‘lib qoldi', 'Shaharda yo‘q', 'Mashinasi buzildi'], 1],
      ],
    }),
    mk({
      id: 'de.r3l2', titleUz: 'Ish e’lonlari', canDoUz: 'ish e’lonidan talablar, sharoit va murojaat usulini topa olasiz',
      blocks: [{ title: 'E’lon tuzilishi', body: ['Wir suchen … — Biz … qidiryapmiz. Sie haben … — Sizda … bo‘lishi kerak (talab). Wir bieten … — Biz taklif qilamiz (sharoit).', 'Oxirida: Bitte schicken Sie Ihre Bewerbung an … — Arizangizni …ga yuboring.'] }],
      cards: [['wir suchen', 'qidiryapmiz'], ['Wir suchen eine Pflegekraft.', 'Parvarish xodimini qidiryapmiz.'], ['die Pflegekraft', 'parvarish xodimi'], ['wir bieten', 'taklif qilamiz'], ['ein gutes Gehalt', 'yaxshi maosh'], ['Wir bieten ein gutes Gehalt.', 'Yaxshi maosh taklif qilamiz.'], ['Deutschkenntnisse B1', 'nemis tili B1 darajada'], ['Sie haben Deutschkenntnisse B1.', 'Sizda nemis tili B1 darajada bo‘lishi kerak.'], ['an uns', 'bizga'], ['Bitte schicken Sie Ihre Bewerbung an uns.', 'Arizangizni bizga yuboring.'], ['Vollzeit', 'to‘liq stavka']],
      sentences: [['Wir suchen eine Pflegekraft.', ['Wir', 'suchen', 'eine', 'Pflegekraft.'], 'Parvarish xodimini qidiryapmiz.'], ['Wir bieten ein gutes Gehalt.', ['Wir', 'bieten', 'ein', 'gutes', 'Gehalt.'], 'Yaxshi maosh taklif qilamiz.']],
      dialog: [['A', 'Hast du die Anzeige gesehen? Wir suchen eine Pflegekraft.', 'E’lonni ko‘rdingmi? Parvarish xodimi qidirilyapti.'], ['B', 'Was bieten sie?', 'Ular nima taklif qiladi?'], ['A', 'Ein gutes Gehalt, Vollzeit.', 'Yaxshi maosh, to‘liq stavka.'], ['B', 'Ich schicke meine Bewerbung.', 'Arizamni yuboraman.']],
      writing: [['Nemischa «Parvarish xodimini qidiryapmiz» deb yozing', 'Wir suchen eine Pflegekraft'], ['Nemischa «Yaxshi maosh taklif qilamiz» deb yozing', 'Wir bieten ein gutes Gehalt']],
      passages: [
        ['Wir suchen eine Pflegekraft in Vollzeit. Sie haben Deutschkenntnisse B1. Wir bieten ein gutes Gehalt. Bitte schicken Sie Ihre Bewerbung an uns.', 'Biz to‘liq stavkaga parvarish xodimini qidiryapmiz. Sizda nemis tili B1 darajada bo‘lishi kerak. Yaxshi maosh taklif qilamiz. Arizangizni bizga yuboring.', 'Qanday til bilimi kerak?', ['A1', 'A2', 'B1', 'C1'], 2],
        ['Wir suchen eine Pflegekraft. Sie arbeiten im Schichtdienst. Die Probezeit ist sechs Monate.', 'Biz parvarish xodimini qidiryapmiz. Siz smenali ishlaysiz. Sinov muddati olti oy.', 'Sinov muddati qancha?', ['Bir oy', 'Uch oy', 'Olti oy', 'Bir yil'], 2],
        ['Wir bieten ein gutes Gehalt und Arbeit im Team. Sie sind zuverlässig und flexibel.', 'Yaxshi maosh va jamoada ish taklif qilamiz. Siz ishonchli va moslashuvchan bo‘lishingiz kerak.', 'Xodim qanday bo‘lishi kerak?', ['Ishonchli va moslashuvchan', 'Yosh va kuchli', 'Mashinasi bor', 'Oilasi yo‘q'], 0],
      ],
    }),
    mk({
      id: 'de.r3l3', titleUz: 'Kasalxona qaydlari', canDoUz: 'smena topshirish qaydidan bemor holatini va vazifani topa olasiz',
      blocks: [{ title: 'Qayd (Übergabe)', body: ['Qaydda: bemor ismi, xona, kechasi nima bo‘ldi, nima qilindi, keyingi smena nimaga e’tibor berishi kerak.', 'Passiv ko‘p: wurde gemessen (o‘lchandi), wurde gebracht (olib kelindi).'] }],
      cards: [['die Notiz', 'qayd, eslatma'], ['Frau Weber in Zimmer fünf', 'beshinchi xonadagi Veber xonim'], ['in Zimmer fünf', 'beshinchi xonada'], ['hatte Schmerzen', 'og‘rig‘i bor edi'], ['Sie hatte in der Nacht Schmerzen.', 'Kechasi og‘rig‘i bor edi.'], ['hat eine Tablette bekommen', 'tabletka oldi'], ['bekommen', 'olmoq'], ['Sie hat eine Tablette bekommen.', 'U tabletka oldi.'], ['am Nachmittag', 'tushdan keyin'], ['der Besuch', 'tashrif, mehmon'], ['Am Nachmittag kommt Besuch.', 'Tushdan keyin mehmon keladi.']],
      sentences: [['Sie hatte in der Nacht Schmerzen.', ['Sie', 'hatte', 'in', 'der', 'Nacht', 'Schmerzen.'], 'Kechasi og‘rig‘i bor edi.'], ['Sie hat eine Tablette bekommen.', ['Sie', 'hat', 'eine', 'Tablette', 'bekommen.'], 'U tabletka oldi.']],
      dialog: [['A', 'Hast du die Notiz gelesen?', 'Qaydni o‘qidingmi?'], ['B', 'Ja. Frau Weber in Zimmer fünf hatte in der Nacht Schmerzen.', 'Ha. Beshinchi xonadagi Veber xonimning kechasi og‘rig‘i bor edi.'], ['A', 'Hat sie eine Tablette bekommen?', 'Tabletka oldimi?'], ['B', 'Ja. Am Nachmittag kommt Besuch.', 'Ha. Tushdan keyin mehmon keladi.']],
      writing: [['Nemischa «U tabletka oldi» deb yozing', 'Sie hat eine Tablette bekommen'], ['Nemischa «Tushdan keyin mehmon keladi» deb yozing', 'Am Nachmittag kommt Besuch']],
      passages: [
        ['Frau Weber in Zimmer fünf hatte in der Nacht Schmerzen. Sie hat eine Tablette bekommen. Jetzt ist sie stabil.', 'Beshinchi xonadagi Veber xonimning kechasi og‘rig‘i bor edi. U tabletka oldi. Hozir barqaror.', 'Veber xonim qaysi xonada?', ['Uchinchi', 'To‘rtinchi', 'Beshinchi', 'Oltinchi'], 2],
        ['Herr Klein hatte in der Nacht Fieber. Der Blutdruck wurde gemessen. Er muss viel trinken.', 'Klyayn janobning kechasi isitmasi bor edi. Qon bosimi o‘lchandi. U ko‘p suyuqlik ichishi kerak.', 'Klyayn janob nima qilishi kerak?', ['Ko‘p uxlashi', 'Ko‘p suyuqlik ichishi', 'Yurishi', 'Ovqat yemasligi'], 1],
        ['Frau Weber hat gut geschlafen. Am Nachmittag kommt Besuch. Bitte achten Sie auf den Blutdruck.', 'Veber xonim yaxshi uxladi. Tushdan keyin mehmon keladi. Iltimos, qon bosimiga e’tibor bering.', 'Nimaga e’tibor berish kerak?', ['Haroratga', 'Qon bosimiga', 'Ovqatga', 'Uyquga'], 1],
      ],
    }),
  ],
};
