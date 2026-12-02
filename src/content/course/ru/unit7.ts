import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT7: LangModule = {
  id: 'ru.u7', titleUz: '7-unit: Uy-joy', descUz: 'Uyingizni tasvirlang, narsalar qayerdaligini ayting (в/на + -е), uy ishlari haqida gapiring.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u7l1', titleUz: 'Uy va xonalar', canDoUz: 'uyingiz va xonalarni tasvirlay olasiz; sifatni otning jinsiga moslay olasiz (большо́й, больша́я)',
      blocks: [
        { title: 'Sifat ham jinsga moslashadi', body: ['мой → моя́ kabi sifat oxiri ham o‘zgaradi: большо́й дом (он), больша́я ку́хня (она́), большо́е окно́ (оно́).', 'Yozganda tekshiring: ot qaysi jinsda bo‘lsa, sifat ham shunday. «ма́ленький ко́мната» — xato, «ма́ленькая ко́мната» — to‘g‘ri.'],
          table: [{ a: 'он', b: 'большо́й, ма́ленький', c: '-ой, -ий' }, { a: 'она́', b: 'больша́я, ма́ленькая', c: '-ая' }, { a: 'оно́', b: 'большо́е, ма́ленькое', c: '-ое' }] },
      ],
      cards: [["кварти'ра", 'kvartira'], ["ку'хня", 'oshxona'], ["спа'льня", 'yotoqxona'], ["ва'нная", 'vannaxona'], ["туале'т", 'hojatxona'], ["балко'н", 'balkon'], ["дива'н", 'divan'], ["крова'ть", 'karavot'], ['шкаф', 'shkaf'], ["большо'й дом", 'katta uy'], ["больша'я ку'хня", 'katta oshxona'], ["ма'ленькая ко'мната", 'kichik xona'], ["ма'ленький балко'н", 'kichik balkon']],
      sentences: [["Э'то больша'я ку'хня.", ["Э'то", "больша'я", "ку'хня."], 'Bu katta oshxona.'], ["У меня' ма'ленькая кварти'ра.", ['У', "меня'", "ма'ленькая", "кварти'ра."], 'Mening kvartiram kichik.']],
      dialog: [['A', "У тебя' больша'я кварти'ра?", 'Kvartirang kattami?'], ['B', "Нет, ма'ленькая: ку'хня и ко'мната.", 'Yo‘q, kichik: oshxona va bitta xona.'], ['A', "А балко'н есть?", 'Balkon bormi?'], ['B', "Да, есть ма'ленький балко'н.", 'Ha, kichik balkon bor.']],
      writing: [['Ruscha «katta uy» deb yozing', "большо'й дом"], ['Ruscha «kichik xona» deb yozing (ко́мната — она́)', "ма'ленькая ко'мната"], ['Ruscha «Bu katta oshxona» deb yozing', "Э'то больша'я ку'хня"]],
    }),
    mk({
      id: 'ru.u7l2', titleUz: 'Qayerda? в / на + -е', canDoUz: 'narsa va odamlar qayerdaligini to‘g‘ri kelishikda ayta olasiz (на столе́, в ко́мнате)',
      blocks: [
        { title: 'Qayerda? → в / на + -е', body: ['«Qayerda?» savoliga javobda so‘z oxiri -е bo‘ladi: стол → на столе́, ко́мната → в ко́мнате, ку́хня → на ку́хне. Bu — predlog kelishigi (o‘zbekcha -da).', 'в = ichida (в ко́мнате, в шкафу́), на = ustida (на столе́) va ba’zi joylar bilan: на ку́хне, на рабо́те, на балко́не. Istisno: в шкафу́ (-у).'],
          table: [{ a: 'стол → на столе́', b: 'stol ustida' }, { a: 'ко́мната → в ко́мнате', b: 'xonada' }, { a: 'ку́хня → на ку́хне', b: 'oshxonada' }, { a: 'шкаф → в шкафу́', b: 'shkafda (istisno)' }] },
      ],
      cards: [['на', '…da; ustida'], ["на столе'", 'stol ustida'], ["в ко'мнате", 'xonada'], ["на ку'хне", 'oshxonada'], ["в шкафу'", 'shkafda'], ["на балко'не", 'balkonda'], ["в кварти'ре", 'kvartirada'], ["Где ма'ма?", 'Oyim qayerda?'], ["Ма'ма на ку'хне.", 'Oyim oshxonada.'], ["Кни'га на столе'.", 'Kitob stol ustida.'], ["Телефо'н в ко'мнате.", 'Telefon xonada.']],
      sentences: [["Мой па'па в ко'мнате.", ['Мой', "па'па", 'в', "ко'мнате."], 'Dadam xonada.'], ["Сок на ку'хне.", ['Сок', 'на', "ку'хне."], 'Sharbat oshxonada.']],
      dialog: [['A', "Где мой телефо'н?", 'Telefonim qayerda?'], ['B', "На столе'.", 'Stol ustida.'], ['A', "А где ма'ма?", 'Oyim-chi?'], ['B', "Ма'ма на ку'хне, а па'па на балко'не.", 'Oyim oshxonada, dadam esa balkonda.']],
      writing: [['Ruscha «Kitob stol ustida» deb yozing', "Кни'га на столе'"], ['Ruscha «Oyim oshxonada» deb yozing', "Ма'ма на ку'хне"], ['Ruscha «xonada» deb yozing (ко́мната → ?)', "в ко'мнате"]],
    }),
    mk({
      id: 'ru.u7l3', titleUz: 'Uy ishlari va ovqat vaqtlari', canDoUz: 'uyda nima qilayotganingizni va nonushta, tushlik, kechki ovqat haqida ayta olasiz',
      blocks: [
        { title: 'Uy ishlari', body: ['убира́ть (yig‘ishtirmoq): я убира́ю (1-tur). гото́вить (ovqat pishirmoq): я гото́влю, ты гото́вишь (2-tur; «я» bilan л qo‘shiladi).', 'Ovqat vaqtlari: за́втрак (nonushta), обе́д (tushlik), у́жин (kechki ovqat).'] },
      ],
      cards: [["убира'ть", 'yig‘ishtirmoq'], ["Я убира'ю ко'мнату.", 'Men xonani yig‘ishtiryapman.'], ["гото'вить", 'ovqat pishirmoq'], ["Я гото'влю у'жин.", 'Men kechki ovqat tayyorlayapman.'], ["Ты гото'вишь?", 'Sen ovqat pishiryapsanmi?'], ["за'втрак", 'nonushta'], ["обе'д", 'tushlik'], ["у'жин", 'kechki ovqat'], ["а'дрес", 'manzil'], ["эта'ж", 'qavat'], ["на пе'рвом этаже'", 'birinchi qavatda']],
      sentences: [["Я гото'влю за'втрак.", ['Я', "гото'влю", "за'втрак."], 'Men nonushta tayyorlayapman.'], ["Мы живём на пе'рвом этаже'.", ['Мы', 'живём', 'на', "пе'рвом", "этаже'."], 'Biz birinchi qavatda yashaymiz.']],
      dialog: [['A', "Что ты де'лаешь?", 'Nima qilyapsan?'], ['B', "Я гото'влю у'жин. А ты?", 'Kechki ovqat tayyorlayapman. Sen-chi?'], ['A', "Я убира'ю ко'мнату.", 'Xonani yig‘ishtiryapman.'], ['B', "Хорошо'! Сего'дня у'жин в семь часо'в.", 'Yaxshi! Bugun kechki ovqat soat yettida.']],
      writing: [['Ruscha «Men kechki ovqat tayyorlayapman» deb yozing', "Я гото'влю у'жин"], ['Ruscha «Men xonani yig‘ishtiryapman» deb yozing', "Я убира'ю ко'мнату"]],
    }),
  ],
};
