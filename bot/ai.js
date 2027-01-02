/* AI-suhbat (Plus) va AI-repetitor (Pro): ilova -> /ai -> Claude API.
   Sir: ANTHROPIC_API_KEY (Cloudflare: Settings, Variables and Secrets). Kalit bo'lmasa AI o'chiq turadi, ilova buni o'zi ko'radi.
   Kim ekanini Firebase tokeni isbotlaydi, tarif D1 dagi plans dan (zaxira: Firestore plans/<uid>) olinadi. Suhbat matni saqlanmaydi, faqat kunlik son va xarajat. */
import Anthropic from '@anthropic-ai/sdk';
export const OWNER_UID = 'Gb3djYZ4l1VfOstnUW4SA7BNomk1'; // hablify/data.js dagi HB.FB bilan bir xil
const PROJECT = 'espanify';
const TZ = 5 * 3600e3, DAY = 864e5;
/* modelni almashtirish: shu yerda. $: 1 mln token narxi (kirish, chiqish) */
const HAIKU = { id: 'claude-haiku-5-5', $: [0.1, 0.5] }, SONNET = { id: 'claude-sonnet-5-6', $: [2, 10] };
/* chat: Mira bilan suhbat; check: matn yoki nutqni tekshirish; tutor: repetitor. max: javob tokenlari, len: so'rovdagi belgilar */
const KIND = { chat: { m: HAIKU, max: 3000, len: 16000, effort: 'low' }, check: { m: HAIKU, max: 8000, len: 30000, effort: 'medium' }, tutor: { m: SONNET, max: 5000, len: 24000, effort: 'low' } };
/* kunlik chegara: hablify-dev/ai/engine.js dagi AIQ bilan bir xil bo'lsin */
export const QUOTA = { plus: { chat: 40, check: 3, tutor: 0 }, pro: { chat: 40, check: 15, tutor: 15 } };
const CAP = 3; // hamma o'quvchi uchun bir kunlik xarajat chegarasi, $ (AI_DAILY_USD bilan o'zgaradi)
const SYSTEM = 'You are the AI engine inside Espanify, an app that teaches Spanish to Uzbek speakers. The messages set your role (conversation partner, examiner or tutor) and the output format: follow them. '
  + 'You only do work that serves learning Spanish: conversation practice on any everyday topic, explanations, corrections, translations between Spanish and the learner\'s language, exercises, exam preparation and study advice. If the learner asks for something else, such as code, homework in other subjects or long texts unrelated to Spanish, decline in one friendly sentence in their language and lead back to Spanish. '
  + 'Be accurate: never invent grammar rules, and if you are not sure, say so. Write Uzbek in Latin script, simply and naturally. If the learner seems to be in distress or danger, answer with care and suggest contacting someone close or local emergency help.';
export const AI_SCHEMA = ['CREATE TABLE IF NOT EXISTS aiuse (uid TEXT NOT NULL, d INTEGER NOT NULL, k TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (uid, d, k))', 'CREATE TABLE IF NOT EXISTS aicost (d INTEGER PRIMARY KEY, c INTEGER NOT NULL)'];

const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), part = s => JSON.parse(new TextDecoder().decode(b64(s)));
let KEYS = { at: 0, k: [] };
async function jwk(kid, now) { // Google ochiq kalitlari bir soat eslab qolinadi
  if (now - KEYS.at > 3600e3 || (!KEYS.k.some(x => x.kid === kid) && now - KEYS.at > 60e3)) {
    const r = await fetch('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'); if (!r.ok) throw new Error('jwk ' + r.status);
    KEYS = { at: now, k: (await r.json()).keys || [] };
  }
  return KEYS.k.find(x => x.kid === kid);
}
/* Firebase ID token -> uid yoki '' */
export async function whoIs(token, now) {
  let h, c, sig, p; try { p = String(token || '').split('.'); if (p.length !== 3) return ''; h = part(p[0]); c = part(p[1]); sig = b64(p[2]); } catch (e) { return ''; }
  const s = now / 1000;
  if (h.alg !== 'RS256' || !h.kid || c.aud !== PROJECT || c.iss !== 'https://securetoken.google.com/' + PROJECT || !(c.exp > s) || !(c.iat <= s + 300) || !/^[A-Za-z0-9]{20,40}$/.test(c.sub || '')) return '';
  const k = await jwk(h.kid, now); if (!k) return '';
  const key = await crypto.subtle.importKey('jwk', { kty: k.kty, n: k.n, e: k.e }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, sig, new TextEncoder().encode(p[0] + '.' + p[1])) ? c.sub : '';
}
const one = async (env, q, ...a) => (await env.DB.prepare(q).bind(...a).all()).results[0] || null;
async function planOf(env, uid, token, now) {
  if (uid === OWNER_UID) return 'own';
  const r = await one(env, 'SELECT p, x FROM plans WHERE uid = ?1', uid); let a = r && r.x > now ? r.p : ''; if (a === 'pro') return a;
  try { // sahifada qo'lda yoqilgan tarif
    const f = await fetch('https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents/plans/' + uid, { headers: { Authorization: 'Bearer ' + token } });
    if (f.ok) { const d = (await f.json()).fields || {}; if (Number((d.x || {}).integerValue) > now && QUOTA[(d.p || {}).stringValue]) a = d.p.stringValue === 'pro' ? 'pro' : a || 'plus'; }
  } catch (e) { console.error('firestore', e && e.message); }
  return a;
}
function clean(b) {
  const k = b && KIND[b.k] ? b.k : '', a = b && Array.isArray(b.m) ? b.m : []; if (!k || !a.length || a.length > 40) return null;
  const m = a.map(x => ({ role: x && x.r === 'a' ? 'assistant' : 'user', content: x && typeof x.t === 'string' ? x.t.trim() : '' }));
  if (m.some(x => !x.content) || m[0].role !== 'user' || m[m.length - 1].role !== 'user' || m.reduce((n, x) => n + x.content.length, 0) > KIND[k].len) return null;
  return { k, m };
}
const HD = { 'access-control-allow-origin': '*', 'cache-control': 'no-store' };
const js = (o, status) => new Response(JSON.stringify(o), { status: status || 200, headers: { ...HD, 'content-type': 'application/json' } });
/* xarajat mikrodollarda; oqim o'rtada uzilsa, chiqish belgilardan taxmin qilinadi */
const cost = (m, u, chars) => Math.ceil((u ? (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) * 1.25 + (u.cache_read_input_tokens || 0) * 0.1 : 0) * m.$[0] + Math.max(u ? u.output_tokens || 0 : 0, chars / 2) * m.$[1]);

