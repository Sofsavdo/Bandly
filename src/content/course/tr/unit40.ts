import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT40: LangModule = {
  id: 'tr.u40', titleUz: '40-unit: Majhul va orttirma nisbat', descUz: 'Ish kim tomonidan qilingani muhim bo‘lmaganda (-il, -in) va birovga ish qildirish (-dir, -t).',
  lessons: [
    mk({
      id: 'tr.u40l1', titleUz: 'Majhul nisbat: yapıldı, açılır', canDoUz: 'e’lon va xabardagi majhul shakllarni tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Edilgen — majhul nisbat', body: ['Fe’l o‘zagiga -ıl/-il/-ul/-ül (l bilan tugasa yoki unli bo‘lsa -ın/-n) qo‘shiladi: yapmak → yapılmak (qilinmoq), satmak → satılmak (sotilmoq), açmak → açılmak (ochilmoq).', 'Bu ev geçen yıl yapıldı — Bu uy o‘tgan yili qurildi. Mağaza saat dokuzda açılır — Do‘kon soat to‘qqizda ochiladi.'] }, { title: 'Bilasizmi?', body: ['Turkiyada ko‘chadagi e’lonlarda majhul nisbat juda ko‘p uchraydi: «Satılık» (sotiladi), «Kiralık» (ijaraga beriladi), «Sigara içilmez» (chekilmaydi). Bu shakllarni bilsangiz, belgilarni oson tushunasiz.'] }],
      cards: [['yapılmak', 'qilinmoq, qurilmoq'], ['Bu ev geçen yıl yapıldı.', 'Bu uy o‘tgan yili qurildi.'], ['açılmak', 'ochilmoq'], ['Mağaza saat dokuzda açılır.', 'Do‘kon soat to‘qqizda ochiladi.'], ['kapatılmak', 'yopilmoq'], ['Yol kapatıldı.', 'Yo‘l yopildi.'], ['satılmak', 'sotilmoq'], ['Bu araba satıldı.', 'Bu mashina sotildi.'], ['bulunmak', 'topilmoq'], ['Çantam bulundu.', 'Sumkam topildi.'], ['Burada sigara içilmez.', 'Bu yerda chekilmaydi.'], ['tamir edilmek', 'ta’mirlanmoq']],
      sentences: [['Bu ev geçen yıl yapıldı.', ['Bu', 'ev', 'geçen', 'yıl', 'yapıldı.'], 'Bu uy o‘tgan yili qurildi.'], ['Mağaza saat dokuzda açılır.', ['Mağaza', 'saat', 'dokuzda', 'açılır.'], 'Do‘kon soat to‘qqizda ochiladi.']],
      dialog: [['A', 'Yol neden kapalı?', 'Yo‘l nega yopiq?'], ['B', 'Yol dün kapatıldı. Tamir ediliyor.', 'Yo‘l kecha yopildi. Ta’mirlanmoqda.'], ['A', 'Ne zaman açılır?', 'Qachon ochiladi?'], ['B', 'Gelecek hafta açılacak.', 'Kelasi hafta ochiladi.']],
      writing: [['Turkcha «Yo‘l yopildi» deb yozing', 'Yol kapatıldı'], ['Turkcha «Sumkam topildi» deb yozing', 'Çantam bulundu']],
    }),
    mk({
      id: 'tr.u40l2', titleUz: 'Orttirma nisbat: yaptırmak', canDoUz: 'ishni boshqaga qildirganingizni ayta olasiz', minutes: 9,
      blocks: [{ title: 'Ettirgen — orttirma nisbat', body: ['-dır/-dir/-dur/-dür yoki -t: yapmak → yaptırmak (qildirmoq), kesmek → kestirmek (kesdirmoq), yıkamak → yıkatmak (yuvdirmoq).', 'Saçımı kestirdim — Sochimni oldirdim (sartaroshda). Telefonumu tamir ettirdim — Telefonimni ta’mirlatdim.'] }],
      cards: [['yaptırmak', 'qildirmoq, qurdirmoq'], ['kestirmek', 'kesdirmoq, oldirmoq (soch)'], ['Saçımı kestirdim.', 'Sochimni oldirdim.'], ['yıkatmak', 'yuvdirmoq'], ['Arabamı yıkattım.', 'Mashinamni yuvdirdim.'], ['tamir ettirmek', 'ta’mirlatmoq'], ['Telefonumu tamir ettirdim.', 'Telefonimni ta’mirlatdim.'], ['berber', 'sartarosh'], ['oto yıkama', 'avtomoyka'], ['usta', 'usta'], ['güldürmek', 'kuldirmoq'], ['Bu film beni çok güldürdü.', 'Bu film meni juda kuldirdi.']],
      sentences: [['Saçımı berberde kestirdim.', ['Saçımı', 'berberde', 'kestirdim.'], 'Sochimni sartaroshda oldirdim.'], ['Arabamı dün yıkattım.', ['Arabamı', 'dün', 'yıkattım.'], 'Mashinamni kecha yuvdirdim.']],
      dialog: [['A', 'Saçın çok güzel olmuş!', 'Soching juda chiroyli bo‘libdi!'], ['B', 'Teşekkürler, dün berberde kestirdim.', 'Rahmat, kecha sartaroshda oldirdim.'], ['A', 'Telefonun da yeni mi?', 'Telefoning ham yangimi?'], ['B', 'Hayır, ustaya tamir ettirdim.', 'Yo‘q, ustaga ta’mirlatdim.']],
      writing: [['Turkcha «Telefonimni ta’mirlatdim» deb yozing', 'Telefonumu tamir ettirdim'], ['Turkcha «Sochimni oldirdim» deb yozing', 'Saçımı kestirdim']],
    }),
    mk({
      id: 'tr.u40l3', titleUz: 'Birovga ish qildirish', canDoUz: 'kim kimga nima qildirganini ayta olasiz', minutes: 9,
      blocks: [{ title: 'Kimga? -e', body: ['Ishni bajaruvchi -e (jo‘nalish) kelishigida keladi: Annem bana odamı temizletti — Onam menga xonamni tozalatdi.', 'Ba’zan bajaruvchi -i bilan keladi: Doktor beni bekletti — Shifokor meni kutdirdi.'] }],
      cards: [['temizletmek', 'tozalatmoq'], ['Annem bana odamı temizletti.', 'Onam menga xonamni tozalatdi.'], ['bekletmek', 'kutdirmoq'], ['Sizi beklettiğim için özür dilerim.', 'Sizni kutdirganim uchun uzr.'], ['fazla mesai', 'qo‘shimcha ish (ortiqcha soat)'], ['Patron bize fazla mesai yaptırdı.', 'Xo‘jayin bizga qo‘shimcha ishlatdi.'], ['okutmak', 'o‘qitmoq'], ['Öğretmen bize kitap okuttu.', 'O‘qituvchi bizga kitob o‘qitdi.'], ['içirmek', 'ichirmoq'], ['Hemşire bana ilaç içirdi.', 'Hamshira menga dori ichirdi.'], ['zorla', 'majburan']],
      sentences: [['Patron bize fazla mesai yaptırdı.', ['Patron', 'bize', 'fazla', 'mesai', 'yaptırdı.'], 'Xo‘jayin bizga qo‘shimcha ishlatdi.'], ['Annem bana odamı temizletti.', ['Annem', 'bana', 'odamı', 'temizletti.'], 'Onam menga xonamni tozalatdi.']],
      dialog: [['A', 'Neden geç kaldın?', 'Nega kechikding?'], ['B', 'Patron bize fazla mesai yaptırdı.', 'Xo‘jayin bizga qo‘shimcha ishlatdi.'], ['A', 'Yine mi? Çok yorgunsun.', 'Yana-ya? Juda charchabsan.'], ['B', 'Evet. Sizi beklettiğim için özür dilerim.', 'Ha. Sizni kutdirganim uchun uzr.']],
      writing: [['Turkcha «Sizni kutdirganim uchun uzr» deb yozing', 'Sizi beklettiğim için özür dilerim'], ['Turkcha «Onam menga xonamni tozalatdi» deb yozing', 'Annem bana odamı temizletti']],
    }),
  ],
};
