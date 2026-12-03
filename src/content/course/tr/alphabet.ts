import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const ALPHABET: LangModule = {
  id: 'tr.alf', titleUz: 'Turk alifbosi va o‘qish', descUz: 'Turk yozuvi lotin yozuvi va o‘zbekchaga juda yaqin: farqli harflarni (c, ç, ş, ı, ö, ü, ğ) 3 darsda o‘rganasiz.',
  lessons: [
    mk({
      id: 'tr.a1', titleUz: 'Salom! Tanish harflar va c, ç, ş', canDoUz: 'salomlasha olasiz va turkcha so‘zni o‘qiy olasiz: c = j, ç = ch, ş = sh', minutes: 8,
      blocks: [{ title: 'Turk yozuvi o‘zbekchaga yaqin', body: ['Turk alifbosida 29 harf bor. Ko‘p harflar o‘zbek lotin yozuvidagidek o‘qiladi: a, b, d, e, f, h, i, k, l, m, n, o, p, r, s, t, u, v, y, z.', 'Eng muhim farq — uchta harf. Ularni hozir yodlang:'], table: [{ a: 'c → j', b: 'cami = jami (masjid)' }, { a: 'ç → ch', b: 'çay = chay (choy)' }, { a: 'ş → sh', b: 'şeker = sheker (shakar)' }] }, { title: 'Salomlashish', body: ['Merhaba — salom (hamma joyda). Selam — salom (do‘stlar orasida).', 'Evet — ha. Tamam — mayli, xo‘p. Turkchada ham so‘zlar yozilganidek o‘qiladi: harflarni bilsangiz, har qanday so‘zni o‘qiy olasiz.'] }, { title: 'Bilasizmi?', body: ['Turkiya 1928-yilda arab yozuvidan lotin yozuviga o‘tgan, O‘zbekiston esa 1993-yildan lotin yozuviga o‘tdi. Shuning uchun ikki yozuv bir-biriga juda o‘xshaydi — siz turkcha matnni birinchi kundanoq o‘qiy olasiz.'] }],
      cards: [['Merhaba', 'salom'], ['Selam', 'salom (norasmiy)'], ['Evet', 'ha'], ['Tamam', 'mayli, xo‘p'], ['anne', 'ona'], ['baba', 'ota'], ['ev', 'uy'], ['su', 'suv'], ['çay', 'choy', 'ç = ch'], ['şeker', 'shakar', 'ş = sh'], ['cami', 'masjid', 'c = j'], ['kitap', 'kitob']],
      sentences: [['Merhaba anne!', ['Merhaba', 'anne!'], 'Salom, ona!'], ['Evet, tamam.', ['Evet,', 'tamam.'], 'Ha, mayli.']],
      dialog: [['A', 'Merhaba!', 'Salom!'], ['B', 'Selam!', 'Salom!'], ['A', 'Çay?', 'Choymi?'], ['B', 'Evet, tamam.', 'Ha, mayli.']],
      writing: [['Turkcha «Salom, ona» deb yozing', 'Merhaba anne'], ['Turkcha «Ha, mayli» deb yozing', 'Evet, tamam'], ['Turkcha «choy» deb yozing', 'çay'], ['Turkcha «uy» deb yozing', 'ev']],
    }),
    mk({
      id: 'tr.a2', titleUz: 'ı, ö, ü va ğ', canDoUz: 'o‘zbekchada yo‘q harflarni (ı, ö, ü, ğ) to‘g‘ri o‘qiy olasiz; «rahmat» va «yo‘q» deya olasiz', minutes: 9,
      blocks: [{ title: 'To‘rtta yangi harf', body: ['ı (nuqtasiz i) — «qiz», «tish» so‘zlaridagi qisqa yo‘g‘on «i»: kız (qiz). i (nuqtali) — «bir» so‘zidagidek ingichka: bir. Katta harfda ham farq bor: I — ı, İ — i.', 'ö — lablarni «o» ga yumaloq qilib «e» deyiladi (göz — ko‘z). ü — lablarni «u» ga yumaloq qilib «i» deyiladi (süt — sut). O‘zbek shevalarida bu tovushlar bor.', 'ğ (yumshoq g) — o‘qilmaydi, oldingi unlini cho‘zadi: dağ = daa (tog‘). e/i dan keyin ba’zan «y» eshitiladi.'], table: [{ a: 'ı', b: 'kız = qiz' }, { a: 'ö', b: 'göz = ko‘z' }, { a: 'ü', b: 'süt = sut' }, { a: 'ğ', b: 'dağ = daa (tog‘)' }] }, { title: 'Rahmat va iltimos', body: ['Teşekkürler — rahmat. Sağ ol — rahmat (norasmiy). Lütfen — iltimos. Hayır — yo‘q.', 'Bir çay lütfen — bitta choy, iltimos.'] }],
      cards: [['Hayır', 'yo‘q'], ['kız', 'qiz', 'ı — nuqtasiz i'], ['göz', 'ko‘z', 'ö'], ['gül', 'gul', 'ü'], ['süt', 'sut'], ['dağ', 'tog‘', 'ğ o‘qilmaydi: daa'], ['göl', 'ko‘l'], ['bir', 'bir'], ['iki', 'ikki'], ['üç', 'uch'], ['Lütfen', 'iltimos'], ['Teşekkürler', 'rahmat'], ['Sağ ol', 'rahmat (norasmiy)']],
      sentences: [['Bir çay lütfen.', ['Bir', 'çay', 'lütfen.'], 'Bitta choy, iltimos.'], ['Hayır, teşekkürler.', ['Hayır,', 'teşekkürler.'], 'Yo‘q, rahmat.']],
      dialog: [['A', 'Çay?', 'Choymi?'], ['B', 'Hayır, teşekkürler. Süt lütfen.', 'Yo‘q, rahmat. Sut, iltimos.'], ['A', 'Tamam. Bir süt.', 'Mayli. Bitta sut.'], ['B', 'Sağ ol!', 'Rahmat!']],
      writing: [['Turkcha «Bitta choy, iltimos» deb yozing', 'Bir çay lütfen'], ['Turkcha «Yo‘q, rahmat» deb yozing', 'Hayır, teşekkürler'], ['Turkcha «sut» deb yozing', 'süt'], ['Turkcha «uch» deb yozing', 'üç']],
    }),
    mk({
      id: 'tr.a3', titleUz: 'Unli uyg‘unligi va kunlik salomlar', canDoUz: 'kun vaqtiga qarab salomlasha, hol so‘ray va xayrlasha olasiz', minutes: 9,
      blocks: [{ title: 'Unli uyg‘unligi (o‘zbekchada ham bor edi)', body: ['Turk unlilari ikki guruh: yo‘g‘on — a, ı, o, u; ingichka — e, i, ö, ü. Qo‘shimchalar so‘zning oxirgi unlisiga moslashadi: ev → evler (uylar), kitap → kitaplar (kitoblar).', 'Shuning uchun bitta qo‘shimchaning 2 yoki 4 shakli bo‘ladi: -lar/-ler, -da/-de, -ım/-im/-um/-üm. Buni darslarda asta-sekin ko‘rasiz.'], table: [{ a: 'a, ı, o, u + -lar', b: 'kitaplar' }, { a: 'e, i, ö, ü + -ler', b: 'evler' }] }, { title: 'Kun davomida salomlashish', body: ['Günaydın — xayrli tong. İyi günler — xayrli kun. İyi akşamlar — xayrli kech. İyi geceler — xayrli tun.', 'Nasılsınız? — qalaysiz? (siz), Nasılsın? — qalaysan? (sen). Javob: İyiyim, teşekkür ederim — yaxshiman, rahmat.', 'Xayrlashish: ketayotgan odam «Hoşça kal», qolayotgan odam «Güle güle» deydi.'] }],
      cards: [['Günaydın', 'xayrli tong'], ['İyi günler', 'xayrli kun'], ['İyi akşamlar', 'xayrli kech'], ['İyi geceler', 'xayrli tun'], ['Nasılsınız?', 'Qalaysiz?'], ['Nasılsın?', 'Qalaysan?'], ['İyiyim.', 'Yaxshiman.'], ['Teşekkür ederim.', 'Rahmat (rasmiy).'], ['Hoşça kal', 'xayr (ketayotgan aytadi)'], ['Güle güle', 'xayr, oq yo‘l (qolayotgan aytadi)'], ['siz', 'siz'], ['sen', 'sen']],
      sentences: [['Günaydın, nasılsınız?', ['Günaydın,', 'nasılsınız?'], 'Xayrli tong, qalaysiz?'], ['İyiyim, teşekkür ederim.', ['İyiyim,', 'teşekkür', 'ederim.'], 'Yaxshiman, rahmat.']],
      dialog: [['A', 'Günaydın!', 'Xayrli tong!'], ['B', 'Günaydın! Nasılsınız?', 'Xayrli tong! Qalaysiz?'], ['A', 'İyiyim, teşekkür ederim. Siz?', 'Yaxshiman, rahmat. Siz-chi?'], ['B', 'İyiyim. Hoşça kal!', 'Yaxshiman. Xayr!'], ['A', 'Güle güle!', 'Oq yo‘l!']],
      writing: [['Turkcha «Xayrli tong, qalaysiz» deb yozing', 'Günaydın, nasılsınız'], ['Turkcha «Yaxshiman, rahmat» deb yozing', 'İyiyim, teşekkür ederim'], ['Turkcha «xayrli tong» deb yozing', 'Günaydın']],
    }),
  ],
};