export async function ai(req, env, ctx, now = Date.now()) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...HD, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'authorization, content-type', 'access-control-max-age': '86400' } });
  if (req.method === 'GET') return js({ on: !!env.ANTHROPIC_API_KEY });
  if (req.method !== 'POST') return js({ err: 'method' }, 405);
  if (!env.ANTHROPIC_API_KEY) return js({ err: 'off' }, 503);
  const raw = await req.text(); if (raw.length > 90000) return js({ err: 'long' }, 413);
  let b; try { b = clean(JSON.parse(raw)); } catch (e) { b = null; } if (!b) return js({ err: 'bad' }, 400);
  const token = (req.headers.get('authorization') || '').replace(/^Bearer /, ''), uid = await whoIs(token, now); if (!uid) return js({ err: 'auth' }, 401);
  const plan = await planOf(env, uid, token, now), own = plan === 'own', K = KIND[b.k], lim = own ? 0 : (QUOTA[plan] || {})[b.k] || 0; if (!own && !lim) return js({ err: 'plan' }, 402);
  const d = Math.floor((now + TZ) / DAY); let left = null;
  if (!own) {
    const c = await one(env, 'SELECT c FROM aicost WHERE d = ?1', d); if (c && c.c >= (Number(env.AI_DAILY_USD) || CAP) * 1e6) return js({ err: 'cap' }, 429);
    // bitta so'rovda sanaladi va tekshiriladi: parallel so'rovlar chegaradan o'tib ketmaydi
    const n = await one(env, 'INSERT INTO aiuse (uid, d, k, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT (uid, d, k) DO UPDATE SET n = n + 1 WHERE n < ?4 RETURNING n', uid, d, b.k, lim);
    if (!n) return js({ err: 'quota', lim }, 429); left = lim - n.n;
  }
  const back = async () => { if (!own) await env.DB.prepare('UPDATE aiuse SET n = n - 1 WHERE uid = ?1 AND d = ?2 AND k = ?3 AND n > 0').bind(uid, d, b.k).run(); };
  const spend = c => env.DB.prepare('INSERT INTO aicost (d, c) VALUES (?1, ?2) ON CONFLICT (d) DO UPDATE SET c = c + ?2').bind(d, c).run();
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, baseURL: env.ANTHROPIC_BASE_URL || undefined, timeout: 90000, maxRetries: 1 });
  const body = { model: K.m.id, max_tokens: K.max, system: SYSTEM, messages: b.m, output_config: { effort: K.effort } };
  // Sonnet xavfsizlik filtri javobni to'xtatsa, API boshqa modelda o'zi davom ettiradi (Haiku'da bu imkoniyat yo'q)
  const stream = K.m === HAIKU ? client.messages.stream(body) : client.beta.messages.stream({ ...body, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
  const enc = new TextEncoder(), { readable, writable } = new TransformStream(), w = writable.getWriter(); let gone = false, chars = 0;
  const put = o => gone ? null : w.write(enc.encode(JSON.stringify(o) + '\n')).catch(() => { gone = true; stream.abort(); }); // o'quvchi to'xtatdi yoki aloqa uzildi
  const run = async () => {
    let fin = null, start = null;
    try {
      for await (const e of stream) {
        if (e.type === 'message_start') start = e.message.usage;
        if (e.type === 'content_block_delta' && e.delta.type === 'text_delta') { chars += e.delta.text.length; await put({ t: e.delta.text }); }
        if (gone) break;
      }
      if (!gone) {
        fin = await stream.finalMessage();
        if (fin.stop_reason === 'refusal' || !chars) { await back(); await put({ err: fin.stop_reason === 'refusal' ? 'refusal' : 'empty' }); } else await put({ done: 1, left, cut: fin.stop_reason === 'max_tokens' ? 1 : 0 });
      }
    } catch (e) {
      if (!gone) {
        console.error('ai', b.k, e instanceof Anthropic.APIError ? e.status + ' ' + e.name : e && e.name);
        if (!chars) await back();
        await put({ err: e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError || (e instanceof Anthropic.BadRequestError && /credit/i.test(e.message)) ? 'off' : e instanceof Anthropic.RateLimitError ? 'busy' : 'fail' });
      }
    }
    const c = cost(K.m, fin ? fin.usage : start, chars); if (c) await spend(c);
    await w.close().catch(() => {});
  };
  const p = run().catch(e => console.error('ai', e && e.name)); if (ctx && ctx.waitUntil) ctx.waitUntil(p);
  return new Response(readable, { headers: { ...HD, 'content-type': 'application/x-ndjson; charset=utf-8' } });
}
