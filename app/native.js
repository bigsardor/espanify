// Espanify telefon ilovasi: telefon imkoniyatlarini sahifa kutgan shaklda beradi. data.js va app.js dan oldin yuklanadi.
(function () {
  'use strict';
  var N = window.EspanifyNative, ver = '2027-01-02-df1419';
  var APP = window.TILMIRA_APP = { version: ver, standalone: true, canInstall: false, offline: true, failed: false, update: '', native: N ? N.version() : '', busy: function () { return true; }, beforeReload: function () {}, onChange: function () {}, install: function () {} };
  var changed = function () { try { APP.onChange(); } catch (e) { /* jim */ } };
  document.documentElement.classList.add('standalone', 'm-app');
  try { var th = localStorage.getItem('espanify.theme'); if (th) document.documentElement.dataset.theme = th; } catch (e) { /* jim */ }
  if (!N) return;
  APP.check = function () { APP.update = 'check'; changed(); N.update(); };
  APP.apply = function () { try { APP.beforeReload(); } catch (e) { /* jim */ } N.restart(); };
  window.__upd = function (s) { APP.update = s === 'ready' ? 'ready' : ''; APP.failed = s === 'fail'; changed(); };

  /* ovoz: Android TextToSpeech -> speechSynthesis */
  var voices = [], us = {}, n = 0, vl = [];
  function load() { try { voices = JSON.parse(N.voices()).map(function (v) { return { name: v.name, lang: v.lang, voiceURI: v.name, localService: !v.net, default: false }; }); } catch (e) { voices = []; } }
  load();
  function U(t) { this.text = String(t || ''); this.lang = ''; this.rate = 1; this.pitch = 1; this.volume = 1; this.voice = null; this.onstart = this.onend = this.onerror = null; }
  var count = function () { return Object.keys(us).length; };
  var ss = {
    paused: false, onvoiceschanged: null,
    get speaking() { return count() > 0; }, get pending() { return count() > 1; },
    getVoices: function () { return voices.slice(); },
    addEventListener: function (k, f) { if (k === 'voiceschanged') vl.push(f); }, removeEventListener: function (k, f) { vl = vl.filter(function (x) { return x !== f; }); },
    speak: function (u) { var id = 'u' + (++n); us[id] = u; N.speak(id, u.text, u.lang || 'es-ES', u.voice ? u.voice.name : '', Number(u.rate) || 1, Number(u.pitch) || 1); },
    cancel: function () { var old = us; us = {}; N.hush(); Object.keys(old).forEach(function (k) { var u = old[k]; if (u.onerror) setTimeout(function () { u.onerror({ error: 'canceled' }); }, 0); }); },
    pause: function () {}, resume: function () {}
  };
  Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
  window.SpeechSynthesisUtterance = U;
  window.__tts = function (id, ev) {
    if (id === 'voices') { load(); vl.forEach(function (f) { f(); }); changed(); return; }
    var u = us[id]; if (!u) return;
    if (ev === 'start') { if (u.onstart) u.onstart({}); return; }
    delete us[id]; if (ev === 'end') { if (u.onend) u.onend({}); } else if (u.onerror) u.onerror({ error: 'synthesis-failed' });
  };

  /* nutqni tanish: Android SpeechRecognizer -> SpeechRecognition */
  var cur = null;
  if (!N.hasStt()) window.SpeechRecognition = window.webkitSpeechRecognition = undefined; else {
    var R = function () { this.lang = 'es-ES'; this.onstart = this.onresult = this.onerror = this.onend = null; };
    R.prototype.start = function () { if (cur) throw new Error('InvalidStateError'); cur = this; N.listen(this.lang); };
    R.prototype.stop = function () { if (cur === this) N.listenStop(); };
    R.prototype.abort = function () { if (cur === this) N.listenCancel(); };
    window.SpeechRecognition = window.webkitSpeechRecognition = R;
  }
  window.__stt = function (ev, x) {
    var r = cur; if (!r) return;
    if (ev === 'start') { if (r.onstart) r.onstart({}); return; }
    if (ev === 'part' || ev === 'final') { if (x && r.onresult) { var a = [{ transcript: x, confidence: 1 }]; a.isFinal = ev === 'final'; r.onresult({ resultIndex: 0, results: [a] }); } if (ev === 'part') return; }
    if (ev === 'error' && r.onerror) r.onerror({ error: x });
    cur = null; if (r.onend) r.onend({});
  };

  /* ulashish, nusxa olish, faylni saqlash */
  var b64 = function (b) { return new Promise(function (ok, no) { var f = new FileReader(); f.onload = function () { ok(String(f.result).split(',')[1]); }; f.onerror = no; f.readAsDataURL(b); }); };
  navigator.canShare = function () { return true; };
  navigator.share = function (o) {
    var f = o.files && o.files[0], t = [o.text, o.url].filter(Boolean).join('\n');
    if (!f) { N.share(t, '', '', ''); return Promise.resolve(); }
    return b64(f).then(function (d) { N.share(t, f.name, f.type, d); });
  };
  try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: function (t) { N.copy(String(t)); return Promise.resolve(); } }, configurable: true }); } catch (e) { /* asl holida qoladi */ }
  var click = HTMLAnchorElement.prototype.click, save = function (a) { fetch(a.href).then(function (r) { return r.blob(); }).then(function (b) { return b64(b).then(function (d) { N.share('', a.download || 'espanify', b.type || 'application/octet-stream', d); }); }).catch(function () {}); };
  var file = function (a) { return a && a.hasAttribute('download') && /^(blob|data):/.test(a.href); };
  HTMLAnchorElement.prototype.click = function () { if (file(this)) save(this); else click.call(this); };
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[download]'); if (file(a)) { e.preventDefault(); save(a); } }, true);
})();
