import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT43: LangModule = {
  id: 'ru.u43', titleUz: '22-unit: Telefon, kompyuter va aloqa', descUz: 'Zamonaviy aloqa so‘zlari: kompyuter, internet, ilova, parol, xabar, qo‘ng‘iroq.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u43l1', titleUz: 'Telefon va kompyuter', canDoUz: 'telefon va kompyuter qismlarini nomlay olasiz',
      blocks: [{ title: 'Qurilmalar', body: ['компью́тер, ноутбу́к, план́шет, телефо́н ✓, ка́мера, фо́то, экра́н (ekran), кла́виатура, заря́дка (zaryadka), на́ушники.', '«У меня́ сел телефо́н» — telefonim zaryadi tugadi. «Мне нужна́ заря́дка» — menga zaryadka kerak.'] }],
      cards: [["компью'тер", 'kompyuter'], ["ноутбу'к", 'noutbuk'], ["планше'т", 'planshet'], ["ка'мера", 'kamera'], ["фо'то", 'foto'], ["экра'н", 'ekran'], ["клавиату'ра", 'klaviatura'], ["заря'дка", 'zaryadka'], ["нау'шники", 'quloqchin'], ["Мне нужна' заря'дка.", 'Menga zaryadka kerak.'], ["У меня' сел телефо'н.", 'Telefonim zaryadi tugadi.'], ["Где мой компью'тер?", 'Kompyuterim qayerda?']],
      sentences: [["Мне нужна' заря'дка.", ["Мне", "нужна'", "заря'дка."], 'Menga zaryadka kerak.'], ["Где мой компью'тер?", ["Где", "мой", "компью'тер?"], 'Kompyuterim qayerda?']],
      dialog: [['A', "У меня' сел телефо'н.", 'Telefonim zaryadi tugadi.'], ['B', "Вот заря'дка.", 'Mana zaryadka.'], ['A', "Спаси'бо!", 'Rahmat!'], ['B', "Пожа'луйста.", 'Marhamat.']],
      writing: [['Ruscha «Menga zaryadka kerak» deb yozing', "Мне нужна' заря'дка"], ['Ruscha «Kompyuterim qayerda» deb yozing', "Где мой компью'тер"]],
    }),
    mk({
      id: 'ru.u43l2', titleUz: 'Internet va ilova', canDoUz: 'internet va ilovalar haqida gapira olasiz: интернет, приложение, пароль, сеть',
      blocks: [{ title: 'Internet so‘zlari', body: ['интерне́т ✓, сеть (tarmoq), прилож́ение (ilova), па́роль (parol), сайт, ссы́лка (havola), фа́йл, Wi-Fi (\'вай-фай\').', '«Како́й па́роль?» — parol qanday? «Нет сети» — tarmoq yo‘q. «Я ищу́ в интерне́те» — internetdan qidiryapman.'] }],
      cards: [["сеть", 'tarmoq'], ["приложе'ние", 'ilova'], ["па'роль", 'parol'], ["сайт", 'sayt'], ["ссы'лка", 'havola'], ["фа'йл", 'fayl'], ["вай-фай", 'Wi-Fi'], ["Како'й па'роль?", 'Parol qanday?'], ["Нет се'ти.", 'Tarmoq yo‘q.'], ["Я ищу' в интерне'те.", 'Internetdan qidiryapman.'], ["Э'то мой па'роль.", 'Bu mening parolim.'], ["Где вай-фай?", 'Wi-Fi qayerda?']],
      sentences: [["Како'й па'роль?", ["Како'й", "па'роль?"], 'Parol qanday?'], ["Нет се'ти.", ["Нет", "се'ти."], 'Tarmoq yo‘q.']],
      dialog: [['A', "Где вай-фай?", 'Wi-Fi qayerda?'], ['B', "Здесь есть вай-фай.", 'Bu yerda Wi-Fi bor.'], ['A', "Како'й па'роль?", 'Parol qanday?'], ['B', "Вот па'роль.", 'Mana parol.']],
      writing: [['Ruscha «Parol qanday» deb yozing', "Како'й па'роль"], ['Ruscha «Tarmoq yo‘q» deb yozing', "Нет се'ти"]],
    }),
    mk({
      id: 'ru.u43l3', titleUz: 'Xabar va qo‘ng‘iroq', canDoUz: 'xabar yuborish va qo‘ng‘iroq qilish haqida gapira olasiz: Я пишу сообщение, звоню',
      blocks: [{ title: 'Aloqa fe’llari', body: ['звони́ть → я звоню́ (qo‘ng‘iroq qilaman); писа́ть сообще́ние; отправля́ть (yubormoq); получа́ть (qabul qilmoq); отвеча́ть на звоно́к.', '«Мне звоня́т» — menga qo‘ng‘iroq qilishyapti. «Я не получи́л сообще́ние» — xabar olmadim.'] }],
      cards: [["звоно'к", 'qo‘ng‘iroq'], ["отправля'ть", 'yubormoq'], ["получа'ть", 'qabul qilmoq'], ["Я звоню' ма'ме.", 'Onamga qo‘ng‘iroq qilyapman.'], ["Я пишу' сообще'ние.", 'Xabar yozyapman.'], ["Я отправля'ю фо'то.", 'Foto yuboryapman.'], ["Я не получи'л сообще'ние.", 'Xabarni olmadim.'], ["Мне звоня'т.", 'Menga qo‘ng‘iroq qilishyapti.'], ["Не слы'шно.", 'Eshitilmayapti.'], ["Позвони'те мне.", 'Menga qo‘ng‘iroq qiling.']],
      sentences: [["Я звоню' ма'ме.", ["Я", "звоню'", "ма'ме."], 'Onamga qo‘ng‘iroq qilyapman.'], ["Я не получи'л сообще'ние.", ["Я", "не", "получи'л", "сообще'ние."], 'Xabarni olmadim.']],
      dialog: [['A', "Вам звоня'т.", 'Sizga qo‘ng‘iroq qilishyapti.'], ['B', "Кто э'то?", 'Bu kim?'], ['A', "Э'то ма'ма. Я отправля'ю фо'то.", 'Bu onam. Foto yuboryapman.'], ['B', "Хорошо'. Позвони'те мне.", 'Yaxshi. Menga qo‘ng‘iroq qiling.']],
      writing: [['Ruscha «Onamga qo‘ng‘iroq qilyapman» deb yozing', "Я звоню' ма'ме"], ['Ruscha «Xabarni olmadim» deb yozing', "Я не получи'л сообще'ние"]],
    }),
  ],
};
