// Keeps Hoard working with no signal.
// The app always opens from its saved copy. That copy only changes when the player taps Update in the app.
const CACHE = 'hoard-app';
const FILES = ['./index.html', './manifest.webmanifest', './icon-180.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    if (!(await c.match('./index.html'))) await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    // Remove this app's older copies only: other apps on the same github.io address share this storage.
    for (const k of await caches.keys()) if (k.startsWith('hoard-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.searchParams.has('check')) return;   // update checks and downloads always go to the internet
  const key = e.request.mode === 'navigate' ? './index.html' : e.request;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), saved = await c.match(key);
    if (saved) return saved;
    const r = await fetch(e.request, { cache: 'no-cache' });
    if (r.ok) await c.put(key, r.clone());
    return r;
  })());
});
