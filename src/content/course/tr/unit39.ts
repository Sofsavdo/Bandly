import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT39: LangModule = {
  id: 'tr.u39', titleUz: '39-unit: O‘qish va kurslar', descUz: 'Maktab, universitet, kursga yozilish va o‘qish rejalari.',
  lessons: [
    mk({
      id: 'tr.u39l1', titleUz: 'Maktab va universitet', canDoUz: 'ta’limingiz haqida gapira olasiz', minutes: 9,
      blocks: [{ title: 'Ta’lim', body: ['ilkokul — boshlang‘ich maktab, lise — litsey (o‘rta maktab), üniversite — universitet, bölüm — fakultet/yo‘nalish.', 'mezun olmak — bitirmoq: Üniversiteden mezun oldum — Universitetni bitirdim. Hangi bölümde okuyorsun? — Qaysi yo‘nalishda o‘qiysan?'] }, { title: 'Bilasizmi?', body: ['Turkiyada universitetga kirish uchun yagona davlat imtihoni — YKS topshiriladi. Chet ellik talabalar uchun esa ko‘p universitetlar o‘z imtihoni (YÖS) yoki maktab bahosi bo‘yicha qabul qiladi.'] }],
      cards: [['ilkokul', 'boshlang‘ich maktab'], ['lise', 'litsey, o‘rta maktab'], ['üniversite', 'universitet'], ['öğrenci', 'talaba'], ['mezun olmak', 'bitirmoq (o‘qishni)'], ['Üniversiteden mezun oldum.', 'Universitetni bitirdim.'], ['Hangi bölümde okuyorsun?', 'Qaysi yo‘nalishda o‘qiysan?'], ['hukuk', 'huquqshunoslik'], ['tıp', 'tibbiyot'], ['iktisat', 'iqtisod'], ['burs', 'stipendiya, grant'], ['diploma', 'diplom']],
      sentences: [['Taşkent\'te üniversiteden mezun oldum.', ['Taşkent\'te', 'üniversiteden', 'mezun', 'oldum.'], 'Toshkentda universitetni bitirdim.'], ['Kardeşim tıp okuyor.', ['Kardeşim', 'tıp', 'okuyor.'], 'Ukam tibbiyotda o‘qiydi.']],
      dialog: [['A', 'Öğrenci misin?', 'Talabamisan?'], ['B', 'Evet, İstanbul\'da iktisat okuyorum. Burs aldım.', 'Ha, Istanbulda iqtisodda o‘qiyman. Grant oldim.'], ['A', 'Harika! Ne zaman mezun olacaksın?', 'Ajoyib! Qachon bitirasan?'], ['B', 'Gelecek yıl.', 'Kelasi yil.']],
      writing: [['Turkcha «Ukam tibbiyotda o‘qiydi» deb yozing', 'Kardeşim tıp okuyor'], ['Turkcha «Universitetni bitirdim» deb yozing', 'Üniversiteden mezun oldum'], ['Turkcha «diplom» deb yozing', 'diploma']],
    }),
    mk({
      id: 'tr.u39l2', titleUz: 'Kursga yozilish', canDoUz: 'kurs haqida ma’lumot so‘rab, ro‘yxatdan o‘ta olasiz', minutes: 9,
      blocks: [{ title: 'Kurs', body: ['kayıt olmak — ro‘yxatdan o‘tmoq: Kursa nasıl kayıt olabilirim? — Kursga qanday yozilsam bo‘ladi?', 'seviye — daraja, seviye sınavı — daraja testi, ücret — narx, haftada iki gün — haftada ikki kun.'] }],
      cards: [['kayıt olmak', 'ro‘yxatdan o‘tmoq'], ['Kursa nasıl kayıt olabilirim?', 'Kursga qanday yozilsam bo‘ladi?'], ['seviye', 'daraja'], ['seviye sınavı', 'daraja testi'], ['başlangıç', 'boshlang‘ich'], ['orta seviye', 'o‘rta daraja'], ['kurs ücreti', 'kurs narxi'], ['haftada iki gün', 'haftada ikki kun'], ['akşam kursu', 'kechki kurs'], ['ders kitabı', 'darslik'], ['sertifika', 'sertifikat'], ['devam etmek', 'davom etmoq, qatnamoq']],
      sentences: [['Türkçe kursuna kayıt olmak istiyorum.', ['Türkçe', 'kursuna', 'kayıt', 'olmak', 'istiyorum.'], 'Turk tili kursiga yozilmoqchiman.'], ['Kurs haftada iki gün, akşamları.', ['Kurs', 'haftada', 'iki', 'gün,', 'akşamları.'], 'Kurs haftada ikki kun, kechqurunlari.']],
      dialog: [['A', 'Merhaba, Türkçe kursuna kayıt olmak istiyorum.', 'Salom, turk tili kursiga yozilmoqchiman.'], ['B', 'Önce seviye sınavına girmeniz lazım.', 'Avval daraja testini topshirishingiz kerak.'], ['A', 'Kurs ücreti ne kadar?', 'Kurs narxi qancha?'], ['B', 'Aylık iki bin lira. Sonunda sertifika alıyorsunuz.', 'Oyiga ikki ming lira. Oxirida sertifikat olasiz.']],
      writing: [['Turkcha «Turk tili kursiga yozilmoqchiman» deb yozing', 'Türkçe kursuna kayıt olmak istiyorum'], ['Turkcha «Kurs narxi qancha» deb yozing', 'Kurs ücreti ne kadar'], ['Turkcha «daraja» deb yozing', 'seviye']],
    }),
    mk({
      id: 'tr.u39l3', titleUz: 'O‘qish rejalari', canDoUz: 'o‘qish maqsadlaringiz va rejalaringizni ayta olasiz', minutes: 9,
      blocks: [{ title: 'Hedef — maqsad', body: ['hedef — maqsad: Hedefim B1 seviyesi — Maqsadim B1 daraja. -mek istiyorum — …moqchiman.', 'tekrar etmek — takrorlamoq, ezberlemek — yod olmoq, pratik yapmak — mashq qilmoq.'] }],
      cards: [['hedef', 'maqsad'], ['Hedefim B1 seviyesi.', 'Maqsadim B1 daraja.'], ['tekrar etmek', 'takrorlamoq'], ['ezberlemek', 'yod olmoq'], ['pratik yapmak', 'mashq qilmoq'], ['her gün', 'har kuni'], ['kelime ezberlemek', 'so‘z yod olmoq'], ['ilerlemek', 'oldinga siljimoq'], ['başarılı', 'muvaffaqiyatli'], ['başarmak', 'uddalamoq'], ['Başaracaksın!', 'Uddalaysan!'], ['sabır', 'sabr']],
      sentences: [['Her gün on kelime ezberliyorum.', ['Her', 'gün', 'on', 'kelime', 'ezberliyorum.'], 'Har kuni o‘nta so‘z yod olaman.'], ['Hedefim bu yıl B1 seviyesi.', ['Hedefim', 'bu', 'yıl', 'B1', 'seviyesi.'], 'Maqsadim bu yil B1 daraja.']],
      dialog: [['A', 'Türkçe için hedefin ne?', 'Turk tili bo‘yicha maqsading nima?'], ['B', 'Bu yıl B1 seviyesi. Her gün pratik yapıyorum.', 'Bu yil B1 daraja. Har kuni mashq qilaman.'], ['A', 'Nasıl çalışıyorsun?', 'Qanday shug‘ullanasan?'], ['B', 'Kelime ezberliyorum ve dizi izliyorum. Yavaş yavaş ilerliyorum.', 'So‘z yod olaman va serial ko‘raman. Sekin-asta oldinga siljiyapman.']],
      writing: [['Turkcha «Har kuni o‘nta so‘z yod olaman» deb yozing', 'Her gün on kelime ezberliyorum'], ['Turkcha «Uddalaysan!» deb yozing', 'Başaracaksın'], ['Turkcha «maqsad» deb yozing', 'hedef']],
    }),
  ],
};
