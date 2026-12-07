// Offline support: keeps a copy of the app and its sounds on the phone.
// Change VERSION whenever files change, so phones fetch the new ones.
const VERSION = 'v30';
const WORDS = ['outside','potty','food','water','eat','treat','play','walk','want','help','all-done','later','love-you','mad','ouch',
  'no','yes','bed','sleep','home','hurt','scared','hurry','car','toy','cuddle','bye','glade','riley','squishy',
  'dog','woof','awoo','mutt','awoo-1','awoo-3',
  'jonny','jonny-calling','glade-calling','squishy-excited',
  'jonny-begging','glade-begging','riley-calling','riley-begging','alexis','alexis-calling','alexis-begging','orion','orion-calling','orion-begging','please','hurry-long','hurry-desperate'];
const FILES = ['./', 'sounds/click.mp3', 'index.html', 'manifest.json', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png',
  ...WORDS.map(w => 'sounds/' + w + '.mp3')];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Try the network first so updates show up; fall back to the saved copy when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // leave icons and the manifest to the browser, so home-screen icons always load straight from the site
  if (/\.(png|json)$/.test(new URL(e.request.url).pathname)) return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy));
    }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
