import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT16: LangModule = {
  id: 'de.u16', titleUz: '16-unit: Modal fe‘llar', descUz: 'können, müssen, wollen, dürfen: nima qila olaman, nima qilishim kerak, nimaga ruxsat bor.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u16l1', titleUz: 'können: qila olaman', canDoUz: 'nima qila olishingizni ayta va yordam so‘ray olasiz',
      blocks: [
        { title: 'Modal fe’l + gap oxirida infinitiv', body: ['«können» (qila olmoq) o‘zgaradi: ich kann, du kannst, er/sie kann, wir können, Sie können. Ikkinchi fe’l o‘zgarmaydi va GAP OXIRIDA turadi: Ich kann schwimmen. Sie können mir helfen.', 'Yordam so‘rash: «Können Sie mir helfen?» (Menga yordam bera olasizmi?). Yordam taklif qilish: «Kann ich Ihnen helfen?» (Sizga yordam bera olamanmi?). Takrorlash: «Können Sie das wiederholen?» (Buni takrorlay olasizmi?).'],
          table: [{ a: 'ich kann', b: 'men qila olaman' }, { a: 'du kannst', b: 'sen qila olasan' }, { a: 'er/sie kann', b: 'u qila oladi' }, { a: 'wir/Sie können', b: 'biz/siz qila olamiz/olasiz' }] },
      ],
      cards: [['können', 'qila olmoq'], ['helfen', 'yordam bermoq'], ['schwimmen', 'suzmoq'], ['Ich kann schwimmen.', 'Men suza olaman.'], ['Er kann Deutsch sprechen.', 'U nemischa gapira oladi.'], ['Ich kann nicht kommen.', 'Men kela olmayman.'], ['Kann ich Ihnen helfen?', 'Sizga yordam bera olamanmi?'], ['Können Sie mir helfen?', 'Menga yordam bera olasizmi?'], ['Können Sie das wiederholen?', 'Buni takrorlay olasizmi?'], ['Wir können morgen kommen.', 'Biz ertaga kela olamiz.']],
      sentences: [['Ich kann schwimmen.', ['Ich', 'kann', 'schwimmen.'], 'Men suza olaman.'], ['Können Sie mir helfen?', ['Können', 'Sie', 'mir', 'helfen?'], 'Menga yordam bera olasizmi?'], ['Ich kann nicht kommen.', ['Ich', 'kann', 'nicht', 'kommen.'], 'Men kela olmayman.']],
      dialog: [['A', 'Können Sie mir helfen?', 'Menga yordam bera olasizmi?'], ['B', 'Ja, gern. Kann ich Ihnen helfen?', 'Ha, albatta. Sizga yordam bera olamanmi?'], ['A', 'Ich verstehe nicht. Können Sie das wiederholen?', 'Men tushunmadim. Buni takrorlay olasizmi?'], ['B', 'Ja, ich kann das wiederholen.', 'Ha, men buni takrorlay olaman.']],
      writing: [['Nemischa «Menga yordam bera olasizmi?» deb yozing', 'Können Sie mir helfen'], ['Nemischa «Men suza olaman» deb yozing', 'Ich kann schwimmen']],
    }),
    mk({
      id: 'de.u16l2', titleUz: 'müssen: kerak, majburman', canDoUz: 'nima qilishingiz shart ekanini ayta olasiz',
      blocks: [
        { title: 'müssen = shart (majbur)', body: ['«müssen» ham modal fe’l: ich muss, du musst, er muss, wir müssen, Sie müssen. Ikkinchi fe’l gap oxirida: Ich muss arbeiten. Ich muss zum Arzt gehen. Wir müssen gehen.', '«nicht müssen» = shart emas, «nicht dürfen» = mumkin emas — bu ikkisini aralashtirmang (keyingi darsda).'],
          table: [{ a: 'ich muss', b: 'men majburman' }, { a: 'du musst', b: 'sen majbursan' }, { a: 'er/sie muss', b: 'u majbur' }, { a: 'wir/Sie müssen', b: 'biz/siz majburmiz/majbursiz' }] },
      ],
      cards: [['müssen', 'majbur bo‘lmoq; kerak'], ['warten', 'kutmoq'], ['zum Arzt', 'shifokorga'], ['Ich muss arbeiten.', 'Men ishlashim kerak.'], ['Ich muss zum Arzt gehen.', 'Men shifokorga borishim kerak.'], ['Ich muss Deutsch lernen.', 'Men nemis tilini o‘rganishim kerak.'], ['Wir müssen gehen.', 'Biz ketishimiz kerak.'], ['Sie müssen warten.', 'Siz kutishingiz kerak.'], ['Muss ich warten?', 'Kutishim kerakmi?'], ['Ich muss nach Hause gehen.', 'Men uyga ketishim kerak.']],
      sentences: [['Ich muss arbeiten.', ['Ich', 'muss', 'arbeiten.'], 'Men ishlashim kerak.'], ['Ich muss zum Arzt gehen.', ['Ich', 'muss', 'zum', 'Arzt', 'gehen.'], 'Men shifokorga borishim kerak.'], ['Sie müssen warten.', ['Sie', 'müssen', 'warten.'], 'Siz kutishingiz kerak.']],
      dialog: [['A', 'Haben Sie Zeit?', 'Vaqtingiz bormi?'], ['B', 'Nein, ich muss arbeiten. Ich muss nach Hause gehen.', 'Yo‘q, men ishlashim kerak. Uyga ketishim kerak.'], ['A', 'Müssen Sie heute zum Arzt gehen?', 'Bugun shifokorga borishingiz kerakmi?'], ['B', 'Nein, morgen. Heute muss ich Deutsch lernen.', 'Yo‘q, ertaga. Bugun men nemis tilini o‘rganishim kerak.']],
      writing: [['Nemischa «Men ishlashim kerak» deb yozing', 'Ich muss arbeiten'], ['Nemischa «Kutishim kerakmi?» deb yozing', 'Muss ich warten']],
    }),
    mk({
      id: 'de.u16l3', titleUz: 'wollen, dürfen va man', canDoUz: 'istagingizni va ruxsat/taqiqni ayta olasiz',
      blocks: [
        { title: 'wollen, möchten, dürfen', body: ['«wollen» = xohlamoq (kuchli istak): ich will, du willst, er will. «möchten» — xushmuomala: Ich möchte Kaffee. «dürfen» = ruxsat bor: Darf ich hier sitzen? (Bu yerda o‘tirsam bo‘ladimi?).', 'Taqiq: «Hier darf man nicht rauchen» (bu yerda chekish mumkin emas). «man» = (hamma) kishi: umumiy qoida. Belgi: «verboten» = taqiqlangan; «erlaubt» = ruxsat etilgan.'],
          table: [{ a: 'Ich will nach Deutschland.', b: 'Men Germaniyaga bormoqchiman.' }, { a: 'Darf ich hier sitzen?', b: 'Bu yerda o‘tirsam bo‘ladimi?' }, { a: 'Hier darf man nicht rauchen.', b: 'Bu yerda chekish mumkin emas.' }] },
      ],
      cards: [['wollen', 'xohlamoq (qat’iy)'], ['dürfen', 'ruxsat bo‘lmoq'], ['man', 'umumiy «kishi» (hamma)'], ['verboten', 'taqiqlangan'], ['erlaubt', 'ruxsat etilgan'], ['Ich will nach Deutschland.', 'Men Germaniyaga bormoqchiman.'], ['Darf ich hier sitzen?', 'Bu yerda o‘tirsam bo‘ladimi?'], ['Darf ich Ihnen helfen?', 'Sizga yordam bersam bo‘ladimi?'], ['Hier darf man nicht rauchen.', 'Bu yerda chekish mumkin emas.'], ['Das ist verboten.', 'Bu taqiqlangan.'], ['Das ist erlaubt.', 'Bu mumkin.']],
      sentences: [['Ich will nach Deutschland.', ['Ich', 'will', 'nach', 'Deutschland.'], 'Men Germaniyaga bormoqchiman.'], ['Darf ich hier sitzen?', ['Darf', 'ich', 'hier', 'sitzen?'], 'Bu yerda o‘tirsam bo‘ladimi?'], ['Das ist verboten.', ['Das', 'ist', 'verboten.'], 'Bu taqiqlangan.']],
      dialog: [['A', 'Darf ich hier sitzen?', 'Bu yerda o‘tirsam bo‘ladimi?'], ['B', 'Ja, das ist erlaubt.', 'Ha, bu mumkin.'], ['A', 'Darf ich hier rauchen?', 'Bu yerda chekish mumkinmi?'], ['B', 'Nein, hier darf man nicht rauchen. Das ist verboten.', 'Yo‘q, bu yerda chekish mumkin emas. Bu taqiqlangan.']],
      writing: [['Nemischa «Bu taqiqlangan» deb yozing', 'Das ist verboten'], ['Nemischa «Men Germaniyaga bormoqchiman» deb yozing', 'Ich will nach Deutschland']],
    }),
  ],
};
