import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT34: LangModule = {
  id: 'de.u34', titleUz: '33-unit: Fikr bildirish, rozilik, taklif', descUz: 'Ich finde…, Ich denke, dass…, Meiner Meinung nach; Da haben Sie recht, Ich bin dafür / dagegen; Wollen wir…? Vielleicht.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u34l1', titleUz: 'Ich finde, ich denke', canDoUz: 'o‘z fikringizni ayta olasiz: Ich finde das gut, Ich denke, dass das stimmt, Meiner Meinung nach…',
      blocks: [
        { title: 'Fikr bildirish', body: ['Ich finde + gap: Ich finde das gut. Ich denke, dass… (dass dan keyin fe’l oxirda): Ich denke, dass das stimmt. Meiner Meinung nach… = Mening fikrimcha…: Meiner Meinung nach ist das wichtig.', 'Savol: Was meinen Sie? (Siz nima deb o‘ylaysiz?) Javob: Das finde ich auch. (Men ham shunday deb o‘ylayman.)'] },
      ],
      cards: [['finden', 'topmoq; deb o‘ylamoq'], ['denken', 'o‘ylamoq'], ['die Meinung', 'fikr'], ['Ich finde das gut.', 'Men buni yaxshi deb o‘ylayman.'], ['Ich denke, dass das stimmt.', 'Men buning to‘g‘riligini o‘ylayman.'], ['Meiner Meinung nach ist das wichtig.', 'Mening fikrimcha, bu muhim.'], ['Was meinen Sie?', 'Siz nima deb o‘ylaysiz?'], ['Das finde ich auch.', 'Men ham shunday deb o‘ylayman.']],
      sentences: [['Ich finde das gut.', ['Ich', 'finde', 'das', 'gut.'], 'Men buni yaxshi deb o‘ylayman.'], ['Ich denke, dass das stimmt.', ['Ich', 'denke,', 'dass', 'das', 'stimmt.'], 'Men buning to‘g‘riligini o‘ylayman.']],
      dialog: [['A', 'Was meinen Sie?', 'Siz nima deb o‘ylaysiz?'], ['B', 'Ich finde das gut.', 'Men buni yaxshi deb o‘ylayman.'], ['A', 'Ich denke, dass das stimmt.', 'Men buning to‘g‘riligini o‘ylayman.'], ['B', 'Das finde ich auch.', 'Men ham shunday deb o‘ylayman.']],
      writing: [['Nemischa «Men buni yaxshi deb o‘ylayman» deb yozing', 'Ich finde das gut'], ['Nemischa «Siz nima deb o‘ylaysiz?» deb yozing', 'Was meinen Sie'], ['Nemischa «Mening fikrimcha, bu muhim» deb yozing', 'Meiner Meinung nach ist das wichtig']],
    }),
    mk({
      id: 'de.u34l2', titleUz: 'Einverstanden? Dafür oder dagegen', canDoUz: 'rozi yoki norozi ekaningizni ayta olasiz: Da haben Sie recht, Ich bin dagegen, Das stimmt nicht',
      blocks: [
        { title: 'Rozilik va e’tiroz', body: ['Rozilik: Einverstanden! (Kelishdik!) Da haben Sie recht. (Siz haqsiz.) Ich bin dafür. (Men tarafdorman.)', 'E’tiroz: Das stimmt nicht. Ich bin dagegen. (Men qarshiman.) Ishonchsizlik: Ich bin nicht sicher. (Ishonchim komil emas.) Odob bilan e’tiroz: Das stimmt, aber… (To‘g‘ri, lekin…).'] },
      ],
      cards: [['einverstanden', 'kelishdik'], ['recht', 'haq (recht haben)'], ['sicher', 'ishonchli'], ['dafür', 'tarafdor'], ['dagegen', 'qarshi'], ['Da haben Sie recht.', 'Siz haqsiz.'], ['Ich bin dafür.', 'Men tarafdorman.'], ['Ich bin dagegen.', 'Men qarshiman.'], ['Das stimmt nicht.', 'Bu to‘g‘ri emas.'], ['Ich bin nicht sicher.', 'Ishonchim komil emas.']],
      sentences: [['Da haben Sie recht.', ['Da', 'haben', 'Sie', 'recht.'], 'Siz haqsiz.'], ['Ich bin dagegen.', ['Ich', 'bin', 'dagegen.'], 'Men qarshiman.']],
      dialog: [['A', 'Wir arbeiten am Samstag. Einverstanden?', 'Biz shanba kuni ishlaymiz. Kelishdikmi?'], ['B', 'Ich bin dagegen. Das ist nicht gut.', 'Men qarshiman. Bu yaxshi emas.'], ['A', 'Da haben Sie recht. Ich bin nicht sicher.', 'Siz haqsiz. Ishonchim komil emas.'], ['B', 'Dann arbeiten wir am Montag.', 'Unda dushanba kuni ishlaymiz.']],
      writing: [['Nemischa «Siz haqsiz» deb yozing', 'Da haben Sie recht'], ['Nemischa «Men qarshiman» deb yozing', 'Ich bin dagegen'], ['Nemischa «Ishonchim komil emas» deb yozing', 'Ich bin nicht sicher']],
    }),
    mk({
      id: 'de.u34l3', titleUz: 'Wollen wir…? Vielleicht', canDoUz: 'taklif qila olasiz va javob bera olasiz: Wollen wir ins Kino gehen? Gute Idee! Vielleicht später',
      blocks: [
        { title: 'Taklif va javob', body: ['Taklif: Wollen wir + infinitiv?: Wollen wir ins Kino gehen? Javob: Gute Idee! (yaxshi fikr) yoki Vielleicht später. (Balki keyinroq.) Ich weiß nicht. (Bilmayman.)', 'Qaror: Okay, machen wir das! (Mayli, shunday qilamiz!)'] },
      ],
      cards: [['das Kino', 'kino'], ['die Idee', 'fikr, g‘oya'], ['vielleicht', 'balki'], ['Wollen wir ins Kino gehen?', 'Kinoga boramizmi?'], ['Gute Idee!', 'Yaxshi fikr!'], ['Vielleicht später.', 'Balki keyinroq.'], ['Ich weiß nicht.', 'Bilmayman.'], ['Okay, machen wir das!', 'Mayli, shunday qilamiz!']],
      sentences: [['Wollen wir ins Kino gehen?', ['Wollen', 'wir', 'ins', 'Kino', 'gehen?'], 'Kinoga boramizmi?'], ['Vielleicht später.', ['Vielleicht', 'später.'], 'Balki keyinroq.']],
      dialog: [['A', 'Wollen wir ins Kino gehen?', 'Kinoga boramizmi?'], ['B', 'Gute Idee! Wann?', 'Yaxshi fikr! Qachon?'], ['A', 'Heute Abend?', 'Bugun kechqurunmi?'], ['B', 'Ich weiß nicht. Vielleicht morgen.', 'Bilmayman. Balki ertaga.']],
      writing: [['Nemischa «Kinoga boramizmi?» deb yozing', 'Wollen wir ins Kino gehen'], ['Nemischa «Yaxshi fikr!» deb yozing', 'Gute Idee'], ['Nemischa «Balki keyinroq» deb yozing', 'Vielleicht später']],
    }),
  ],
};
