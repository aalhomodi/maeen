const C = 'maeen-v35';
const CORE = ['./', './index.html', './programs.html', './posters.html', './forms.html', './reports.html', './videos.html', './view.html', './report.html', './library.html', './post.html', './adhkar.html', './assets/lib/photos.js', './assets/library.js',
  './assets/site.css', './assets/site.js', './assets/data.js', './assets/slides.js', './assets/logo.png', './fonts/din-r.woff2', './fonts/din-m.woff2', './fonts/din-b.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin || /\/api\/|ersal/.test(new URL(r.url).pathname)) return;
  const big = /\.(mp4|zip|pptx|docx|pdf)$/i.test(new URL(r.url).pathname);
  if (big) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: r.mode === 'navigate' }).then(m => m || caches.match('./index.html'))));
});

// ----- Web Push
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: 'مَعين', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'مَعين', { body: d.body || '', icon: 'assets/icons/icon-192.png', badge: 'assets/icons/icon-192.png', dir: 'rtl', lang: 'ar', data: { url: d.url || './' }, tag: 'maeen' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const u = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => { for (const w of ws) { if ('focus' in w) { w.navigate(u); return w.focus(); } } return clients.openWindow(u); }));
});
