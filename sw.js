// Espanify service worker. FILES: yo'l -> sha256. Fayllar xesh bo'yicha saqlanadi, yangilanishda faqat o'zgarganlari yuklanadi.
const VERSION = '2027-01-02-2f625b';
const FILES = {
 "app.js": "sha256-w/F7HBw/R4/PwB7VglUkE0zpu2XsOYodJBFkmxAQLLY=",
 "data.js": "sha256-oec/QDjZs4yURPMj5VwDzGEldKyAdbWK6b+lQ89jnws=",
 "dele/a1.js": "sha256-LKWHvZD9Vs0FJwTk689UQfRpIGg5L92D6HRIv+ARpDA=",
 "dele/a2.js": "sha256-xTCULpLjdJVbWivhUuCXw0Aae07gMEyikTiOSeSGhxg=",
 "dele/b1.js": "sha256-t6/n+h2kcfLDcsrD9I8il2CPlC2iyWuGJZvXUOtRNf0=",
 "dele/b2.js": "sha256-YOVDqpzV4Y0nsgYJrZII7evNxdDu9lAi1ANzg9SZqis=",
 "dele/c1.js": "sha256-Tvuq0jGMRk8wk/J/0w31mLNoMaizYPsts3NwvC9GJ9M=",
 "dele/c2.js": "sha256-9FXh9o5I3m/gGPCCK2FndTYrKfusriXKiIOSXuPkvS4=",
 "dele/ml1.js": "sha256-ywFrYVDhu2TGJHa9ISVXivVf38u3wl7BFMkm9461Puw=",
 "dele/ml2.js": "sha256-T7pGRaRni33TQ3nmwyVmEm1IJjqDPD0+7WmEY+e086o=",
 "dele/ml3.js": "sha256-eINTLAD5tTxvNx8osMB/A2BzQZ3Q8h2nX02A1IPPAl8=",
 "dele/ml4.js": "sha256-6ergQuc7/yXjgoTXbXmd9Hi1DHM7qm4d7SSmAEtsf0o=",
 "dele/ml5.js": "sha256-/UtI/xgfKQdYy7BrlHPJySbriUK1wq1c8F7GT6+81Ug=",
 "fonts/fonts.css": "sha256-B09DVNnLTl7ARbbw0DR7f20BXzoWQ+IeUXk/cFRdYEs=",
 "fonts/inter-cyrillic-ext.woff2": "sha256-Pb38gSNL14YGfXaZMfHQkGxo0oaA9kK1o/Lee0arsP4=",
 "fonts/inter-cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=",
 "fonts/inter-latin-ext.woff2": "sha256-i/sCWV9epbCGl5MAggfCs82fi+u0dgxT92HCPF2AsRA=",
 "fonts/inter-latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=",
 "fonts/sora-latin-ext.woff2": "sha256-COG6hby1Und4L1Z2avCUZ9/hjL7qSXBCAxAMV5esTMU=",
 "fonts/sora-latin.woff2": "sha256-gR4Rlm0p86Afyxmwh7YawGfTgGZaVa67f83yzaleSpM=",
 "grammar/a1.js": "sha256-xUhlxD8UXuryKFmG2VQpdNCCrFOUa0n5BcTa3oQLE5k=",
 "grammar/a2.js": "sha256-hYgOt4hKHuovoQGKLcbkYWf2VDT6BP/Oq8ogA+FbRpo=",
 "grammar/b1.js": "sha256-4Y8h9rUcnAwXefpod9gzqXHMmmB1h6xjpRuJVkQpA3M=",
 "grammar/b2.js": "sha256-dA7CCEiELUBhmirrrWAjR4iQw5VxfbHp5ndlOstZ+Ds=",
 "grammar/c1.js": "sha256-KNHMb2h8sNTfzqC54niJAR8/DZQ7z2vBq3/tAXSFtBA=",
 "grammar/c2.js": "sha256-UyzRETNzu/Q71N31ouTkXSM4JBMxKqeHq1Yqr++0czQ=",
 "icons/apple-180.png": "sha256-NQmSozSIO+rZcaP8GUGQGUxLI0NtNXlN9zojsf3g/1c=",
 "icons/icon-192.png": "sha256-YnQ6egxyX1OqOywGI7O+eNNGMxUdLTxQu4p8SOUjGV0=",
 "icons/icon-512.png": "sha256-N5Xfy9IEykyYL3iosDtvBVOZ6lDS0JdOSSe16jxVVpc=",
 "icons/maskable-512.png": "sha256-0C55aPCs6jcOpBOIEuzIumT+B2T6o4YTaO70NDHESzU=",
 "": "sha256-NZJH9rG86VhRCO1ip2xJXATqz4vMLQ+y/QbmkWzgFLU=",
 "interest.js": "sha256-RjZnusD7lVXh2d86tFhrlH7nRjHnBqTSpEdcRKvOoAg=",
 "kirill.js": "sha256-b9GODYOCPHbiuAVkw3jcA7132mzlPmnR+XBzZ7iTPcI=",
 "listening/a1.js": "sha256-EEd0IQi7foOu0H6XsaK58trVPKz4zyi4eikOO3NTFpo=",
 "listening/a2.js": "sha256-xnlXPFzTbtQGRDQll1vwHkJh0YbmR2Yzwdh+XXn3A4s=",
 "listening/b1.js": "sha256-kHMYH4fl9WwC3TJrGjXgvptiQuUSCktORhOMGImKdd0=",
 "listening/b2.js": "sha256-0+XzvyHrU3AhGG0c35848/3I91hoZ1jtTcpdWJgS72M=",
 "listening/c1.js": "sha256-yD/axEpxSVT7nEzCICFo6UeVdP6PAYLrR1bw85khQbQ=",
 "listening/c2.js": "sha256-ly57oWZX7ypJdzugNupmrgVBHSgC27weMZoj7E3qXkU=",
 "manifest.webmanifest": "sha256-98oF+Ab84Y4jgArlwpWyhUrfimoMhkYXFkg4i88mVDE=",
 "reading/a1.js": "sha256-qgHYVEWUV1pzbPBh7h+0x0jllj7HvuKe1T+eTEgvqvM=",
 "reading/a2.js": "sha256-jdiT8MJmLc3I9XgTmf29dqMFCO7dwWA48ZRiQit+hWo=",
 "reading/b1.js": "sha256-WgZguQIKHUoFCaS2qfWr+iMe8w59vMZjs+F/Mha5dkU=",
 "reading/b2.js": "sha256-SkKKFILI4rR2kgolIZlOyuN6Xj9SXHexxNKVjAGOIPs=",
 "reading/c1.js": "sha256-ZudxQQcsTPejys55EPRWBbxco4P9/SH8FO5qNHRz+tw=",
 "reading/c2.js": "sha256-RWt8bI+3yihb8/HeNkj5aNV0jDF08S6hwc8Myj7L11c=",
 "scenes.js": "sha256-YA8WXtbloKt9FsRAySCVUVUvVq+JHMo9p2JwsQN7fUY=",
 "shell.js": "sha256-H4uHInBvQIYA20NBkJUq9Lj4xk1voo3MjjTSsJm6ocE=",
 "speaking/a1.js": "sha256-x3qxndnEKV+JmDM0fZXbWQanD9MYDZauRSxEznaHDwQ=",
 "speaking/a2.js": "sha256-i0NAWr7lGVbG8XX88ESaEdxVSlPETNCJ0ApdecE9Q/8=",
 "speaking/b1.js": "sha256-X/YOQUjORHajGme3PZ9xjEccaH5EJippJE2w2vhBbAY=",
 "speaking/b2.js": "sha256-ItwB7QlBxc+YuuP/DKUe/zWcn/Sbkmg2ydCXFsES83I=",
 "speaking/c1.js": "sha256-jcvYRZmiANUghHu6xY4LU9zypNp+851SIEICF8J7iuc=",
 "speaking/c2.js": "sha256-5+KT31e7SXOy8wWojwSbeOGbtenIOfRejpE0/15AWsQ=",
 "story.js": "sha256-174tvVoqWJ1GnA79xEuvpJMxzoMY5fCCjQde5aHftfk=",
 "verbs.js": "sha256-yBoK/4TBYvJ34rfPO3ThL5KSap5jnUiBha8I02eMGRI=",
 "words/a1.js": "sha256-kQwW0gUk+LBFyRlKseR31vcAL1bPauvfiZf7rvpofts=",
 "words/a2.js": "sha256-EP5nUKoGvhWVadHepVnheXX2HlkSLJvjd4DYMOHzfOY=",
 "words/b1.js": "sha256-kfjUeuolgqdzIytBE1IhLq/HNnJtK16OluReLrBARbI=",
 "words/b2.js": "sha256-m5sSfIIFkKJkhAa+uNIFScEEuBQos13IkBzyJ3TwEEE=",
 "words/c1.js": "sha256-zhxeUEiv4XwO0oantqUkH6yPTrs4bCsoXo7GEWDoU/Q=",
 "words/c2.js": "sha256-GvwRyv2yvgxmIMJ+sE9i1o3K0M2DMVw9x+TWbFeaLHc=",
 "writing/a1.js": "sha256-hBkYn6h3jiOXxZUQu92YKveh2gcLPGoonnQAAffe1Gg=",
 "writing/a2.js": "sha256-shgkqSig39cSWaq8ODpWDQ19f90iRkZuh5W0WRP/Vjk=",
 "writing/b1.js": "sha256-M4stIzeeKNPOqiiTg4u/ZtZ911sI82LKMJ3qUT78BsQ=",
 "writing/b2.js": "sha256-Ri4LcnW4cD5WjFsUyVR36dIZLUpaEPkmcLVFffMwnS0=",
 "writing/c1.js": "sha256-SYA1Zxj8Xn+jdHD9YYnAtE2JObYtl5LR8TMH140K3+o=",
 "writing/c2.js": "sha256-EBe7iyX79mDW8JshUZPyz0GBgsKWXxGDrd70K2XYHRg=",
 "yozuv.js": "sha256-1v6Ekuv924K9aI4fJZ/Q2bnE+9Z89rd6kPJ/ZbCV+5c="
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
  if (/^(grammatika|lugat|fellar|matnlar|imtihon|\.well-known)\/|^(admin|daraja-testi|ispan-tili-organish|espanify\.apk)/.test(p)) return; // ochiq statik sahifalar (seo/) tarmoqdan ochiladi
  if (r.mode === 'navigate' && !(p in FILES)) p = '';
  if (!(p in FILES)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(key(p))).then(x => x || fetch(r)));
});
