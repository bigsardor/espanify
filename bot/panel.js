/* Saytdagi boshqaruv paneli uchun: /admin. Faqat sayt egasining Firebase tokeni bilan ochiladi.
   GET: so'rovlar, tariflar va sonlar. POST: { a: 'yes' | 'no', id } so'rov bo'yicha qaror, { a: 'set', uid, p, x, name } tarif yozish, { a: 'stop', uid } to'xtatish.
   Har javobda yangilangan holat qaytadi. Chat raqamlari berilmaydi. */
import { whoIs, OWNER_UID } from './ai.js';
const DAY = 864e5, TZ = 5 * 3600e3, HD = { 'access-control-allow-origin': '*', 'cache-control': 'no-store' };
const js = (o, status) => new Response(JSON.stringify(o), { status: status || 200, headers: { ...HD, 'content-type': 'application/json' } });
const all = async (env, q, ...a) => (await env.DB.prepare(q).bind(...a).all()).results;
async function state(env, now) {
  const [req, plans, subs, cost] = await Promise.all([
    all(env, "SELECT id, uid, p, name, st, t, n FROM req WHERE st IN ('new', 'no') AND t > ?1 ORDER BY id DESC LIMIT 100", now - 30 * DAY),
    all(env, 'SELECT uid, p, x, name FROM plans WHERE x > ?1 ORDER BY x DESC LIMIT 500', now - 90 * DAY),
    all(env, 'SELECT COUNT(*) AS c FROM subs WHERE chat <> ?1', 0), all(env, 'SELECT c FROM aicost WHERE d = ?1', Math.floor((now + TZ) / DAY))]);
  return { req, plans, subs: subs[0].c, ai: !!env.ANTHROPIC_API_KEY, cost: cost[0] ? cost[0].c / 1e6 : 0 };
}
export async function panel(req, env, settle, now = Date.now()) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...HD, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'authorization, content-type', 'access-control-max-age': '86400' } });
  if (req.method !== 'GET' && req.method !== 'POST') return js({ err: 'method' }, 405);
  const uid = await whoIs((req.headers.get('authorization') || '').replace(/^Bearer /, ''), now);
  if (!uid) return js({ err: 'auth' }, 401); if (uid !== OWNER_UID) return js({ err: 'owner' }, 403);
  if (req.method === 'GET') return js(await state(env, now));
  let b; try { b = JSON.parse((await req.text()).slice(0, 2000)) || {}; } catch (e) { return js({ err: 'bad' }, 400); }
  if (b.a === 'yes' || b.a === 'no') {
    if (!Number.isSafeInteger(b.id)) return js({ err: 'bad' }, 400);
    const d = await settle(env, b.a === 'yes' ? 'y' : 'n', b.id, now); return js({ ...(await state(env, now)), done: !!d });
  }
  if (!/^[A-Za-z0-9]{20,40}$/.test(String(b.uid || ''))) return js({ err: 'bad' }, 400);
  if (b.a === 'set') {
    if (!['plus', 'pro'].includes(b.p) || !Number.isSafeInteger(b.x) || b.x < now || b.x > now + 800 * DAY) return js({ err: 'bad' }, 400);
    await env.DB.prepare('INSERT INTO plans (uid, p, x, name) VALUES (?1, ?2, ?3, ?4) ON CONFLICT (uid) DO UPDATE SET p = ?2, x = ?3, name = ?4').bind(b.uid, b.p, b.x, String(b.name || '').slice(0, 80) || 'Ismsiz').run();
  } else if (b.a === 'stop') await env.DB.prepare('UPDATE plans SET x = ?2 WHERE uid = ?1 AND x > ?2').bind(b.uid, now).run();
  else return js({ err: 'bad' }, 400);
  return js({ ...(await state(env, now)), done: true });
}
