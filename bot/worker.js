/* Espanify eslatma boti: Cloudflare Worker + D1 + Cron (README.md).
   Yagona sir: BOT_TOKEN (kodga yozilmaydi). Bog'lanish: DB (D1).
   Worker manzili brauzerda bir marta ochilsa, jadval va Telegram webhook o'zi sozlanadi. */
const APP_URL = 'https://bigsardor.github.io/espanify/', TZ = 5 * 3600e3, DAY = 864e5; // Toshkent, yozgi vaqt yo'q
const TIMES = ['07:00', '08:00', '12:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
const REG_END = '2027-03-24', EXAM = '10–30-aprel'; // hablify-dev/exam/engine.js dagi XM bilan bir xil bo'lsin
const BATCH = 40; // bepul tarifda bitta ishga tushishda 50 tagacha tashqi so'rov

const cleanTime = s => { const m = /^([01]?\d|2[0-3]):?([0-5]\d)$/.exec(String(s || '').trim()); return m ? m[1].padStart(2, '0') + ':' + m[2] : ''; };
export function nextAt(at, now) {
  const [h, m] = at.split(':').map(Number), day = Math.floor((now + TZ) / DAY) * DAY - TZ;
  const t = day + (h * 60 + m) * 6e4; return t > now ? t : t + DAY;
}
/* kun so'zi: [ispancha, o'zbekcha, misol, tarjimasi]. Sayt lug'atidan (hablify/words/a2.js, b1.js) olingan */
const WORDS = [
  ["madrugar", "erta turmoq", "Mañana tengo que madrugar.", "Ertaga erta turishim kerak."],
  ["encontrar", "topmoq", "No encuentra nada mejor que hacer.", "U qiladigan yaxshiroq ish topa olmayapti."],
  ["permitir", "ruxsat bermoq", "No se permite comer ni beber.", "Ovqat yeyish ham, ichimlik ichish ham mumkin emas."],
  ["comenzar", "boshlamoq", "Ya casi es hora de comenzar.", "Boshlash vaqti bo'lay deb qoldi."],
  ["genial", "zo'r, ajoyib", "¡Qué idea tan genial!", "Qanday zo'r fikr!"],
  ["explicar", "tushuntirmoq", "Explique cómo ir ahí, por favor.", "U yerga qanday borishni tushuntiring, iltimos."],
  ["recoger", "yig'ishtirmoq; olib ketmoq", "Recoge tus juguetes, por favor.", "O'yinchoqlaringni yig'ishtir, iltimos."],
  ["acompañar", "hamroh bo'lmoq", "A él siempre lo acompañaba alguien.", "Uning yonida doim kimdir yurardi."],
  ["esconder", "yashirmoq", "Él se escondió detrás del árbol.", "U daraxt orqasiga yashirindi."],
  ["molestar", "bezovta qilmoq", "Intento no molestar a nadie.", "Hech kimni bezovta qilmaslikka harakat qilaman."],
  ["cumplir", "bajarmoq; yoshga to'lmoq", "Este plan es imposible de cumplir.", "Bu rejani bajarish mumkin emas."],
  ["apagar", "o'chirmoq", "Apaga el radio, por favor.", "Radioni o'chir, iltimos."],
  ["encender", "yoqmoq (chiroq, olov)", "Enciende la luz, por favor.", "Chiroqni yoq, iltimos."],
  ["cómodo", "qulay", "Este sofá es muy cómodo.", "Bu divan juda qulay."],
  ["abrazar", "quchoqlamoq", "Abracé a mi madre en el aeropuerto.", "Aeroportda onamni quchoqladim."],
  ["curioso", "qiziquvchan; qiziq", "Soy tan curioso como tú.", "Men ham senchalik qiziquvchanman."],
  ["sincero", "samimiy", "Para ser sincero, no me gusta.", "Ochig'ini aytsam, menga yoqmaydi."],
  ["perdido", "yo'qolgan", "Estamos perdidos.", "Biz adashib qoldik."],
  ["traducir", "tarjima qilmoq", "¿Podrías traducir este documento al francés?", "Bu hujjatni fransuz tiliga tarjima qilib bera olasanmi?"],
  ["prohibido", "taqiqlangan", "Aquí está prohibido malgastar el agua.", "Bu yerda suvni isrof qilish taqiqlanadi."],
  ["mezclar", "aralashtirmoq", "No puedes mezclar agua y aceite.", "Suv bilan yog'ni aralashtirib bo'lmaydi."],
  ["generoso", "saxiy", "Creo que soy bastante generoso.", "Menimcha, men ancha saxiyman."],
  ["callado", "kamgap, jim", "He estado callado durante mucho tiempo.", "Men uzoq vaqt jim yurdim."],
  ["corregir", "xatoni tuzatmoq", "Gracias por corregir mi texto.", "Matnimni tuzatganing uchun rahmat."],
  ["educado", "tarbiyali", "Deberías intentar ser más educado.", "Odobliroq bo'lishga harakat qilishing kerak."],
  ["gratuito", "bepul", "Este es un periódico gratuito.", "Bu bepul gazeta."],
  ["salado", "sho'r, tuzli", "La sopa está muy salada.", "Sho'rva juda sho'r."],
  ["ruidoso", "shovqinli", "No seas tan ruidoso, por favor.", "Iltimos, bunchalik shovqin qilma."],
  ["soleado", "quyoshli", "Parece que va a estar soleado.", "Havo quyoshli bo'ladiganga o'xshaydi."],
  ["planchar", "dazmollamoq", "Su trabajo es planchar ropa.", "Uning ishi kiyim dazmollash."],
  ["reciclar", "qayta ishlamoq", "En casa reciclamos el papel y el vidrio.", "Uyda qog'oz va shishani qayta ishlashga topshiramiz."],
  ["merendar", "tushdan keyin yengil ovqatlanmoq", "Los niños están merendando en el patio.", "Bolalar hovlida tamaddi qilishyapti."],
  ["probarse", "kiyib ko'rmoq", "¿Quieres probarte estos pantalones?", "Bu shimni kiyib ko'rishni xohlaysanmi?"],
  ["confiar", "ishonmoq", "No se puede confiar en nadie.", "Hech kimga ishonib bo'lmaydi."],
  ["alcanzar", "yetib olmoq, erishmoq", "Corrió, pero no alcanzó el autobús.", "U yugurdi, lekin avtobusga yetib ololmadi."],
  ["resolver", "hal qilmoq", "Al final, ella resolvió el problema.", "Oxiri u muammoni hal qildi."],
  ["agradecer", "minnatdor bo'lmoq", "Agradezco tu punto de vista.", "Nuqtai nazaring uchun minnatdorman."],
  ["aumentar", "oshmoq, oshirmoq", "El precio de todo aumentó.", "Hamma narsaning narxi oshdi."],
  ["reducir", "kamaytirmoq", "Reduce la velocidad.", "Tezlikni kamaytir."],
  ["rodear", "o'rab olmoq", "Una valla rodea la casa.", "Uy panjara bilan o'ralgan."],
  ["profundo", "chuqur", "El río es profundo aquí.", "Daryo bu yerda chuqur."],
  ["repartir", "bo'lib bermoq, tarqatmoq", "Los voluntarios reparten comida.", "Ko'ngillilar oziq-ovqat tarqatishyapti."],
  ["razonable", "aqlga sig'adigan", "El precio es razonable.", "Narxi ma'qul."],
  ["distraer", "chalg'itmoq", "No distraigas al conductor.", "Haydovchini chalg'itma."],
  ["maduro", "pishgan", "Este limón no está maduro.", "Bu limon pishmagan."],
  ["soplar", "puflamoq; esmoq", "El viento sopla del este.", "Shamol sharqdan esyapti."],
  ["inesperado", "kutilmagan", "Tuvimos una visita inesperada.", "Bizga kutilmagan mehmon keldi."],
  ["enfriar", "sovutmoq", "La comida todavía se tiene que enfriar.", "Ovqat hali sovishi kerak."],
  ["vaciar", "bo'shatmoq", "Vacía el agua del balde.", "Chelakdagi suvni to'kib tashla."],
  ["suavemente", "yumshoq, ohista", "Cierra la puerta suavemente.", "Eshikni ohista yop."],
  ["potable", "ichishga yaroqli", "El agua del grifo es potable.", "Jo'mrak suvini ichsa bo'ladi."],
  ["desordenado", "tartibsiz", "Tu cuarto está desordenado.", "Xonang tartibsiz."],
  ["puntualmente", "o'z vaqtida", "Paga el alquiler puntualmente.", "U ijara haqini o'z vaqtida to'laydi."],
  ["derretirse", "erimoq", "El helado se está derritiendo.", "Muzqaymoq eriyapti."],
  ["recuperarse", "sog'ayib ketmoq, tiklanmoq", "Se recuperó pronto de la operación.", "U operatsiyadan keyin tez tuzaldi."],
  ["atreverse", "jur'at etmoq", "No me atrevo a saltar desde aquí.", "Bu yerdan sakrashga jur'at qila olmayman."],
  ["expresarse", "fikrini ifodalamoq", "Se expresa muy bien en español.", "U o'z fikrini ispancha juda yaxshi ifodalaydi."],
  ["contestar", "javob bermoq", "Contesta a mi pregunta con cuidado.", "Savolimga o'ylab javob ber."],
  ["discutir", "bahslashmoq", "A menudo discuto con mi mujer.", "Xotinim bilan tez-tez tortishamiz."],
  ["soportar", "chidamoq", "No puedo soportar a aquel hombre.", "O'sha odamga chiday olmayman."],
  ["echar", "tashlamoq; quymoq", "Echa un poco de sal en la sopa.", "Sho'rvaga biroz tuz sol."],
  ["sensible", "ta'sirchan, sezgir", "Es muy sensible y llora con las películas.", "U juda ta'sirchan, film ko'rib yig'laydi."],
  ["embarazada", "homilador", "Está embarazada de cinco meses.", "U besh oylik homilador."]
];
const dayNo = now => Math.floor((now + TZ) / DAY);
/* kunlar bo'yicha navbat: bir kuni Abdullajon, ertasiga Lola yozadi */
export const hero = now => dayNo(now) % 2 ? { n: 'Lola', img: APP_URL + 'hz/lola.png' } : { n: 'Abdullajon', img: APP_URL + 'hz/abdullajon.png' };
export const dayWord = now => WORDS[dayNo(now) % WORDS.length];
export function dailyText(now) {
  const left = Math.round((Date.parse(REG_END) - Date.parse(new Date(now + TZ).toISOString().slice(0, 10))) / DAY);
  const note = left === 0 ? '\n\nBugun Multilevel uchun ro\'yxatdan o\'tishning oxirgi kuni: my.gov.uz' : [30, 14, 7, 3, 1].includes(left) ? '\n\nMultilevel ro\'yxati yopilishiga ' + left + ' kun qoldi. Imtihon: ' + EXAM + '. Ariza: my.gov.uz' : '';
  const [w, uz, es, tr] = dayWord(now);
  return hero(now).n + ': bugungi so\'z «' + w + '», ya\'ni ' + uz + '.\n\n' + es + '\n' + tr + '\n\nDarsingiz ham tayyor, qayerda to\'xtagan bo\'lsangiz, o\'sha yerdan davom etadi.' + note;
}
const openKb = { inline_keyboard: [[{ text: 'Darsni ochish', url: APP_URL }]] };
const timeKb = { inline_keyboard: [0, 4].map(i => TIMES.slice(i, i + 4).map(t => ({ text: t, callback_data: 't:' + t }))) };
async function tg(env, method, body) {
  const r = await fetch('https://api.telegram.org/bot' + env.BOT_TOKEN + '/' + method, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  return r.status;
}
/* webhook siri tokendan hosil qilinadi: alohida sir saqlash shart emas */
export async function hookSecret(env) {
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('espanify-hook:' + env.BOT_TOKEN));
  return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const say = (env, chat_id, text, reply_markup) => tg(env, 'sendMessage', { chat_id, text, reply_markup });
const pic = (env, chat_id, photo, caption, reply_markup) => tg(env, 'sendPhoto', { chat_id, photo, caption, reply_markup });

/* faqat chat raqami va tanlangan vaqt saqlanadi: ism, telefon yoki progress yo'q */
const SCHEMA = ['CREATE TABLE IF NOT EXISTS subs (chat INTEGER PRIMARY KEY, at TEXT NOT NULL, next_at INTEGER NOT NULL)', 'CREATE INDEX IF NOT EXISTS subs_next ON subs (next_at)'];
async function setup(env, origin) {
  if (!env.BOT_TOKEN) return 'BOT_TOKEN kiritilmagan. Cloudflare\'da: Settings, Variables and Secrets.';
  for (const q of SCHEMA) await env.DB.prepare(q).run();
  const call = async (m, b) => (await (await fetch('https://api.telegram.org/bot' + env.BOT_TOKEN + '/' + m, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b || {}) })).json());
  const me = await call('getMe'); if (!me.ok) return 'Telegram tokenni qabul qilmadi. BotFather bergan tokenni qayta kiriting.';
  const url = origin + '/hook', info = await call('getWebhookInfo');
  if (!info.ok || info.result.url !== url) {
    const w = await call('setWebhook', { url, secret_token: await hookSecret(env), allowed_updates: ['message', 'callback_query'] });
    if (!w.ok) return 'Webhook ulanmadi: ' + String(w.description || '').slice(0, 200);
    await call('setMyCommands', { commands: [{ command: 'vaqt', description: 'Eslatma vaqtini tanlash' }, { command: 'stop', description: 'Eslatmani to\'xtatish' }] });
  }
  return 'Tayyor. Bot ishlayapti: https://t.me/' + me.result.username;
}

