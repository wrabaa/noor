// QIYAM offline copy. RELEASE: change the number in version.js every time you push a change (YYYY-MM-DD.N). A new version = a fresh copy on the phone.
importScripts('version.js');
const VERSION = self.QIYAM_VERSION;
const CACHE = 'noor-' + VERSION;
const FILES = ['./', 'index.html', 'manifest.json', 'styles.css', 'components.css', 'theme-warm.css', 'version.js', 'db.js', 'i18n.js', 'shared.js', 'prayer.js', 'app.js', 'dhikr.js', 'quran.js', 'ramadan.js', 'qibla.js', 'fasting.js', 'asma.js', 'week.js', 'music.js',
  'assets/fonts/oswald.woff2', 'assets/fonts/inter.woff2', 'assets/icon-180.png', 'assets/icon-192.png', 'assets/icon-512.png',
  'assets/ui/header.jpg', 'assets/ui/lantern.jpg', 'assets/ui/lattice.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('noor-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (/\/music\//.test(new URL(r.url).pathname)) return;          // `2026-12-11.10` songs from the GitHub music folder: streamed / saved by music.js, never cached here
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).catch(() => r.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
