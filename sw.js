// Keeps Hoard working with no signal.
// The saved copy opens instantly; a fresh copy is fetched in the background and used next time the app opens.
const CACHE = 'hoard-v6';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      // Only remove this app's old copies: other apps on the same github.io address share this storage.
      .then(keys => Promise.all(keys.filter(k => k.startsWith('hoard-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.searchParams.has('check')) return;   // the update check always goes to the internet
  const key = e.request.mode === 'navigate' ? './index.html' : e.request;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const saved = await cache.match(key);
    const fresh = fetch(e.request, { cache: 'no-cache' }).then(r => {
      if (r.ok) cache.put(key, r.clone());
      return r;
    });
    if (saved) { e.waitUntil(fresh.catch(() => {})); return saved; }
    return fresh;
  }));
});
