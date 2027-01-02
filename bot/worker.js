/* Espanify eslatma boti: Cloudflare Worker + D1 + Cron (README.md).
   Yagona sir: BOT_TOKEN (kodga yozilmaydi). Bog'lanish: DB (D1).
   Worker manzili brauzerda bir marta ochilsa, jadval va Telegram webhook o'zi sozlanadi. */
import { ai, AI_SCHEMA, QUOTA } from './ai.js';
import { panel } from './panel.js';
const APP_URL = 'https://espanify.uz/', TZ = 5 * 3600e3, DAY = 864e5; // Toshkent, yozgi vaqt yo'q
const TIMES = ['07:00', '08:00', '12:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
const REG_END = '2027-03-24', EXAM = '10–30-aprel'; // hablify-dev/exam/engine.js dagi XM bilan bir xil bo'lsin
const OWNER = 'bigsardor'; // sayt egasining Telegram nomi: birinchi /start admin dan keyin raqami saqlanadi va faqat o'sha raqam admin bo'ladi
/* bot profili: bio (120 belgigacha) va «Start»dan oldin ko'rinadigan tavsif (512 gacha) */
const BIO = 'Har kuni ispan tili darsini eslatadi va yangi so\'z yuboradi. Aloqa: @' + OWNER;
const ABOUT = 'Espanify: ispan tilini noldan C2 gacha o\'rganish.\n\nBot har kuni siz tanlagan vaqtda darsni eslatadi va bitta yangi so\'z yuboradi.\n\nSavol, taklif va tariflar bo\'yicha aloqa: @' + OWNER + '\nSayt: ' + APP_URL;
const PLANS = { plus: ['Plus', 49000], pro: ['Pro', 149000] }, MON = 30 * DAY; // narxlar hablify-dev/plans/engine.js dagi PLP bilan bir xil bo'lsin
/* menyu: hammaga MENU, egasiga (faqat uning chatida) ADMENU */
const MENU = [['tolov', 'Tariflar va to\'lov'], ['sayt', 'Sayt haqida'], ['vaqt', 'Eslatma vaqtini tanlash'], ['stop', 'Eslatmani to\'xtatish']];
const ADMENU = [['tolov', 'To\'lov matni: ko\'rish va o\'zgartirish'], ['tariflar', 'Yoqilgan tariflar'], ['narx', 'Tariflar (o\'quvchi ko\'radigan xabar)'], ...MENU.slice(1)];
const TOPICS = 68; // saytdagi grammatika mavzulari soni (hablify/grammar)
const BATCH = 40; // bepul tarifda bitta ishga tushishda 50 tagacha tashqi so'rov

const cleanTime = s => { const m = /^([01]?\d|2[0-3])[:.]?([0-5]\d)$/.exec(String(s || '').trim()); return m ? m[1].padStart(2, '0') + ':' + m[2] : ''; };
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
const OWN = [{ text: '⏰ Boshqa vaqt', callback_data: 'h' }];
const timeKb = { inline_keyboard: [...[0, 4].map(i => TIMES.slice(i, i + 4).map(t => ({ text: t, callback_data: 't:' + t }))), OWN] };
/* o'zi xohlagan vaqt: avval soat (ertalabdan boshlab), keyin daqiqa. Qadam 5 daqiqa, cron ham shunday ishlaydi */
const two = n => String(n).padStart(2, '0'), grid = (a, n) => a.reduce((o, x, i) => (i % n ? o[o.length - 1].push(x) : o.push([x]), o), []);
const hourKb = { inline_keyboard: grid([...Array(24).keys()].map(i => two((i + 6) % 24)).map(h => ({ text: h, callback_data: 'h:' + h })), 6) };
const minKb = h => ({ inline_keyboard: [...grid([...Array(12).keys()].map(i => h + ':' + two(i * 5)).map(t => ({ text: t, callback_data: 't:' + t })), 4), [{ text: '« Soatni qayta tanlash', callback_data: 'h:' }]] });
const HOUR = 'Soat nechada eslataylik? Soatni tanlang yoki vaqtni o\'zingiz yozing, masalan 18:35.';
async function tg(env, method, body) {
  const r = await fetch('https://api.telegram.org/bot' + env.BOT_TOKEN + '/' + method, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  return r.status;
}
/* webhook siri tokendan hosil qilinadi: alohida sir saqlash shart emas */
export async function hookSecret(env) {
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('espanify-hook:' + env.BOT_TOKEN));
  return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const say = (env, chat_id, text, reply_markup, entities) => tg(env, 'sendMessage', { chat_id, text, reply_markup, entities });
/* to'lov matni: har bir 16 xonali karta alohida qatorda, egasining ismi qalin (\u0001…\u0002 orasida), har kartaga nusxalash tugmasi */
const CARD = /(?<!\d)\d{4}(?:[\s-]?\d{4}){3}(?!\d)/g, JOIN = /^(?:[\s,;.:/|+-]|(?:yoki|ёки|или|va|ва|и)(?=[\s,;:]|$))+|(?:[\s,;:/|+-]|(?<=^|[\s,;:])(?:yoki|ёки|или|va|ва|и))+$/giu;
export function layPay(pay) {
  const rest = [], row = []; let at = 0; pay = pay.replace(/[\u0001\u0002]/g, '');
  const keep = t => { for (const l of t.split('\n')) { const v = l.replace(JOIN, ''); if (v) rest.push(v); } };
  for (const c of pay.matchAll(CARD)) { // «Uzcard: 8600…» kabi yorliq kartasi bilan qoladi
    const before = pay.slice(at, c.index), lab = /([^\n,;]*\S)\s*:\s*$/.exec(before), name = lab ? lab[1].replace(JOIN, '') : '';
    keep(lab ? before.slice(0, lab.index) : before); row.push('💳 ' + (name ? name + ': ' : '') + c[0].replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ')); at = c.index + c[0].length;
  }
  if (!row.length) return pay;
  keep(pay.slice(at)); return row.join('\n') + (rest.length ? '\n\n' + rest.map(l => /^[\p{L}\p{M}\s.'’‘ʻʼ`-]{3,60}$/u.test(l) ? '\u0001' + l + '\u0002' : l).join('\n') : '');
}
const sayPay = (env, chat_id, raw, own) => {
  const ent = []; let text = '', from = 0;
  for (const ch of raw) { if (ch === '\u0001') from = text.length; else if (ch === '\u0002') ent.push({ type: 'bold', offset: from, length: text.length - from }); else text += ch; }
  const kb = [...text.matchAll(CARD)].slice(0, 5).map(c => c[0].replace(/\D/g, '')).map(n => [{ text: '📋 Kartani nusxalash: …' + n.slice(-4), copy_text: { text: n } }]);
  return say(env, chat_id, text, own || (kb.length ? { inline_keyboard: kb } : undefined), ent.length ? ent : undefined);
};
const pic = (env, chat_id, photo, caption, reply_markup) => tg(env, 'sendPhoto', { chat_id, photo, caption, reply_markup });

/* subs: faqat chat raqami va vaqt. req: tarif so'rovlari (chat, ism, hisob kodi). plans: yoqilgan tariflar, ilova /plan orqali o'qiydi.
   cfg: admin raqami va to'lov matni. amsg: adminga borgan xabar qaysi so'rovniki (javob shu orqali o'quvchiga qaytadi) */
const SCHEMA = ['CREATE TABLE IF NOT EXISTS subs (chat INTEGER PRIMARY KEY, at TEXT NOT NULL, next_at INTEGER NOT NULL)', 'CREATE INDEX IF NOT EXISTS subs_next ON subs (next_at)',
  'CREATE TABLE IF NOT EXISTS req (id INTEGER PRIMARY KEY AUTOINCREMENT, chat INTEGER NOT NULL, uid TEXT NOT NULL, p TEXT NOT NULL, name TEXT NOT NULL, st TEXT NOT NULL, t INTEGER NOT NULL, n INTEGER NOT NULL DEFAULT 0, prev TEXT)', 'CREATE INDEX IF NOT EXISTS req_chat ON req (chat, id)',
  'CREATE TABLE IF NOT EXISTS plans (uid TEXT PRIMARY KEY, p TEXT NOT NULL, x INTEGER NOT NULL, name TEXT NOT NULL)', 'CREATE TABLE IF NOT EXISTS cfg (k TEXT PRIMARY KEY, v TEXT NOT NULL)', 'CREATE TABLE IF NOT EXISTS amsg (mid INTEGER PRIMARY KEY, req INTEGER NOT NULL)', ...AI_SCHEMA];
async function setup(env, origin) {
  if (!env.BOT_TOKEN) return 'BOT_TOKEN kiritilmagan. Cloudflare\'da: Settings, Variables and Secrets.';
  for (const q of SCHEMA) await env.DB.prepare(q).run();
  const call = async (m, b) => (await (await fetch('https://api.telegram.org/bot' + env.BOT_TOKEN + '/' + m, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b || {}) })).json());
  const me = await call('getMe'); if (!me.ok) return 'Telegram tokenni qabul qilmadi. BotFather bergan tokenni qayta kiriting.';
  const url = origin + '/hook', info = await call('getWebhookInfo');
  if (!info.ok || info.result.url !== url) {
    const w = await call('setWebhook', { url, secret_token: await hookSecret(env), allowed_updates: ['message', 'callback_query'] });
    if (!w.ok) return 'Webhook ulanmadi: ' + String(w.description || '').slice(0, 200);
  }
  for (const [name, key, v] of [['ShortDescription', 'short_description', BIO], ['Description', 'description', ABOUT]]) { // faqat matn o'zgarganda yoziladi
    const c = await call('getMy' + name); if (c.ok && c.result[key] !== v) { const w = await call('setMy' + name, { [key]: v }); if (!w.ok) console.error('profil', name, w.description); }
  }
  const adm = Number(await cfg(env, 'admin'));
  for (const [list, scope] of [[MENU, { type: 'default' }], ...(adm ? [[ADMENU, { type: 'chat', chat_id: adm }]] : [])]) {
    const c = await call('getMyCommands', { scope }); if (!c.ok || c.result.map(x => x.command + x.description).join('|') === list.map(x => x.join('')).join('|')) continue;
    const w = await call('setMyCommands', { scope, commands: list.map(([command, description]) => ({ command, description })) }); if (!w.ok) console.error('menyu', scope.type, w.description);
  }
  return 'Tayyor. Bot ishlayapti: https://t.me/' + me.result.username;
}

async function setTime(env, chat, at, now) {
  await env.DB.prepare('INSERT INTO subs (chat, at, next_at) VALUES (?1, ?2, ?3) ON CONFLICT (chat) DO UPDATE SET at = ?2, next_at = ?3').bind(chat, at, nextAt(at, now)).run();
  await say(env, chat, 'Tayyor: har kuni soat ' + at + ' da eslatamiz (Toshkent vaqti).\n\nVaqtni almashtirish: /vaqt\nTo\'xtatish: /stop', { inline_keyboard: [...openKb.inline_keyboard, [{ text: '⏰ Vaqtni o\'zgartirish', callback_data: 'h' }]] });
}
/* ---------- tariflar: so'rov -> to'lov cheki -> admin «Yoqish»ni bosadi -> ilovada ochiladi ---------- */
const all = async (env, q, ...a) => (await env.DB.prepare(q).bind(...a).all()).results, one = async (env, q, ...a) => (await all(env, q, ...a))[0] || null;
const cfg = async (env, k) => ((await one(env, 'SELECT v FROM cfg WHERE k = ?1', k)) || {}).v || '';
const sum = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + ' so\'m', day = x => { const [y, m, d] = new Date(x + TZ).toISOString().slice(0, 10).split('-'); return d + '.' + m + '.' + y; };
const who = f => ([f.first_name, f.last_name].filter(Boolean).join(' ').slice(0, 60) || 'Ismsiz') + (f.username ? ' (@' + f.username + ')' : '');
const head = r => 'So\'rov №' + r.id + ' · ' + PLANS[r.p][0] + ', ' + sum(PLANS[r.p][1]) + '\n' + r.name;
const reqKb = r => ({ inline_keyboard: [[{ text: '✅ ' + PLANS[r.p][0] + ' yoqish, 30 kun', callback_data: 'y:' + r.id }], [{ text: 'Rad etish', callback_data: 'n:' + r.id }]] });
async function tell(env, method, body, req) { // adminga xabar: raqami eslab qolinadi
  const r = await fetch('https://api.telegram.org/bot' + env.BOT_TOKEN + '/' + method, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }), j = await r.json().catch(() => ({}));
  const mid = j && j.ok && j.result && j.result.message_id; if (mid) await env.DB.prepare('INSERT OR REPLACE INTO amsg (mid, req) VALUES (?1, ?2)').bind(mid, req).run();
  return !!mid;
}
async function ask(env, m, p, uid, now) { // t.me/<bot>?start=plus_<hisob kodi>
  const adm = Number(await cfg(env, 'admin')); if (!adm) return void await say(env, m.chat.id, 'Tariflar hozircha ulanmagan. Birozdan keyin qayta urinib ko\'ring.');
  if ((await one(env, 'SELECT COUNT(*) AS c FROM req WHERE chat = ?1 AND t > ?2', m.chat.id, now - DAY)).c >= 10) return void await say(env, m.chat.id, 'Bugun juda ko\'p so\'rov yubordingiz. Ertaga qayta urinib ko\'ring.');
  await env.DB.prepare("UPDATE req SET st = 'old' WHERE chat = ?1 AND st IN ('new', 'no')").bind(m.chat.id).run();
  const r = await one(env, "INSERT INTO req (chat, uid, p, name, st, t) VALUES (?1, ?2, ?3, ?4, 'new', ?5) RETURNING *", m.chat.id, uid, p, who(m.from || {}), now), pay = await cfg(env, 'pay');
  await sayPay(env, m.chat.id, 'Espanify ' + PLANS[p][0] + ': 30 kun, ' + sum(PLANS[p][1]) + '.\n\n' + (pay ? ((pay.match(CARD) || []).length > 1 ? 'To\'lov uchun (istalgan kartaga):' : 'To\'lov uchun:') + '\n\n' + layPay(pay) + '\n\nTo\'lagach, chekni (rasm yoki fayl) shu yerga yuboring. Sardor tekshirib, tarifni yoqadi.' : 'So\'rovingiz Sardorga yuborildi. U to\'lov yo\'lini shu yerga yozadi. To\'lagach, chekni ham shu yerga yuborasiz.') + '\n\nIsmingiz va shu yerga yozganlaringiz Sardorga ko\'rinadi.');
  await tell(env, 'sendMessage', { chat_id: adm, text: 'Yangi tarif so\'rovi.\n' + head(r) + (pay ? '\n\nChek kelishini kuting.' : '\n\nTo\'lov yo\'lini yozish uchun shu xabarga javob (Reply) qiling. Har safar o\'zi borishi uchun: /tolov va karta ma\'lumoti.'), reply_markup: reqKb(r) }, r.id);
}
/* menyu: /tolov (egasida /narx) va /sayt. Imkoniyatlar ro'yxati hablify-dev/plans/engine.js dagi vPlans bilan bir xil bo'lsin */
async function showPlans(env, chat) {
  const on = !!env.ANTHROPIC_API_KEY, q = QUOTA; // AI kalit kiritilgach o'zi tarif matniga qo'shiladi
  const k = await one(env, 'SELECT uid FROM req WHERE chat = ?1 ORDER BY id DESC LIMIT 1', chat); // oldin so'ragan bo'lsa, hisobi ma'lum: shu yerning o'zida so'raydi
  await sayPay(env, chat, '\u0001Nega pullik tarif?\u0002\nBepul tarif tanishish uchun yetadi: 3 ta grammatika mavzusi va kuniga 10 ta yangi so\'z. Til jiddiy kerak bo\'lsa (imtihon, o\'qish, ish), shu chegara sizni sekinlashtiradi. Tarif uni olib tashlaydi.\n\n'
    + '\u0001Plus: ' + sum(PLANS.plus[1]) + ', 30 kun\u0002\nO\'zi mustaqil o\'rganadiganlar uchun.\n✅ A0 dan C2 gacha ' + TOPICS + ' ta grammatika mavzusining hammasi ochiladi\n✅ Yangi so\'zlar cheksiz: tezlikni o\'zingiz belgilaysiz\n✅ Mavzuni PDF konspekt qilib saqlaysiz, chop etsa ham bo\'ladi\n' + (on ? '✅ AI-suhbat: Mira bilan ispancha gaplashasiz, u xatongizni tuzatadi (kuniga ' + q.plus.chat + ' ta javob, ' + q.plus.check + ' ta tahlil)\n' : '') + '💡 Kuniga taxminan ' + sum(Math.round(PLANS.plus[1] / 3000) * 100) + '\n\n'
    + '\u0001Pro: ' + sum(PLANS.pro[1]) + ', 30 kun\u0002\nXatosini ustoz ko\'rsatib berishi kerak bo\'lganlar uchun.\n✅ Plusdagi hamma narsa\n✅ Oyiga 2 ta jonli yoki video dars-tahlil: aynan sizning xatolaringiz bo\'yicha\n✅ Yopiq Telegram chat\n' + (on ? '✅ AI-repetitor: darajangiz va xatolaringizni bilib, o\'zbekcha tushuntiradi (kuniga ' + q.pro.tutor + ' ta javob, ' + q.pro.check + ' ta matn tekshiruvi)\n' : '') + '\n'
    + '\u0001Yana nimasi qulay\u0002\n• Pul o\'zidan o\'zi yechilmaydi: 30 kun tugasa, xohlasangiz uzaytirasiz\n• Bitta hisob, telefon va kompyuterda ishlaydi\n• Izohlar o\'zbekcha\n\n' + (on ? '' : 'AI-suhbat va AI-repetitor tayyorlanmoqda, hozircha tarifga kirmaydi.\n\n')
    + '\u0001Qanday to\'lanadi\u0002\n' + (k ? '1. Pastda tarifni tanlang, karta raqami shu yerga keladi.\n2. To\'lab, chekni shu yerga yuboring.\n3. Sardor tasdiqlagach, tarif 30 kunga yoqiladi.'
      : '1. Saytda hisob oching yoki hisobingizga kiring.\n2. «Tariflar» sahifasida Plus yoki Pro tugmasini bosing. Shu bot qayta ochiladi va karta raqamini yuboradi.\n3. To\'lab, chekni shu yerga yuboring. Sardor tasdiqlagach, tarif 30 kunga yoqiladi.'),
  { inline_keyboard: k ? [Object.keys(PLANS).map(p => ({ text: PLANS[p][0] + ' olish', callback_data: 'p:' + p }))] : [[{ text: 'Saytda tarif tanlash', url: APP_URL + '#tariflar' }]] });
}
const showSite = (env, chat) => sayPay(env, chat, '\u0001Espanify\u0002: ispan tilini noldan C2 darajagacha o\'rganish sayti, izohlar o\'zbekcha.\n\n• Daraja testi va shaxsiy reja\n• Grammatika, lug\'at va kartalar\n• O\'qish, tinglash, yozish va gapirish mashqlari\n• DELE va Multilevel mocklari\n• O\'yinlar va kunlik mashq\n\nBepul boshlash mumkin. Telefonga ilova qilib o\'rnatsa bo\'ladi, internetsiz ham ishlaydi.\n\nSavol va takliflar: @' + OWNER,
  { inline_keyboard: [[{ text: 'Saytni ochish', url: APP_URL }], [{ text: 'Tariflar va to\'lov', callback_data: 'p:' }]] });
async function pass(env, m, now) { // o'quvchining cheki yoki savoli adminga
  const r = await one(env, "SELECT * FROM req WHERE chat = ?1 AND st IN ('new', 'no') AND t > ?2 ORDER BY id DESC LIMIT 1", m.chat.id, now - 7 * DAY); if (!r) return false;
  const adm = Number(await cfg(env, 'admin')); if (r.n >= 20) { await say(env, m.chat.id, 'Xabarlar ko\'payib ketdi. Sardor javobini kuting.'); return true; }
  await env.DB.prepare('UPDATE req SET n = n + 1 WHERE id = ?1').bind(r.id).run();
  const ok = await tell(env, 'copyMessage', { chat_id: adm, from_chat_id: m.chat.id, message_id: m.message_id }, r.id) && await tell(env, 'sendMessage', { chat_id: adm, text: '⬆️ ' + head(r), reply_markup: reqKb(r) }, r.id);
  await say(env, m.chat.id, ok ? 'Sardorga yuborildi. Javobi shu yerga keladi.' : 'Yuborib bo\'lmadi. Birozdan keyin qayta yuboring.'); return true;
}
/* so'rov bo'yicha qaror (botdagi tugma yoki saytdagi boshqaruv paneli): y yoqish, n rad etish. O'quvchiga xabar boradi. null: qaror allaqachon berilgan */
export async function settle(env, k, id, now) {
  // holat bitta so'rovda almashadi: tugma ikki marta bosilsa ham bir marta yoqiladi
  const r = await one(env, k === 'y' ? "UPDATE req SET st = 'ok' WHERE id = ?1 AND st <> 'ok' RETURNING *" : "UPDATE req SET st = 'no' WHERE id = ?1 AND st IN ('new', 'old') RETURNING *", id);
  if (!r) return null;
  if (k === 'n') { await say(env, r.chat, 'Sardor to\'lovni tasdiqlamadi. Savolingiz bo\'lsa yoki boshqa chek yubormoqchi bo\'lsangiz, shu yerga yozing.'); return { r }; }
  const c = await one(env, 'SELECT p, x FROM plans WHERE uid = ?1', r.uid), x = (c && c.p === r.p && c.x > now ? c.x : now) + MON; // o'sha tarif tugamagan bo'lsa, kunlar qo'shiladi
  await env.DB.prepare('UPDATE req SET prev = ?2 WHERE id = ?1').bind(r.id, JSON.stringify(c)).run();
  await env.DB.prepare('INSERT INTO plans (uid, p, x, name) VALUES (?1, ?2, ?3, ?4) ON CONFLICT (uid) DO UPDATE SET p = ?2, x = ?3, name = ?4').bind(r.uid, r.p, x, r.name).run();
  await say(env, r.chat, PLANS[r.p][0] + ' tarifi yoqildi, ' + day(x) + ' gacha ishlaydi. Espanify\'ni oching: hamma mavzu ochiq.', { inline_keyboard: [[{ text: 'Espanify\'ni ochish', url: APP_URL + '#tariflar' }]] });
  return { r, x };
}
async function decide(env, q, now) { // admin tugmalari: y yoqish, n rad etish, u yoqishni bekor qilish
  const [k, id] = q.data.split(':'), chat = q.message.chat.id, mark = (text, kb) => tg(env, 'editMessageText', { chat_id: chat, message_id: q.message.message_id, text, reply_markup: kb || { inline_keyboard: [] } });
  const no = () => say(env, chat, 'Bu so\'rov bo\'yicha qaror allaqachon berilgan.');
  if (k === 'u') {
    const r = await one(env, "UPDATE req SET st = 'new' WHERE id = ?1 AND st = 'ok' RETURNING *", Number(id)); if (!r) return void await no();
    const p = JSON.parse(r.prev || 'null');
    if (p) await env.DB.prepare('UPDATE plans SET p = ?2, x = ?3 WHERE uid = ?1').bind(r.uid, p.p, p.x).run(); else await env.DB.prepare('DELETE FROM plans WHERE uid = ?1').bind(r.uid).run();
    await mark(head(r) + '\n\nYoqish bekor qilindi.', reqKb(r)); return void await say(env, r.chat, PLANS[r.p][0] + ' tarifi bekor qilindi. Savolingiz bo\'lsa, shu yerga yozing.');
  }
  const d = await settle(env, k, Number(id), now); if (!d) return void await no();
  if (k === 'n') await mark(head(d.r) + '\n\nRad etildi.', { inline_keyboard: [[{ text: 'Baribir yoqish', callback_data: 'y:' + d.r.id }]] });
  else await mark(head(d.r) + '\n\n✅ Yoqildi, ' + day(d.x) + ' gacha.', { inline_keyboard: [[{ text: 'Yoqishni bekor qilish', callback_data: 'u:' + d.r.id }]] });
}
async function admin(env, m, cmd, text, now) { // true: xabar shu yerda hal bo'ldi
  const chat = m.chat.id;
  if (cmd === '/tolov') {
    const v = text.slice(6).trim().slice(0, 500); if (v) await env.DB.prepare("INSERT INTO cfg (k, v) VALUES ('pay', ?1) ON CONFLICT (k) DO UPDATE SET v = ?1").bind(v).run();
    const p = await cfg(env, 'pay'); await sayPay(env, chat, v ? 'Saqlandi. O\'quvchiga shunday boradi:\n\n' + layPay(p) : (p ? 'Hozirgi to\'lov matni:\n\n' + layPay(p) + '\n\n' : '') + 'O\'zgartirish uchun bitta xabarda yozing:\n/tolov karta raqami, egasining ismi'); return true;
  }
  if (cmd === '/tariflar') {
    const a = await all(env, 'SELECT * FROM plans WHERE x > ?1 ORDER BY x LIMIT 50', now); await say(env, chat, a.length ? 'Yoqilgan tariflar:\n\n' + a.map(r => r.name + ': ' + PLANS[r.p][0] + ', ' + day(r.x) + ' gacha').join('\n') : 'Hozir yoqilgan tarif yo\'q.'); return true;
  }
  const to = m.reply_to_message && await one(env, 'SELECT r.chat, r.id FROM amsg a JOIN req r ON r.id = a.req WHERE a.mid = ?1', m.reply_to_message.message_id);
  if (to) { const st = await tg(env, 'copyMessage', { chat_id: to.chat, from_chat_id: chat, message_id: m.message_id }); await say(env, chat, st === 200 ? 'O\'quvchiga yuborildi (№' + to.id + ').' : 'Yetib bormadi: o\'quvchi botni to\'xtatgan bo\'lishi mumkin.'); return true; }
  return false;
}
async function update(env, u, now) {
  if (u.callback_query && /^[ynu]:\d+$/.test(u.callback_query.data || '')) {
    const q = u.callback_query; await tg(env, 'answerCallbackQuery', { callback_query_id: q.id });
    if (q.message && q.from && q.from.id === Number(await cfg(env, 'admin'))) await decide(env, q, now);
    return;
  }
  if (u.callback_query) {
    const q = u.callback_query, at = cleanTime(String(q.data || '').replace(/^t:/, '')), chat = q.message && q.message.chat;
    await tg(env, 'answerCallbackQuery', { callback_query_id: q.id });
    if (!chat || chat.type !== 'private') return;
    if (at) return void await setTime(env, chat.id, at, now);
    if (q.data === 'h') return void await say(env, chat.id, HOUR, hourKb);
    const p = /^p:(plus|pro)?$/.exec(q.data || '');
    if (p) { const k = p[1] && await one(env, 'SELECT uid FROM req WHERE chat = ?1 ORDER BY id DESC LIMIT 1', chat.id); return void await (k ? ask(env, { chat, from: q.from }, p[1], k.uid, now) : showPlans(env, chat.id)); }
    const h = /^h:([01]\d|2[0-3])?$/.exec(q.data || '');
    if (h) await tg(env, 'editMessageText', { chat_id: chat.id, message_id: q.message.message_id, text: h[1] ? 'Soat ' + h[1] + ' tanlandi. Endi daqiqani tanlang.' : HOUR, reply_markup: h[1] ? minKb(h[1]) : hourKb });
    return;
  }
  const m = u.message; if (!m || !m.chat || m.chat.type !== 'private') return;
  const text = String(m.text || '').trim(), [cmd, arg] = text.split(/\s+/);
  if (cmd === '/stop') {
    await env.DB.prepare('DELETE FROM subs WHERE chat = ?1').bind(m.chat.id).run();
    return void await say(env, m.chat.id, 'Eslatma to\'xtatildi, tanlagan vaqtingiz o\'chirildi. Qayta yoqish: /vaqt');
  }
  const from = m.from || {}, adm = Number(await cfg(env, 'admin'));
  if (cmd === '/start' && arg === 'admin' && !adm && String(from.username || '').toLowerCase() === OWNER) {
    await env.DB.prepare("INSERT OR IGNORE INTO cfg (k, v) VALUES ('admin', ?1)").bind(String(from.id)).run();
    return void await say(env, m.chat.id, 'Tayyor, Sardor! Tarif so\'rovlari endi shu yerga keladi, bitta tugma bilan yoqasiz.\n\nTo\'lov ma\'lumotini bir marta yozib qo\'ying, o\'quvchilarga o\'zi boradi:\n/tolov karta raqami, egasining ismi\n\nYoqilgan tariflar ro\'yxati: /tariflar');
  }
  if (adm && from.id === adm && await admin(env, m, cmd, text, now)) return;
  if (['/tolov', '/tariflar', '/tarif', '/narx'].includes(cmd)) return void await showPlans(env, m.chat.id);
  if (cmd === '/sayt') return void await showSite(env, m.chat.id);
  const want = cmd === '/start' && /^(plus|pro)_([A-Za-z0-9]{20,40})$/.exec(arg || ''); if (want) return void await ask(env, m, want[1], want[2], now);
  const at = cleanTime(cmd === '/start' ? arg : text); // havola: t.me/<bot>?start=1900
  if (at) return void await setTime(env, m.chat.id, at, now);
  if (!text.startsWith('/') && await pass(env, m, now)) return;
  if (/^\d{1,2}([:.]\d{1,2})?$/.test(text)) { // «18» yoki «25:00»: to'liq vaqt emas
    const h = /^([01]?\d|2[0-3])$/.test(text) ? two(Number(text)) : '';
    return void await say(env, m.chat.id, h ? 'Soat ' + h + '. Daqiqani tanlang.' : 'Bunday vaqt yo\'q. Soatni tanlang yoki 18:35 ko\'rinishida yozing.', h ? minKb(h) : hourKb);
  }
  await say(env, m.chat.id, 'Salom! Men Abdullajonman. Lola ikkimiz har kuni ispan tili darsini eslatamiz va bitta yangi so\'z yuboramiz. Vaqtni tanlang. Ro\'yxatda yo\'q vaqt uchun «Boshqa vaqt»ni bosing yoki o\'zingiz yozing, masalan 18:35.', timeKb);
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
  async fetch(req, env, ctx) {
    const u0 = new URL(req.url);
    if (u0.pathname === '/ai') { // AI-suhbat va AI-repetitor (ai.js)
      try { return await ai(req, env, ctx); } catch (e) { console.error('ai', e && e.message); return new Response('{"err":"fail"}', { status: 500, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' } }); }
    }
    if (u0.pathname === '/admin') { // saytdagi boshqaruv paneli (panel.js)
      try { return await panel(req, env, settle); } catch (e) { console.error('admin', e && e.message); return new Response('{"err":"fail"}', { status: 500, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' } }); }
    }
    if (req.method === 'GET' && u0.pathname === '/') {
      let t; try { t = await setup(env, u0.origin); } catch (e) { console.error('setup', e && e.message); t = 'Sozlashda xato. Birozdan keyin sahifani yangilang.'; }
      return new Response(t, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
    }
    if (req.method === 'GET' && u0.pathname === '/plan') { // ilova: hisob kodi bo'yicha tarif. Ism va chat raqami berilmaydi
      const uid = u0.searchParams.get('u') || '', hd = { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'no-store' };
      if (!/^[A-Za-z0-9]{20,40}$/.test(uid)) return new Response('{}', { status: 400, headers: hd });
      try { return new Response(JSON.stringify(await one(env, 'SELECT p, x FROM plans WHERE uid = ?1', uid) || {}), { headers: hd }); } catch (e) { console.error('plan', e && e.message); return new Response('{}', { status: 500, headers: hd }); }
    }
    if (req.method !== 'POST' || u0.pathname !== '/hook') return new Response('Not found', { status: 404 });
    if (!env.BOT_TOKEN || req.headers.get('x-telegram-bot-api-secret-token') !== await hookSecret(env)) return new Response('Forbidden', { status: 403 });
    let u; try { u = await req.json(); } catch (e) { return new Response('Bad request', { status: 400 }); }
    try { await update(env, u || {}, Date.now()); } catch (e) { console.error('update', e && e.message); } // 200 qaytadi, Telegram qayta yubormaydi
    return new Response('ok');
  },
  async scheduled(ev, env) { await remind(env, ev.scheduledTime); }
};
