import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT57: LangModule = {
  id: 'tr.u57', titleUz: '57-unit: Rasmiy idoralar (B2)', descUz: 'Qarorga e’tiroz, fuqarolik va doimiy ruxsatnoma shartlari, rasmiy shikoyat.',
  lessons: [
    mk({
      id: 'tr.u57l1', titleUz: 'Qarorga e’tiroz: itiraz', canDoUz: 'rad javobiga qanday e’tiroz bildirishni bilasiz', minutes: 9,
      blocks: [{ title: 'İtiraz etmek', body: ['Başvurum reddedildi — Arizam rad etildi. Bu karara itiraz etmek istiyorum — Bu qarorga e’tiroz bildirmoqchiman.', 'Muddat: İtiraz süresi otuz gündür — E’tiroz muddati o‘ttiz kun. Gerekçe — asos.'] }, { title: 'Bilasizmi?', body: ['Turkiyada migratsiya idorasi rad javobi bersa, odatda belgilangan muddat ichida e’tiroz (itiraz) yoki sudga murojaat qilish mumkin. Muddat xatda yoziladi — uni o‘tkazib yubormaslik juda muhim, aks holda huquq yo‘qoladi.'] }],
      cards: [['reddedilmek', 'rad etilmoq'], ['Başvurum reddedildi.', 'Arizam rad etildi.'], ['itiraz', 'e’tiroz'], ['itiraz etmek', 'e’tiroz bildirmoq'], ['Bu karara itiraz etmek istiyorum.', 'Bu qarorga e’tiroz bildirmoqchiman.'], ['süre', 'muddat'], ['İtiraz süresi otuz gündür.', 'E’tiroz muddati o‘ttiz kun.'], ['gerekçe', 'asos'], ['Gerekçenizi yazmanız gerekiyor.', 'Asosingizni yozishingiz kerak.'], ['avukat', 'advokat'], ['Bir avukata danışın.', 'Advokat bilan maslahatlashing.']],
      sentences: [['Başvurum reddedildi.', ['Başvurum', 'reddedildi.'], 'Arizam rad etildi.'], ['İtiraz süresi otuz gündür.', ['İtiraz', 'süresi', 'otuz', 'gündür.'], 'E’tiroz muddati o‘ttiz kun.']],
      dialog: [['A', 'Başvurum reddedildi. Bu karara itiraz etmek istiyorum.', 'Arizam rad etildi. Bu qarorga e’tiroz bildirmoqchiman.'], ['B', 'İtiraz süresi otuz gündür.', 'E’tiroz muddati o‘ttiz kun.'], ['A', 'Ne yapmam gerekiyor?', 'Nima qilishim kerak?'], ['B', 'Gerekçenizi yazmanız gerekiyor. Bir avukata danışın.', 'Asosingizni yozishingiz kerak. Advokat bilan maslahatlashing.']],
      writing: [['Turkcha «Arizam rad etildi» deb yozing', 'Başvurum reddedildi'], ['Turkcha «Bu qarorga e’tiroz bildirmoqchiman» deb yozing', 'Bu karara itiraz etmek istiyorum']],
    }),
    mk({
      id: 'tr.u57l2', titleUz: 'Uzoq muddatli ruxsatnoma va fuqarolik', canDoUz: 'shartlar haqida aniq so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Şartlar', body: ['uzun dönem ikamet izni — uzoq muddatli yashash ruxsatnomasi, vatandaşlık başvurusu — fuqarolikka ariza.', 'Hangi şartları sağlamam gerekiyor? — Qanday shartlarni bajarishim kerak? Kesintisiz beş yıl — uzluksiz besh yil.'] }],
      cards: [['uzun dönem ikamet izni', 'uzoq muddatli yashash ruxsatnomasi'], ['vatandaşlık', 'fuqarolik'], ['vatandaşlık başvurusu', 'fuqarolikka ariza'], ['şart', 'shart'], ['sağlamak', 'ta’minlamoq, bajarmoq'], ['Hangi şartları sağlamam gerekiyor?', 'Qanday shartlarni bajarishim kerak?'], ['kesintisiz', 'uzluksiz'], ['Kesintisiz beş yıl Türkiyede yaşamanız gerekiyor.', 'Turkiyada uzluksiz besh yil yashashingiz kerak.'], ['adli sicil kaydı', 'sudlanmaganlik haqida ma’lumotnoma'], ['gelir belgesi', 'daromad haqida ma’lumotnoma'], ['Gelir belgesi de istiyorlar.', 'Daromad haqida ma’lumotnoma ham so‘rashyapti.']],
      sentences: [['Hangi şartları sağlamam gerekiyor?', ['Hangi', 'şartları', 'sağlamam', 'gerekiyor?'], 'Qanday shartlarni bajarishim kerak?'], ['Gelir belgesi de istiyorlar.', ['Gelir', 'belgesi', 'de', 'istiyorlar.'], 'Daromad haqida ma’lumotnoma ham so‘rashyapti.']],
      dialog: [['A', 'Vatandaşlık başvurusu için hangi şartları sağlamam gerekiyor?', 'Fuqarolikka ariza uchun qanday shartlarni bajarishim kerak?'], ['B', 'Kesintisiz beş yıl Türkiyede yaşamanız gerekiyor.', 'Turkiyada uzluksiz besh yil yashashingiz kerak.'], ['A', 'Başka belge var mı?', 'Boshqa hujjat bormi?'], ['B', 'Adli sicil kaydı ve gelir belgesi.', 'Sudlanmaganlik va daromad haqida ma’lumotnoma.']],
      writing: [['Turkcha «Qanday shartlarni bajarishim kerak» deb yozing', 'Hangi şartları sağlamam gerekiyor'], ['Turkcha «fuqarolikka ariza» deb yozing', 'vatandaşlık başvurusu']],
    }),
    mk({
      id: 'tr.u57l3', titleUz: 'Rasmiy shikoyat', canDoUz: 'xizmatdan norozilikni rasmiy shaklda bildira olasiz', minutes: 9,
      blocks: [{ title: 'Şikâyet dilekçesi', body: ['Uzun bekleme süresinden şikâyetçiyim — Uzoq kutish vaqtidan noroziman. Bu kabul edilemez — Buni qabul qilib bo‘lmaydi.', 'Talab: En kısa sürede dönüş yapmanızı rica ederim — Imkon qadar tez javob berishingizni so‘rayman. Ücret iadesi — pulni qaytarish.'] }],
      cards: [['şikâyetçi', 'shikoyatchi, norozi'], ['bekleme süresi', 'kutish vaqti'], ['Uzun bekleme süresinden şikâyetçiyim.', 'Uzoq kutish vaqtidan noroziman.'], ['kabul edilemez', 'qabul qilib bo‘lmaydi'], ['Bu kabul edilemez.', 'Buni qabul qilib bo‘lmaydi.'], ['dönüş yapmak', 'javob bermoq'], ['En kısa sürede dönüş yapmanızı rica ederim.', 'Imkon qadar tez javob berishingizni so‘rayman.'], ['ücret iadesi', 'pulni qaytarish'], ['Ücret iadesi talep ediyorum.', 'Pulni qaytarishni talab qilaman.'], ['Özür dileriz.', 'Uzr so‘raymiz.'], ['inceleyeceğiz', 'ko‘rib chiqamiz']],
      sentences: [['Bu kabul edilemez.', ['Bu', 'kabul', 'edilemez.'], 'Buni qabul qilib bo‘lmaydi.'], ['Ücret iadesi talep ediyorum.', ['Ücret', 'iadesi', 'talep', 'ediyorum.'], 'Pulni qaytarishni talab qilaman.']],
      dialog: [['A', 'Uzun bekleme süresinden şikâyetçiyim.', 'Uzoq kutish vaqtidan noroziman.'], ['B', 'Özür dileriz.', 'Uzr so‘raymiz.'], ['A', 'Bu kabul edilemez. Ücret iadesi talep ediyorum.', 'Buni qabul qilib bo‘lmaydi. Pulni qaytarishni talab qilaman.'], ['B', 'Anlıyorum. Talebinizi inceleyeceğiz.', 'Tushunaman. So‘rovingizni ko‘rib chiqamiz.']],
      writing: [['Turkcha «Buni qabul qilib bo‘lmaydi» deb yozing', 'Bu kabul edilemez'], ['Turkcha «Pulni qaytarishni talab qilaman» deb yozing', 'Ücret iadesi talep ediyorum']],
    }),
  ],
};
