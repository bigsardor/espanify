// Yozuv (lotin, kirill, yangi alifbo) va yirik harflar: tanlovni eslab qoladi, oynasi, kerak bo'lsa kirill.js ni yuklaydi. Hamma sahifada <head> da turadi.
(function () {
  'use strict';
  var D = document, R = D.documentElement, src = D.currentScript.src.replace(/yozuv\.js.*$/, 'kirill.js'), st = { y: '', k: 0 }, lg = 'uz', busy = false;
  try { var s = JSON.parse(localStorage.getItem('espanify.yozuv') || '{}'); if (s.y === 'kir' || s.y === 'yangi') st.y = s.y; st.k = s.k ? 1 : 0; lg = (JSON.parse(localStorage.getItem('hablify.v1') || '{}') || {}).glang || 'uz'; } catch (e) { /* jim */ }
  if (/Cyrl/.test(R.lang)) st = { y: 'kir', k: st.k, fix: 1, old: st.y }; // sahifaning o'zi kirillcha yozilgan
  function paint() { // ingliz tilidagi tushuntirishlarda yozuv almashtirilmaydi
    R.classList.toggle('yirik', !!st.k); var want = lg === 'en' && !st.fix ? '' : st.y, K = window.KIR;
    if (!want) { if (K) K.stop(); return; }
    if (K) { if (!K.on || K.mode !== want) K.start(want); return; }
    window.KIR_GO = want; if (busy) return; busy = true;
    if (D.readyState === 'loading') { D.write('<script src="' + src + '"><\/script>'); return; }
    var e = D.createElement('script'); e.src = src; e.onload = function () { busy = false; paint(); }; e.onerror = function () { busy = false; e.remove(); }; D.head.appendChild(e);
  }
  function save() { try { localStorage.setItem('espanify.yozuv', JSON.stringify({ y: st.fix ? st.old : st.y, k: st.k })); } catch (e) { /* jim */ } paint(); }
  var OPT = [['', 'O\'zbekcha', 'Lotin yozuvi'], ['kir', 'Ўзбекча', 'Кирилл ёзуви'], ['yangi', 'Özbekça', 'Yangi alifbo: ş, ç, ö, ğ']];
  function body() {
    return '<h2 id="yz-h">Yozuv va harflar</h2>' + (st.fix ? '' : '<div class="yz-o" role="group" aria-labelledby="yz-h">' + OPT.map(function (o) { return '<button type="button" translate="no" data-yz-set="' + o[0] + '" aria-pressed="' + (st.y === o[0]) + '"><b>' + o[1] + '</b><span>' + o[2] + '</span></button>'; }).join('') + '</div><p>Ispancha matnlar o\'zgarmaydi. Yangi alifbo 2027-yil 22-apreldan kuchga kiradi.</p>')
      + '<button type="button" class="yz-k" role="switch" data-yz-k aria-checked="' + !!st.k + '"><span>Yirik harflar</span><i aria-hidden="true"></i></button><button type="button" class="yz-x" data-yz-x>Tayyor</button>';
  }
  function open() {
    var d = D.createElement('dialog'); d.id = 'yz'; d.setAttribute('aria-labelledby', 'yz-h'); d.innerHTML = body(); D.body.appendChild(d);
    d.addEventListener('close', function () { d.remove(); }); d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); d.showModal();
  }
  D.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-yz],[data-yz-set],[data-yz-k],[data-yz-x]'); if (!t) return;
    if (t.hasAttribute('data-yz')) { open(); return; }
    var d = D.getElementById('yz'); if (t.hasAttribute('data-yz-x')) { d.close(); return; }
    var k = t.hasAttribute('data-yz-k'); if (k) st.k = st.k ? 0 : 1; else { st.y = t.getAttribute('data-yz-set'); if (st.y && lg !== 'uz') { lg = 'uz'; if (window.YZ.onuz) window.YZ.onuz(); } }
    save(); d.querySelectorAll('[data-yz-set]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-yz-set') === st.y); }); d.querySelector('[data-yz-k]').setAttribute('aria-checked', !!st.k);
    if (window.YZ.onset) window.YZ.onset();
  });
  window.YZ = {
    onuz: null, onset: null, open: open,
    lang: function (l) { if (l !== lg) { lg = l; paint(); } },
    t: function (s) { return window.KIR && window.KIR.on ? window.KIR.conv(s) : s; },
    name: function () { return OPT.filter(function (o) { return o[0] === st.y; })[0][1] + (st.k ? ', yirik' : ''); },
    btn: '<button type="button" class="yz-b" data-yz translate="no" aria-label="Yozuv va harf o\'lchami · Ёзув"><b>Aa</b>Ўз</button>'
  };
  var c = D.createElement('style'); c.textContent = '.yz-b{display:inline-flex;align-items:center;gap:5px;flex:none;min-height:36px;padding:5px 11px;border-radius:99px;border:0;background:rgba(0,0,0,.2);color:inherit;font:700 14px/1.3 Inter,system-ui,sans-serif;cursor:pointer}.yz-b b{font-size:16px}'
    + '#yz{width:min(420px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;border:0;border-radius:22px;padding:22px;background:var(--bg);color:var(--ink);font:16px/1.45 Inter,system-ui,sans-serif}#yz::backdrop{background:rgba(20,5,8,.6)}#yz h2{font-size:22px;margin:0 0 14px}#yz p{margin:10px 2px 14px;font-size:14px;color:var(--mut)}'
    + '.yz-o{display:grid;gap:8px}#yz button{font:inherit;color:inherit;cursor:pointer}.yz-o button{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:2px 12px;min-height:54px;padding:12px 16px;border-radius:14px;border:2px solid var(--line);background:var(--bg);text-align:left}.yz-o b{font-size:18px}.yz-o span{font-size:14px;color:var(--mut)}.yz-o button[aria-pressed=true]{border-color:var(--red);background:color-mix(in srgb,var(--red) 9%,var(--bg))}'
    + '#yz .yz-k{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:54px;padding:10px 16px;border-radius:14px;border:0;background:var(--card);font-weight:700}.yz-k i{flex:none;width:48px;height:28px;border-radius:99px;background:var(--mut);position:relative;transition:background-color .15s}.yz-k i:after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .15s}.yz-k[aria-checked=true] i{background:#137a43}.yz-k[aria-checked=true] i:after{transform:translateX(20px)}#yz .yz-x{width:100%;min-height:50px;margin-top:14px;border:0;border-radius:14px;background:var(--redbg);color:#fff;font-weight:700}'
    // yirik harflar: butun sahifa kattalashadi, ekran balandligiga bog'langan qutilar esa o'z o'lchamida qoladi
    + '.yirik body{zoom:1.18}@media(max-width:350px){.yirik body{zoom:1.1}}.yirik .obw,.yirik .fs,.yirik .m-hi,.yirik.m-app #view{min-height:calc(100vh/1.18)}.yirik #au,.yirik #gm-sh,.yirik #yz{max-width:calc(100vw/1.18 - 24px);max-height:calc(100vh/1.18 - 24px)}.yirik .rmain{max-height:calc(100vh/1.18 - 92px)!important}'
    + '@media(max-width:379px),(min-width:861px) and (max-width:1080px){header:has(.chips) .logo{font-size:0;gap:0}}.ln-top .yz-b{order:3;background:rgba(0,0,0,.1)}.ln-top .ln-mini{margin-left:auto}@media(max-width:470px){.yirik header:has(.chips) .logo{font-size:0;gap:0}}.ln-top .wrap{gap:10px}.m-hi .yz-b{align-self:flex-end;margin:-10px 0 -4px;background:var(--card)}@media print{.yz-b{display:none}}'
    + '.yirik nav.bot a{font-size:10.5px;letter-spacing:-.03em}.yirik .ln-ph{zoom:.85}@media(max-width:470px){.yirik .ln-top .logo{font-size:0;gap:0}.yirik .hero .stats{grid-template-columns:repeat(2,minmax(min-content,1fr))}}@media(min-width:861px) and (max-width:1250px){.yirik header:has(.chips) .logo{font-size:0;gap:0}.yirik nav.top{gap:0}.yirik nav.top a{padding-inline:5px;font-size:13px}}';
  D.head.appendChild(c); paint();
})();
