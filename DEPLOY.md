# Joylashtirish (deploy)

Sellzen bitta Node jarayoni: `npm start` frontend (`dist/`) va API'ni birga xizmat qiladi. Node **22.12+** kerak (`node:sqlite`).

## Railway (yoki shunga o'xshash xizmat)

1. Repo'ni ulang. Build: `npm ci && npm run build`. Start: `npm start`.
2. **Doimiy disk (Volume)** ulang va `DB_PATH=/data/bandly.sqlite` qo'ying. Diskssiz reyting va duellar har deployda o'chadi.
3. O'zgaruvchilar: `TRUST_PROXY=1` (so'rov tezligi cheklovi haqiqiy IP bo'yicha ishlashi uchun), `PORT` (xizmat o'zi beradi).
4. AI uchun (ixtiyoriy): `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL` (`.env.example` ga qarang). Kalitni faqat xizmatning maxfiy o'zgaruvchilariga yozing.
5. Mikrofon (Speaking) faqat **HTTPS** da ishlaydi; xizmat HTTPS beradi.

Docker: `docker build -t sellzen . && docker run -p 3101:3101 -v sellzen-data:/data sellzen` (baza fayli nomi `/data/bandly.sqlite` — moslik uchun shunday qoldi, README "Brend" jadvaliga qarang).

## Muhim cheklovlar

- SQLite bitta nusxada (bitta instance) ishlaydi; bir nechta nusxaga ko'paytirish uchun Postgres'ga o'tish kerak.
- Kirish: Telegram, Google yoki telefon raqam + parol. To'lov: Hamyon (`HAMYON_*`), README «To'lov» bo'limi.
- Batafsil deploy tartibi va tekshiruv: `docs/runbooks/railway-deploys.md`.
- Zaxira: kunlik avtomatik (`server/autoBackup.ts`), tiklash — `docs/runbooks/backup-restore.md`.
