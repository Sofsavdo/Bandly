import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT24: LangModule = {
  id: 'de.u24', titleUz: '24-unit: Murakkab gap (weil, dass, wenn)', descUz: 'Sabab, fikr va shart: fe’l gap oxiriga o‘tadi. Eng muhim nemis tuzilmalaridan biri.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u24l1', titleUz: 'weil: sabab', canDoUz: '«weil» bilan sabab ayta olasiz (Ich komme nicht, weil ich krank bin)',
      blocks: [
        { title: 'weil + fe’l gap oxirida', body: ['«weil» (chunki) bilan boshlangan qism ichida o‘zgaruvchan fe’l GAP OXIRIGA o‘tadi: Ich komme nicht, weil ich krank bin. Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.', 'Savol «Warum?» (nima uchun?) — javob «Weil …». Qisqa javobda ham: «Warum lernen Sie Deutsch? – Weil ich arbeiten möchte.»'],
          table: [{ a: 'Warum kommst du nicht?', b: 'Nima uchun kelmayapsan?' }, { a: 'Weil ich krank bin.', b: 'Chunki kasalman.' }, { a: 'Ich komme nicht, weil ich krank bin.', b: 'Kelmayman, chunki kasalman.' }] },
      ],
      cards: [['weil', 'chunki'], ['Warum kommst du nicht?', 'Nima uchun kelmayapsan?'], ['Weil ich krank bin.', 'Chunki kasalman.'], ['Ich komme nicht, weil ich krank bin.', 'Kelmayman, chunki kasalman.'], ['Ich lerne Deutsch, weil ich arbeiten möchte.', 'Nemis tilini o‘rganyapman, chunki ishlamoqchiman.'], ['Ich bleibe zu Hause, weil es regnet.', 'Uyda qolaman, chunki yomg‘ir yog‘yapti.'], ['Ich habe keine Zeit, weil ich arbeiten muss.', 'Vaqtim yo‘q, chunki ishlashim kerak.'], ['Ich bin müde, weil ich viel gearbeitet habe.', 'Charchadim, chunki ko‘p ishladim.'], ['Warum lernst du Deutsch?', 'Nima uchun nemis tilini o‘rganyapsan?']],
      sentences: [['Ich komme nicht, weil ich krank bin.', ['Ich', 'komme', 'nicht,', 'weil', 'ich', 'krank', 'bin.'], 'Kelmayman, chunki kasalman.'], ['Ich bleibe zu Hause, weil es regnet.', ['Ich', 'bleibe', 'zu', 'Hause,', 'weil', 'es', 'regnet.'], 'Uyda qolaman, chunki yomg‘ir yog‘yapti.'], ['Ich habe keine Zeit, weil ich arbeiten muss.', ['Ich', 'habe', 'keine', 'Zeit,', 'weil', 'ich', 'arbeiten', 'muss.'], 'Vaqtim yo‘q, chunki ishlashim kerak.']],
      dialog: [['A', 'Warum kommst du nicht?', 'Nima uchun kelmayapsan?'], ['B', 'Ich habe keine Zeit, weil ich arbeiten muss.', 'Vaqtim yo‘q, chunki ishlashim kerak.'], ['A', 'Warum lernst du Deutsch?', 'Nima uchun nemis tilini o‘rganasan?'], ['B', 'Ich lerne Deutsch, weil ich arbeiten möchte.', 'Nemis tilini o‘rganyapman, chunki ishlamoqchiman.']],
      writing: [['Nemischa «Chunki kasalman» deb yozing', 'Weil ich krank bin'], ['Nemischa «Nima uchun kelmayapsan?» deb yozing', 'Warum kommst du nicht']],
    }),
    mk({
      id: 'de.u24l2', titleUz: 'dass: fikr va xabar', canDoUz: '«dass» bilan fikr, umid va xabar aytib bera olasiz (Ich glaube, dass …)',
      blocks: [
        { title: 'dass + fe’l gap oxirida', body: ['«dass» (ki) fikr, bilim va umid so‘zlaridan keyin keladi: Ich glaube, dass er krank ist. Ich weiß, dass du Zeit hast. Ich hoffe, dass es dir gut geht. Bu yerda ham fe’l GAP OXIRIDA.', 'Eslatma: «dass» (ikkita s) — bog‘lovchi. «das» (bitta s) — artikl yoki «bu». Yozuvda adashtirmang.'],
          table: [{ a: 'Ich glaube, dass er krank ist.', b: 'Menimcha, u kasal.' }, { a: 'Ich weiß, dass du Zeit hast.', b: 'Vaqting borligini bilaman.' }, { a: 'Ich hoffe, dass es dir gut geht.', b: 'Umid qilamanki, sen yaxshisan.' }] },
      ],
      cards: [['Ich glaube, dass es gut ist.', 'Menimcha, bu yaxshi.'], ['glauben', 'o‘ylamoq; ishonmoq'], ['wissen', 'bilmoq'], ['hoffen', 'umid qilmoq'], ['Ich glaube, dass er krank ist.', 'Menimcha, u kasal.'], ['Ich weiß, dass du Zeit hast.', 'Vaqting borligini bilaman.'], ['Ich hoffe, dass es dir gut geht.', 'Umid qilamanki, sen yaxshisan.'], ['Ich glaube, dass das richtig ist.', 'Menimcha, bu to‘g‘ri.'], ['Ich weiß nicht, ob er kommt.', 'U kelishini bilmayman.']],
      sentences: [['Ich glaube, dass er krank ist.', ['Ich', 'glaube,', 'dass', 'er', 'krank', 'ist.'], 'Menimcha, u kasal.'], ['Ich weiß, dass du Zeit hast.', ['Ich', 'weiß,', 'dass', 'du', 'Zeit', 'hast.'], 'Vaqting borligini bilaman.'], ['Ich hoffe, dass es dir gut geht.', ['Ich', 'hoffe,', 'dass', 'es', 'dir', 'gut', 'geht.'], 'Umid qilamanki, sen yaxshisan.']],
      dialog: [['A', 'Wo ist Max?', 'Maks qayerda?'], ['B', 'Ich glaube, dass er krank ist.', 'Menimcha, u kasal.'], ['A', 'Ich hoffe, dass es ihm gut geht.', 'Umid qilamanki, u yaxshi.'], ['B', 'Ich weiß nicht, ob er morgen kommt.', 'Ertaga kelishini bilmayman.']],
      writing: [['Nemischa «Menimcha, u kasal» deb yozing', 'Ich glaube, dass er krank ist'], ['Nemischa «Men bilamanki, vaqting bor» deb yozing', 'Ich weiß, dass du Zeit hast']],
    }),
    mk({
      id: 'de.u24l3', titleUz: 'wenn va deshalb: shart va natija', canDoUz: '«wenn» bilan shart (Wenn es regnet …) va «deshalb» bilan natija aytib bera olasiz',
      blocks: [
        { title: 'wenn = agar; har safar', body: ['«wenn» shart (agar) yoki takrorlanuvchi holat (har safar) bildiradi. Fe’l yana gap oxirida: Wenn es regnet, bleibe ich zu Hause. Wenn ich Zeit habe, rufe ich dich an. Diqqat: shart qismi birinchi bo‘lsa, ikkinchi qismda fe’l DARHOL keyin keladi («…regnet, bleibe ich»).'],
          table: [{ a: 'Wenn es regnet, bleibe ich zu Hause.', b: 'Yomg‘ir yog‘sa, uyda qolaman.' }, { a: 'Wenn ich Zeit habe, rufe ich dich an.', b: 'Vaqtim bo‘lsa, senga qo‘ng‘iroq qilaman.' }] },
        { title: 'deshalb = shuning uchun', body: ['«deshalb» gapning boshida fe’ldan oldin turadi va fe’l ikkinchi o‘rinda qoladi: Ich bin krank. Deshalb komme ich nicht. (Kasalman. Shuning uchun kelmayman.) Bu «weil» ning teskarisi: weil — sabab, deshalb — natija.'] },
      ],
      cards: [['wenn', 'agar; har safar'], ['deshalb', 'shuning uchun'], ['Wenn es regnet, bleibe ich zu Hause.', 'Yomg‘ir yog‘sa, uyda qolaman.'], ['Wenn ich Zeit habe, rufe ich dich an.', 'Vaqtim bo‘lsa, senga qo‘ng‘iroq qilaman.'], ['Wenn ich müde bin, schlafe ich.', 'Charchasam, uxlayman.'], ['Ich bin krank. Deshalb komme ich nicht.', 'Kasalman. Shuning uchun kelmayman.'], ['Es regnet. Deshalb bleibe ich zu Hause.', 'Yomg‘ir yog‘yapti. Shuning uchun uyda qolaman.'], ['Wenn ich krank bin, bleibe ich zu Hause.', 'Kasal bo‘lsam, uyda qolaman.']],
      sentences: [['Wenn es regnet, bleibe ich zu Hause.', ['Wenn', 'es', 'regnet,', 'bleibe', 'ich', 'zu', 'Hause.'], 'Yomg‘ir yog‘sa, uyda qolaman.'], ['Wenn ich Zeit habe, rufe ich dich an.', ['Wenn', 'ich', 'Zeit', 'habe,', 'rufe', 'ich', 'dich', 'an.'], 'Vaqtim bo‘lsa, senga qo‘ng‘iroq qilaman.'], ['Ich bin krank. Deshalb komme ich nicht.', ['Ich', 'bin', 'krank.', 'Deshalb', 'komme', 'ich', 'nicht.'], 'Kasalman. Shuning uchun kelmayman.']],
      dialog: [['A', 'Kommst du morgen?', 'Ertaga kelasanmi?'], ['B', 'Wenn ich Zeit habe, komme ich. Ich rufe dich an.', 'Vaqtim bo‘lsa, kelaman. Senga qo‘ng‘iroq qilaman.'], ['A', 'Wenn es regnet, bleibe ich zu Hause.', 'Yomg‘ir yog‘sa, uyda qolaman.'], ['B', 'Ich bin krank. Deshalb komme ich nicht.', 'Kasalman. Shuning uchun kelmayman.']],
      writing: [['Nemischa «Yomg‘ir yog‘sa, uyda qolaman» deb yozing', 'Wenn es regnet, bleibe ich zu Hause'], ['Nemischa «Shuning uchun kelmayman» deb yozing', 'Deshalb komme ich nicht']],
    }),
  ],
};
