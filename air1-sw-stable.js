/* CA Final AIR-1 Battlefield PWA service worker — stable, installable, no auto-refresh loop. */
const AIR1_VERSION = 'ca-final-battlefield-timerfix-20260615-v4';
const CACHE_NAME = 'ca-final-air1-battlefield-' + AIR1_VERSION;
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './manifest.webmanifest',
  './apple-touch-icon.png',
  './favicon-32.png',
  './icon-192.png',
  './icon-512.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS).catch(() => undefined)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(key => {
      if (key !== CACHE_NAME && /air1|ca[-_ ]?final|battlefield|command[-_ ]?study|study[-_ ]?os|precache|old/i.test(key)) {
        return caches.delete(key).catch(() => undefined);
      }
    }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request, {cache:'no-store'});
        const cache = await caches.open(CACHE_NAME);
        cache.put('./index.html', fresh.clone()).catch(() => undefined);
        return fresh;
      } catch (e) {
        return (await caches.match('./index.html')) || (await caches.match('./')) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const fresh = await fetch(request);
      if (fresh && fresh.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, fresh.clone()).catch(() => undefined);
      }
      return fresh;
    } catch (e) {
      return cached || Response.error();
    }
  })());
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const allClients = await clients.matchAll({type:'window', includeUncontrolled:true});
    for (const client of allClients) { if ('focus' in client) return client.focus(); }
    if (clients.openWindow) return clients.openWindow('./index.html?app=ca-final-battlefield-20260615-v3#dashboard');
  })());
});
