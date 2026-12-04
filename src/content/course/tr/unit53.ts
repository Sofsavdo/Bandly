import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT53: LangModule = {
  id: 'tr.u53', titleUz: '53-unit: Rasmiy va ilmiy uslub', descUz: '-mektedir, -dır, -ılmıştır: yangilik, hisobot va rasmiy matn tili.',
  lessons: [
    mk({
      id: 'tr.u53l1', titleUz: '-mektedir — …moqda', canDoUz: 'rasmiy matndagi hozirgi zamonni tushuna olasiz', minutes: 9,
      blocks: [{ title: '-makta / -mekte + -dır', body: ['Rasmiy hozirgi zamon: Fiyatlar artmaktadır — Narxlar oshmoqda. Şirket yeni çalışanlar aramaktadır — Kompaniya yangi xodimlar qidirmoqda.', 'So‘zlashuvda: Fiyatlar artıyor. Ma’nosi bir, uslubi boshqa.'] }, { title: 'Bilasizmi?', body: ['Turk gazetalari, televizor yangiliklari va rasmiy xatlarda “-mektedir” va “-dır” juda ko‘p ishlatiladi. Kundalik suhbatda esa ular deyarli eshitilmaydi. Shuning uchun ularni tushuna olish yetarli — o‘zingiz faqat rasmiy xat yozganda ishlatasiz.'] }],
      cards: [['artmaktadır', 'oshmoqda (rasmiy)'], ['Fiyatlar artmaktadır.', 'Narxlar oshmoqda.'], ['şirket', 'kompaniya'], ['aramaktadır', 'qidirmoqda (rasmiy)'], ['Şirket yeni çalışanlar aramaktadır.', 'Kompaniya yangi xodimlar qidirmoqda.'], ['devam etmektedir', 'davom etmoqda'], ['Çalışmalar devam etmektedir.', 'Ishlar davom etmoqda.'], ['çalışma', 'ish (jarayon)'], ['ülke', 'mamlakat'], ['Ülkede işsizlik azalmaktadır.', 'Mamlakatda ishsizlik kamaymoqda.'], ['resmî', 'rasmiy']],
      sentences: [['Fiyatlar artmaktadır.', ['Fiyatlar', 'artmaktadır.'], 'Narxlar oshmoqda.'], ['Çalışmalar devam etmektedir.', ['Çalışmalar', 'devam', 'etmektedir.'], 'Ishlar davom etmoqda.']],
      dialog: [['A', 'Haberde ne diyor?', 'Yangilikda nima deyapti?'], ['B', 'Ülkede işsizlik azalmaktadır.', 'Mamlakatda ishsizlik kamaymoqda.'], ['A', 'Fiyatlar?', 'Narxlar-chi?'], ['B', 'Fiyatlar artmaktadır.', 'Narxlar oshmoqda.']],
      writing: [['Turkcha «Narxlar oshmoqda» deb yozing (rasmiy)', 'Fiyatlar artmaktadır'], ['Turkcha «Ishlar davom etmoqda» deb yozing (rasmiy)', 'Çalışmalar devam etmektedir']],
    }),
    mk({
      id: 'tr.u53l2', titleUz: '-ılmıştır — …ilgan', canDoUz: 'rasmiy xabarda nima qilinganini tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Majhul + -mıştır', body: ['Rasmiy o‘tgan zamon: Toplantı ertelenmiştir — Yig‘ilish ko‘chirilgan. Başvurunuz alınmıştır — Arizangiz qabul qilingan.', 'Yangilik: Yol trafiğe kapatılmıştır — Yo‘l harakat uchun yopilgan.'] }],
      cards: [['ertelenmiştir', 'ko‘chirilgan (rasmiy)'], ['Toplantı ertelenmiştir.', 'Yig‘ilish ko‘chirilgan.'], ['alınmıştır', 'qabul qilingan'], ['Başvurunuz alınmıştır.', 'Arizangiz qabul qilingan.'], ['kapatılmıştır', 'yopilgan'], ['Yol trafiğe kapatılmıştır.', 'Yo‘l harakat uchun yopilgan.'], ['onaylanmıştır', 'tasdiqlangan'], ['Talebiniz onaylanmıştır.', 'So‘rovingiz tasdiqlangan.'], ['talep', 'so‘rov, talab'], ['bilgilendirmek', 'xabardor qilmoq'], ['Bilgilerinize sunarız.', 'Ma’lumotingiz uchun.']],
      sentences: [['Başvurunuz alınmıştır.', ['Başvurunuz', 'alınmıştır.'], 'Arizangiz qabul qilingan.'], ['Talebiniz onaylanmıştır.', ['Talebiniz', 'onaylanmıştır.'], 'So‘rovingiz tasdiqlangan.']],
      dialog: [['A', 'E-postada ne yazıyor?', 'Elektron xatda nima yozilgan?'], ['B', 'Başvurunuz alınmıştır. Talebiniz onaylanmıştır.', 'Arizangiz qabul qilingan. So‘rovingiz tasdiqlangan.'], ['A', 'Harika! Başka bir şey var mı?', 'Ajoyib! Yana biror narsa bormi?'], ['B', 'Toplantı ertelenmiştir.', 'Yig‘ilish ko‘chirilgan.']],
      writing: [['Turkcha «Arizangiz qabul qilingan» deb yozing', 'Başvurunuz alınmıştır'], ['Turkcha «Yig‘ilish ko‘chirilgan» deb yozing (rasmiy)', 'Toplantı ertelenmiştir']],
    }),
    mk({
      id: 'tr.u53l3', titleUz: 'Rasmiy xat yozish', canDoUz: 'idoraga qisqa rasmiy xat yoza olasiz', minutes: 9,
      blocks: [{ title: 'Dilekçe va resmî e-posta', body: ['Boshlanish: Sayın yetkili — Hurmatli mas’ul. Asosiy qism: … konusunda bilgi almak istiyorum — … haqida ma’lumot olmoqchiman.', 'Yakun: Gereğinin yapılmasını arz ederim — Tegishli chora ko‘rishingizni so‘rayman. Saygılarımla — Hurmat bilan.'] }],
      cards: [['Sayın yetkili', 'Hurmatli mas’ul'], ['konusunda', '… haqida, … masalasida'], ['bilgi almak', 'ma’lumot olmoq'], ['İkamet izni konusunda bilgi almak istiyorum.', 'Yashash ruxsatnomasi haqida ma’lumot olmoqchiman.'], ['dilekçe', 'ariza (rasmiy)'], ['Gereğinin yapılmasını arz ederim.', 'Tegishli chora ko‘rishingizni so‘rayman.'], ['Saygılarımla', 'Hurmat bilan'], ['ekte', 'ilovada'], ['Belgeler ekte sunulmuştur.', 'Hujjatlar ilovada taqdim etilgan.'], ['sunmak', 'taqdim etmoq'], ['Dilekçeyi nasıl bitiririm?', 'Arizani qanday tugataman?']],
      sentences: [['İkamet izni konusunda bilgi almak istiyorum.', ['İkamet', 'izni', 'konusunda', 'bilgi', 'almak', 'istiyorum.'], 'Yashash ruxsatnomasi haqida ma’lumot olmoqchiman.'], ['Belgeler ekte sunulmuştur.', ['Belgeler', 'ekte', 'sunulmuştur.'], 'Hujjatlar ilovada taqdim etilgan.']],
      dialog: [['A', 'Dilekçeyi nasıl bitiririm?', 'Arizani qanday tugataman?'], ['B', 'Gereğinin yapılmasını arz ederim, Saygılarımla.', 'Tegishli chora ko‘rishingizni so‘rayman, hurmat bilan.'], ['A', 'Belgeleri nereye yazayım?', 'Hujjatlarni qayerga yozay?'], ['B', 'Belgeler ekte sunulmuştur, diye yaz.', '“Hujjatlar ilovada taqdim etilgan” deb yoz.']],
      writing: [['Turkcha «Hurmat bilan» deb yozing', 'Saygılarımla'], ['Turkcha «Hujjatlar ilovada taqdim etilgan» deb yozing', 'Belgeler ekte sunulmuştur']],
    }),
  ],
};
