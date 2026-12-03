import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT28: LangModule = {
  id: 'tr.u28', titleUz: '28-unit: Bank va pochta', descUz: 'Hisob ochish, pul jo‘natish, karta va posilka.',
  lessons: [
    mk({
      id: 'tr.u28l1', titleUz: 'Bankda', canDoUz: 'bankda hisob ocha olasiz va asosiy xizmatlarni so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Bankada', body: ['hesap açmak — hisob ochmoq, banka kartı — bank kartasi, şifre — parol (PIN), ATM / bankamatik — bankomat.', 'Hesap açmak istiyorum — Hisob ochmoqchiman. Pasaportunuz lütfen — Pasportingiz, iltimos.', 'para çekmek — pul yechmoq, para yatırmak — pul qo‘ymoq.'] }, { title: 'Bilasizmi?', body: ['Turkiyada bank hisobi ochish uchun odatda pasport va soliq raqami (vergi numarası) so‘raladi. Soliq raqamini soliq idorasida olish mumkin.'] }],
      cards: [['hesap açmak', 'hisob ochmoq'], ['Hesap açmak istiyorum.', 'Hisob ochmoqchiman.'], ['banka kartı', 'bank kartasi'], ['şifre', 'parol (PIN)'], ['bankamatik', 'bankomat'], ['para çekmek', 'pul yechmoq'], ['para yatırmak', 'pul qo‘ymoq'], ['Pasaportunuz lütfen.', 'Pasportingiz, iltimos.'], ['Kartım çalışmıyor.', 'Kartam ishlamayapti.'], ['Şifremi unuttum.', 'Parolimni unutdim.'], ['unutmak', 'unutmoq']],
      sentences: [['Hesap açmak istiyorum.', ['Hesap', 'açmak', 'istiyorum.'], 'Hisob ochmoqchiman.'], ['Şifremi unuttum.', ['Şifremi', 'unuttum.'], 'Parolimni unutdim.']],
      dialog: [['A', 'Merhaba, hesap açmak istiyorum.', 'Salom, hisob ochmoqchiman.'], ['B', 'Tabii. Pasaportunuz ve ikamet izniniz lütfen.', 'Albatta. Pasportingiz va yashash ruxsatnomangiz, iltimos.'], ['A', 'Buyurun. Banka kartı da alabilir miyim?', 'Marhamat. Bank kartasini ham ola olamanmi?'], ['B', 'Evet, kartınız bir hafta sonra gelecek.', 'Ha, kartangiz bir haftadan keyin keladi.']],
      writing: [['Turkcha «Hisob ochmoqchiman» deb yozing', 'Hesap açmak istiyorum'], ['Turkcha «Parolimni unutdim» deb yozing', 'Şifremi unuttum'], ['Turkcha «parol» deb yozing', 'şifre']],
    }),
    mk({
      id: 'tr.u28l2', titleUz: 'Pul jo‘natish', canDoUz: 'vataningizga pul jo‘natish haqida so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Para göndermek', body: ['para göndermek — pul jo‘natmoq, havale — pul o‘tkazmasi, komisyon — komissiya, kur — kurs (valyuta).', 'Özbekistan\'a para göndermek istiyorum — O‘zbekistonga pul jo‘natmoqchiman. Komisyon ne kadar? — Komissiya qancha?', 'dolar — dollar, euro — yevro, alıcı — oluvchi, gönderen — jo‘natuvchi.'] }],
      cards: [['para göndermek', 'pul jo‘natmoq'], ['havale', 'pul o‘tkazmasi'], ['komisyon', 'komissiya'], ['kur', 'valyuta kursi'], ['dolar', 'dollar'], ['alıcı', 'oluvchi'], ['gönderen', 'jo‘natuvchi'], ['Özbekistan\'a para göndermek istiyorum.', 'O‘zbekistonga pul jo‘natmoqchiman.'], ['Komisyon ne kadar?', 'Komissiya qancha?'], ['Dolar kuru ne kadar?', 'Dollar kursi qancha?'], ['Alıcının adı ne?', 'Oluvchining ismi nima?']],
      sentences: [['Özbekistan\'a para göndermek istiyorum.', ['Özbekistan\'a', 'para', 'göndermek', 'istiyorum.'], 'O‘zbekistonga pul jo‘natmoqchiman.'], ['Komisyon ne kadar?', ['Komisyon', 'ne', 'kadar?'], 'Komissiya qancha?']],
      dialog: [['A', 'Özbekistan\'a para göndermek istiyorum.', 'O‘zbekistonga pul jo‘natmoqchiman.'], ['B', 'Ne kadar göndereceksiniz?', 'Qancha jo‘natasiz?'], ['A', 'Beş yüz dolar. Komisyon ne kadar?', 'Besh yuz dollar. Komissiya qancha?'], ['B', 'On dolar. Alıcının adı ne?', 'O‘n dollar. Oluvchining ismi nima?']],
      writing: [['Turkcha «O‘zbekistonga pul jo‘natmoqchiman» deb yozing', 'Özbekistan\'a para göndermek istiyorum'], ['Turkcha «Komissiya qancha» deb yozing', 'Komisyon ne kadar'], ['Turkcha «komissiya» deb yozing', 'komisyon']],
    }),
    mk({
      id: 'tr.u28l3', titleUz: 'Pochta va posilka', canDoUz: 'posilka jo‘nata olasiz va kelgan posilkani so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Kargo ve PTT', body: ['kargo — posilka (kuryer), paket — paket, PTT — Turkiya pochtasi, adres — manzil (known).', 'Kargo göndermek istiyorum — Posilka jo‘natmoqchiman. Ne kadar sürer? — Qancha vaqt oladi? (sürmek — davom etmoq).', 'Kargom geldi mi? — Posilkam keldimi? takip numarası — kuzatuv raqami.'] }],
      cards: [['kargo', 'posilka, kuryer'], ['paket', 'paket'], ['Kargo göndermek istiyorum.', 'Posilka jo‘natmoqchiman.'], ['sürmek', 'davom etmoq (vaqt)'], ['Ne kadar sürer?', 'Qancha vaqt oladi?'], ['Üç gün sürer.', 'Uch kun oladi.'], ['Kargom geldi mi?', 'Posilkam keldimi?'], ['takip numarası', 'kuzatuv raqami'], ['ağır', 'og‘ir'], ['hafif', 'yengil'], ['kilo', 'kilogramm']],
      sentences: [['Kargo göndermek istiyorum.', ['Kargo', 'göndermek', 'istiyorum.'], 'Posilka jo‘natmoqchiman.'], ['Kargom geldi mi?', ['Kargom', 'geldi', 'mi?'], 'Posilkam keldimi?']],
      dialog: [['A', 'Kargo göndermek istiyorum.', 'Posilka jo‘natmoqchiman.'], ['B', 'Paket kaç kilo?', 'Paket necha kilo?'], ['A', 'İki kilo. Ne kadar sürer?', 'Ikki kilo. Qancha vaqt oladi?'], ['B', 'Üç gün sürer. Bu takip numaranız.', 'Uch kun oladi. Mana kuzatuv raqamingiz.']],
      writing: [['Turkcha «Posilka jo‘natmoqchiman» deb yozing', 'Kargo göndermek istiyorum'], ['Turkcha «Posilkam keldimi» deb yozing', 'Kargom geldi mi'], ['Turkcha «og‘ir» deb yozing', 'ağır']],
    }),
  ],
};
