import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT48: LangModule = {
  id: 'de.u48', titleUz: '47-unit: zu-infinitiv va bilvosita savol', descUz: 'Es ist wichtig, … zu …; Ich weiß nicht, ob …; Können Sie mir sagen, wann …?', level: 'B1',
  lessons: [
    mk({
      id: 'de.u48l1', titleUz: 'Es ist wichtig, … zu …', canDoUz: 'muhim va qiyin narsalarni zu-infinitiv bilan ayta olasiz',
      blocks: [{ title: 'zu + infinitiv', body: ['Es ist wichtig, pünktlich zu sein — O‘z vaqtida bo‘lish muhim. Es ist schwer, eine Wohnung zu finden — Kvartira topish qiyin.', 'Ajraladigan fe’lda zu o‘rtaga kiradi: anzurufen (qo‘ng‘iroq qilish): Vergiss nicht, mich anzurufen.'] }],
      cards: [['es ist wichtig', 'muhim'], ['pünktlich', 'o‘z vaqtida'], ['zu sein', 'bo‘lish'], ['Es ist wichtig, pünktlich zu sein.', 'O‘z vaqtida bo‘lish muhim.'], ['es ist schwer', 'qiyin'], ['zu finden', 'topish'], ['Es ist schwer, eine Wohnung zu finden.', 'Kvartira topish qiyin.'], ['vergiss nicht', 'unutma'], ['anzurufen', 'qo‘ng‘iroq qilishni'], ['Vergiss nicht, mich anzurufen.', 'Menga qo‘ng‘iroq qilishni unutma.'], ['Ich habe keine Lust, zu kochen.', 'Ovqat pishirgim kelmayapti.'], ['keine Lust', 'xohish yo‘q']],
      sentences: [['Es ist wichtig, pünktlich zu sein.', ['Es', 'ist', 'wichtig,', 'pünktlich', 'zu', 'sein.'], 'O‘z vaqtida bo‘lish muhim.'], ['Es ist schwer, eine Wohnung zu finden.', ['Es', 'ist', 'schwer,', 'eine', 'Wohnung', 'zu', 'finden.'], 'Kvartira topish qiyin.']],
      dialog: [['A', 'Was ist wichtig bei der Arbeit?', 'Ishda nima muhim?'], ['B', 'Es ist wichtig, pünktlich zu sein.', 'O‘z vaqtida bo‘lish muhim.'], ['A', 'Und in Berlin? Es ist schwer, eine Wohnung zu finden.', 'Berlinda-chi? Kvartira topish qiyin.'], ['B', 'Ja. Vergiss nicht, mich anzurufen.', 'Ha. Menga qo‘ng‘iroq qilishni unutma.']],
      writing: [['Nemischa «O‘z vaqtida bo‘lish muhim» deb yozing', 'Es ist wichtig, pünktlich zu sein'], ['Nemischa «Kvartira topish qiyin» deb yozing', 'Es ist schwer, eine Wohnung zu finden']],
    }),
    mk({
      id: 'de.u48l2', titleUz: 'Ich weiß nicht, ob …', canDoUz: '«…mi yo‘qmi» degan bilvosita savolni tuza olasiz',
      blocks: [{ title: 'ob — …mi', body: ['Ha/yo‘q savoli ichki gapda: Kommt er? → Ich weiß nicht, ob er kommt — Uning kelish-kelmasligini bilmayman.', 'Fe’l OXIRGA o‘tadi: Ich frage, ob der Arzt heute da ist — Shifokor bugun bormi, so‘rayman.'] }],
      cards: [['ob', '…mi (yo‘qmi)'], ['Ich weiß nicht, ob er kommt.', 'Uning kelish-kelmasligini bilmayman.'], ['ich frage', 'so‘rayman'], ['heute da', 'bugun joyida'], ['Ich frage, ob der Arzt heute da ist.', 'Shifokor bugun bormi, so‘rayman.'], ['der Arzt', 'shifokor'], ['offen', 'ochiq'], ['Weißt du, ob die Apotheke offen ist?', 'Dorixona ochiqmi, bilasanmi?'], ['die Apotheke', 'dorixona'], ['vielleicht', 'balki'], ['geschlossen', 'yopiq']],
      sentences: [['Ich weiß nicht, ob er kommt.', ['Ich', 'weiß', 'nicht,', 'ob', 'er', 'kommt.'], 'Uning kelish-kelmasligini bilmayman.'], ['Weißt du, ob die Apotheke offen ist?', ['Weißt', 'du,', 'ob', 'die', 'Apotheke', 'offen', 'ist?'], 'Dorixona ochiqmi, bilasanmi?']],
      dialog: [['A', 'Weißt du, ob die Apotheke offen ist?', 'Dorixona ochiqmi, bilasanmi?'], ['B', 'Ich weiß nicht. Vielleicht ist sie geschlossen.', 'Bilmayman. Balki yopiqdir.'], ['A', 'Und der Arzt?', 'Shifokor-chi?'], ['B', 'Ich frage, ob der Arzt heute da ist.', 'Shifokor bugun bormi, so‘rayman.']],
      writing: [['Nemischa «Uning kelish-kelmasligini bilmayman» deb yozing', 'Ich weiß nicht, ob er kommt'], ['Nemischa «Dorixona ochiqmi, bilasanmi» deb yozing', 'Weißt du, ob die Apotheke offen ist']],
    }),
    mk({
      id: 'de.u48l3', titleUz: 'Können Sie mir sagen, wann …?', canDoUz: 'ma’lumotni juda muloyim so‘ray olasiz',
      blocks: [{ title: 'W-so‘z bilan bilvosita savol', body: ['Wann fährt der Bus? → Können Sie mir sagen, wann der Bus fährt? — Avtobus qachon yurishini ayta olasizmi?', 'Wo ist das Büro? → Wissen Sie, wo das Büro ist? Fe’l oxirga, so‘roq belgisi saqlanadi.'] }],
      cards: [['Können Sie mir sagen', 'Menga ayta olasizmi'], ['wann der Bus fährt', 'avtobus qachon yurishini'], ['Können Sie mir sagen, wann der Bus fährt?', 'Avtobus qachon yurishini ayta olasizmi?'], ['Wissen Sie', 'Bilasizmi'], ['das Büro', 'idora, ofis'], ['Wissen Sie, wo das Büro ist?', 'Idora qayerdaligini bilasizmi?'], ['wie viel', 'qancha'], ['kostet', 'turadi (narx)'], ['Können Sie mir sagen, wie viel das kostet?', 'Bu qancha turishini ayta olasizmi?'], ['im zweiten Stock', 'ikkinchi qavatda'], ['um acht Uhr', 'soat sakkizda']],
      sentences: [['Können Sie mir sagen, wann der Bus fährt?', ['Können', 'Sie', 'mir', 'sagen,', 'wann', 'der', 'Bus', 'fährt?'], 'Avtobus qachon yurishini ayta olasizmi?'], ['Wissen Sie, wo das Büro ist?', ['Wissen', 'Sie,', 'wo', 'das', 'Büro', 'ist?'], 'Idora qayerdaligini bilasizmi?']],
      dialog: [['A', 'Entschuldigung, wissen Sie, wo das Büro ist?', 'Kechirasiz, idora qayerdaligini bilasizmi?'], ['B', 'Ja, im zweiten Stock.', 'Ha, ikkinchi qavatda.'], ['A', 'Können Sie mir sagen, wann der Bus fährt?', 'Avtobus qachon yurishini ayta olasizmi?'], ['B', 'Um acht Uhr.', 'Soat sakkizda.']],
      writing: [['Nemischa «Avtobus qachon yurishini ayta olasizmi» deb yozing', 'Können Sie mir sagen, wann der Bus fährt'], ['Nemischa «Idora qayerdaligini bilasizmi» deb yozing', 'Wissen Sie, wo das Büro ist']],
    }),
  ],
};
