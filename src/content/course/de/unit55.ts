import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT55: LangModule = {
  id: 'de.u55', titleUz: '54-unit: Sifatdosh aniqlovchi', descUz: 'Partizip I va II sifat sifatida: die laufende Maschine, das reparierte Auto; kengaytirilgan aniqlovchi.', level: 'B2',
  lessons: [
    mk({
      id: 'de.u55l1', titleUz: 'Partizip I: die laufende Maschine', canDoUz: 'hozir davom etayotgan harakatni sifat bilan ifodalay olasiz',
      blocks: [{ title: 'Infinitiv + d + qo‘shimcha', body: ['laufen → laufend → die laufende Maschine (ishlab turgan uskuna). steigen → die steigenden Preise (oshib borayotgan narxlar).', 'Sifat kabi turlanadi: eine wachsende Stadt, das schlafende Kind.'] }],
      cards: [['laufend', 'ishlab turgan'], ['die laufende Maschine', 'ishlab turgan uskuna'], ['anfassen', 'tegmoq'], ['Fass die laufende Maschine nicht an!', 'Ishlab turgan uskunaga tegma!'], ['steigend', 'oshib borayotgan'], ['die steigenden Preise', 'oshib borayotgan narxlar'], ['Die steigenden Preise sind ein Problem.', 'Oshib borayotgan narxlar muammo.'], ['wachsend', 'o‘sib borayotgan'], ['eine wachsende Stadt', 'o‘sib borayotgan shahar'], ['das schlafende Kind', 'uxlayotgan bola'], ['teurer', 'qimmatroq'], ['Alles wird teurer.', 'Hammasi qimmatlashyapti.']],
      sentences: [['Die steigenden Preise sind ein Problem.', ['Die', 'steigenden', 'Preise', 'sind', 'ein', 'Problem.'], 'Oshib borayotgan narxlar muammo.'], ['Fass die laufende Maschine nicht an!', ['Fass', 'die', 'laufende', 'Maschine', 'nicht', 'an!'], 'Ishlab turgan uskunaga tegma!']],
      dialog: [['A', 'Vorsicht! Fass die laufende Maschine nicht an!', 'Ehtiyot bo‘l! Ishlab turgan uskunaga tegma!'], ['B', 'Danke!', 'Rahmat!'], ['A', 'Die steigenden Preise sind ein Problem.', 'Oshib borayotgan narxlar muammo.'], ['B', 'Ja, alles wird teurer.', 'Ha, hammasi qimmatlashyapti.']],
      writing: [['Nemischa «Oshib borayotgan narxlar muammo» deb yozing', 'Die steigenden Preise sind ein Problem'], ['Nemischa «o‘sib borayotgan shahar» deb yozing', 'eine wachsende Stadt']],
    }),
    mk({
      id: 'de.u55l2', titleUz: 'Partizip II: das reparierte Auto', canDoUz: 'tugallangan harakat natijasini sifat bilan ifodalay olasiz',
      blocks: [{ title: 'Partizip II + qo‘shimcha', body: ['reparieren → repariert → das reparierte Auto (ta’mirlangan mashina). bestellen → die bestellte Ware (buyurtma qilingan tovar).', 'ein gebrauchtes Handy — ishlatilgan telefon, der unterschriebene Vertrag — imzolangan shartnoma.'] }],
      cards: [['das reparierte Auto', 'ta’mirlangan mashina'], ['Das reparierte Auto steht vor der Tür.', 'Ta’mirlangan mashina eshik oldida turibdi.'], ['die Ware', 'tovar'], ['die bestellte Ware', 'buyurtma qilingan tovar'], ['angekommen', 'yetib kelgan'], ['Die bestellte Ware ist angekommen.', 'Buyurtma qilingan tovar keldi.'], ['gebraucht', 'ishlatilgan'], ['Ich kaufe ein gebrauchtes Handy.', 'Ishlatilgan telefon sotib olaman.'], ['unterschrieben', 'imzolangan'], ['der unterschriebene Vertrag', 'imzolangan shartnoma'], ['Bitte schicken Sie den unterschriebenen Vertrag zurück.', 'Iltimos, imzolangan shartnomani qaytarib yuboring.'], ['heute Morgen', 'bugun ertalab']],
      sentences: [['Die bestellte Ware ist angekommen.', ['Die', 'bestellte', 'Ware', 'ist', 'angekommen.'], 'Buyurtma qilingan tovar keldi.'], ['Ich kaufe ein gebrauchtes Handy.', ['Ich', 'kaufe', 'ein', 'gebrauchtes', 'Handy.'], 'Ishlatilgan telefon sotib olaman.']],
      dialog: [['A', 'Ist die bestellte Ware angekommen?', 'Buyurtma qilingan tovar keldimi?'], ['B', 'Ja, heute Morgen.', 'Ha, bugun ertalab.'], ['A', 'Und der Vertrag?', 'Shartnoma-chi?'], ['B', 'Bitte schicken Sie den unterschriebenen Vertrag zurück.', 'Iltimos, imzolangan shartnomani qaytarib yuboring.']],
      writing: [['Nemischa «Buyurtma qilingan tovar keldi» deb yozing', 'Die bestellte Ware ist angekommen'], ['Nemischa «Ishlatilgan telefon sotib olaman» deb yozing', 'Ich kaufe ein gebrauchtes Handy']],
    }),
    mk({
      id: 'de.u55l3', titleUz: 'Kengaytirilgan aniqlovchi', canDoUz: 'gazeta uslubidagi uzun aniqlovchini tushuna olasiz',
      blocks: [{ title: 'Erweitertes Attribut', body: ['Artikl va ot orasiga butun ibora kiradi: die seit Jahren steigenden Mieten — yillardan beri oshib borayotgan ijara narxlari.', 'der von uns bestellte Techniker — biz chaqirgan texnik. O‘qishda: artiklni toping, keyin otni toping, o‘rtadagisi — tavsif.'] }],
      cards: [['seit Jahren', 'yillardan beri'], ['die Miete', 'ijara haqi'], ['die seit Jahren steigenden Mieten', 'yillardan beri oshib borayotgan ijara narxlari'], ['der Techniker', 'texnik usta'], ['der von uns bestellte Techniker', 'biz chaqirgan texnik'], ['Der von uns bestellte Techniker kommt morgen.', 'Biz chaqirgan texnik ertaga keladi.'], ['gekauft', 'sotib olingan'], ['hart', 'qattiq'], ['Das gestern gekaufte Brot ist schon hart.', 'Kecha olingan non allaqachon qotib qoldi.'], ['leiden unter', '… dan qiynalmoq'], ['Viele Menschen leiden unter den seit Jahren steigenden Mieten.', 'Ko‘p odamlar yillardan beri oshib borayotgan ijara narxlaridan qiynalmoqda.'], ['Wann kommt der Techniker?', 'Texnik qachon keladi?'], ['steigen', 'oshmoq']],
      sentences: [['Der von uns bestellte Techniker kommt morgen.', ['Der', 'von', 'uns', 'bestellte', 'Techniker', 'kommt', 'morgen.'], 'Biz chaqirgan texnik ertaga keladi.'], ['Das gestern gekaufte Brot ist schon hart.', ['Das', 'gestern', 'gekaufte', 'Brot', 'ist', 'schon', 'hart.'], 'Kecha olingan non allaqachon qotib qoldi.']],
      dialog: [['A', 'Wann kommt der Techniker?', 'Texnik qachon keladi?'], ['B', 'Der von uns bestellte Techniker kommt morgen.', 'Biz chaqirgan texnik ertaga keladi.'], ['A', 'Gut. Die Mieten steigen seit Jahren.', 'Yaxshi. Ijara narxlari yillardan beri oshyapti.'], ['B', 'Ja, viele Menschen leiden unter den seit Jahren steigenden Mieten.', 'Ha, ko‘p odamlar yillardan beri oshib borayotgan ijara narxlaridan qiynalmoqda.']],
      writing: [['Nemischa «Biz chaqirgan texnik ertaga keladi» deb yozing', 'Der von uns bestellte Techniker kommt morgen'], ['Nemischa «Kecha olingan non allaqachon qotib qoldi» deb yozing', 'Das gestern gekaufte Brot ist schon hart']],
    }),
  ],
};
