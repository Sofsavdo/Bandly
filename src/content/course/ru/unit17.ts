import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT17: LangModule = {
  id: 'ru.u17', titleUz: '22-unit: Bo‘sh vaqt', descUz: 'Sevimli mashg‘ulotlaringiz haqida gapiring, do‘stni taklif qiling va dam olish kunlarini aytib bering.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u17l1', titleUz: 'Sevimli mashg‘ulot', canDoUz: 'bo‘sh vaqtingizda nima qilishingizni ayta olasiz (sport, musiqa, kitob)',
      blocks: [
        { title: 'Занима́ться, игра́ть', body: ['занима́ться + vosita kelishigi: Я занима́юсь спо́ртом (sport bilan shug‘ullanaman), му́зыкой (musiqa bilan).', 'игра́ть в + o‘yin: игра́ть в футбо́л. игра́ть на + asbob: игра́ть на гита́ре. Farqni eslang: в — sport, на — musiqa asbobi.'],
          table: [{ a: 'игра́ть в футбо́л', b: 'futbol o‘ynamoq' }, { a: 'игра́ть на гита́ре', b: 'gitara chalmoq' }, { a: 'занима́ться спо́ртом', b: 'sport bilan shug‘ullanmoq' }] },
      ],
      cards: [["свобо'дное вре'мя", 'bo‘sh vaqt'], ["хо'бби", 'xobbi, qiziqish'], ["занима'ться спо'ртом", 'sport bilan shug‘ullanmoq'], ["Я занима'юсь спо'ртом.", 'Sport bilan shug‘ullanaman.'], ["игра'ть", 'o‘ynamoq; chalmoq'], ["Я игра'ю в футбо'л.", 'Futbol o‘ynayman.'], ["гита'ра", 'gitara'], ["Он игра'ет на гита'ре.", 'U gitara chaladi.'], ["пла'вать", 'suzmoq'], ["бе'гать", 'yugurmoq'], ["Что ты де'лаешь в свобо'дное вре'мя?", 'Bo‘sh vaqtingda nima qilasan?'], ["чита'ть кни'ги", 'kitob o‘qimoq'], ["Здо'рово!", 'Zo‘r!']],
      sentences: [["Я игра'ю в футбо'л.", ['Я', "игра'ю", 'в', "футбо'л."], 'Futbol o‘ynayman.'], ["Я чита'ю кни'ги в свобо'дное вре'мя.", ['Я', "чита'ю", "кни'ги", 'в', "свобо'дное", "вре'мя."], 'Bo‘sh vaqtimda kitob o‘qiyman.']],
      dialog: [['A', "Что ты де'лаешь в свобо'дное вре'мя?", 'Bo‘sh vaqtingda nima qilasan?'], ['B', "Я занима'юсь спо'ртом и игра'ю в футбо'л. А ты?", 'Sport bilan shug‘ullanaman va futbol o‘ynayman. Sen-chi?'], ['A', "Я игра'ю на гита'ре и чита'ю кни'ги.", 'Gitara chalaman va kitob o‘qiyman.'], ['B', "Здо'рово!", 'Zo‘r!']],
      writing: [['Ruscha «Futbol o‘ynayman» deb yozing', "Я игра'ю в футбо'л"], ['Ruscha «Sport bilan shug‘ullanaman» deb yozing', "Я занима'юсь спо'ртом"]],
    }),
    mk({
      id: 'ru.u17l2', titleUz: 'Taklif: Дава́й…', canDoUz: 'do‘stingizni biror joyga taklif qila olasiz, rozilik bildira yoki muloyim rad eta olasiz, vaqt va joy kelishasiz',
      blocks: [
        { title: 'Taklif va javob', body: ['Дава́й пойдём в кино́! = Kinoga boraylik! (Дава́й + «biz» shakli). Rasmiy yoki ko‘pchilikka: Дава́йте.', 'Rozilik: С удово́льствием! (Bajonidil!), Дава́й! (Mayli!). Rad etish: К сожале́нию, я не могу́ (Afsuski, qila olmayman). Kelishish: Во ско́лько? (Soat nechada?), Где встре́тимся? (Qayerda uchrashamiz?)'] },
      ],
      cards: [["кино'", 'kino'], ["Дава'й пойдём в кино'!", 'Kinoga boraylik!'], ["Дава'й!", 'Mayli! Qani!'], ["С удово'льствием!", 'Bajonidil!'], ["К сожале'нию, я не могу'.", 'Afsuski, qila olmayman.'], ["Во ско'лько?", 'Soat nechada?'], ["в шесть часо'в", 'soat oltida'], ["Где встре'тимся?", 'Qayerda uchrashamiz?'], ["У метро'.", 'Metro yonida.'], ["Отли'чно!", 'A’lo!']],
      sentences: [["Дава'й пойдём в кино' в суббо'ту!", ["Дава'й", "пойдём", 'в', "кино'", 'в', "суббо'ту!"], 'Shanba kuni kinoga boraylik!'], ["К сожале'нию, я не могу'.", ['К', "сожале'нию,", 'я', 'не', "могу'."], 'Afsuski, qila olmayman.']],
      dialog: [['A', "Дава'й пойдём в кино' в суббо'ту!", 'Shanba kuni kinoga boraylik!'], ['B', "С удово'льствием! Во ско'лько?", 'Bajonidil! Soat nechada?'], ['A', "В шесть часо'в.", 'Soat oltida.'], ['B', "Где встре'тимся?", 'Qayerda uchrashamiz?'], ['A', "У метро'.", 'Metro yonida.'], ['B', "Отли'чно!", 'A’lo!']],
      writing: [['Ruscha «Bajonidil!» deb yozing', "С удово'льствием!"], ['Ruscha «Qayerda uchrashamiz?» deb yozing', "Где встре'тимся?"]],
    }),
    mk({
      id: 'ru.u17l3', titleUz: 'Dam olish kunlari qanday o‘tdi?', canDoUz: 'dam olish kunlaringizni o‘tgan zamonda aytib bera olasiz va taassurotingizni bildira olasiz',
      blocks: [
        { title: 'Taassurot', body: ['Как прошли́ выходны́е? = Dam olish kunlari qanday o‘tdi? Javob: Бы́ло ве́село (qiziqarli bo‘ldi), Бы́ло ску́чно (zerikarli bo‘ldi; «skushna» deb o‘qiladi).', 'в гостя́х у дру́га = do‘stimnikida mehmonda. гуля́ть = sayr qilmoq: Мы гуля́ли в па́рке.'] },
      ],
      cards: [["Как прошли' выходны'е?", 'Dam olish kunlari qanday o‘tdi?'], ["выходны'е", 'dam olish kunlari'], ["гуля'ть", 'sayr qilmoq'], ["Мы гуля'ли в па'рке.", 'Parkda sayr qildik.'], ["Мы бы'ли в гостя'х у дру'га.", 'Do‘stimnikida mehmonda bo‘ldik.'], ["Бы'ло ве'село.", 'Qiziqarli bo‘ldi.'], ["Бы'ло ску'чно.", 'Zerikarli bo‘ldi.'], ["Мы хорошо' отдохну'ли.", 'Yaxshi dam oldik.'], ["Мы бы'ли на мо'ре.", 'Dengizda bo‘ldik.'], ["в воскресе'нье", 'yakshanba kuni']],
      sentences: [["Мы гуля'ли в па'рке.", ['Мы', "гуля'ли", 'в', "па'рке."], 'Parkda sayr qildik.'], ["Бы'ло о'чень ве'село!", ["Бы'ло", "о'чень", "ве'село!"], 'Juda qiziqarli bo‘ldi!']],
      dialog: [['A', "Как прошли' выходны'е?", 'Dam olish kunlaring qanday o‘tdi?'], ['B', "Хорошо'! Мы бы'ли в гостя'х у дру'га. Бы'ло ве'село.", 'Yaxshi! Do‘stimnikida mehmonda bo‘ldik. Qiziqarli bo‘ldi.'], ['A', "А в воскресе'нье?", 'Yakshanba kuni-chi?'], ['B', "В воскресе'нье мы гуля'ли в па'рке. Мы хорошо' отдохну'ли.", 'Yakshanba kuni parkda sayr qildik. Yaxshi dam oldik.']],
      writing: [['Ruscha «Parkda sayr qildik» deb yozing', "Мы гуля'ли в па'рке"], ['Ruscha «Qiziqarli bo‘ldi» deb yozing', "Бы'ло ве'село"]],
    }),
  ],
};