async function setTime(env, chat, at, now) {
  await env.DB.prepare('INSERT INTO subs (chat, at, next_at) VALUES (?1, ?2, ?3) ON CONFLICT (chat) DO UPDATE SET at = ?2, next_at = ?3').bind(chat, at, nextAt(at, now)).run();
  await say(env, chat, 'Tayyor: har kuni soat ' + at + ' da eslatamiz (Toshkent vaqti).\n\nVaqtni almashtirish: /vaqt\nTo\'xtatish: /stop', openKb);
}
async function update(env, u, now) {
  if (u.callback_query) {
    const q = u.callback_query, at = cleanTime(String(q.data || '').replace(/^t:/, '')), chat = q.message && q.message.chat;
    await tg(env, 'answerCallbackQuery', { callback_query_id: q.id });
    if (at && chat && chat.type === 'private') await setTime(env, chat.id, at, now);
    return;
  }
  const m = u.message; if (!m || !m.chat || m.chat.type !== 'private') return;
  const text = String(m.text || '').trim(), [cmd, arg] = text.split(/\s+/);
  if (cmd === '/stop') {
    await env.DB.prepare('DELETE FROM subs WHERE chat = ?1').bind(m.chat.id).run();
    return void await say(env, m.chat.id, 'Eslatma to\'xtatildi, ma\'lumotingiz o\'chirildi. Qayta yoqish: /vaqt');
  }
  const at = cleanTime(cmd === '/start' ? arg : text); // havola: t.me/<bot>?start=1900
  if (at) return void await setTime(env, m.chat.id, at, now);
  await say(env, m.chat.id, 'Salom! Men Abdullajonman. Lola ikkimiz har kuni ispan tili darsini eslatamiz va bitta yangi so\'z yuboramiz. Vaqtni tanlang yoki o\'zingiz yozing, masalan 18:30.', timeKb);
}
async function remind(env, now) {
  const { results } = await env.DB.prepare('SELECT chat, at, next_at FROM subs WHERE next_at <= ?1 ORDER BY next_at LIMIT ?2').bind(now, BATCH).all();
  let img = hero(now).img; // rasm bir marta o'tmasa, shu ishga tushishda qolganlarga faqat matn boradi (so'rovlar soni oshmasin)
  for (const s of results) {
    // avval keyingi kunga suriladi: xato bo'lsa ham bir odamga ikki marta bormaydi
    await env.DB.prepare('UPDATE subs SET next_at = ?2 WHERE chat = ?1').bind(s.chat, nextAt(s.at, now)).run();
    if (now - s.next_at > 2 * 3600e3) continue; // uzoq uzilishdan keyin eski eslatma yuborilmaydi
    let st = 0; try {
      st = img ? await pic(env, s.chat, img, dailyText(now), openKb) : await say(env, s.chat, dailyText(now), openKb);
      if (img && ![200, 403, 429].includes(st)) { img = ''; st = await say(env, s.chat, dailyText(now), openKb); }
    } catch (e) { st = 0; }
    if (st === 403) await env.DB.prepare('DELETE FROM subs WHERE chat = ?1').bind(s.chat).run(); // bot bloklangan
    if (st === 429) { await env.DB.prepare('UPDATE subs SET next_at = ?2 WHERE chat = ?1').bind(s.chat, s.next_at).run(); break; } // keyingi ishga tushishda
  }
}
export default {
  async fetch(req, env) {
    const u0 = new URL(req.url);
    if (req.method === 'GET' && u0.pathname === '/') {
      let t; try { t = await setup(env, u0.origin); } catch (e) { console.error('setup', e && e.message); t = 'Sozlashda xato. Birozdan keyin sahifani yangilang.'; }
      return new Response(t, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
    }
    if (req.method !== 'POST' || u0.pathname !== '/hook') return new Response('Not found', { status: 404 });
    if (!env.BOT_TOKEN || req.headers.get('x-telegram-bot-api-secret-token') !== await hookSecret(env)) return new Response('Forbidden', { status: 403 });
    let u; try { u = await req.json(); } catch (e) { return new Response('Bad request', { status: 400 }); }
    try { await update(env, u || {}, Date.now()); } catch (e) { console.error('update', e && e.message); } // 200 qaytadi, Telegram qayta yubormaydi
    return new Response('ok');
  },
  async scheduled(ev, env) { await remind(env, ev.scheduledTime); }
};
