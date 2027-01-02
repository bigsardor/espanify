// Yozuvlar tekshiruvi: kesilgan, ekrandan chiqqan, ustma-ust tushgan yoki qutisidan oshgan matnni haqiqiy Chrome'da topadi.
// node check.js <yig'ilgan sayt papkasi> [--only=home,app-home] [--shots=papka] [--jobs=4] [--part=1/3]
// Saytdagi barcha sahifa va tugmalarni o'zi bosib chiqadi, har holatni bir nechta ekran kengligida o'lchaydi. Xato topilsa 1 bilan tugaydi.
const pw = (() => { for (const m of ['playwright', 'playwright-core']) try { return require(m); } catch (e) { /* keyingisi */ } throw new Error('playwright topilmadi'); })();
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || '.'), opt = k => (process.argv.find(x => x.startsWith('--' + k + '=')) || '').split('=')[1] || '';
const shots = opt('shots'), only = opt('only').split(',').filter(Boolean), JOBS = Number(opt('jobs')) || 4;
if (shots) fs.mkdirSync(shots, { recursive: true });
const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };
const srv = http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f += '/index.html'; if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
  fs.readFile(f, (e, b) => { if (!e && /app\.js$/.test(f)) b = b.toString().replace('/* /LK-ENGINE */', () => 'window.TE = c => eval(c);'); r.writeHead(e ? 404 : 200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' }); r.end(e ? '' : b); });
});

/* ---------- sahifa ichida ishlaydigan o'lchov ---------- */
function measure() {
  const W = document.documentElement.clientWidth, out = [], items = [], seen = new Set();
  const name = e => { const a = []; for (let x = e; x && x !== document.body && a.length < 3; x = x.parentElement) { a.unshift(x.tagName.toLowerCase() + (x.id ? '#' + x.id : '') + (typeof x.className === 'string' && x.className.trim() ? '.' + x.className.trim().split(/\s+/).slice(0, 2).join('.') : '')); if (x.id) break; } return a.join('>'); };
  const add = (k, e, t, px) => { const key = k + name(e) + t; if (seen.has(key)) return; seen.add(key); const r = e.getBoundingClientRect(); out.push({ k, at: name(e), t: t.replace(/\s+/g, ' ').slice(0, 70), px: Math.round(px), y: Math.round(r.top + scrollY) }); };
  const CS = new Map(), cs = e => CS.get(e) || (CS.set(e, getComputedStyle(e)), CS.get(e));
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), rg = document.createRange();
  const dlg = [...document.querySelectorAll('dialog[open]')].pop(), HID = /^(SCRIPT|STYLE|TITLE|DESC|OPTION|TEXTAREA|NOSCRIPT)$/i;
  for (let n; (n = tw.nextNode());) {
    const e = n.parentElement, s = n.data.trim(); if (!s || HID.test(e.tagName) || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    if (dlg && !dlg.contains(e)) continue;
    rg.selectNodeContents(n); const svg = e.closest('svg'), rects = [...(svg ? [e.getBoundingClientRect()] : rg.getClientRects())].filter(r => r.width > 1 && r.height > 1); if (!rects.length) continue;
    let fixed = null, skip = false; const clips = [];
    let pos = cs(e).position, xs = true, ys = true, box = null, bx = true, by = true, face = null, flip = 1;
    for (let a = e; a && a !== document.documentElement; a = a.parentElement) {
      const c = cs(a);
      if (c.clipPath !== 'none' && /inset\(50%|inset\(100%/.test(c.clipPath) || (c.position === 'absolute' && a.offsetWidth <= 1)) { skip = true; break; } // faqat ekran o'quvchi uchun
      if (c.transform !== 'none' && c.transform.startsWith('matrix3d') && Number(c.transform.slice(9).split(',')[10]) < 0) flip = -flip;
      if (c.backfaceVisibility === 'hidden') face = a; // aylanadigan kartaning orqa tomoni ko'rinmaydi
      const inside = a === e || pos !== 'absolute' && pos !== 'fixed' || (pos === 'absolute' && (c.position !== 'static' || c.transform !== 'none'));
      if (a !== document.body && inside && !(c.display === 'inline')) {
        const ox = c.overflowX, oy = c.overflowY, sv = a.tagName === 'svg';
        if (sv ? ox !== 'visible' : ox !== 'visible' || oy !== 'visible') {
          const hx = ox === 'hidden' || ox === 'clip', hy = oy === 'hidden' || oy === 'clip';
          clips.push({ a, x: xs && hx, y: ys && hy, el: c.textOverflow === 'ellipsis' || c.webkitLineClamp !== 'none' });
          if (!hx) xs = false; if (!hy) ys = false;
        }
        if (!box && !svg && a !== e.closest('p,li') && (c.backgroundColor !== 'rgba(0, 0, 0, 0)' || c.backgroundImage !== 'none' || parseFloat(c.borderLeftWidth) > 0 && c.borderLeftStyle !== 'none')) { box = a; bx = xs; by = ys; }
      }
      if (inside && a !== e) pos = c.position; else if (a === e) pos = c.position;
      if (c.position === 'fixed' || c.position === 'sticky') { fixed = fixed || a; if (c.position === 'fixed') break; }
    }
    if (skip || face && flip < 0) continue;
    const fs_ = parseFloat(cs(e).fontSize);
    for (const r0 of rects) {
      // satr balandligini harflarning o'zigacha qisqartiramiz
      const pad = Math.max(0, (r0.height - fs_ * .8) / 2), r = { left: r0.left, right: r0.right, top: r0.top + pad, bottom: r0.bottom - pad };
      for (const c of clips) {
        const b = c.a.getBoundingClientRect(), L = c.a.tagName === 'svg' ? 0 : c.a.clientLeft, T = c.a.tagName === 'svg' ? 0 : c.a.clientTop, x0 = b.left + L, x1 = b.right - L, y0 = b.top + T, y1 = b.bottom - T;
        const dx = c.x ? Math.max(x0 - r.left, r.right - x1) : 0, dy = c.y ? Math.max(y0 - r.top, r.bottom - y1) : 0;
        if (dx > 1.5 || dy > 2) { add(c.el ? 'uch nuqta bilan qisqargan' : 'kesilgan', e, s, Math.max(dx, dy)); }
      }
      if (xs && !clips.some(c => c.x)) { const d = Math.max(-r.left, r.right - W); if (d > 1.5) add('ekrandan chiqqan', e, s, d); }
      if (box ) { const b = box.getBoundingClientRect(), d = bx ? Math.max(b.left - r.left, r.right - b.right) : 0, v = by ? Math.max(b.top - r.top, r.bottom - b.bottom) : 0; if (d > 1.5 || v > 2) add('qutisidan oshgan', e, s, Math.max(d, v)); }
      const hidden = clips.some(c => { const b = c.a.getBoundingClientRect(); return r.right <= b.left || r.left >= b.right || r.bottom <= b.top || r.top >= b.bottom; }); // aylantiriladigan quti ichida ko'rinmay turgani
      if (!hidden) items.push({ e, s, r, fixed });
    }
  }
  items.sort((a, b) => a.r.top - b.r.top);
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length && items[j].r.top < items[i].r.bottom; j++) {
    const a = items[i], b = items[j]; if (a.e === b.e && a.s === b.s || a.fixed !== b.fixed) continue;
    const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (w > 2 && h > 2.5) add('ustma-ust', b.e, a.s.slice(0, 32) + ' × ' + b.s.slice(0, 32), Math.min(w, h));
  }
  // birinchi ekranda: matn ustini rasm yoki tugma yopib turganmi
  for (const { e, s, r, fixed } of items) {
    if (fixed || r.top < 0 || r.bottom > innerHeight) continue; const x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2; if (x < 0 || x >= W) continue;
    const t = document.elementFromPoint(x, y); if (!t || t === e || t.contains(e) || e.contains(t)) continue;
    let f = false; for (let a = t; a; a = a.parentElement) if (/fixed|sticky/.test(cs(a).position)) f = true; if (f || cs(e).pointerEvents === 'none') continue;
    const lab = e.closest('label,button,a'); if (lab && lab.contains(t)) continue;
    add('ustini yopgan: ' + name(t), e, s, 0);
  }
  if (document.documentElement.scrollWidth > W + 1) out.push({ k: 'sahifa yonga suriladi', at: 'html', t: '', px: document.documentElement.scrollWidth - W, y: 0 });
  return out;
}

function zoom(k) {
  const a = [...document.querySelectorAll('body, body *:not(svg *)')];
  if (!k) { a.forEach(e => { if (e.dataset.z0 != null) { e.style.fontSize = e.dataset.z0; delete e.dataset.z0; if (!e.getAttribute('style')) e.removeAttribute('style'); } }); return; }
  const v = a.map(e => parseFloat(getComputedStyle(e).fontSize)); a.forEach((e, i) => { e.dataset.z0 = e.style.fontSize; e.style.setProperty('font-size', v[i] * k + 'px', 'important'); });
}

/* ---------- nimalar ochiladi ---------- */
const day = new Date(Date.now() + 18e6).toISOString().slice(0, 10), LVS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const st = o => Object.assign({ v: 1, placed: true, goal: 'multilevel', lvl: 2, target: 4, nick: 'Sardor', daily: 30, start: '2026-12-01', glang: 'uz', xp: 340, hz: { on: 1, t: day } }, o);
const big = st({ nick: 'Muhammadabdurahmon Xo\'jaqulov', lvl: 5, target: 6, goal: 'siele', xp: 131400, days: { [day]: 1250 }, st: { cur: 365, best: 365, last: day }, daily: 180, exam: '2027-12-30' });
const P = { SITE: [320, 360, 390, 600, 768, 900, 1024, 1280], APP: [320, 360, 412, 600] };
const R = ['home', 'learn', 'plan', 'mock', 'tracker', 'board', 'grammar', 'reading', 'listening', 'writing', 'speaking', 'vocab', 'dict', 'dict/casa', 'verbs', 'cloze', 'errors', 'daily', 'audio', 'course', 'qiziqish', 'qiziqish/futbol', 'qiziqish/musiqa-1', 'xatolar', 'hikoya', 'scenes', 'games', 'bellashuv', 'bellashuv/AQMOCg8cDBYCRxBNdWhhbW1hZGFiZHVyYWhtcg', 'yutuqlar', 'imtihon', 'app', 'tariflar', 'repetitor', 'tashriflar', 'birinchi-dars', 'speaking/ai', 'speaking/drills'];
const jobs = [], xmD = n => new Date(Date.now() + 18e6 + n * 864e5).toISOString().slice(0, 10);
for (const [pre, url, ws] of [['', '/', P.SITE], ['app-', '/app/index.html', P.APP]]) {
  const RR = pre ? R.concat('mashq', 'profil') : R;
  for (const [n, yz] of [['kirill', { y: 'kir', k: 0 }], ['yirik', { y: 'kir', k: 1 }], ['yangi-alifbo', { y: 'yangi', k: 0 }]]) for (let i = 0; i < 4; i++) jobs.push({ n: pre + n + '-' + (i + 1), url, ws: [320, 360, 390, 900, 1280].filter(w => !pre || w < 700), s: i ? st({ lvl: 3 }) : null, ls: { 'espanify.yozuv': JSON.stringify(yz) }, rs: i ? RR.filter((r, k) => k % 3 === i - 1) : ['home'] });
  jobs.push({ n: pre + 'kirish', url, ws, s: null, rs: ['home'], click: true });
  for (let l = 0; l < 7; l++) jobs.push({ n: pre + 'daraja-' + LVS[l], url, ws, s: st({ lvl: l, target: Math.min(6, l + 2) }), rs: ['home', 'plan', 'course', 'board'] });
  for (let t = 1; t < 7; t++) jobs.push({ n: pre + 'maqsad-' + LVS[t], url, ws, s: st({ lvl: t - 1, target: t }), rs: ['home'] });
  jobs.push({ n: pre + 'imtihon-rejasi', url, ws, s: st({ lvl: 3, examApprox: xmD(70), mocks: [1, 2, 3].map(i => ({ ex: 'multilevel-' + i, at: xmD(-i * 9), total: '44/75', label: 'B1 dan past', pct: 58, parts: [] })) }), rs: ['home', 'plan'] });
  jobs.push({ n: pre + 'imtihon-rejasi-2', url, ws, s: st({ lvl: 1, daily: 120, exam: xmD(18) }), rs: ['home', 'plan'] });
  jobs.push({ n: pre + 'katta-sonlar', url, ws, s: big, rs: RR });
  jobs.push({ n: pre + 'bepul', url, ws, s: st({ lvl: 1 }), rs: RR });
  jobs.push({ n: pre + 'bellashuv-natija', url, ws, s: st({ lvl: 1 }), ls: { 'espanify.duel': "{\"n\": \"Muhammadabdurahm\", \"t\": 0, \"g\": [[\"3.14.10.15.28.12.22.583\", 22, 583, 1], [\"2.0.20.12.27.19.22.583\", 9, 612, 0]]}" }, rs: ['bellashuv/AQMOCg8cDBYCRxBNdWhhbW1hZGFiZHVyYWhtcg', 'bellashuv/AQIAFAwbExYCRxBNdWhhbW1hZGFiZHVyYWhttQ', 'bellashuv/AgMOCg8cDBYCRxBNdWhhbW1hZGFiZHVyYWhtDQJZEFh1c2hudWRhYmVnaW14b27e'] }); // chaqiruv yuborish, do'st yutgani, yakuniy natija
  const xkM = Object.assign(Object.fromEntries(['casa', 'mesa', 'libro', 'agua', 'padre', 'ventana', 'comer'].map(w => ['w|' + w, [1, '2026-12-01', '2026-12-01']])), { 'v|tener|2|0': [2, '2026-12-01', '2026-12-01'], 'v|ser|0|3': [1, '2026-12-01', '2026-12-01'], 'g|articulos|p1': [1, '2026-12-01', '2026-12-01'], 'g|articulos|t2': [1, '2026-12-01', '2026-12-01'] });
  jobs.push({ n: pre + 'xatolar-oyin', url, ws, s: st({ lvl: 2, pr: { xk: { m: xkM } } }), rs: ['home', 'xatolar'], click: true }); // ochiq o'yin va bosh sahifadagi karta
  jobs.push({ n: pre + 'xatolar-natija', url, ws, s: st({ lvl: 2, pr: { xk: { m: {}, d: day, s: day, ok: 9, n: 12, c: 3 } } }), rs: ['xatolar'] });
  for (const r of RR) jobs.push({ n: pre + r.replace('/', '-'), url, ws, s: st({ lvl: 3 }), rs: [r], own: true, click: true, links: true });
}
const pages = fs.existsSync(path.join(root, 'sitemap.xml')) ? [...fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/[^/]+(\/[^<]+)<\/loc>/g)].map(m => m[1]) : [];
if (pages.length) for (let i = 0; i < 3; i++) jobs.push({ n: 'google-sahifalari-' + (i + 1), ws: [320, 390, 900, 1280], pages: pages.filter((x, j) => j % 3 === i) });

/* ---------- yurish ---------- */
const found = new Map(); let states = 0, away = 0; const bad = [];
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const U = 'http://127.0.0.1:' + srv.address().port, b = await pw.chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  async function run(j) {
    const c = await b.newContext({ viewport: { width: j.ws[0], height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce', timezoneId: 'Asia/Tashkent' }), p = await c.newPage(); p.setDefaultTimeout(8000);
    await p.route(u => !u.href.startsWith(U), r => r.abort()); p.on('dialog', d => d.dismiss().catch(() => {}));
    p.on('pageerror', e => bad.push(j.n + ': JS xatosi ' + e.message));
    await p.addInitScript(s => { window.VT_TEST = 1; if (/^http/.test(location.href) && s && !sessionStorage.seeded) { sessionStorage.seeded = 1; localStorage.setItem('hablify.v1', s); } }, j.s ? JSON.stringify(j.s) : '');
    if (j.ls) await p.addInitScript(o => { if (/^http/.test(location.href)) for (const k in o) localStorage.setItem(k, o[k]); }, j.ls);
    const sigs = new Set();
    const look = async where => {
      const sig = await p.evaluate(() => { const t = []; document.querySelectorAll('body *').forEach(e => { if (!e.closest('svg')) t.push(e.tagName + e.className); }); return location.hash.split('/')[0] + t.join().replace(/\d+/g, ''); }); if (sigs.has(sig)) return; sigs.add(sig); states++;
      for (const w of j.ws) {
        await p.setViewportSize({ width: w, height: w < 700 ? 780 : 800 }); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
        const got = await p.evaluate(measure);
        if (j.url === '/app/index.html' && w === 360) { // telefon sozlamasida shrift kattalashtirilgan (ilova 120% gacha qabul qiladi)
          await p.evaluate(zoom, 1.2); got.push(...(await p.evaluate(measure)).map(x => ({ ...x, k: 'katta shriftda: ' + x.k }))); await p.evaluate(zoom, 0);
        }
        for (const x of got) {
          const key = (j.url === '/app/index.html' ? 'app ' : '') + x.k + '|' + x.at + (/svg/.test(x.at) ? x.t : ''); let f = found.get(key);
          if (!f) { f = { ...x, n: 0, w: new Set(), where: j.n + ' ' + where }; found.set(key, f); if (shots) { f.shot = String(found.size).padStart(3, '0') + '.png'; await p.evaluate(y => window.scrollTo(0, y - 300), x.y); await p.screenshot({ path: path.join(shots, f.shot) }).catch(() => {}); } }
          f.n++; f.w.add(w); if (x.px > f.px) f.px = x.px;
        }
      }
      await p.setViewportSize({ width: j.ws[0], height: 780 });
    };
    const settle = () => p.waitForTimeout(130);
    try {
      if (j.pages) { for (const u of j.pages) { await p.goto(U + u); await p.evaluate(() => document.fonts.ready); await look(u); } return; }
      const open1 = async (r, clean) => { await p.goto(U + '/robots.txt'); if (clean) await reseed(); await p.goto(U + j.url + '#' + r); if (j.own) await p.evaluate(() => { TE('MQOWN = true; render()'); }); await p.evaluate(() => document.fonts.ready); await settle(); };
      const open = async (...a) => { for (let k = 0; ; k++) try { return await open1(...a); } catch (e) { if (k > 1 || !/context was destroyed|navigat/i.test(e.message)) throw e; await p.waitForTimeout(400); } };
      const reseed = () => p.evaluate(s => { if (s) localStorage.setItem('hablify.v1', s); else localStorage.clear(); }, j.s ? JSON.stringify(j.s) : '');
      const queue = j.rs.slice(), done = new Set();
      while (queue.length) {
        const r = queue.shift(); if (done.has(r)) continue; done.add(r);
        await open(r); await look('#' + r);
        if (j.links && !r.includes('/')) { // har bo'limdan bir nechta ichki sahifa
          const a = await p.$$eval('#view a[href^="#"]', x => x.map(y => y.getAttribute('href').slice(1)).filter(h => h.includes('/'))); const k = a.filter(h => h.split('/')[0] === r), pick = [...new Set(k)]; for (const h of [pick[0], pick[pick.length >> 1], pick[pick.length - 1]]) if (h) queue.push(h);
        }
        if (!j.click) continue;
        // har xil tugmani bir martadan bosamiz, ochilgan oynadagi yangi tugmalarni ham (3 qadamgacha)
        const tried = new Set(), list = () => p.$$eval('button[data-a],[data-a][role=button]', x => x.filter(y => y.checkVisibility() && !y.disabled).map(y => y.dataset.a));
        const walk = async trail => {
          for (const a of [...new Set(await list())]) { if (tried.has(a) || /^(apUpdate|apReload)$/.test(a)) continue; tried.add(a); todo.push(trail.concat(a)); }
        };
        const todo = []; await walk([]);
        for (let i = 0; i < todo.length && i < 90; i++) {
          const t = todo[i], step = async () => { await open(r, true); let okk = true;
          for (const a of t) { const did = await p.evaluate(a => { const e = [...document.querySelectorAll('[data-a="' + a + '"]')].filter(y => y.checkVisibility() && !y.disabled), d = [...document.querySelectorAll('dialog[open]')].pop(), x = d && e.find(y => d.contains(y)) || e[0]; if (!x) return false; x.click(); return true; }, a).catch(() => false); if (!did) { okk = false; break; } await settle(); }
          if (!okk) return; await look('#' + r + ' → ' + t.join(' → ')); if (t.length < 4) await walk(t); };
          for (let k = 0; ; k++) try { await step(); break; } catch (e) { if (!/context was destroyed|navigat/i.test(e.message)) throw e; if (k) { away++; break; } } // tugma boshqa sahifaga olib ketdi
        }
      }
    } catch (e) { bad.push(j.n + ': ' + e.message.split('\n')[0]); } finally { await c.close(); }
  }
  const [pi, pn] = (opt('part') || '1/1').split('/').map(Number);
  const q = jobs.filter((j, i) => only.length ? only.includes(j.n) : i % pn === pi - 1), t0 = Date.now();
  if (!q.length) { console.log('Bunday bo\'lim yo\'q. Bor:', jobs.map(j => j.n).join(', ')); process.exit(2); }
  await Promise.all(Array.from({ length: JOBS }, async () => { for (let j; (j = q.shift());) { const t = Date.now(); await run(j); if (process.env.V) console.log(j.n, ((Date.now() - t) / 1000).toFixed(1)); } }));
  await b.close(); srv.close();
  const L = [...found.values()].sort((a, b) => a.k.localeCompare(b.k) || b.n - a.n);
  for (const f of L) console.log('✗ ' + f.k + ' (' + f.px + 'px, kenglik ' + [...f.w].sort((a, b) => a - b).join('/') + ') ' + f.at + ' «' + f.t + '» [' + f.where + ']' + (f.shot ? ' ' + f.shot : ''));
  for (const x of new Set(bad)) console.log('✗ ' + x);
  console.log((L.length || bad.length ? 'XATO: ' + (L.length + new Set(bad).size) + ' ta joy' : 'HAMMASI JOYIDA') + ' · ' + states + ' holat, ' + (away ? away + ' ta tugma boshqa sahifaga olib ketdi, ' : '') + Math.round((Date.now() - t0) / 1000) + ' s'); process.exit(L.length || bad.length ? 1 : 0);
})();
