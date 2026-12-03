import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT19: LangModule = {
  id: 'tr.u19', titleUz: '19-unit: Kerak: -meli, lazım', descUz: 'Majburiyat va zarurat: -meliyim, lazım, gerek, zorundayım.',
  lessons: [
    mk({
      id: 'tr.u19l1', titleUz: '…shim kerak: -meliyim', canDoUz: 'nima qilishingiz kerakligini ayta olasiz', minutes: 9,
      blocks: [{ title: '-meli / -malı', body: ['Negiz + meli/malı + shaxs: git → gitmeliyim (borishim kerak), çalış → çalışmalıyım (ishlashim kerak), dinlen → dinlenmelisin (dam olishing kerak).', 'Maslahat ham shu shakl bilan: Doktora gitmelisin — Shifokorga borishing kerak.', 'Inkor: gitmemeliyim — bormasligim kerak. erken — erta: Erken yatmalıyım — Erta yotishim kerak.'] }, { title: 'Bilasizmi?', body: ['Turkiyadagi davlat idoralarida (masalan, migratsiya idorasi) avval navbat raqami (sıra numarası) olinadi: raqamingiz ekranda chiqquncha kuting.'] }],
      cards: [['gitmeliyim', 'borishim kerak'], ['çalışmalıyım', 'ishlashim kerak'], ['dinlenmelisin', 'dam olishing kerak'], ['Doktora gitmelisin.', 'Shifokorga borishing kerak.'], ['erken', 'erta'], ['yatmak', 'yotmoq'], ['Erken yatmalıyım.', 'Erta yotishim kerak.'], ['ders çalışmak', 'dars tayyorlamoq'], ['Ders çalışmalıyım.', 'Dars tayyorlashim kerak.'], ['sigara', 'sigaret'], ['Sigara içmemelisin.', 'Chekmasliging kerak.']],
      sentences: [['Bugün erken yatmalıyım.', ['Bugün', 'erken', 'yatmalıyım.'], 'Bugun erta yotishim kerak.'], ['Doktora gitmelisin.', ['Doktora', 'gitmelisin.'], 'Shifokorga borishing kerak.']],
      dialog: [['A', 'Başım çok ağrıyor.', 'Boshim juda og‘riyapti.'], ['B', 'Doktora gitmelisin.', 'Shifokorga borishing kerak.'], ['A', 'Ama bugün çalışmalıyım.', 'Lekin bugun ishlashim kerak.'], ['B', 'Hayır, dinlenmelisin.', 'Yo‘q, dam olishing kerak.']],
      writing: [['Turkcha «Bugun erta yotishim kerak» deb yozing', 'Bugün erken yatmalıyım'], ['Turkcha «Shifokorga borishing kerak» deb yozing', 'Doktora gitmelisin'], ['Turkcha «erta» deb yozing', 'erken']],
    }),
    mk({
      id: 'tr.u19l2', titleUz: 'Lazım va gerek', canDoUz: '«…kerak» ni lazım/gerek bilan ayta olasiz: Bana yardım lazım', minutes: 9,
      blocks: [{ title: 'lazım, gerek', body: ['Ot + lazım / gerek: Bana su lazım — Menga suv kerak. Bize yardım gerek — Bizga yordam kerak. (bana — menga, sana — senga, size — sizga, bize — bizga).', 'Fe’l + mek lazım: Erken kalkmak lazım — Erta turish kerak. Bilet almak gerek — Chipta olish kerak.', 'Ne lazım? — Nima kerak? Başka bir şey lazım mı? — Yana biror narsa kerakmi? (başka — boshqa, bir şey — biror narsa).'] }],
      cards: [['lazım', 'kerak'], ['gerek', 'kerak'], ['bana', 'menga'], ['sana', 'senga'], ['size', 'sizga'], ['Bana su lazım.', 'Menga suv kerak.'], ['Ne lazım?', 'Nima kerak?'], ['başka', 'boshqa'], ['bir şey', 'biror narsa'], ['Başka bir şey lazım mı?', 'Yana biror narsa kerakmi?'], ['Erken kalkmak lazım.', 'Erta turish kerak.'], ['Bilet almak gerek.', 'Chipta olish kerak.']],
      sentences: [['Bana yardım lazım.', ['Bana', 'yardım', 'lazım.'], 'Menga yordam kerak.'], ['Erken kalkmak lazım.', ['Erken', 'kalkmak', 'lazım.'], 'Erta turish kerak.']],
      dialog: [['A', 'Ne lazım?', 'Nima kerak?'], ['B', 'Bana iki ekmek ve süt lazım.', 'Menga ikkita non va sut kerak.'], ['A', 'Başka bir şey lazım mı?', 'Yana biror narsa kerakmi?'], ['B', 'Hayır, teşekkürler.', 'Yo‘q, rahmat.']],
      writing: [['Turkcha «Menga yordam kerak» deb yozing', 'Bana yardım lazım'], ['Turkcha «Erta turish kerak» deb yozing', 'Erken kalkmak lazım'], ['Turkcha «kerak» deb yozing', ['lazım', 'gerek']]],
    }),
    mk({
      id: 'tr.u19l3', titleUz: 'Majburman: zorundayım', canDoUz: 'ish va hujjat bilan bog‘liq majburiyatlarni ayta olasiz', minutes: 9,
      blocks: [{ title: '-mek zorundayım', body: ['fe’l + mek/mak zorunda + shaxs: Çalışmak zorundayım — Ishlashga majburman. Beklemek zorundasınız — Kutishingiz shart.', 'Rasmiy joylarda: Form doldurmak zorundasınız — Ariza to‘ldirishingiz shart. imza — imzo: Burayı imzalayın — Bu yerga imzo qo‘ying.', 'belge — hujjat, form — ariza, anketa, sıra — navbat: Sıra bekleyin — Navbat kuting.'] }],
      cards: [['zorunda', 'majbur'], ['Çalışmak zorundayım.', 'Ishlashga majburman.'], ['Beklemek zorundasınız.', 'Kutishingiz shart.'], ['belge', 'hujjat'], ['form', 'ariza, anketa'], ['doldurmak', 'to‘ldirmoq'], ['Formu doldurun.', 'Arizani to‘ldiring.'], ['imza', 'imzo'], ['Burayı imzalayın.', 'Bu yerga imzo qo‘ying.'], ['sıra', 'navbat'], ['Sıra bekleyin.', 'Navbat kuting.']],
      sentences: [['Formu doldurmak zorundasınız.', ['Formu', 'doldurmak', 'zorundasınız.'], 'Arizani to‘ldirishingiz shart.'], ['Burayı imzalayın lütfen.', ['Burayı', 'imzalayın', 'lütfen.'], 'Bu yerga imzo qo‘ying, iltimos.']],
      dialog: [['A', 'Merhaba, belgelerim burada.', 'Salom, hujjatlarim shu yerda.'], ['B', 'Önce formu doldurmak zorundasınız.', 'Avval arizani to‘ldirishingiz shart.'], ['A', 'Tamam. Sonra?', 'Mayli. Keyin-chi?'], ['B', 'Sonra burayı imzalayın ve sıra bekleyin.', 'Keyin bu yerga imzo qo‘ying va navbat kuting.']],
      writing: [['Turkcha «Arizani to‘ldirishingiz shart» deb yozing', 'Formu doldurmak zorundasınız'], ['Turkcha «Bu yerga imzo qo‘ying, iltimos» deb yozing', 'Burayı imzalayın lütfen'], ['Turkcha «hujjat» deb yozing', 'belge'], ['Turkcha «navbat» deb yozing', 'sıra']],
    }),
  ],
};
