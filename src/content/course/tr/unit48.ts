import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT48: LangModule = {
  id: 'tr.u48', titleUz: '48-unit: Rasmiy idoralarda', descUz: 'Yashash ruxsatnomasi, vaqtga yozilish, muddatni uzaytirish, navbat va to‘lov.',
  lessons: [
    mk({
      id: 'tr.u48l1', titleUz: 'Yashash ruxsatnomasi', canDoUz: 'ariza uchun nima kerakligini so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'İkamet izni', body: ['ikamet izni — yashash ruxsatnomasi, göç idaresi — migratsiya idorasi, başvuru — ariza, belge — hujjat.', 'İkamet izni için başvurmak istiyorum — Yashash ruxsatnomasi uchun ariza bermoqchiman. Hangi belgeler gerekli? — Qaysi hujjatlar kerak?'] }, { title: 'Bilasizmi?', body: ['Turkiyada 90 kundan ortiq qoladigan chet elliklar ikamet izni (yashash ruxsatnomasi) olishi kerak. Ariza avval internet orqali to‘ldiriladi, so‘ng belgilangan kuni migratsiya idorasiga hujjatlar bilan boriladi.'] }],
      cards: [['ikamet izni', 'yashash ruxsatnomasi'], ['göç idaresi', 'migratsiya idorasi'], ['başvuru', 'ariza'], ['başvurmak', 'ariza bermoq'], ['İkamet izni için başvurmak istiyorum.', 'Yashash ruxsatnomasi uchun ariza bermoqchiman.'], ['belge', 'hujjat'], ['Hangi belgeler gerekli?', 'Qaysi hujjatlar kerak?'], ['pasaport fotokopisi', 'pasport nusxasi'], ['vesikalık fotoğraf', 'hujjat uchun rasm'], ['form', 'ariza shakli, blanka'], ['Formu doldurun.', 'Blankani to‘ldiring.']],
      sentences: [['İkamet izni için başvurmak istiyorum.', ['İkamet', 'izni', 'için', 'başvurmak', 'istiyorum.'], 'Yashash ruxsatnomasi uchun ariza bermoqchiman.'], ['Hangi belgeler gerekli?', ['Hangi', 'belgeler', 'gerekli?'], 'Qaysi hujjatlar kerak?']],
      dialog: [['A', 'İkamet izni için başvurmak istiyorum.', 'Yashash ruxsatnomasi uchun ariza bermoqchiman.'], ['B', 'Pasaportunuz ve vesikalık fotoğrafınız var mı?', 'Pasportingiz va hujjat uchun rasmingiz bormi?'], ['A', 'Evet. Başka hangi belgeler gerekli?', 'Ha. Yana qaysi hujjatlar kerak?'], ['B', 'Bu formu doldurun.', 'Bu blankani to‘ldiring.']],
      writing: [['Turkcha «Qaysi hujjatlar kerak» deb yozing', 'Hangi belgeler gerekli'], ['Turkcha «Blankani to‘ldiring» deb yozing', 'Formu doldurun']],
    }),
    mk({
      id: 'tr.u48l2', titleUz: 'Vaqtga yozilish va uzaytirish', canDoUz: 'muddat tugashi va uzaytirish haqida gapira olasiz', minutes: 9,
      blocks: [{ title: 'Randevu va süre', body: ['randevu almak — vaqtga yozilmoq, süre — muddat, süresi dolmak — muddati tugamoq, uzatmak — uzaytirmoq.', 'İznimin süresi gelecek ay doluyor — Ruxsatnomamning muddati kelasi oy tugaydi. İznimi uzatmak istiyorum — Ruxsatnomamni uzaytirmoqchiman.'] }],
      cards: [['randevu', 'qabulga yozilish, uchrashuv vaqti'], ['randevu almak', 'vaqtga yozilmoq'], ['İnternetten randevu alın.', 'Internet orqali yoziling.'], ['süre', 'muddat'], ['süresi dolmak', 'muddati tugamoq'], ['İznimin süresi gelecek ay doluyor.', 'Ruxsatnomamning muddati kelasi oy tugaydi.'], ['uzatmak', 'uzaytirmoq'], ['İznimi uzatmak istiyorum.', 'Ruxsatnomamni uzaytirmoqchiman.'], ['geçerli', 'amal qiladigan'], ['Bir yıl geçerli.', 'Bir yil amal qiladi.'], ['yenilemek', 'yangilamoq']],
      sentences: [['İznimi uzatmak istiyorum.', ['İznimi', 'uzatmak', 'istiyorum.'], 'Ruxsatnomamni uzaytirmoqchiman.'], ['İnternetten randevu alın.', ['İnternetten', 'randevu', 'alın.'], 'Internet orqali yoziling.']],
      dialog: [['A', 'İznimin süresi gelecek ay doluyor.', 'Ruxsatnomamning muddati kelasi oy tugaydi.'], ['B', 'Uzatmak istiyor musunuz?', 'Uzaytirmoqchimisiz?'], ['A', 'Evet, iznimi uzatmak istiyorum.', 'Ha, ruxsatnomamni uzaytirmoqchiman.'], ['B', 'Önce internetten randevu alın.', 'Avval internet orqali yoziling.']],
      writing: [['Turkcha «Ruxsatnomamni uzaytirmoqchiman» deb yozing', 'İznimi uzatmak istiyorum'], ['Turkcha «Internet orqali yoziling» deb yozing', 'İnternetten randevu alın']],
    }),
    mk({
      id: 'tr.u48l3', titleUz: 'Navbat, to‘lov va natija', canDoUz: 'navbat, boj va natija haqida so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Sıra va harç', body: ['sıra numarası — navbat raqami, harç — davlat boji, yatırmak — (bankka) to‘lamoq, sonuç — natija.', 'Harcı bankaya yatırın — Bojni bankka to‘lang. Sonuç ne zaman çıkar? — Natija qachon chiqadi?'] }],
      cards: [['sıra numarası', 'navbat raqami'], ['Sıra numarası alın.', 'Navbat raqamini oling.'], ['harç', 'davlat boji'], ['Harç ne kadar?', 'Davlat boji qancha?'], ['yatırmak', 'to‘lamoq (bankka)'], ['Harcı bankaya yatırın.', 'Bojni bankka to‘lang.'], ['Sonuç ne zaman çıkar?', 'Natija qachon chiqadi?'], ['iki hafta içinde', 'ikki hafta ichida'], ['mesaj', 'xabar (SMS)'], ['Size mesajla bildireceğiz.', 'Sizga SMS orqali xabar beramiz.'], ['gişe', 'xizmat oynasi, kassa']],
      sentences: [['Sıra numarası alın.', ['Sıra', 'numarası', 'alın.'], 'Navbat raqamini oling.'], ['Harcı bankaya yatırın.', ['Harcı', 'bankaya', 'yatırın.'], 'Bojni bankka to‘lang.']],
      dialog: [['A', 'Harç ne kadar?', 'Davlat boji qancha?'], ['B', 'Harcı bankaya yatırın, sonra buraya gelin.', 'Bojni bankka to‘lang, keyin bu yerga keling.'], ['A', 'Sonuç ne zaman çıkar?', 'Natija qachon chiqadi?'], ['B', 'İki hafta içinde. Size mesajla bildireceğiz.', 'Ikki hafta ichida. Sizga SMS orqali xabar beramiz.']],
      writing: [['Turkcha «Davlat boji qancha» deb yozing', 'Harç ne kadar'], ['Turkcha «Navbat raqamini oling» deb yozing', 'Sıra numarası alın']],
    }),
  ],
};
