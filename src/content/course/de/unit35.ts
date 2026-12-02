import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT35: LangModule = {
  id: 'de.u35', titleUz: '34-unit: Uy-joy: ijara, qo‘shnilar, nosozlik', descUz: 'Miete, Kaution, Nebenkosten, Vermieter; qo‘shnilar va uy qoidalari; «Die Heizung ist kaputt» deb xabar berish.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u35l1', titleUz: 'Miete, Kaution, Nebenkosten', canDoUz: 'kvartira ijarasi haqida savol bera olasiz: Wie hoch ist die Miete? Wie viel ist die Kaution?',
      blocks: [
        { title: 'Ijara so‘zlari', body: ['die Miete — ijara haqi (oyiga). die Kaution — garov puli (odatda 2–3 oylik ijara), kvartira topshirilganda qaytariladi. die Nebenkosten — qo‘shimcha xarajatlar (suv, isitish, chiqindi). der Vermieter — uy egasi. möbliert — mebelli.', 'Savollar: Wie hoch ist die Miete? Sind die Nebenkosten dabei? Wie viel ist die Kaution? Hamma shartni yozma shartnomada (Mietvertrag) ko‘ring, imzolashdan oldin o‘qing.'] },
      ],
      cards: [['die Miete', 'ijara haqi'], ['die Kaution', 'garov puli'], ['die Nebenkosten', 'qo‘shimcha xarajatlar'], ['der Vermieter', 'uy egasi'], ['möbliert', 'mebelli'], ['hoch', 'baland, yuqori'], ['Wie hoch ist die Miete?', 'Ijara haqi qancha?'], ['Wie viel ist die Kaution?', 'Garov puli qancha?'], ['Sind die Nebenkosten dabei?', 'Qo‘shimcha xarajatlar kiradimi?'], ['Die Wohnung ist möbliert.', 'Kvartira mebelli.']],
      sentences: [['Wie hoch ist die Miete?', ['Wie', 'hoch', 'ist', 'die', 'Miete?'], 'Ijara haqi qancha?'], ['Sind die Nebenkosten dabei?', ['Sind', 'die', 'Nebenkosten', 'dabei?'], 'Qo‘shimcha xarajatlar kiradimi?']],
      dialog: [['A', 'Guten Tag. Wie hoch ist die Miete?', 'Xayrli kun. Ijara haqi qancha?'], ['B', 'Die Miete ist nicht hoch. Die Wohnung ist möbliert.', 'Ijara haqi baland emas. Kvartira mebelli.'], ['A', 'Sind die Nebenkosten dabei?', 'Qo‘shimcha xarajatlar kiradimi?'], ['B', 'Ja. Und die Kaution?', 'Ha. Garov puli-chi?']],
      writing: [['Nemischa «Ijara haqi qancha?» deb yozing', 'Wie hoch ist die Miete'], ['Nemischa «Garov puli qancha?» deb yozing', 'Wie viel ist die Kaution'], ['Nemischa «Kvartira mebelli» deb yozing', 'Die Wohnung ist möbliert']],
    }),
    mk({
      id: 'de.u35l2', titleUz: 'Nachbarn, Müll, Hausordnung', canDoUz: 'qo‘shni bilan tanisha olasiz va uy qoidalarini tushunasiz: Bitte trennen Sie den Müll, Keinen Lärm nach zehn Uhr',
      blocks: [
        { title: 'Uyda yashash qoidalari', body: ['Germaniyada chiqindi turlarga ajratiladi (Müll trennen): shisha, qog‘oz, plastik, qolgani. der Lärm — shovqin. Kechki soat 22:00 dan keyin shovqin qilinmaydi (Ruhezeit).', 'Qo‘shni bilan tanishish: Guten Tag, ich bin Ihr neuer Nachbar. Bitte trennen Sie den Müll. Keinen Lärm nach zehn Uhr.'] },
      ],
      cards: [['der Nachbar', 'qo‘shni'], ['der Müll', 'chiqindi'], ['der Lärm', 'shovqin'], ['trennen', 'ajratmoq'], ['Guten Tag, ich bin Ihr neuer Nachbar.', 'Xayrli kun, men sizning yangi qo‘shningizman.'], ['Bitte trennen Sie den Müll.', 'Iltimos, chiqindini ajrating.'], ['Keinen Lärm nach zehn Uhr.', 'Soat o‘ndan keyin shovqin yo‘q.'], ['Ich bin neu hier.', 'Men bu yerda yangiman.']],
      sentences: [['Bitte trennen Sie den Müll.', ['Bitte', 'trennen', 'Sie', 'den', 'Müll.'], 'Iltimos, chiqindini ajrating.'], ['Keinen Lärm nach zehn Uhr.', ['Keinen', 'Lärm', 'nach', 'zehn', 'Uhr.'], 'Soat o‘ndan keyin shovqin yo‘q.']],
      dialog: [['A', 'Guten Tag, ich bin Ihr neuer Nachbar.', 'Xayrli kun, men sizning yangi qo‘shningizman.'], ['B', 'Hallo!', 'Salom!'], ['A', 'Ich bin neu hier. Wo ist der Müll?', 'Men bu yerda yangiman. Chiqindi qayerda?'], ['B', 'Dort. Bitte trennen Sie den Müll.', 'U yerda. Iltimos, chiqindini ajrating.']],
      writing: [['Nemischa «Iltimos, chiqindini ajrating» deb yozing', 'Bitte trennen Sie den Müll'], ['Nemischa «Men bu yerda yangiman» deb yozing', 'Ich bin neu hier'], ['Nemischa «Soat o‘ndan keyin shovqin yo‘q» deb yozing', 'Keinen Lärm nach zehn Uhr']],
    }),
    mk({
      id: 'de.u35l3', titleUz: 'Die Heizung ist kaputt: nosozlik haqida xabar', canDoUz: 'uy egasiga nosozlikni ayta olasiz: Die Heizung ist kaputt, Das Licht funktioniert nicht, Können Sie bitte einen Handwerker schicken?',
      blocks: [
        { title: 'Nosozlik haqida xabar', body: ['kaputt — buzuq: Die Heizung ist kaputt. funktionieren — ishlamoq: Das Licht funktioniert nicht. Es gibt keinen Strom. = Elektr yo‘q. Das Wasser ist kalt.', 'Iltimos: Können Sie bitte einen Handwerker schicken? (Usta yuborolmaysizmi?) Manzil va kvartira raqamini ayting.'] },
      ],
      cards: [['kaputt', 'buzuq'], ['die Heizung', 'isitish'], ['das Licht', 'yorug‘lik, chiroq'], ['funktionieren', 'ishlamoq'], ['der Strom', 'elektr'], ['der Handwerker', 'usta'], ['Die Heizung ist kaputt.', 'Isitish buzilgan.'], ['Das Licht funktioniert nicht.', 'Chiroq ishlamayapti.'], ['Es gibt keinen Strom.', 'Elektr yo‘q.'], ['Können Sie bitte einen Handwerker schicken?', 'Iltimos, usta yubora olmaysizmi?']],
      sentences: [['Die Heizung ist kaputt.', ['Die', 'Heizung', 'ist', 'kaputt.'], 'Isitish buzilgan.'], ['Es gibt keinen Strom.', ['Es', 'gibt', 'keinen', 'Strom.'], 'Elektr yo‘q.']],
      dialog: [['A', 'Guten Tag. Die Heizung ist kaputt.', 'Xayrli kun. Isitish buzilgan.'], ['B', 'Wo wohnen Sie?', 'Qayerda yashaysiz?'], ['A', 'Hier. Das Licht funktioniert auch nicht.', 'Shu yerda. Chiroq ham ishlamayapti.'], ['B', 'Ich schicke einen Handwerker.', 'Usta yuboraman.']],
      writing: [['Nemischa «Isitish buzilgan» deb yozing', 'Die Heizung ist kaputt'], ['Nemischa «Elektr yo‘q» deb yozing', 'Es gibt keinen Strom'], ['Nemischa «Chiroq ishlamayapti» deb yozing', 'Das Licht funktioniert nicht']],
    }),
  ],
};
