# Hamkorlik: tasdiqsiz boshlash (2026-11-28)

Egasining qarori: **hamma bloger yoki elchi bo'lishi va do'stini taklif qilishi mumkin — ariza va admin roli kerak emas.** Tekshiruv keyin, daromadni tasdiqlash paytida.

## Qanday ishlaydi
- Hamkorlik sahifasi (`#/partners`): kirgan foydalanuvchi «Bloger bo'lish» yoki «Elchi bo'lish» ni bossa, `POST /api/partners/join` rolni (`creator`) va shaxsiy havolani darhol beradi va hamkor kabinetiga (`#/creator`) olib boradi. Mehmon avval kirish sahifasiga boradi; kirgach tanlangan yo'l o'zi bajariladi.
- Ixtiyoriy maydonlar: sahifa havolasi, aloqa, obunachilar soni (admin daromadni tekshirishda ishlatadi). Auto-yozuv admin «Arizalar» ro'yxatida `approved` / «avto» bo'lib ko'rinadi.
- Elchi havolasi (`#/partners?elchi=<kod>`) bilan kelgan bloger rol berilishidan **oldin** elchiga bog'lanadi (o'zi, avvaldan hamkor yoki aniq «1 000 dan kam» deb yozganlar bog'lanmaydi).
- Do'stni taklif qilish: sahifada va profilda (`InviteCard`) — hamma uchun.
- Faqat **o'qituvchi** ariza qoldiradi (o'qituvchi roli guruh vositalarini ochadi).
- Boshqa roli bor hisob (o'qituvchi, metodist, operator) bloger bo'la olmaydi — boshqa hisob ochadi. Admin roli o'zgarmaydi.
- Himoya: bir manzildan soatiga 20 tagacha yangi hamkor; o'zini o'zi taklif qilish, bir qurilma gumoni va boshqa belgilar avvalgidek ishlaydi.

## Admin tekshiruvi (daromadni tasdiqlashda)
Video navbati (Admin → Hamkorlar → Video to'lovlari):
1. **Yangi video:** tasdiqlash / **o'zgartirish so'rash** / rad etish (izoh bilan).
2. **Hisob qilingan (kutilayotgan) summa:** tasdiqlash / **o'zgartirish so'rash** (hisob bekor qilinadi, video blogerga tuzatish uchun qaytadi; tuzatilib qayta tasdiqlangach hisob qayta qilinadi) / rad etish.
3. Tasdiqlangan hisob 14 kun ichida to'lanadi.
Istalgan hamkorni Admin → Hamkorlar'da to'xtatish mumkin (status `paused`/`rejected`): daromadi yozilmaydi va qayta qo'shila olmaydi.

## Nega «boshqa joyga olib chiqardi»
Ilova hash-yo'naltirish ishlatadi: `href="#partner-form"` kabi sahifa ichidagi havola marshrutni almashtirib, noma'lum manzil sifatida bosh sahifaga (mehmon uchun — kirish sahifasiga) olib chiqardi. Endi bunday havola yo'q; testda (e2e J, L, N) tekshiriladi.
