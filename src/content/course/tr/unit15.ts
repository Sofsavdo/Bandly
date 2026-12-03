import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT15: LangModule = {
  id: 'tr.u15', titleUz: '15-unit: Bo‘sh vaqt va qiziqishlar', descUz: 'Nima yoqishi, bo‘sh vaqt va do‘stni biror joyga taklif qilish.',
  lessons: [
    mk({
      id: 'tr.u15l1', titleUz: 'Yaxshi ko‘raman: seviyorum', canDoUz: 'nimani yoqtirishingiz va yoqtirmasligingizni ayta olasiz', minutes: 9,
      blocks: [{ title: 'sevmek — yaxshi ko‘rmoq', body: ['seviyorum — yaxshi ko‘raman, sevmiyorum — yoqtirmayman. Ot tushum kelishigida: Futbolu seviyorum — Futbolni yaxshi ko‘raman.', 'Ish-harakatni yoqtirish: fe’l + meyi/mayı: Müzik dinlemeyi seviyorum — Musiqa tinglashni yaxshi ko‘raman. Yüzmeyi seviyorum — Suzishni yaxshi ko‘raman.', 'Ne yapmayı seviyorsun? — Nima qilishni yoqtirasan?'] }, { title: 'Bilasizmi?', body: ['Futbol — Turkiyadagi eng sevimli sport. Istanbulning «Galatasaray», «Fenerbahçe» va «Beşiktaş» jamoalari o‘rtasidagi o‘yinlarda butun shahar ikkiga bo‘linadi.'] }],
      cards: [['sevmek', 'yaxshi ko‘rmoq'], ['seviyorum', 'yaxshi ko‘raman'], ['sevmiyorum', 'yoqtirmayman'], ['futbol', 'futbol'], ['müzik', 'musiqa'], ['okumak', 'o‘qimoq'], ['dinlemek', 'tinglamoq'], ['yüzmek', 'suzmoq'], ['Müzik dinlemeyi seviyorum.', 'Musiqa tinglashni yaxshi ko‘raman.'], ['Yüzmeyi seviyorum.', 'Suzishni yaxshi ko‘raman.'], ['Ne yapmayı seviyorsun?', 'Nima qilishni yoqtirasan?']],
      sentences: [['Futbolu çok seviyorum.', ['Futbolu', 'çok', 'seviyorum.'], 'Futbolni juda yaxshi ko‘raman.'], ['Kitap okumayı seviyorum.', ['Kitap', 'okumayı', 'seviyorum.'], 'Kitob o‘qishni yaxshi ko‘raman.']],
      dialog: [['A', 'Ne yapmayı seviyorsun?', 'Nima qilishni yoqtirasan?'], ['B', 'Müzik dinlemeyi seviyorum. Sen?', 'Musiqa tinglashni yaxshi ko‘raman. Sen-chi?'], ['A', 'Ben futbolu seviyorum.', 'Men futbolni yaxshi ko‘raman.'], ['B', 'Ben futbolu sevmiyorum.', 'Men futbolni yoqtirmayman.']],
      writing: [['Turkcha «Futbolni juda yaxshi ko‘raman» deb yozing', 'Futbolu çok seviyorum'], ['Turkcha «Kitob o‘qishni yaxshi ko‘raman» deb yozing', 'Kitap okumayı seviyorum'], ['Turkcha «musiqa» deb yozing', 'müzik']],
    }),
    mk({
      id: 'tr.u15l2', titleUz: 'Bo‘sh vaqt', canDoUz: 'bo‘sh vaqtda odatda nima qilishingizni ayta olasiz: genellikle, bazen', minutes: 9,
      blocks: [{ title: 'Boş zaman', body: ['boş zaman — bo‘sh vaqt. Boş zamanında ne yapıyorsun? — Bo‘sh vaqtingda nima qilasan?', 'spor yapmak — sport bilan shug‘ullanmoq, yürüyüş yapmak — sayr qilmoq, oynamak — o‘ynamoq: Futbol oynuyorum — Futbol o‘ynayman.', 'genellikle — odatda, bazen — ba’zan. arkadaşlarla — do‘stlar bilan.'] }],
      cards: [['boş zaman', 'bo‘sh vaqt'], ['spor', 'sport'], ['spor yapmak', 'sport bilan shug‘ullanmoq'], ['yürüyüş', 'sayr'], ['yürüyüş yapmak', 'sayr qilmoq'], ['oyun', 'o‘yin'], ['oynamak', 'o‘ynamoq'], ['Futbol oynuyorum.', 'Futbol o‘ynayman.'], ['arkadaşlarla', 'do‘stlar bilan'], ['genellikle', 'odatda'], ['bazen', 'ba’zan'], ['Boş zamanında ne yapıyorsun?', 'Bo‘sh vaqtingda nima qilasan?']],
      sentences: [['Bazen futbol oynuyorum.', ['Bazen', 'futbol', 'oynuyorum.'], 'Ba’zan futbol o‘ynayman.'], ['Genellikle yürüyüş yapıyorum.', ['Genellikle', 'yürüyüş', 'yapıyorum.'], 'Odatda sayr qilaman.']],
      dialog: [['A', 'Boş zamanında ne yapıyorsun?', 'Bo‘sh vaqtingda nima qilasan?'], ['B', 'Genellikle spor yapıyorum.', 'Odatda sport bilan shug‘ullanaman.'], ['A', 'Futbol oynuyor musun?', 'Futbol o‘ynaysanmi?'], ['B', 'Bazen arkadaşlarla oynuyorum.', 'Ba’zan do‘stlar bilan o‘ynayman.']],
      writing: [['Turkcha «Ba’zan futbol o‘ynayman» deb yozing', 'Bazen futbol oynuyorum'], ['Turkcha «Odatda sayr qilaman» deb yozing', 'Genellikle yürüyüş yapıyorum'], ['Turkcha «odatda» deb yozing', 'genellikle']],
    }),
    mk({
      id: 'tr.u15l3', titleUz: 'Taklif qilish', canDoUz: 'do‘stingizni biror joyga taklif qila olasiz va taklifga javob bera olasiz', minutes: 9,
      blocks: [{ title: '…mek ister misin?', body: ['fe’l + mek/mak + istiyorum — …moqchiman: Sinemaya gitmek istiyorum — Kinoga bormoqchiman.', 'Taklif: Sinemaya gitmek ister misin? — Kinoga borishni xohlaysanmi? Birlikte gidelim — Birga boraylik.', 'Javoblar: Olur — Bo‘ladi. Harika! — Ajoyib! Maalesef — Afsuski.'] }],
      cards: [['ister misin?', 'xohlaysanmi?'], ['Sinemaya gitmek ister misin?', 'Kinoga borishni xohlaysanmi?'], ['Sinemaya gitmek istiyorum.', 'Kinoga bormoqchiman.'], ['birlikte', 'birga'], ['Birlikte gidelim.', 'Birga boraylik.'], ['buluşmak', 'uchrashmoq'], ['Ne zaman buluşalım?', 'Qachon uchrashamiz?'], ['Olur.', 'Bo‘ladi.'], ['Harika!', 'Ajoyib!'], ['Maalesef', 'afsuski'], ['Maalesef, bugün çalışıyorum.', 'Afsuski, bugun ishlayman.']],
      sentences: [['Sinemaya gitmek istiyorum.', ['Sinemaya', 'gitmek', 'istiyorum.'], 'Kinoga bormoqchiman.'], ['Birlikte gidelim.', ['Birlikte', 'gidelim.'], 'Birga boraylik.']],
      dialog: [['A', 'Yarın sinemaya gitmek ister misin?', 'Ertaga kinoga borishni xohlaysanmi?'], ['B', 'Olur! Saat kaçta?', 'Bo‘ladi! Soat nechada?'], ['A', 'Saat yedide.', 'Soat yettida.'], ['B', 'Harika!', 'Ajoyib!']],
      writing: [['Turkcha «Kinoga bormoqchiman» deb yozing', 'Sinemaya gitmek istiyorum'], ['Turkcha «Birga boraylik» deb yozing', 'Birlikte gidelim'], ['Turkcha «birga» deb yozing', 'birlikte']],
    }),
  ],
};
