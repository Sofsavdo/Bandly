import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT28: LangModule = {
  id: 'ru.u28', titleUz: '36-unit: Qaytma fe’llar: -ся (просыпаться, встречаться)', descUz: 'Fe’l oxiridagi -ся / -сь: kundalik odatlar, uchrashuv, «где находится?», «как называется?».', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u28l1', titleUz: 'Просыпаться, умываться, одеваться', canDoUz: 'ertalabki odatlaringizni ayta olasiz (Я просыпа́юсь в семь) va -ся fe’lini to‘g‘ri tuslay olasiz',
      blocks: [
        { title: '-ся: harakat o‘ziga qaytadi', body: ['«-ся» (unlidan keyin «-сь») — harakat o‘zingga qaytishini bildiradi: умыва́ть = yuvmoq (boshqani), умыва́ться = yuvinmoq. Tuslanishi odatdagidek, oxirida -ся:', 'я просыпа́юсь, ты просыпа́ешься, он просыпа́ется, мы просыпа́емся, вы просыпа́етесь, они́ просыпа́ются. Shakl unli bilan tugasa -сь (я просыпа́юсь), undosh yoki «ь» bilan tugasa -ся (ты просыпа́ешься, он просыпа́ется).'],
          table: [{ a: 'я просыпа́юсь', b: 'men uyg‘onaman' }, { a: 'ты просыпа́ешься', b: 'sen uyg‘onasan' }, { a: 'он просыпа́ется', b: 'u uyg‘onadi' }, { a: 'они́ просыпа́ются', b: 'ular uyg‘onadi' }] },
      ],
      cards: [["просыпа'юсь", 'uyg‘onaman'], ["умыва'юсь", 'yuvinaman'], ["одева'юсь", 'kiyinaman'], ["ра'но", 'erta'], ["по'здно", 'kech'], ["Я просыпа'юсь ра'но.", 'Men erta uyg‘onaman.'], ["Он просыпа'ется по'здно.", 'U kech uyg‘onadi.'], ["Я умыва'юсь и одева'юсь.", 'Men yuvinaman va kiyinaman.'], ["Во ско'лько вы просыпа'етесь?", 'Soat nechada uyg‘onasiz?']],
      sentences: [["Я просыпа'юсь ра'но.", ['Я', "просыпа'юсь", "ра'но."], 'Men erta uyg‘onaman.'], ["Он просыпа'ется по'здно.", ['Он', "просыпа'ется", "по'здно."], 'U kech uyg‘onadi.']],
      dialog: [['A', "Во ско'лько вы просыпа'етесь?", 'Soat nechada uyg‘onasiz?'], ['B', "Я просыпа'юсь в шесть часо'в. Я ра'но просыпа'юсь.", 'Men soat oltida uyg‘onaman. Men erta uyg‘onaman.'], ['A', "А я просыпа'юсь по'здно.", 'Men esa kech uyg‘onaman.'], ['B', "Почему'?", 'Nega?'], ['A', "Потому' что я рабо'таю но'чью.", 'Chunki men tunda ishlayman.']],
      writing: [['Ruscha «Men erta uyg‘onaman» deb yozing', "Я просыпа'юсь ра'но"], ['Ruscha «U kech uyg‘onadi» deb yozing', "Он просыпа'ется по'здно"], ['Ruscha «Men yuvinaman va kiyinaman» deb yozing', "Я умыва'юсь и одева'юсь"]],
    }),
    mk({
      id: 'ru.u28l2', titleUz: 'Встречаться, собираться, возвращаться', canDoUz: 'uchrashuv, tayyorgarlik va qaytishni ayta olasiz: Мы встреча́емся в пять, Я возвраща́юсь в семь',
      blocks: [
        { title: 'Ko‘p ishlatiladigan -ся fe’llar', body: ['встреча́ться — uchrashmoq (bir-biri bilan), собира́ться — yig‘ilmoq, tayyorlanmoq, возвраща́ться — qaytmoq.', 'Nusxa: Мы встреча́емся здесь. Вы возвраща́етесь домо́й? Они́ встреча́ются ка́ждую суббо́ту. Ko‘plik «мы», «они́» da -ся oxirida: -емся, -ются.'] },
      ],
      cards: [["встреча'ться", 'uchrashmoq'], ["собира'ться", 'tayyorlanmoq, yig‘ilmoq'], ["возвраща'ться", 'qaytmoq'], ["Мы встреча'емся в пять.", 'Biz soat beshda uchrashamiz.'], ["Мы встреча'емся здесь.", 'Biz shu yerda uchrashamiz.'], ["Они' встреча'ются ка'ждую суббо'ту.", 'Ular har shanba uchrashadi.'], ["Вы возвраща'етесь домо'й?", 'Siz uyga qaytyapsizmi?'], ["Я возвраща'юсь в семь часо'в.", 'Men soat yettida qaytaman.'], ["Я собира'юсь в магази'н.", 'Men do‘konga ketishga tayyorlanyapman.']],
      sentences: [["Мы встреча'емся здесь.", ['Мы', "встреча'емся", 'здесь.'], 'Biz shu yerda uchrashamiz.'], ["Я возвраща'юсь в семь часо'в.", ['Я', "возвраща'юсь", 'в', 'семь', "часо'в."], 'Men soat yettida qaytaman.']],
      dialog: [['A', "Когда' вы возвраща'етесь?", 'Qachon qaytasiz?'], ['B', "Я возвраща'юсь в семь часо'в. А вы?", 'Men soat yettida qaytaman. Siz-chi?'], ['A', "Я собира'юсь в магази'н. Мы встреча'емся здесь?", 'Men do‘konga ketishga tayyorlanyapman. Shu yerda uchrashamizmi?'], ['B', "Да, договори'лись!", 'Ha, kelishdik!']],
      writing: [['Ruscha «Biz shu yerda uchrashamiz» deb yozing', "Мы встреча'емся здесь"], ['Ruscha «Men soat yettida qaytaman» deb yozing', "Я возвраща'юсь в семь часо'в"], ['Ruscha «Siz uyga qaytyapsizmi?» deb yozing', "Вы возвраща'етесь домо'й"]],
    }),
    mk({
      id: 'ru.u28l3', titleUz: 'Где находится? Как называется?', canDoUz: 'joy va nomni so‘ray olasiz (Где нахо́дится банк? Как э́то называ́ется?) va -ся fe’lini o‘tgan zamonda aytasiz (я учи́лся)',
      blocks: [
        { title: 'Foydali -ся fe’llar va o‘tgan zamon', body: ['Где нахо́дится банк? = Bank qayerda joylashgan? Как э́то называ́ется? = Bu nima deb ataladi? Э́то называ́ется борщ. Bu ikki ibora har kuni kerak bo‘ladi.', 'O‘tgan zamon: -лся (erkak), -лась (ayol), -лись (ko‘plik): Я учи́лся (erkak), я учи́лась (ayol), мы учи́лись. -ся fe’l oxirida qoladi.'],
          table: [{ a: 'он учи́лся', b: 'u (erkak) o‘qidi', c: '-лся' }, { a: 'она́ учи́лась', b: 'u (ayol) o‘qidi', c: '-лась' }, { a: 'они́ учи́лись', b: 'ular o‘qidi', c: '-лись' }] },
      ],
      cards: [["нахо'дится", 'joylashgan'], ["называ'ется", 'deb ataladi'], ["учи'лся", 'o‘qidi (erkak)'], ["учи'лась", 'o‘qidi (ayol)'], ["Где нахо'дится банк?", 'Bank qayerda joylashgan?'], ["Как э'то называ'ется?", 'Bu nima deb ataladi?'], ["Э'то называ'ется борщ.", 'Bu borsh deb ataladi.'], ["Я учи'лся в шко'ле.", 'Men maktabda o‘qiganman (erkak).'], ["Она' учи'лась в Ташке'нте.", 'U (ayol) Toshkentda o‘qigan.'], ["Вчера' я возвраща'лся домо'й в семь часо'в.", 'Kecha men soat yettida uyga qaytgandim.']],
      sentences: [["Где нахо'дится банк?", ['Где', "нахо'дится", "банк?"], 'Bank qayerda joylashgan?'], ["Она' учи'лась в Ташке'нте.", ["Она'", "учи'лась", 'в', "Ташке'нте."], 'U (ayol) Toshkentda o‘qigan.']],
      dialog: [['A', "Скажи'те, пожа'луйста, где нахо'дится банк?", 'Ayting-chi, iltimos, bank qayerda joylashgan?'], ['B', "Банк там, нале'во.", 'Bank o‘sha yerda, chapda.'], ['A', "А как э'то называ'ется?", 'Bu esa nima deb ataladi?'], ['B', "Э'то называ'ется борщ. Я учи'лся в Москве'.", 'Bu borsh deb ataladi. Men Moskvada o‘qiganman.']],
      writing: [['Ruscha «Bank qayerda joylashgan?» deb yozing', "Где нахо'дится банк"], ['Ruscha «Bu nima deb ataladi?» deb yozing', "Как э'то называ'ется"], ['Ruscha «U (ayol) Toshkentda o‘qigan» deb yozing', "Она' учи'лась в Ташке'нте"]],
    }),
  ],
};
