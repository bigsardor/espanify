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
export function dailyText(now) {
  const left = Math.round((Date.parse(REG_END) - Date.parse(new Date(now + TZ).toISOString().slice(0, 10))) / DAY);
  const note = left === 0 ? '\n\nBugun Multilevel uchun ro\'yxatdan o\'tishning oxirgi kuni: my.gov.uz' : [30, 14, 7, 3, 1].includes(left) ? '\n\nMultilevel ro\'yxati yopilishiga ' + left + ' kun qoldi. Imtihon: ' + EXAM + '. Ariza: my.gov.uz' : '';
  return 'Bugungi ispan tili darsi kutmoqda. Bitta tugma bilan boshlang, qayerda to\'xtagan bo\'lsangiz, o\'sha yerdan davom etadi.' + note;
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
  await say(env, chat, 'Tayyor: har kuni soat ' + at + ' da eslataman (Toshkent vaqti).\n\nVaqtni almashtirish: /vaqt\nTo\'xtatish: /stop', openKb);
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
  await say(env, m.chat.id, 'Har kuni ispan tili darsini eslatib turaman. Vaqtni tanlang yoki o\'zingiz yozing, masalan 18:30.', timeKb);
}
async function remind(env, now) {
  const { results } = await env.DB.prepare('SELECT chat, at, next_at FROM subs WHERE next_at <= ?1 ORDER BY next_at LIMIT ?2').bind(now, BATCH).all();
  for (const s of results) {
    // avval keyingi kunga suriladi: xato bo'lsa ham bir odamga ikki marta bormaydi
    await env.DB.prepare('UPDATE subs SET next_at = ?2 WHERE chat = ?1').bind(s.chat, nextAt(s.at, now)).run();
    if (now - s.next_at > 2 * 3600e3) continue; // uzoq uzilishdan keyin eski eslatma yuborilmaydi
    let st = 0; try { st = await say(env, s.chat, dailyText(now), openKb); } catch (e) { st = 0; }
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
