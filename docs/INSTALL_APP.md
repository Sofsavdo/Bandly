# Ilovani telefonga o'rnatish (1-bosqich: PWA)

Foydalanuvchi Sellzen'ni **telefonning bosh ekraniga ikonka** qilib o'rnatadi: brauzer ham, bot ham qidirmaydi, to'liq ekranda ochiladi.
Bu alohida ilova emas, saytning o'zi ("progressiv veb-ilova"); do'kon (Google Play / App Store) kerak emas, **yangilanish avtomatik**.

## Foydalanuvchi qanday o'rnatadi
| Qurilma | Yo'li |
|---|---|
| Android (Chrome) | `sellzen.uz/ilova` → «Ilovani o'rnatish» tugmasi (bir bosish). Brauzer tayyor bo'lmasa — 2 qadamli ko'rsatma |
| iPhone (Safari) | `sellzen.uz/ilova` → 3 qadam: Ulashish → «Bosh ekranga qo'shish» → «Qo'shish» (iPhone'da avtomatik tugma yo'q) |
| Telegram / Instagram ichida | O'rnatib bo'lmaydi → sahifa «Brauzerda ochish» tugmasi va havolani nusxalashni beradi |
| Kompyuter | QR kod: telefon kamerasi bilan skanerlanadi |

## Havolani qayerga yuboramiz
- **Sayt:** menyuda «Ilovani o'rnatish»; bosh sahifada tasma (telefonda, 2-kirishdan, ✕ bosilsa 7 kun jim).
- **Bot:** `/start` xabarida «📲 Ilovani telefonga o'rnatish» tugmasi; `/ilova` buyrug'i; `/help` ro'yxatida.
- **Kanal:** admin botga `/kanalpost` yozadi → bot majburiy obuna kanaliga (`TG_REQUIRED_CHANNEL`) tayyor post yuboradi. Bot kanalda admin va «Xabar yozish» huquqiga ega bo'lishi kerak. Postni kanalda qadab (Pin) qo'ying.
- **Barcha botdagi foydalanuvchilarga:** Admin → Xabar yuborish → «Ilovani o'rnatish» yo'nalishi (kuniga 9:00–22:00, 12 soatda bir marta).
- **Qisqa havola:** `https://sellzen.uz/ilova?src=<joy>` (`src` — qayerdan kelgani: bot, kanal, qr, xabar...).

## Yangilanish
- Sahifa (HTML) **har doim serverdan** olinadi: deploydan keyin foydalanuvchi ilovani keyingi ochganda yangi versiyani oladi. Qayta o'rnatish kerak emas.
- Service worker faqat `/assets/*` (xeshli fayllar) ni keshlaydi. API, audio, media keshlanmaydi.
- Internet yo'q bo'lsa — «Internet aloqasi yo'q» sahifasi (darslar offlayn ishlamaydi).

## Xavfsizlik klapani
Service worker bilan muammo bo'lsa: `https://sellzen.uz/?nosw=1` ni oching — u o'chiriladi va kesh tozalanadi. Qaytarish: `sw.js` ni olib tashlab deploy qiling (eski nusxalar o'zi o'chadi).

## O'lchash (Admin → Analitika, anonim hodisalar)
`install_view_android|ios|desktop|inapp` — sahifa ko'rildi (platforma nisbati shu yerdan); `install_click` — o'rnatish tugmasi; `install_done` — o'rnatildi; `install_banner_click|dismiss`; `install_copy_link`; `app_launch` — o'rnatilgan ilovadan ochildi.

## Ma'lum cheklovlar
- iPhone'da faqat qo'lda o'rnatiladi; o'rnatilgan ilovaning xotirasi Safari'dan alohida — bir marta qayta kirish kerak.
- Telegram ichki brauzeri o'rnatishga ruxsat bermaydi (tashqi brauzer kerak).
- Bildirishnoma (push) hali yo'q: eslatmalar Telegram orqali (2-3-bosqich).
- Android uchun do'konsiz APK (2-bosqich) va do'kondagi ilova (3-bosqich) alohida ishlanadi.
