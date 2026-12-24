// build.mjs بيطلّع منه sw.js. الصور والخطوط من الجهاز على طول، والصفحات من النت ولو اتأخر 3 ثواني من الجهاز
const NAME = 'batal-VERSION', keep = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(NAME).then(c => c.put(req, copy)); } return res; };
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(PHOTOS).catch(() => {}).then(() => c.addAll(['./', 'style.css', 'shop.js', 'js/app.js', 'js/data.js', 'js/more.js', 'js/photos.js', 'js/extra.js', 'logo.webp'])))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('batal-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const { request: r } = e, u = new URL(r.url); if (r.method !== 'GET' || (u.origin !== location.origin && !/^fonts\.g/.test(u.hostname))) return;
  const saved = () => caches.match(r, { ignoreSearch: r.mode === 'navigate' });
  if (/\/photos\/|fonts\.g/.test(u.href)) return e.respondWith(saved().then(m => m ?? fetch(r).then(x => keep(r, x))));
  // no-cache: بيسأل السيرفر عن الجديد، عشان ملفات الشكل القديمة ماتفضلش 10 دقايق بعد أي تحديث
  const net = fetch(r, r.mode === 'navigate' ? {} : { cache: 'no-cache' }).then(x => keep(r, x)); net.catch(() => {});
  e.respondWith(Promise.race([net, new Promise((_, no) => setTimeout(no, 3000))]).catch(async () => (await saved()) ?? net));
});
