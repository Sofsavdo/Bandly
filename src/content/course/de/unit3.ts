import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT3: LangModule = {
  id: 'de.u3', titleUz: '3-unit: Oila', descUz: 'Oilangiz haqida gapirish: kim kim, nechta bola, turmush holati. Shu yerda artikl (der/die/das) bilan tanishasiz.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u3l1', titleUz: 'Oila a‘zolari va artikl', canDoUz: 'oila a‘zolarini nemischa atay va har bir otning jinsini (der, die, das) ayta olasiz',
      blocks: [
        { title: 'Nemis tilida har bir ot uchta jinsdan birida', body: ['Har bir ot oldida artikl bor: der (erkak jins), die (ayol jins), das (o‘rta jins). Jins ma’noga ham, ba’zan umuman bog‘liq emas — shuning uchun otni HAR DOIM artikl bilan birga yodlang: «der Bruder», «Bruder» emas.', 'Dasturda artikl rang bilan ajratilgan: der — ko‘k, die — qizil, das — yashil. Ranglar jinsni xotirada qoldirishga yordam beradi.'],
          table: [{ a: 'der Vater', b: 'ota (erkak jins)' }, { a: 'die Mutter', b: 'ona (ayol jins)' }, { a: 'das Kind', b: 'bola (o‘rta jins)' }] },
        { title: 'Aka, uka, opa, singil', body: ['Nemis tilida «aka» ham «uka» ham der Bruder; «opa» ham «singil» ham die Schwester. Yoshini aytish kerak bo‘lsa: «mein älterer Bruder» (katta akam) — buni keyin o‘rganamiz.', 'die Eltern = ota-ona (faqat ko‘plikda ishlatiladi).'] },
      ],
      cards: [['die Familie', 'oila'], ['die Mutter', 'ona'], ['die Eltern', 'ota-ona'], ['der Bruder', 'aka yoki uka'], ['die Schwester', 'opa yoki singil'], ['das Kind', 'bola'], ['der Sohn', 'o‘g‘il'], ['die Tochter', 'qiz (farzand)'], ['der Mann', 'erkak; er'], ['die Frau', 'ayol; xotin']],
      sentences: [['Das ist mein Bruder.', ['Das', 'ist', 'mein', 'Bruder.'], 'Bu mening akam (ukam).'], ['Das ist meine Schwester.', ['Das', 'ist', 'meine', 'Schwester.'], 'Bu mening opam (singlim).'], ['Das ist mein Kind.', ['Das', 'ist', 'mein', 'Kind.'], 'Bu mening bolam.']],
      dialog: [['A', 'Das ist meine Familie.', 'Bu mening oilam.'], ['B', 'Das ist schön!', 'Bu chiroyli!'], ['A', 'Das ist mein Vater. Das ist meine Mutter.', 'Bu mening otam. Bu mening onam.'], ['B', 'Freut mich.', 'Tanishganimdan xursandman.']],
      writing: [['Nemischa «Bu mening akam» deb yozing', 'Das ist mein Bruder'], ['Nemischa «Bu mening singlim» deb yozing', 'Das ist meine Schwester']],
    }),
    mk({
      id: 'de.u3l2', titleUz: 'Menda … bor: ein, eine, einen', canDoUz: 'oilangizda kim borligini va nechta farzandingiz borligini ayta olasiz',
      blocks: [
        { title: '«Menda … bor» = Ich habe …', body: ['Ich habe einen Bruder. Ich habe eine Schwester. Ich habe ein Kind. «ein/eine/einen» = «bir» yoki noaniq artikl.', 'Muhim qoida: «haben» (bor bo‘lmoq) dan keyin faqat der-otlar o‘zgaradi: der Bruder → einen Bruder. die va das-otlar o‘zgarmaydi: eine Schwester, ein Kind. (Bu «Akkusativ» deyiladi; hozircha bu 3 ta shaklni yodlang.)', 'Yo‘q = kein-: Ich habe keine Kinder (menda bola yo‘q).'],
          table: [{ a: 'der Bruder', b: 'Ich habe einen Bruder.' }, { a: 'die Schwester', b: 'Ich habe eine Schwester.' }, { a: 'das Kind', b: 'Ich habe ein Kind.' }, { a: 'die Kinder', b: 'Ich habe keine Kinder.' }] },
      ],
      cards: [['ein', 'bir (o‘rta jins oldida)'], ['eine', 'bir (ayol jins oldida)'], ['einen', 'bir (erkak jins oldida, «haben» dan keyin)'], ['keine', 'yo‘q (…siz)'], ['die Kinder', 'bolalar'], ['Haben Sie Kinder?', 'Farzandingiz bormi? (rasmiy)'], ['Haben Sie Geschwister?', 'Aka-uka, opa-singillaringiz bormi?'], ['Ich habe einen Bruder.', 'Mening akam (ukam) bor.'], ['Ich habe eine Schwester.', 'Mening opam (singlim) bor.'], ['Ich habe zwei Kinder.', 'Mening ikkita farzandim bor.'], ['Ich habe keine Kinder.', 'Mening farzandim yo‘q.']],
      sentences: [['Ich habe einen Bruder.', ['Ich', 'habe', 'einen', 'Bruder.'], 'Mening akam (ukam) bor.'], ['Ich habe eine Schwester.', ['Ich', 'habe', 'eine', 'Schwester.'], 'Mening opam (singlim) bor.'], ['Ich habe keine Kinder.', ['Ich', 'habe', 'keine', 'Kinder.'], 'Mening farzandim yo‘q.']],
      dialog: [['A', 'Haben Sie Kinder?', 'Farzandingiz bormi?'], ['B', 'Ja, ich habe zwei Kinder. Und Sie?', 'Ha, ikkita farzandim bor. O‘zingiz-chi?'], ['A', 'Nein, ich habe keine Kinder.', 'Yo‘q, farzandim yo‘q.'], ['B', 'Haben Sie Geschwister?', 'Aka-uka, opa-singillaringiz bormi?'], ['A', 'Ja, ich habe einen Bruder und eine Schwester.', 'Ha, bitta akam va bitta opam bor.']],
      writing: [['Nemischa «Mening singlim bor» deb yozing', 'Ich habe eine Schwester'], ['Nemischa «Mening farzandim yo‘q» deb yozing', 'Ich habe keine Kinder']],
    }),
    mk({
      id: 'de.u3l3', titleUz: 'Turmush holati va bolalar soni', canDoUz: 'turmush holatingizni ayta va bolalar sonini so‘ray olasiz',
      blocks: [
        { title: 'er, sie, Sie — adashtirmang', body: ['er = u (erkak). sie (kichik harf) = u (ayol) yoki ular. Sie (KATTA harf) = «siz» (rasmiy). Gap boshida farqlash qiyin: «Sie» u yoki siz bo‘lishi mumkin — ma’noga qarab tushuniladi.', 'ist/sind: er ist, sie ist (u …), ich bin (men …), Sie sind (siz …).'],
          table: [{ a: 'Er ist verheiratet.', b: 'U (erkak) uylangan.' }, { a: 'Sie ist ledig.', b: 'U (ayol) turmushga chiqmagan.' }, { a: 'Sind Sie verheiratet?', b: 'Siz turmush qurganmisiz?' }] },
      ],
      cards: [['Er ist verheiratet.', 'U (erkak) turmush qurgan.'], ['Sie ist ledig.', 'U (ayol) turmush qurmagan.'], ['verheiratet', 'turmush qurgan'], ['ledig', 'turmush qurmagan'], ['Ich bin verheiratet.', 'Men turmush qurganman.'], ['Ich bin ledig.', 'Men turmush qurmaganman.'], ['Sind Sie verheiratet?', 'Turmush qurganmisiz? (rasmiy)'], ['Wie viele Kinder haben Sie?', 'Nechta farzandingiz bor?'], ['mein Mann', 'mening erim'], ['meine Frau', 'mening xotinim']],
      sentences: [['Er ist verheiratet.', ['Er', 'ist', 'verheiratet.'], 'U (erkak) turmush qurgan.'], ['Sie ist ledig.', ['Sie', 'ist', 'ledig.'], 'U (ayol) turmush qurmagan.'], ['Ich bin ledig.', ['Ich', 'bin', 'ledig.'], 'Men turmush qurmaganman.']],
      dialog: [['A', 'Sind Sie verheiratet?', 'Turmush qurganmisiz?'], ['B', 'Ja, ich bin verheiratet. Das ist meine Frau.', 'Ha, turmush qurganman. Bu mening xotinim.'], ['A', 'Freut mich. Wie viele Kinder haben Sie?', 'Tanishganimdan xursandman. Nechta farzandingiz bor?'], ['B', 'Ich habe zwei Kinder.', 'Mening ikkita farzandim bor.']],
      writing: [['Nemischa «Men turmush qurmaganman» deb yozing', 'Ich bin ledig'], ['Nemischa «Nechta farzandingiz bor?» deb yozing', 'Wie viele Kinder haben Sie']],
    }),
  ],
};
