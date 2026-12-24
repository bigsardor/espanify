// Espanify ilova qobig'i: o'rnatish, internetsiz ishlash, avtomatik yangilanish. app.js dan oldin yuklanadi.
(function () {
  'use strict';
  var sa = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var APP = window.TILMIRA_APP = { version: '2026-12-24-5eff90', standalone: sa, canInstall: false, offline: false, failed: false, update: '', busy: function () { return true; }, beforeReload: function () {}, onChange: function () {} };
  var prompt = null, reg = null, reloading = false, touched = false, wanted = false, last = Date.now();
  var changed = function () { try { APP.onChange(); } catch (e) { /* jim */ } };
  if (sa) document.documentElement.classList.add('standalone');
  ['pointerdown', 'keydown'].forEach(function (n) { window.addEventListener(n, function () { touched = true; }, { capture: true, passive: true }); });
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); prompt = e; APP.canInstall = true; changed(); });
  window.addEventListener('appinstalled', function () { prompt = null; APP.canInstall = false; changed(); });
  APP.install = function () { if (!prompt) return; var p = prompt; prompt = null; APP.canInstall = false; p.prompt(); p.userChoice.then(changed, changed); };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
  if (!('serviceWorker' in navigator)) { APP.failed = true; return; }
  var sw = navigator.serviceWorker;
  APP.apply = function () { if (reg && reg.waiting) { wanted = true; reg.waiting.postMessage('skip'); } else location.reload(); };
  // foydalanuvchiga xalaqit bermaydigan paytda yangilash: hali hech narsa bosilmagan yoki ilova yopib qo'yilgan
  var quiet = function () { if (APP.update === 'ready' && !APP.busy() && (!touched || document.visibilityState === 'hidden')) APP.apply(); };
  var ready = function () { APP.update = 'ready'; changed(); quiet(); };
  var watch = function (w) {
    if (!w) return;
    w.addEventListener('statechange', function () {
      if (w.state === 'installed') { APP.failed = false; if (sw.controller) ready(); }
      if (w.state === 'activated') { APP.offline = true; changed(); }
      if (w.state === 'redundant' && !APP.offline) { APP.failed = true; changed(); }
    });
  };
  APP.check = function () {
    last = Date.now(); if (!reg) return start();
    if (APP.update !== 'ready') { APP.update = 'check'; changed(); }
    var end = function () { if (APP.update === 'check') { APP.update = ''; changed(); } };
    return reg.update().then(function () { if (reg.waiting && sw.controller) ready(); else end(); }, end);
  };
  sw.addEventListener('controllerchange', function () {
    if (reloading || !APP.offline) return; // birinchi o'rnatishda qayta yuklash shart emas
    if (wanted || !APP.busy()) { reloading = true; try { APP.beforeReload(); } catch (e) { /* jim */ } location.reload(); } else { APP.update = 'ready'; changed(); }
  });
  function start() {
    return sw.register('sw.js', { updateViaCache: 'none' }).then(function (r) {
      reg = r; APP.failed = false; APP.offline = !!(r.active && sw.controller);
      watch(r.installing); r.addEventListener('updatefound', function () { watch(r.installing); });
      if (r.waiting && sw.controller) ready(); changed();
    }).catch(function () { APP.failed = !sw.controller; APP.offline = !!sw.controller; changed(); });
  }
  window.addEventListener('load', start);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') quiet(); else if (Date.now() - last > 6e5) APP.check();
  });
  setInterval(function () { if (document.visibilityState === 'visible') APP.check(); }, 36e5);
})();
