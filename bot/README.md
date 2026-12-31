# Espanify eslatma boti
Har kuni tanlangan vaqtda Telegram'da darsni eslatadi. Progressni ko'rmaydi: eslatma uchun faqat chat raqami va vaqt saqlanadi, /stop ikkalasini ham o'chiradi.

Tariflar: saytdagi tugma `?start=plus_<hisob kodi>` bilan ochiladi. So'rov (ism, chat raqami, hisob kodi) va chek sayt egasiga boradi, u «yoqish»ni bosadi, ilova `/plan?u=` orqali biladi. Egasi bir marta `?start=admin` havolasini ochadi, keyin `/tolov` (to'lov matni) va `/tariflar` buyruqlari ishlaydi.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bigsardor/espanify/tree/main/bot)

1. Telegram'da @BotFather ga `/newbot` yozing va tokenni oling.
2. Yuqoridagi tugmani bosing, tokenni `BOT_TOKEN` maydoniga kiriting. Tokenni boshqa joyga yozmang.
3. O'rnatilgach, Worker manzilini (`…workers.dev`) brauzerda bir marta oching: «Tayyor» chiqsa, bot ishlaydi.

Sig'imi: 5 daqiqada 40 ta xabar (bepul tarif: bir ishga tushishda 50 tashqi so'rov). Bitta soatni ko'p odam tanlasa, eslatma bir necha daqiqa kechikadi. Test: `node test.mjs`
