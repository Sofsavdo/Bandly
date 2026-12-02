import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT23: LangModule = {
  id: 'de.u23', titleUz: '22-unit: Ajraladigan fe’llar', descUz: 'einkaufen, ankommen, anrufen, mitkommen: gapda ikkiga bo‘linadigan fe’llar, ularning o‘tgan zamoni va kun tartibi.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u23l1', titleUz: 'Ajraladigan fe’llar: ich kaufe ein', canDoUz: 'ajraladigan fe’llarni hozirgi zamonda to‘g‘ri gapga qo‘ya olasiz',
      blocks: [
        { title: 'Old qism gap oxiriga o‘tadi', body: ['Ko‘p fe’llar «old qism + asosiy fe’l» dan iborat: ein|kaufen, an|rufen, an|kommen, ab|fahren, mit|kommen, an|fangen. Gapda asosiy fe’l ikkinchi o‘rinda o‘zgaradi, old qism esa GAP OXIRIGA o‘tadi: Ich kaufe heute ein. Der Zug kommt um acht Uhr an.', 'Qaysi fe’l ajraladi? Old qism urg‘uli bo‘ladi: ´einkaufen, ´anrufen. Ajralmaydigan fe’llar (be-, ver-, ent-, er-) bunday emas: besuchen → Ich besuche meinen Bruder.'],
          table: [{ a: 'einkaufen → Ich kaufe ein.', b: 'xarid qilmoq' }, { a: 'ankommen → Der Zug kommt an.', b: 'yetib kelmoq' }, { a: 'abfahren → Der Bus fährt ab.', b: 'jo‘nab ketmoq' }, { a: 'mitkommen → Kommst du mit?', b: 'birga bormoq' }] },
      ],
      cards: [['einkaufen', 'xarid qilmoq'], ['ankommen', 'yetib kelmoq'], ['abfahren', 'jo‘nab ketmoq'], ['anfangen', 'boshlanmoq; boshlamoq'], ['mitkommen', 'birga bormoq'], ['Ich kaufe heute ein.', 'Men bugun xarid qilaman.'], ['Der Zug kommt um acht Uhr an.', 'Poyezd soat sakkizda yetib keladi.'], ['Der Bus fährt um neun Uhr ab.', 'Avtobus soat to‘qqizda jo‘naydi.'], ['Der Kurs fängt um acht Uhr an.', 'Kurs soat sakkizda boshlanadi.'], ['Kommst du mit?', 'Birga borasanmi?'], ['Ich rufe dich an.', 'Men senga qo‘ng‘iroq qilaman.']],
      sentences: [['Ich kaufe heute ein.', ['Ich', 'kaufe', 'heute', 'ein.'], 'Men bugun xarid qilaman.'], ['Der Zug kommt um acht Uhr an.', ['Der', 'Zug', 'kommt', 'um', 'acht', 'Uhr', 'an.'], 'Poyezd soat sakkizda yetib keladi.'], ['Kommst du mit?', ['Kommst', 'du', 'mit?'], 'Birga borasanmi?']],
      dialog: [['A', 'Ich kaufe heute ein. Kommst du mit?', 'Men bugun xarid qilaman. Birga borasanmi?'], ['B', 'Ja, ich komme mit. Wann fährt der Bus ab?', 'Ha, boraman. Avtobus qachon jo‘naydi?'], ['A', 'Der Bus fährt um neun Uhr ab.', 'Avtobus soat to‘qqizda jo‘naydi.'], ['B', 'Gut. Ich rufe dich später an.', 'Yaxshi. Men senga keyinroq qo‘ng‘iroq qilaman.']],
      writing: [['Nemischa «Men bugun xarid qilaman» deb yozing', 'Ich kaufe heute ein'], ['Nemischa «Birga borasanmi?» deb yozing', 'Kommst du mit']],
    }),
    mk({
      id: 'de.u23l2', titleUz: 'Ajraladigan fe’llar: Perfekt', canDoUz: 'ajraladigan fe’llarning o‘tgan zamon shaklini (eingekauft, angekommen) ayta olasiz',
      blocks: [
        { title: 'Partizip II: «ge» o‘rtada', body: ['Ajraladigan fe’lda «ge-» old qism bilan asosiy fe’l o‘rtasiga tushadi: einkaufen → eingekauft; anrufen → angerufen; ankommen → angekommen; abfahren → abgefahren; aufstehen → aufgestanden; mitkommen → mitgekommen; anfangen → angefangen.', 'Yordamchi fe’l ma’noga qarab: harakat va o‘zgarish — «sein» (angekommen, abgefahren, aufgestanden, mitgekommen); qolganlari — «haben» (eingekauft, angerufen, angefangen).'],
          table: [{ a: 'Ich habe eingekauft.', b: 'Men xarid qildim.' }, { a: 'Der Zug ist angekommen.', b: 'Poyezd yetib keldi.' }, { a: 'Ich bin um sieben Uhr aufgestanden.', b: 'Men soat yettida turdim.' }, { a: 'Der Kurs hat angefangen.', b: 'Kurs boshlandi.' }] },
      ],
      cards: [['eingekauft', 'xarid qilindi'], ['angerufen', 'qo‘ng‘iroq qilindi'], ['angekommen', 'yetib kelindi'], ['abgefahren', 'jo‘nab ketildi'], ['aufgestanden', 'turildi'], ['angefangen', 'boshlandi'], ['Ich habe eingekauft.', 'Men xarid qildim.'], ['Ich habe dich angerufen.', 'Men senga qo‘ng‘iroq qildim.'], ['Der Zug ist angekommen.', 'Poyezd yetib keldi.'], ['Der Bus ist abgefahren.', 'Avtobus jo‘nab ketdi.'], ['Ich bin um sieben Uhr aufgestanden.', 'Men soat yettida turdim.'], ['Der Kurs hat angefangen.', 'Kurs boshlandi.'], ['Wo warst du?', 'Qayerda eding?']],
      sentences: [['Ich habe eingekauft.', ['Ich', 'habe', 'eingekauft.'], 'Men xarid qildim.'], ['Der Zug ist angekommen.', ['Der', 'Zug', 'ist', 'angekommen.'], 'Poyezd yetib keldi.'], ['Ich habe dich angerufen.', ['Ich', 'habe', 'dich', 'angerufen.'], 'Men senga qo‘ng‘iroq qildim.']],
      dialog: [['A', 'Ich habe dich angerufen. Wo warst du?', 'Men senga qo‘ng‘iroq qildim. Qayerda eding?'], ['B', 'Ich habe eingekauft. Der Bus ist abgefahren.', 'Men xarid qildim. Avtobus jo‘nab ketdi.'], ['A', 'Ich bin um sieben Uhr aufgestanden. Der Kurs hat angefangen.', 'Men soat yettida turdim. Kurs boshlandi.'], ['B', 'Der Zug ist angekommen.', 'Poyezd yetib keldi.']],
      writing: [['Nemischa «Men xarid qildim» deb yozing', 'Ich habe eingekauft'], ['Nemischa «Poyezd yetib keldi» deb yozing', 'Der Zug ist angekommen']],
    }),
    mk({
      id: 'de.u23l3', titleUz: 'Mening kunim (Perfekt)', canDoUz: 'kun davomida nima qilganingizni ketma-ket tartibda aytib bera olasiz',
      blocks: [
        { title: 'Ketma-ketlik so‘zlari', body: ['Hikoyada: zuerst (avval), dann (keyin), danach (undan keyin), am Ende (oxirida). Birinchi o‘rinda vaqt so‘zi tursa, fe’l ikkinchi o‘rinda qoladi: Dann habe ich gefrühstückt. Danach bin ich zur Arbeit gegangen.', 'Yangi Partizip II: frühstücken → gefrühstückt; arbeiten → gearbeitet; nach Hause gehen → bin gegangen.'] },
      ],
      cards: [['gefrühstückt', 'nonushta qilindi'], ['danach', 'undan keyin'], ['am Ende', 'oxirida'], ['Zuerst bin ich aufgestanden.', 'Avval turdim.'], ['Dann habe ich gefrühstückt.', 'Keyin nonushta qildim.'], ['Danach bin ich zur Arbeit gegangen.', 'Undan keyin ishga ketdim.'], ['Ich habe acht Stunden gearbeitet.', 'Men sakkiz soat ishladim.'], ['Am Ende habe ich eingekauft.', 'Oxirida xarid qildim.'], ['Am Abend habe ich gekocht.', 'Kechqurun ovqat pishirdim.']],
      sentences: [['Dann habe ich gefrühstückt.', ['Dann', 'habe', 'ich', 'gefrühstückt.'], 'Keyin nonushta qildim.'], ['Danach bin ich zur Arbeit gegangen.', ['Danach', 'bin', 'ich', 'zur', 'Arbeit', 'gegangen.'], 'Undan keyin ishga ketdim.'], ['Am Abend habe ich gekocht.', ['Am', 'Abend', 'habe', 'ich', 'gekocht.'], 'Kechqurun ovqat pishirdim.']],
      dialog: [['A', 'Was haben Sie gestern gemacht?', 'Kecha nima qildingiz?'], ['B', 'Zuerst bin ich aufgestanden. Dann habe ich gefrühstückt.', 'Avval turdim. Keyin nonushta qildim.'], ['A', 'Und danach?', 'Undan keyin-chi?'], ['B', 'Danach bin ich zur Arbeit gegangen. Ich habe acht Stunden gearbeitet.', 'Undan keyin ishga ketdim. Sakkiz soat ishladim.']],
      writing: [['Nemischa «Keyin nonushta qildim» deb yozing', 'Dann habe ich gefrühstückt'], ['Nemischa «Kechqurun ovqat pishirdim» deb yozing', 'Am Abend habe ich gekocht']],
    }),
  ],
};
