import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT11: LangModule = {
  id: 'ru.u11', titleUz: '11-unit: Yo‘q, kimniki, nechta (qaratqich)', descUz: 'Rus tilining eng ko‘p ishlatiladigan kelishigi: «yo‘q», «…ning», «…dan», «uchun» va miqdor.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u11l1', titleUz: 'Нет + …: нет вре́мени', canDoUz: 'nimangiz yo‘qligini to‘g‘ri kelishikda ayta olasiz va «lekin» bilan qarama-qarshi gap tuza olasiz',
      blocks: [
        { title: 'Qaratqich kelishigi (kimning? nimaning?)', body: ['«нет» dan keyin so‘z oxiri o‘zgaradi. Erkak va o‘rta jins: -а / -я (брат → бра́та, хлеб → хле́ба). Ayol jinsi: -ы / -и (маши́на → маши́ны, апте́ка → апте́ки).', 'Ba’zi so‘zlarni alohida yodlang: вре́мя → вре́мени (vaqt), де́ньги → де́нег (pul).'],
          table: [{ a: 'брат → нет бра́та', b: '-а', c: 'он' }, { a: 'маши́на → нет маши́ны', b: '-ы', c: 'она́' }, { a: 'апте́ка → нет апте́ки', b: '-и (к, г, х dan keyin)', c: 'она́' }] },
      ],
      cards: [["вре'мя", 'vaqt'], ["У меня' нет вре'мени.", 'Vaqtim yo‘q.'], ["де'ньги", 'pul'], ["У меня' нет де'нег.", 'Pulim yo‘q.'], ["У меня' нет маши'ны.", 'Mashinam yo‘q.'], ["Здесь нет апте'ки.", 'Bu yerda dorixona yo‘q.'], ["Сего'дня нет хле'ба.", 'Bugun non yo‘q.'], ['но', 'lekin'], ["у бра'та", 'akamda'], ["у ма'мы", 'oyimda'], ["Нет пробле'м.", 'Muammo yo‘q.']],
      sentences: [["У меня' нет вре'мени.", ['У', "меня'", 'нет', "вре'мени."], 'Vaqtim yo‘q.'], ["У бра'та есть дом, но нет маши'ны.", ['У', "бра'та", 'есть', 'дом,', 'но', 'нет', "маши'ны."], 'Akamning uyi bor, lekin mashinasi yo‘q.']],
      dialog: [['A', "У тебя' есть маши'на?", 'Mashinang bormi?'], ['B', "Нет, у меня' нет маши'ны. Но у бра'та есть маши'на.", 'Yo‘q, mashinam yo‘q. Lekin akamda mashina bor.'], ['A', "Хорошо'. Нет пробле'м!", 'Yaxshi. Muammo yo‘q!']],
      writing: [['Ruscha «Vaqtim yo‘q» deb yozing', "У меня' нет вре'мени"], ['Ruscha «Bu yerda dorixona yo‘q» deb yozing (апте́ка → ?)', "Здесь нет апте'ки"], ['Ruscha «Akamda mashina bor» deb yozing', "У бра'та есть маши'на"]],
    }),
    mk({
      id: 'ru.u11l2', titleUz: '…ning, …dan, uchun: бра́та, из, для', canDoUz: 'kimnikiligini, qayerdanligini va kim uchunligini ayta olasiz; miqdor (bir piyola, bir shisha) ayta olasiz',
      blocks: [
        { title: 'Shu kelishik yana qayerda?', body: ['Egalik — so‘zdan keyin: кни́га бра́та = akamning kitobi (so‘zma-so‘z «kitob akaning»). из = …dan: из Москвы́, из Ташке́нта. для = uchun: для ма́мы.', 'Miqdor: ча́шка ча́я (bir piyola choy), буты́лка воды́ (bir shisha suv), кусо́к хле́ба (bir bo‘lak non).'] },
      ],
      cards: [["кни'га бра'та", 'akamning kitobi'], ["дом дру'га", 'do‘stimning uyi'], ["маши'на отца'", 'otamning mashinasi'], ["из Москвы'", 'Moskvadan'], ["из Ташке'нта", 'Toshkentdan'], ['для', 'uchun'], ["для ма'мы", 'oyim uchun'], ["подаро'к", 'sovg‘a'], ["Э'то подаро'к для ма'мы.", 'Bu oyim uchun sovg‘a.'], ["ча'шка ча'я", 'bir piyola choy'], ["буты'лка воды'", 'bir shisha suv'], ["кусо'к хле'ба", 'bir bo‘lak non']],
      sentences: [["Э'то дом дру'га.", ["Э'то", 'дом', "дру'га."], 'Bu do‘stimning uyi.'], ["Я из Ташке'нта.", ['Я', 'из', "Ташке'нта."], 'Men Toshkentdanman.']],
      dialog: [['A', "Что э'то?", 'Bu nima?'], ['B', "Э'то подаро'к для ма'мы.", 'Bu oyim uchun sovg‘a.'], ['A', "А э'то кни'га бра'та?", 'Bu akangning kitobimi?'], ['B', "Нет, э'то маши'на отца' и кни'га дру'га.", 'Yo‘q, bu otamning mashinasi va do‘stimning kitobi.'], ['A', "А мне ча'шка ча'я, пожа'луйста.", 'Menga esa bir piyola choy, iltimos.']],
      writing: [['Ruscha «oyim uchun» deb yozing', "для ма'мы"], ['Ruscha «Men Toshkentdanman» deb yozing', "Я из Ташке'нта"], ['Ruscha «bir shisha suv» deb yozing', "буты'лка воды'"]],
    }),
    mk({
      id: 'ru.u11l3', titleUz: 'Nechta? Ско́лько + ko‘plik', canDoUz: 'narsalar sonini va miqdorini ayta olasiz (много, ма́ло, пять лет, мно́го друзе́й)',
      blocks: [
        { title: 'Ko‘p, oz, nechta', body: ['мно́го (ko‘p), ма́ло (oz), ско́лько (nechta) — bulardan keyin ham qaratqich: мно́го вре́мени, ма́ло де́нег. Sanaladigan narsalar ko‘plikda: мно́го друзе́й (do‘stlar), мно́го книг.', 'Siz bu qoidani allaqachon bilasiz: 5 va undan ko‘p — пять лет, пять рубле́й, пять часо́в. Bular ham shu ko‘plik qaratqich kelishigi.'] },
      ],
      cards: [["мно'го", 'ko‘p'], ["ма'ло", 'oz'], ["мно'го вре'мени", 'ko‘p vaqt'], ["ма'ло де'нег", 'oz pul'], ["мно'го друзе'й", 'ko‘p do‘st'], ["мно'го книг", 'ko‘p kitob'], ["Ско'лько у вас дете'й?", 'Nechta farzandingiz bor?'], ["У меня' дво'е дете'й.", 'Ikki farzandim bor.'], ["немно'го воды'", 'ozgina suv'], ["килогра'мм я'блок", 'bir kilo olma']],
      sentences: [["У меня' мно'го друзе'й.", ['У', "меня'", "мно'го", "друзе'й."], 'Do‘stlarim ko‘p.'], ["Да'йте, пожа'луйста, килогра'мм я'блок.", ["Да'йте,", "пожа'луйста,", "килогра'мм", "я'блок."], 'Bir kilo olma bering, iltimos.']],
      dialog: [['A', "Ско'лько у вас дете'й?", 'Nechta farzandingiz bor?'], ['B', "У меня' дво'е дете'й: сын и дочь. А у вас?", 'Ikki farzandim bor: o‘g‘il va qiz. Sizda-chi?'], ['A', "У меня' нет дете'й. Но у меня' мно'го друзе'й!", 'Farzandim yo‘q. Lekin do‘stlarim ko‘p!'], ['B', "Э'то хорошо'.", 'Bu yaxshi.']],
      writing: [['Ruscha «Do‘stlarim ko‘p» deb yozing', "У меня' мно'го друзе'й"], ['Ruscha «Nechta farzandingiz bor?» deb yozing', "Ско'лько у вас дете'й?"]],
    }),
  ],
};
