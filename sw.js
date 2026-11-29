const V = 'tp-v62';
const FILES = ['./', 'index.html', 'style.css', 'cards.js', 'chars2.js', 'home2.js', 'themes2.js', 'themes3.js', 'qr.js', 'tuto.js', 'trophies.js', 'game.js', 'fx.js', 'intro.js', 'music.js', 'vic.js', 'ending.js', 'ui61.js', 'i18n.js', 'prefs.js', 'profile.js', 'expert.js', 'shop.js', 'team.js', 'themes4.js', 'net.js', 'peerjs.min.js', 'app.js', 'icon.svg', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {}))))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(V).then((c) => c.put(e.request, cp)).catch(() => {}); return r; }).catch(() => caches.match(e.request).then((r) => r || (e.request.url.includes('version.json') ? r : caches.match(e.request, { ignoreSearch: true })))));
});
