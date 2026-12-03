import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT3: LangModule = {
  id: 'tr.u3', titleUz: '3-unit: Oila', descUz: 'Oila a’zolari, «mening/sening/uning» (egalik) va «bor/yo‘q» (var/yok).',
  lessons: [
    mk({
      id: 'tr.u3l1', titleUz: 'Oila a’zolari', canDoUz: 'oila a’zolarini nomlay olasiz va oilangizni tanishtira olasiz', minutes: 9,
      blocks: [{ title: 'Aile — oila', body: ['kardeş — aka-uka yoki opa-singil (yoshidan qat’i nazar); abla — opa; abi (ağabey) — aka; eş — turmush o‘rtog‘i; çocuk — bola.', 'Egalik: oğlum — o‘g‘lim, kızım — qizim, ailem — oilam (-m — «mening»).', 'büyük — katta, küçük — kichik: küçük kardeşim — ukam (singlim). çok güzel — juda chiroyli.'] }, { title: 'Bilasizmi?', body: ['Turkiyada yoshi kattaroq ayolni «abla» (opa), erkakni «abi» (aka) deb chaqirish odat — hatto begona odamga ham. Bu hurmat belgisi.'] }],
      cards: [['aile', 'oila'], ['kardeş', 'aka-uka, opa-singil'], ['abla', 'opa'], ['abi', 'aka'], ['eş', 'turmush o‘rtog‘i'], ['çocuk', 'bola'], ['oğlum', 'o‘g‘lim'], ['kızım', 'qizim'], ['büyük', 'katta'], ['küçük', 'kichik'], ['çok', 'juda; ko‘p'], ['güzel', 'chiroyli, yaxshi'], ['Bu benim ailem.', 'Bu mening oilam.']],
      sentences: [['Bu benim ailem.', ['Bu', 'benim', 'ailem.'], 'Bu mening oilam.'], ['Bu benim küçük kardeşim.', ['Bu', 'benim', 'küçük', 'kardeşim.'], 'Bu mening ukam.']],
      dialog: [['A', 'Bu benim ailem.', 'Bu mening oilam.'], ['B', 'Bu kim?', 'Bu kim?'], ['A', 'Bu benim eşim. Bu benim oğlum.', 'Bu mening turmush o‘rtog‘im. Bu mening o‘g‘lim.'], ['B', 'Çok güzel!', 'Juda chiroyli!']],
      writing: [['Turkcha «Bu mening oilam» deb yozing', 'Bu benim ailem'], ['Turkcha «Bu mening ukam» deb yozing', 'Bu benim küçük kardeşim'], ['Turkcha «oila» deb yozing', 'aile']],
    }),
    mk({
      id: 'tr.u3l2', titleUz: 'Mening, sening, uning', canDoUz: '«mening, sening, uning, bizning» deb egalikni ayta olasiz', minutes: 9,
      blocks: [{ title: 'Egalik qo‘shimchalari', body: ['benim … -(ı)m: benim annem (onam); senin … -(ı)n: senin annen (onang); onun … -(s)ı: onun adı (uning ismi); bizim … -(ı)mız: bizim evimiz (uyimiz).', 'Unlidan keyin: anne → annem, annen, annesi. Undoshdan keyin: ad → adım, adın, adı.', 'Senin adın ne? — Sening isming nima? Onun adı ne? — Uning ismi nima?'] }],
      cards: [['senin', 'sening'], ['onun', 'uning'], ['bizim', 'bizning'], ['annem', 'onam'], ['babam', 'otam'], ['kardeşin', 'sening aka-ukang'], ['adı', 'uning ismi'], ['Senin adın ne?', 'Sening isming nima?'], ['Onun adı ne?', 'Uning ismi nima?'], ['Onun adı Ayşe.', 'Uning ismi Ayshe.'], ['bizim evimiz', 'bizning uyimiz']],
      sentences: [['Onun adı Ayşe.', ['Onun', 'adı', 'Ayşe.'], 'Uning ismi Ayshe.'], ['Senin adın ne?', ['Senin', 'adın', 'ne?'], 'Sening isming nima?']],
      dialog: [['A', 'Senin adın ne?', 'Sening isming nima?'], ['B', 'Adım Ali.', 'Ismim Ali.'], ['A', 'Onun adı ne?', 'Uning ismi nima?'], ['B', 'Onun adı Ayşe. O benim kardeşim.', 'Uning ismi Ayshe. U mening singlim.']],
      writing: [['Turkcha «Uning ismi Ayshe» deb yozing', 'Onun adı Ayşe'], ['Turkcha «Sening isming nima» deb yozing', 'Senin adın ne'], ['Turkcha «otam» deb yozing', 'babam'], ['Turkcha «onam» deb yozing', 'annem']],
    }),
    mk({
      id: 'tr.u3l3', titleUz: 'Bor va yo‘q: var, yok', canDoUz: 'nimangiz bor yoki yo‘qligini ayta olasiz va «…bormi?» deb so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'var / yok, mı?', body: ['var — bor, yok — yo‘q: İki kardeşim var — Ikki aka-ukam bor. Çocuğum yok — Bolam yo‘q.', 'Savol yuklamasi mı/mi/mu/mü alohida yoziladi (unli uyg‘unligi bilan): var mı? — bormi? Kardeşin var mı? — Aka-ukang bormi?', 'Diqqat: k unlidan oldin ğ ga aylanadi: çocuk → çocuğum (bolam).'] }],
      cards: [['var', 'bor'], ['yok', 'yo‘q'], ['mı', '-mi (savol)'], ['Kardeşin var mı?', 'Aka-ukang bormi?'], ['Evet, var.', 'Ha, bor.'], ['Hayır, yok.', 'Yo‘q.'], ['İki kardeşim var.', 'Ikki aka-ukam bor.'], ['Çocuğum yok.', 'Bolam yo‘q.'], ['araba', 'mashina'], ['Arabanız var mı?', 'Mashinangiz bormi?']],
      sentences: [['İki kardeşim var.', ['İki', 'kardeşim', 'var.'], 'Ikki aka-ukam bor.'], ['Çocuğum yok.', ['Çocuğum', 'yok.'], 'Bolam yo‘q.']],
      dialog: [['A', 'Kardeşin var mı?', 'Aka-ukang bormi?'], ['B', 'Evet, iki kardeşim var. Senin?', 'Ha, ikki aka-ukam bor. Seniki-chi?'], ['A', 'Bir abim var. Çocuğun var mı?', 'Bitta akam bor. Bolang bormi?'], ['B', 'Hayır, yok.', 'Yo‘q.']],
      writing: [['Turkcha «Ikki aka-ukam bor» deb yozing', 'İki kardeşim var'], ['Turkcha «Bolam yo‘q» deb yozing', 'Çocuğum yok'], ['Turkcha «bor» deb yozing', 'var']],
    }),
  ],
};
