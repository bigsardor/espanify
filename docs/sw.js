// Eski manzil: ilova keshini tozalaydi, endi faqat ko'chish sahifasi ochiladi. skipWaiting faqat eski ilova so'raganda (mock o'rtasida uzilmasin).
const C = 'espanify-bridge-1';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.add(new Request('./', { cache: 'reload' })))));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== C) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => { if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./'))); });
