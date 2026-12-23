// Espanify service worker. FILES: yo'l -> sha256. Fayllar xesh bo'yicha saqlanadi, yangilanishda faqat o'zgarganlari yuklanadi.
const VERSION = '2026-12-23-19dd51';
const FILES = {
 "app.js": "sha256-8knKelHQrZdgGAQBvtvpGalQ7/qhHvEdma/BSJ63DS0=",
 "data.js": "sha256-Qrnuh36GD9nnlVJQIuYE4bwgqu8TrAthc35o+3o7msU=",
 "dele/a1.js": "sha256-LKWHvZD9Vs0FJwTk689UQfRpIGg5L92D6HRIv+ARpDA=",
 "dele/a2.js": "sha256-xTCULpLjdJVbWivhUuCXw0Aae07gMEyikTiOSeSGhxg=",
 "dele/b1.js": "sha256-t6/n+h2kcfLDcsrD9I8il2CPlC2iyWuGJZvXUOtRNf0=",
 "dele/b2.js": "sha256-YOVDqpzV4Y0nsgYJrZII7evNxdDu9lAi1ANzg9SZqis=",
 "dele/c1.js": "sha256-Tvuq0jGMRk8wk/J/0w31mLNoMaizYPsts3NwvC9GJ9M=",
 "dele/c2.js": "sha256-9FXh9o5I3m/gGPCCK2FndTYrKfusriXKiIOSXuPkvS4=",
 "fonts/fonts.css": "sha256-pxwJykKiT1h8ssvVUqojOaoR+ggUaM/9mip4ZjiaqBc=",
 "fonts/inter-cyrillic-ext.woff2": "sha256-Pb38gSNL14YGfXaZMfHQkGxo0oaA9kK1o/Lee0arsP4=",
 "fonts/inter-cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=",
 "fonts/inter-latin-ext.woff2": "sha256-i/sCWV9epbCGl5MAggfCs82fi+u0dgxT92HCPF2AsRA=",
 "fonts/inter-latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=",
 "fonts/sora-latin-ext.woff2": "sha256-COG6hby1Und4L1Z2avCUZ9/hjL7qSXBCAxAMV5esTMU=",
 "fonts/sora-latin.woff2": "sha256-gR4Rlm0p86Afyxmwh7YawGfTgGZaVa67f83yzaleSpM=",
 "grammar/a1.js": "sha256-xUhlxD8UXuryKFmG2VQpdNCCrFOUa0n5BcTa3oQLE5k=",
 "grammar/a2.js": "sha256-6yJ8xTyXKRrgYeXHwpwE0qF0kEQL/Aa70SPSt0+7+8Q=",
 "grammar/b1.js": "sha256-4Y8h9rUcnAwXefpod9gzqXHMmmB1h6xjpRuJVkQpA3M=",
 "grammar/b2.js": "sha256-1Jvrc25Ru4DHm606XQjKg0rF1mS94ZPIR0zl0rLfNDY=",
 "grammar/c1.js": "sha256-KNHMb2h8sNTfzqC54niJAR8/DZQ7z2vBq3/tAXSFtBA=",
 "grammar/c2.js": "sha256-UyzRETNzu/Q71N31ouTkXSM4JBMxKqeHq1Yqr++0czQ=",
 "icons/apple-180.png": "sha256-NQmSozSIO+rZcaP8GUGQGUxLI0NtNXlN9zojsf3g/1c=",
 "icons/icon-192.png": "sha256-YnQ6egxyX1OqOywGI7O+eNNGMxUdLTxQu4p8SOUjGV0=",
 "icons/icon-512.png": "sha256-N5Xfy9IEykyYL3iosDtvBVOZ6lDS0JdOSSe16jxVVpc=",
 "icons/maskable-512.png": "sha256-0C55aPCs6jcOpBOIEuzIumT+B2T6o4YTaO70NDHESzU=",
 "": "sha256-stBxmtF5PZafpFy9dFFH7dY1OqYAgsGjiahlfjXFMd8=",
 "listening/a1.js": "sha256-cs4wnrl8KgdG8jl4TBSaoMM+WW8usLUaxBpsR+kcba0=",
 "listening/a2.js": "sha256-9D3CtCKF9lU4jTucPCnFpsRlqaOJfKdhqkOqmKc0SFU=",
 "listening/b1.js": "sha256-y0b1p915hfXoSrmEvuEBUIjl0DFWYnsOc73G6s7BYRc=",
 "listening/b2.js": "sha256-h6xvq4xyimvZ4TAfUKxDEVMd5VaamteG79wzuxeLBck=",
 "listening/c1.js": "sha256-Hsvy3YNuSPxMGNnysjvFVtDsRk6MiSafi7ogGaHNhio=",
 "listening/c2.js": "sha256-I8ps4q1jV05NWrOhmaqM1Um0igYexHfgD9HRBPY9Q9E=",
 "manifest.webmanifest": "sha256-98oF+Ab84Y4jgArlwpWyhUrfimoMhkYXFkg4i88mVDE=",
 "reading/a1.js": "sha256-qgHYVEWUV1pzbPBh7h+0x0jllj7HvuKe1T+eTEgvqvM=",
 "reading/a2.js": "sha256-jdiT8MJmLc3I9XgTmf29dqMFCO7dwWA48ZRiQit+hWo=",
 "reading/b1.js": "sha256-WgZguQIKHUoFCaS2qfWr+iMe8w59vMZjs+F/Mha5dkU=",
 "reading/b2.js": "sha256-SkKKFILI4rR2kgolIZlOyuN6Xj9SXHexxNKVjAGOIPs=",
 "reading/c1.js": "sha256-ZudxQQcsTPejys55EPRWBbxco4P9/SH8FO5qNHRz+tw=",
 "reading/c2.js": "sha256-RWt8bI+3yihb8/HeNkj5aNV0jDF08S6hwc8Myj7L11c=",
 "shell.js": "sha256-WJcDc7wSbNtyB/zrOIw39NO9xJ1r8qYNt1AukTTL2zA=",
 "speaking/a1.js": "sha256-x3qxndnEKV+JmDM0fZXbWQanD9MYDZauRSxEznaHDwQ=",
 "speaking/a2.js": "sha256-i0NAWr7lGVbG8XX88ESaEdxVSlPETNCJ0ApdecE9Q/8=",
 "speaking/b1.js": "sha256-X/YOQUjORHajGme3PZ9xjEccaH5EJippJE2w2vhBbAY=",
 "speaking/b2.js": "sha256-ItwB7QlBxc+YuuP/DKUe/zWcn/Sbkmg2ydCXFsES83I=",
 "speaking/c1.js": "sha256-jcvYRZmiANUghHu6xY4LU9zypNp+851SIEICF8J7iuc=",
 "speaking/c2.js": "sha256-5+KT31e7SXOy8wWojwSbeOGbtenIOfRejpE0/15AWsQ=",
 "verbs.js": "sha256-yBoK/4TBYvJ34rfPO3ThL5KSap5jnUiBha8I02eMGRI=",
 "words/a1.js": "sha256-fv0hMudl37vwapKyZx7C6n6/HHLk9B501PRMUUB9kpM=",
 "words/a2.js": "sha256-HhNNIE4ieXLori30guZ8b+AbrIe5Dx4rDP2wENeh0U4=",
 "words/b1.js": "sha256-nexqsWdG4Y12mC6ZFye1aSaHXEOOrTTkK+bYbF1/DUs=",
 "words/b2.js": "sha256-pG5tDalNLYmvGU0UGEOWdNiHWL7hNQ9QYQXCZsqLzkM=",
 "words/c1.js": "sha256-MZmV22fbUSdRjI80NzBsz7fj0VweabfpVA2cgF66M5Q=",
 "words/c2.js": "sha256-mTu2oDKIyYO3Ixzek8kQWDWW4s0HE9hcqEPsGoc8CvE=",
 "writing/a1.js": "sha256-hBkYn6h3jiOXxZUQu92YKveh2gcLPGoonnQAAffe1Gg=",
 "writing/a2.js": "sha256-shgkqSig39cSWaq8ODpWDQ19f90iRkZuh5W0WRP/Vjk=",
 "writing/b1.js": "sha256-M4stIzeeKNPOqiiTg4u/ZtZ911sI82LKMJ3qUT78BsQ=",
 "writing/b2.js": "sha256-Ri4LcnW4cD5WjFsUyVR36dIZLUpaEPkmcLVFffMwnS0=",
 "writing/c1.js": "sha256-SYA1Zxj8Xn+jdHD9YYnAtE2JObYtl5LR8TMH140K3+o=",
 "writing/c2.js": "sha256-EBe7iyX79mDW8JshUZPyz0GBgsKWXxGDrd70K2XYHRg="
};
const CACHE = 'tilmira-files-1';
const BASE = new URL('./', self.location).href;
const key = p => BASE + '__f/' + encodeURIComponent(FILES[p]) + '/' + (p || 'index.html');
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), todo = Object.keys(FILES);
  const work = async () => {
    for (let p; (p = todo.shift()) !== undefined;) {
      if (await c.match(key(p))) continue;
      // integrity: yarim yangilangan sayt fayllari aralashib ketmaydi
      const r = await fetch(BASE + p, { cache: 'no-cache', integrity: FILES[p] });
      if (!r.ok) throw new Error(p + ' ' + r.status);
      await c.put(key(p), new Response(await r.blob(), { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream' } }));
    }
  };
  await Promise.all([work(), work(), work(), work(), work(), work()]);
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), keep = new Set(Object.keys(FILES).map(key));
  for (const r of await c.keys()) if (!keep.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(BASE)) return;
  let p = decodeURIComponent(new URL(r.url).pathname.slice(new URL(BASE).pathname.length));
  if (p === 'index.html') p = '';
  if (r.mode === 'navigate' && !(p in FILES)) p = '';
  if (!(p in FILES)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(key(p))).then(x => x || fetch(r)));
});
