import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT20: LangModule = {
  id: 'tr.u20', titleUz: '20-unit: Odatlar — geniş zaman', descUz: 'Doimiy va odatiy ishlar uchun keng zamon (-r): «Her sabah çay içerim», inkor -mez va taklif.',
  lessons: [
    mk({
      id: 'tr.u20l1', titleUz: 'Odatda …aman: -r', canDoUz: 'odatlaringizni ayta olasiz: Her sabah çay içerim', minutes: 9,
      blocks: [{ title: 'Geniş zaman: -r / -ar / -er / -ır / -ir', body: ['Unli bilan tugagan negiz + r: oku → okurum (o‘qiyman), uyu → uyurum (uxlayman), bekle → beklerim.', 'Bir bo‘g‘inli negizlar ko‘pincha + ar/er: yaz → yazarım, iç → içerim, git → giderim. Ko‘p bo‘g‘inli + ır/ir/ur/ür: çalış → çalışırım, gel → gelirim, al → alırım, bil → bilirim (istisnolar).', 'Keng zamon — doimiy odat va umumiy haqiqat: Her sabah çay içerim — Har ertalab choy ichaman. Kışın kar yağar — Qishda qor yog‘adi.'] }, { title: 'Bilasizmi?', body: ['Turkiyada mehmonga albatta «Çay içer misiniz?» deb so‘raladi. Rad etish ham odob bilan: «Teşekkür ederim, almayayım».'] }],
      cards: [['içerim', 'ichaman (odatda)'], ['okurum', 'o‘qiyman (odatda)'], ['giderim', 'boraman (odatda)'], ['çalışırım', 'ishlayman (odatda)'], ['gelirim', 'kelaman (odatda)'], ['kalkarım', 'turaman (odatda)'], ['her sabah', 'har ertalab'], ['her akşam', 'har kechqurun'], ['hep', 'doim'], ['Her sabah çay içerim.', 'Har ertalab choy ichaman.'], ['Akşamları kitap okurum.', 'Kechqurunlari kitob o‘qiyman.'], ['Kışın kar yağar.', 'Qishda qor yog‘adi.']],
      sentences: [['Her sabah çay içerim.', ['Her', 'sabah', 'çay', 'içerim.'], 'Har ertalab choy ichaman.'], ['Akşamları kitap okurum.', ['Akşamları', 'kitap', 'okurum.'], 'Kechqurunlari kitob o‘qiyman.']],
      dialog: [['A', 'Sabahları ne yaparsın?', 'Ertalablari nima qilasan?'], ['B', 'Saat altıda kalkarım. Çay içerim.', 'Soat oltida turaman. Choy ichaman.'], ['A', 'İşe nasıl gidersin?', 'Ishga qanday borasan?'], ['B', 'Hep otobüsle giderim.', 'Doim avtobusda boraman.']],
      writing: [['Turkcha «Har ertalab choy ichaman» deb yozing', 'Her sabah çay içerim'], ['Turkcha «Kechqurunlari kitob o‘qiyman» deb yozing', 'Akşamları kitap okurum'], ['Turkcha «doim» deb yozing', 'hep']],
    }),
    mk({
      id: 'tr.u20l2', titleUz: 'Inkor: -mez / -maz', canDoUz: 'odatda nima qilmasligingizni ayta olasiz: Kahve içmem', minutes: 9,
      blocks: [{ title: 'Keng zamon inkori', body: ['Inkor: negiz + me/ma + shaxs. Men va biz shaklida z tushadi: içmem (ichmayman), içmeyiz (ichmaymiz); boshqalarida -mez/-maz: içmezsin, içmez, içmezsiniz, içmezler.', 'asla — hech qachon, hiç — umuman: Asla sigara içmem — Hech qachon chekmayman. Et yemem — Go‘sht yemayman.', 'nadiren — kamdan-kam, sık sık — tez-tez.'] }],
      cards: [['içmem', 'ichmayman'], ['yemem', 'yemayman'], ['içmez', 'ichmaydi'], ['asla', 'hech qachon'], ['hiç', 'umuman'], ['nadiren', 'kamdan-kam'], ['sık sık', 'tez-tez'], ['Kahve içmem.', 'Qahva ichmayman.'], ['Asla sigara içmem.', 'Hech qachon chekmayman.'], ['Et yemem.', 'Go‘sht yemayman.'], ['Eşim hiç kahve içmez.', 'Turmush o‘rtog‘im umuman qahva ichmaydi.']],
      sentences: [['Ben kahve içmem.', ['Ben', 'kahve', 'içmem.'], 'Men qahva ichmayman.'], ['Sık sık sinemaya giderim.', ['Sık', 'sık', 'sinemaya', 'giderim.'], 'Tez-tez kinoga boraman.']],
      dialog: [['A', 'Kahve içer misin?', 'Qahva ichasanmi?'], ['B', 'Hayır, kahve içmem. Çay içerim.', 'Yo‘q, qahva ichmayman. Choy ichaman.'], ['A', 'Sigara içer misin?', 'Chekasanmi?'], ['B', 'Asla içmem.', 'Hech qachon chekmayman.']],
      writing: [['Turkcha «Men qahva ichmayman» deb yozing', 'Ben kahve içmem'], ['Turkcha «Tez-tez kinoga boraman» deb yozing', 'Sık sık sinemaya giderim'], ['Turkcha «hech qachon» deb yozing', 'asla']],
    }),
    mk({
      id: 'tr.u20l3', titleUz: 'Taklif va muloyim savol', canDoUz: 'keng zamon bilan muloyim taklif qila olasiz va javob bera olasiz', minutes: 9,
      blocks: [{ title: '…er misiniz?', body: ['Taklif: Çay içer misiniz? — Choy ichasizmi? Bir şey yer misiniz? — Biror narsa yeysizmi? Bu shakl -iyor dan muloyimroq.', 'Iltimos: Bana yardım eder misiniz? — Menga yordam berasizmi? Kapıyı açar mısınız? — Eshikni ochasizmi?', 'Javob: Memnuniyetle — Mamnuniyat bilan. Zahmet olmazsa — Malol kelmasa. Teşekkür ederim, almayayım — Rahmat, kerak emas.'] }],
      cards: [['Çay içer misiniz?', 'Choy ichasizmi?'], ['Bir şey yer misiniz?', 'Biror narsa yeysizmi?'], ['Kapıyı açar mısınız?', 'Eshikni ochasizmi?'], ['Bana yardım eder misiniz?', 'Menga yordam berasizmi?'], ['memnuniyetle', 'mamnuniyat bilan'], ['Zahmet olmazsa.', 'Malol kelmasa.'], ['almayayım', 'kerak emas (olmay qo‘ya qolay)'], ['Teşekkür ederim, almayayım.', 'Rahmat, kerak emas.'], ['şeker', 'shakar'], ['Şekerli mi?', 'Shakarlimi?'], ['Şekersiz lütfen.', 'Shakarsiz, iltimos.']],
      sentences: [['Çay içer misiniz?', ['Çay', 'içer', 'misiniz?'], 'Choy ichasizmi?'], ['Şekersiz lütfen.', ['Şekersiz', 'lütfen.'], 'Shakarsiz, iltimos.']],
      dialog: [['A', 'Hoş geldiniz! Çay içer misiniz?', 'Xush kelibsiz! Choy ichasizmi?'], ['B', 'Memnuniyetle. Şekersiz lütfen.', 'Mamnuniyat bilan. Shakarsiz, iltimos.'], ['A', 'Bir şey yer misiniz?', 'Biror narsa yeysizmi?'], ['B', 'Teşekkür ederim, almayayım.', 'Rahmat, kerak emas.']],
      writing: [['Turkcha «Choy ichasizmi» deb yozing', 'Çay içer misiniz'], ['Turkcha «Shakarsiz, iltimos» deb yozing', 'Şekersiz lütfen'], ['Turkcha «mamnuniyat bilan» deb yozing', 'memnuniyetle']],
    }),
  ],
};
