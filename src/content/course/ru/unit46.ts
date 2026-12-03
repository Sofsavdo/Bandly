import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT46: LangModule = {
  id: 'ru.u46', titleUz: '46-unit: Ko‘chirma gap', descUz: 'Boshqa odamning gapi, savoli va iltimosini yetkazish: сказа́л, что; спроси́л, … ли; попроси́л, что́бы.',
  lessons: [
    mk({
      id: 'ru.u46l1', titleUz: 'Xabar: сказа́л, что …', canDoUz: 'boshqa odam aytgan gapni yetkaza olasiz',
      blocks: [{ title: 'сказа́л, что', body: ['Он сказа́л, что придёт — U kelishini aytdi. Rus tilida ko‘chirma gapda zamon o‘zgarmaydi: “Я приду́” → сказа́л, что придёт.', 'Iltimos bilan yetkazish: Переда́йте, пожа́луйста, что я позвоню́ — Iltimos, qo‘ng‘iroq qilishimni yetkazing.'] }],
      cards: [["придёт", 'keladi'], ["Он сказа'л, что придёт.", 'U kelishini aytdi.'], ["сказа'ла", 'aytdi (ayol)'], ["больна'", 'kasal (ayol)'], ["Она' сказа'ла, что больна'.", 'U kasal ekanini aytdi.'], ["бо'лен", 'kasal (erkak)'], ["Врач сказа'л, что всё хорошо'.", 'Shifokor hammasi yaxshi ekanini aytdi.'], ["мо'жет", 'qila oladi'], ["Он сказа'л, что не мо'жет.", 'U qila olmasligini aytdi.'], ["переда'йте", 'yetkazing'], ["позвоню'", 'qo‘ng‘iroq qilaman'], ["Переда'йте, пожа'луйста, что я позвоню'.", 'Iltimos, qo‘ng‘iroq qilishimni yetkazing.']],
      sentences: [["Он сказа'л, что придёт.", ["Он", "сказа'л,", "что", "придёт."], 'U kelishini aytdi.'], ["Она' сказа'ла, что больна'.", ["Она'", "сказа'ла,", "что", "больна'."], 'U kasal ekanini aytdi.']],
      dialog: [['A', "Где Ази'з?", 'Aziz qayerda?'], ['B', "Он сказа'л, что не мо'жет. Он бо'лен.", 'U qila olmasligini aytdi. U kasal.'], ['A', "А А'нна?", 'Anna-chi?'], ['B', "Она' сказа'ла, что придёт.", 'U kelishini aytdi.']],
      writing: [['Ruscha «U kelishini aytdi» deb yozing', "Он сказа'л, что придёт"], ['Ruscha «Shifokor hammasi yaxshi ekanini aytdi» deb yozing', "Врач сказа'л, что всё хорошо'"]],
    }),
    mk({
      id: 'ru.u46l2', titleUz: 'Savol: спроси́л, … ли', canDoUz: 'boshqa odamning savolini yetkaza olasiz',
      blocks: [{ title: 'ли', body: ['Ha/yo‘q savoli: fe’l + ли: Он спроси́л, рабо́таю ли я — U ishlaymanmi deb so‘radi.', 'Savol so‘zi bilan: Она́ спроси́ла, где я живу́. Нача́льник спроси́л, когда́ я зако́нчу.'] }],
      cards: [["спроси'л", 'so‘radi (erkak)'], ["ли", '…mi (savol yuklamasi)'], ["рабо'таю", 'ishlayman'], ["Он спроси'л, рабо'таю ли я.", 'U ishlaymanmi deb so‘radi.'], ["спроси'ла", 'so‘radi (ayol)'], ["Она' спроси'ла, где я живу'.", 'U qayerda yashashimni so‘radi.'], ["нача'льник", 'boshliq'], ["зако'нчу", 'tugataman'], ["Нача'льник спроси'л, когда' я зако'нчу.", 'Boshliq qachon tugatishimni so‘radi.'], ["смогу'", 'qila olaman'], ["Я не зна'ю, смогу' ли я.", 'Qila olamanmi, bilmayman.'], ["А что ты сказа'л?", 'Sen nima deding?']],
      sentences: [["Он спроси'л, рабо'таю ли я.", ["Он", "спроси'л,", "рабо'таю", "ли", "я."], 'U ishlaymanmi deb so‘radi.'], ["Я не зна'ю, смогу' ли я.", ["Я", "не", "зна'ю,", "смогу'", "ли", "я."], 'Qila olamanmi, bilmayman.']],
      dialog: [['A', "Что спроси'л нача'льник?", 'Boshliq nima so‘radi?'], ['B', "Нача'льник спроси'л, когда' я зако'нчу.", 'Boshliq qachon tugatishimni so‘radi.'], ['A', "А что ты сказа'л?", 'Sen nima deding?'], ['B', "Я не зна'ю, смогу' ли я.", 'Qila olamanmi, bilmayman dedim.']],
      writing: [['Ruscha «U ishlaymanmi deb so‘radi» deb yozing', "Он спроси'л, рабо'таю ли я"], ['Ruscha «U qayerda yashashimni so‘radi» deb yozing', "Она' спроси'ла, где я живу'"]],
    }),
    mk({
      id: 'ru.u46l3', titleUz: 'Iltimos: попроси́л, что́бы …', canDoUz: 'birovning iltimos va ko‘rsatmasini yetkaza olasiz',
      blocks: [{ title: 'что́бы + o‘tgan zamon', body: ['Iltimos va buyruqni yetkazishda что́бы + o‘tgan zamon shakli: Нача́льник попроси́л, что́бы я пришёл ра́но — Boshliq erta kelishimni so‘radi.', 'Inkor: Врач сказа́л, что́бы я не кури́л — Shifokor chekmasligimni aytdi.'] }],
      cards: [["попроси'л", 'iltimos qildi (erkak)'], ["что'бы", '…sin deb, …ishini'], ["ра'но", 'erta'], ["Нача'льник попроси'л, что'бы я пришёл ра'но.", 'Boshliq erta kelishimni so‘radi.'], ["попроси'ла", 'iltimos qildi (ayol)'], ["позвони'л", 'qo‘ng‘iroq qildi'], ["Ма'ма попроси'ла, что'бы я позвони'л.", 'Onam qo‘ng‘iroq qilishimni so‘radi.'], ["кури'л", 'chekdi'], ["Врач сказа'л, что'бы я не кури'л.", 'Shifokor chekmasligimni aytdi.'], ["скажи'те", 'ayting'], ["ему'", 'unga'], ["подожда'л", 'kutib turdi'], ["Скажи'те ему', что'бы он подожда'л.", 'Unga kutib tursin deb ayting.']],
      sentences: [["Врач сказа'л, что'бы я не кури'л.", ["Врач", "сказа'л,", "что'бы", "я", "не", "кури'л."], 'Shifokor chekmasligimni aytdi.'], ["Скажи'те ему', что'бы он подожда'л.", ["Скажи'те", "ему',", "что'бы", "он", "подожда'л."], 'Unga kutib tursin deb ayting.']],
      dialog: [['A', "Что сказа'л врач?", 'Shifokor nima dedi?'], ['B', "Врач сказа'л, что'бы я не кури'л.", 'Shifokor chekmasligimni aytdi.'], ['A', "А ма'ма?", 'Onang-chi?'], ['B', "Ма'ма попроси'ла, что'бы я позвони'л.", 'Onam qo‘ng‘iroq qilishimni so‘radi.']],
      writing: [['Ruscha «Boshliq erta kelishimni so‘radi» deb yozing', "Нача'льник попроси'л, что'бы я пришёл ра'но"], ['Ruscha «Unga kutib tursin deb ayting» deb yozing', "Скажи'те ему', что'бы он подожда'л"]],
    }),
  ],
};
