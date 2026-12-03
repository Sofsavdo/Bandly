import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT36: LangModule = {
  id: 'tr.u36', titleUz: '36-unit: Telefon, kompyuter va internet', descUz: 'Telefon sozlash, xabar va ilovalar, internetdagi muammolar.',
  lessons: [
    mk({
      id: 'tr.u36l1', titleUz: 'Telefonim', canDoUz: 'telefon va zaryad bilan bog‘liq oddiy muammolarni ayta olasiz', minutes: 9,
      blocks: [{ title: 'Telefon so‘zlari', body: ['şarj — zaryad, şarj aleti — zaryadlovchi, şarjım bitti — zaryadim tugadi.', 'Telefonum kapalı — Telefonim o‘chiq. Ekran kırıldı — Ekran sindi. hat — liniya, SIM karta: hat almak — SIM karta olmoq.'] }, { title: 'Bilasizmi?', body: ['Turkiyada chet el telefonini ro‘yxatdan o‘tkazish kerak: aks holda bir necha oydan keyin mahalliy SIM karta ishlamay qoladi. Ro‘yxatdan o‘tkazish soliq idorasi va telefon operatorida amalga oshiriladi.'] }],
      cards: [['cep telefonu', 'mobil telefon'], ['şarj', 'zaryad'], ['şarj aleti', 'zaryadlovchi'], ['Şarjım bitti.', 'Zaryadim tugadi.'], ['ekran', 'ekran'], ['kırılmak', 'sinmoq'], ['Ekran kırıldı.', 'Ekran sindi.'], ['hat', 'liniya, SIM karta'], ['kapalı', 'o‘chiq, yopiq'], ['açık', 'yoqiq, ochiq'], ['numara', 'raqam'], ['Telefonum kapalıydı.', 'Telefonim o‘chiq edi.']],
      sentences: [['Şarjım bitti, şarj aletin var mı?', ['Şarjım', 'bitti,', 'şarj', 'aletin', 'var', 'mı?'], 'Zaryadim tugadi, zaryadlovching bormi?'], ['Telefonumun ekranı kırıldı.', ['Telefonumun', 'ekranı', 'kırıldı.'], 'Telefonimning ekrani sindi.']],
      dialog: [['A', 'Dün seni aradım ama telefonun kapalıydı.', 'Kecha senga qo‘ng‘iroq qildim, lekin telefoning o‘chiq edi.'], ['B', 'Evet, şarjım bitti.', 'Ha, zaryadim tugadi.'], ['A', 'Şarj aletin yok mu?', 'Zaryadlovching yo‘qmi?'], ['B', 'Var ama evde kaldı.', 'Bor, lekin uyda qoldi.']],
      writing: [['Turkcha «Zaryadim tugadi» deb yozing', 'Şarjım bitti'], ['Turkcha «Telefonimning ekrani sindi» deb yozing', 'Telefonumun ekranı kırıldı'], ['Turkcha «zaryad» deb yozing', 'şarj']],
    }),
    mk({
      id: 'tr.u36l2', titleUz: 'Internet va ilovalar', canDoUz: 'internet, Wi-Fi va ilovalar haqida gapira olasiz', minutes: 9,
      blocks: [{ title: 'Internet', body: ['Wi-Fi şifresi ne? — Wi-Fi paroli qanday? İnternet çekmiyor — Internet ushlamayapti. bağlanmak — ulanmoq.', 'uygulama — ilova, indirmek — yuklab olmoq, yüklemek — yuklamoq (internetga), güncellemek — yangilamoq.'] }],
      cards: [['bağlanmak', 'ulanmoq'], ['İnternet çekmiyor.', 'Internet ushlamayapti.'], ['Wi-Fi şifresi ne?', 'Wi-Fi paroli qanday?'], ['uygulama', 'ilova'], ['indirmek', 'yuklab olmoq'], ['yüklemek', 'yuklamoq'], ['güncellemek', 'yangilamoq'], ['fotoğraf göndermek', 'rasm yubormoq'], ['video', 'video'], ['görüntülü arama', 'video qo‘ng‘iroq'], ['hızlı', 'tez'], ['yavaş', 'sekin']],
      sentences: [['Bu uygulamayı indirmen lazım.', ['Bu', 'uygulamayı', 'indirmen', 'lazım.'], 'Bu ilovani yuklab olishing kerak.'], ['Buradaki internet çok yavaş.', ['Buradaki', 'internet', 'çok', 'yavaş.'], 'Bu yerdagi internet juda sekin.']],
      dialog: [['A', 'Affedersiniz, Wi-Fi şifresi ne?', 'Kechirasiz, Wi-Fi paroli qanday?'], ['B', 'Şifre masanın üstünde yazıyor.', 'Parol stolning ustida yozilgan.'], ['A', 'Bağlandım ama internet çok yavaş.', 'Ulandim, lekin internet juda sekin.'], ['B', 'Evet, akşamları biraz yavaş.', 'Ha, kechqurunlari biroz sekin.']],
      writing: [['Turkcha «Bu ilovani yuklab olishing kerak» deb yozing', 'Bu uygulamayı indirmen lazım'], ['Turkcha «Internet ushlamayapti» deb yozing', 'İnternet çekmiyor'], ['Turkcha «ilova» deb yozing', 'uygulama']],
    }),
    mk({
      id: 'tr.u36l3', titleUz: 'Kompyuter va e-pochta', canDoUz: 'kompyuter va e-pochta bilan oddiy ishlarni ayta olasiz', minutes: 9,
      blocks: [{ title: 'Kompyuterda', body: ['e-posta — elektron pochta, e-posta adresi — e-pochta manzili, dosya — fayl, ek — ilova (biriktirilgan fayl).', 'kaydetmek — saqlamoq, silmek — o‘chirmoq, yazdırmak — chop etmoq.'] }],
      cards: [['e-posta', 'elektron pochta'], ['e-posta adresi', 'e-pochta manzili'], ['dosya', 'fayl'], ['ek', 'ilova (fayl)'], ['kaydetmek', 'saqlamoq'], ['silmek', 'o‘chirmoq'], ['yazdırmak', 'chop etmoq'], ['yazıcı', 'printer'], ['şifre', 'parol'], ['Dosyayı e-postayla gönder.', 'Faylni e-pochta orqali yubor.'], ['açılmıyor', 'ochilmayapti'], ['Dosya açılmıyor.', 'Fayl ochilmayapti.']],
      sentences: [['Dosyayı e-postayla gönderir misin?', ['Dosyayı', 'e-postayla', 'gönderir', 'misin?'], 'Faylni e-pochta orqali yuborasanmi?'], ['Bu belgeyi yazdırmak istiyorum.', ['Bu', 'belgeyi', 'yazdırmak', 'istiyorum.'], 'Bu hujjatni chop etmoqchiman.']],
      dialog: [['A', 'Sözleşmeyi e-postayla gönderdim. Aldın mı?', 'Shartnomani e-pochta orqali yubordim. Oldingmi?'], ['B', 'Aldım ama dosya açılmıyor.', 'Oldim, lekin fayl ochilmayapti.'], ['A', 'Tekrar gönderiyorum.', 'Qayta yuboryapman.'], ['B', 'Tamam, şimdi açıldı. Yazdırıyorum.', 'Mayli, endi ochildi. Chop etyapman.']],
      writing: [['Turkcha «Faylni e-pochta orqali yuborasanmi» deb yozing', 'Dosyayı e-postayla gönderir misin'], ['Turkcha «Bu hujjatni chop etmoqchiman» deb yozing', 'Bu belgeyi yazdırmak istiyorum'], ['Turkcha «fayl» deb yozing', 'dosya']],
    }),
  ],
};
