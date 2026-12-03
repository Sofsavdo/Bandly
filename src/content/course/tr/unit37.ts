import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT37: LangModule = {
  id: 'tr.u37', titleUz: '37-unit: Tabiat va hayvonlar', descUz: 'Hayvonlar, tabiat, shahardan tashqarida dam olish.',
  lessons: [
    mk({
      id: 'tr.u37l1', titleUz: 'Hayvonlar', canDoUz: 'uy va yovvoyi hayvonlarni ayta olasiz', minutes: 9,
      blocks: [{ title: 'Hayvon nomlari', body: ['köpek — it, kedi — mushuk, kuş — qush, at — ot, inek — sigir, koyun — qo‘y, tavuk — tovuq, balık — baliq.', 'Evcil hayvanın var mı? — Uy hayvoning bormi? (evcil — uy, xonaki).'] }, { title: 'Bilasizmi?', body: ['Istanbulda ko‘chalarda minglab mushuk va itlar erkin yashaydi. Mahalla aholisi ularni boqadi, do‘konchilar esa eshik oldiga suv va ovqat qo‘yib qo‘yadi. Mushuklar shaharning ramzlaridan biri hisoblanadi.'] }],
      cards: [['hayvan', 'hayvon'], ['köpek', 'it'], ['kedi', 'mushuk'], ['kuş', 'qush'], ['at', 'ot'], ['inek', 'sigir'], ['koyun', 'qo‘y'], ['balık', 'baliq'], ['evcil', 'uy (hayvoni)'], ['Evcil hayvanın var mı?', 'Uy hayvoning bormi?'], ['beslemek', 'boqmoq'], ['sokak', 'ko‘cha'], ['Kedim var.', 'Mushugim bor.']],
      sentences: [['Bir kedim ve bir köpeğim var.', ['Bir', 'kedim', 've', 'bir', 'köpeğim', 'var.'], 'Bitta mushugim va bitta itim bor.'], ['Sokak kedilerini besliyorum.', ['Sokak', 'kedilerini', 'besliyorum.'], 'Ko‘cha mushuklarini boqaman.']],
      dialog: [['A', 'Evcil hayvanın var mı?', 'Uy hayvoning bormi?'], ['B', 'Evet, bir kedim var. Çok tatlı.', 'Ha, bitta mushugim bor. Juda yoqimtoy.'], ['A', 'Ben köpekleri seviyorum ama evim küçük.', 'Men itlarni yaxshi ko‘raman, lekin uyim kichik.'], ['B', 'Ben de sokak kedilerini besliyorum.', 'Men ham ko‘cha mushuklarini boqaman.']],
      writing: [['Turkcha «Bitta mushugim va bitta itim bor» deb yozing', 'Bir kedim ve bir köpeğim var'], ['Turkcha «Uy hayvoning bormi» deb yozing', 'Evcil hayvanın var mı'], ['Turkcha «qush» deb yozing', 'kuş']],
    }),
    mk({
      id: 'tr.u37l2', titleUz: 'Tabiat', canDoUz: 'tabiat va manzarani tasvirlay olasiz', minutes: 9,
      blocks: [{ title: 'Tabiat so‘zlari', body: ['orman — o‘rmon, nehir — daryo, ağaç — daraxt, çiçek — gul, ot — o‘t, toprak — tuproq, gökyüzü — osmon, yıldız — yulduz.', 'Doğa çok güzel — Tabiat juda chiroyli. temiz hava — toza havo.'] }],
      cards: [['doğa', 'tabiat'], ['orman', 'o‘rmon'], ['nehir', 'daryo'], ['ağaç', 'daraxt'], ['ot', 'o‘t, maysa'], ['toprak', 'tuproq'], ['gökyüzü', 'osmon'], ['yıldız', 'yulduz'], ['ay ışığı', 'oy nuri'], ['temiz hava', 'toza havo'], ['ada', 'orol'], ['Doğa çok güzel.', 'Tabiat juda chiroyli.']],
      sentences: [['Ormanda hava çok temiz.', ['Ormanda', 'hava', 'çok', 'temiz.'], 'O‘rmonda havo juda toza.'], ['Gece gökyüzünde çok yıldız var.', ['Gece', 'gökyüzünde', 'çok', 'yıldız', 'var.'], 'Kechasi osmonda yulduz ko‘p.']],
      dialog: [['A', 'Hafta sonu nereye gittiniz?', 'Dam olish kunlari qayerga bordingiz?'], ['B', 'Ormana gittik. Nehrin yanında piknik yaptık.', 'O‘rmonga bordik. Daryo yonida piknik qildik.'], ['A', 'Nasıldı?', 'Qanday bo‘ldi?'], ['B', 'Harika! Hava çok temizdi, gece çok yıldız gördük.', 'Ajoyib! Havo juda toza edi, kechasi ko‘p yulduz ko‘rdik.']],
      writing: [['Turkcha «O‘rmonda havo juda toza» deb yozing', 'Ormanda hava çok temiz'], ['Turkcha «Tabiat juda chiroyli» deb yozing', 'Doğa çok güzel'], ['Turkcha «daraxt» deb yozing', 'ağaç']],
    }),
    mk({
      id: 'tr.u37l3', titleUz: 'Shahardan tashqarida', canDoUz: 'shahar va qishloq hayotini qiyoslay olasiz', minutes: 9,
      blocks: [{ title: 'Şehir mi köy mü?', body: ['şehir hayatı — shahar hayoti, köy hayatı — qishloq hayoti, gürültülü — shovqinli, sakin — tinch.', 'tarla — dala, bahçe — bog‘, çiftlik — ferma, yetiştirmek — yetishtirmoq: Domates yetiştiriyoruz.'] }],
      cards: [['şehir hayatı', 'shahar hayoti'], ['köy hayatı', 'qishloq hayoti'], ['gürültülü', 'shovqinli'], ['bahçe', 'bog‘, hovli'], ['çiftlik', 'ferma'], ['yetiştirmek', 'yetishtirmoq'], ['domates', 'pomidor'], ['patates', 'kartoshka'], ['taze', 'yangi uzilgan, toza'], ['hava kirliliği', 'havo ifloslanishi'], ['huzurlu', 'osoyishta'], ['Köyde hayat daha huzurlu.', 'Qishloqda hayot osoyishtaroq.']],
      sentences: [['Şehir çok gürültülü ama köy sakin.', ['Şehir', 'çok', 'gürültülü', 'ama', 'köy', 'sakin.'], 'Shahar juda shovqinli, lekin qishloq tinch.'], ['Bahçemizde domates yetiştiriyoruz.', ['Bahçemizde', 'domates', 'yetiştiriyoruz.'], 'Bog‘imizda pomidor yetishtiramiz.']],
      dialog: [['A', 'Şehir hayatını mı seviyorsun, köy hayatını mı?', 'Shahar hayotini yaxshi ko‘rasanmi yoki qishloq hayotini?'], ['B', 'Köy hayatını. Daha huzurlu ve hava temiz.', 'Qishloq hayotini. Osoyishtaroq va havo toza.'], ['A', 'Ama şehirde iş daha çok.', 'Lekin shaharda ish ko‘proq.'], ['B', 'Haklısın. Bu yüzden şehirde yaşıyorum.', 'Haqsan. Shuning uchun shaharda yashayman.']],
      writing: [['Turkcha «Shahar juda shovqinli, lekin qishloq tinch» deb yozing', 'Şehir çok gürültülü ama köy sakin'], ['Turkcha «Bog‘imizda pomidor yetishtiramiz» deb yozing', 'Bahçemizde domates yetiştiriyoruz'], ['Turkcha «ferma» deb yozing', 'çiftlik']],
    }),
  ],
};
