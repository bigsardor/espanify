# Espanify eslatma boti
Har kuni tanlangan vaqtda Telegram'da darsni eslatadi. Progressni ko'rmaydi: eslatma uchun faqat chat raqami va vaqt saqlanadi, /stop ikkalasini ham o'chiradi.

Tariflar: saytdagi tugma `?start=plus_<hisob kodi>` bilan ochiladi. So'rov (ism, chat raqami, hisob kodi) va chek sayt egasiga boradi, u «yoqish»ni bosadi, ilova `/plan?u=` orqali biladi. Egasi bir marta `?start=admin` havolasini ochadi, keyin `/tolov` (to'lov matni; undagi har bir 16 xonali karta raqamiga nusxalash tugmasi o'zi qo'shiladi, kartalar alohida qatorga ajraladi, ism qalin chiqadi) va `/tariflar` buyruqlari ishlaydi.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bigsardor/espanify/tree/main/bot)

1. Telegram'da @BotFather ga `/newbot` yozing va tokenni oling.
2. Yuqoridagi tugmani bosing, tokenni `BOT_TOKEN` maydoniga kiriting. Tokenni boshqa joyga yozmang.
3. O'rnatilgach, Worker manzilini (`…workers.dev`) brauzerda bir marta oching: «Tayyor» chiqsa, bot ishlaydi.

Sig'imi: 5 daqiqada 40 ta xabar (bepul tarif: bir ishga tushishda 50 tashqi so'rov). Bitta soatni ko'p odam tanlasa, eslatma bir necha daqiqa kechikadi. Test: `node test.mjs`

Menyu: hammaga `/tolov` (tariflar va to'lash yo'li), `/sayt`, `/vaqt`, `/stop`; egasiga `/tolov` (to'lov matni), `/tariflar`, `/narx`. Menyu bosh sahifa (`/`) ochilganda yangilanadi.

AI-suhbat va AI-repetitor (`ai.js`, manzil `/ai`): Cloudflare'da Settings, Variables and Secrets bo'limiga `ANTHROPIC_API_KEY` (Secret) qo'shilsa, o'zi yoqiladi, olib tashlansa o'chadi. Ilova kirgan odamning Firebase tokenini yuboradi, tarif D1 dan tekshiriladi. Model va kunlik chegaralar `ai.js` boshida (`KIND`, `QUOTA`). Hamma o'quvchi uchun kunlik xarajat chegarasi $3, `AI_DAILY_USD` o'zgaruvchisi bilan o'zgaradi. Suhbat matni saqlanmaydi, faqat kunlik son va umumiy xarajat. Test: `npm install`, keyin `npm test`.

Saytdagi boshqaruv paneli (`panel.js`, manzil `/admin`): faqat sayt egasining Firebase tokeni bilan ochiladi (`ai.js` dagi `OWNER_UID`). Tarif so'rovlarini ko'rsatadi, yoqadi yoki rad etadi, tarif beradi va to'xtatadi. Test: `node test-panel.mjs`.
