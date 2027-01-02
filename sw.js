/* BioSins offline-first service worker.
 * Build stamps __BIOSINS_SW_VERSION__ automatically. */
const VERSION = '__BIOSINS_SW_VERSION__';
const SHELL_CACHE = `biosins-shell-${VERSION}`;
const RUNTIME_CACHE = `biosins-runtime-${VERSION}`;
const IMMUTABLE_CACHE = `biosins-immutable-v1`;
const PRECACHE = ['/', '/offline/', '/assets/favicon.svg'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(cache => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k.startsWith('biosins-') && k !== SHELL_CACHE && k !== RUNTIME_CACHE && k !== IMMUTABLE_CACHE)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Only cache same-origin requests; never intercept API or external CDNs.
  if (url.origin !== self.location.origin) return;

  // Cache-first for content-hashed immutable bundles and optimized media.
  if (url.pathname.startsWith('/assets/bundles/') || url.pathname.startsWith('/media-optimized/')) {
    event.respondWith(
      caches.open(IMMUTABLE_CACHE).then(async cache => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      })
    );
    return;
  }

  // Network-first with offline fallback for HTML navigations.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(RUNTIME_CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(async () => {
        const cached = await caches.match(req);
        if (cached) return cached;
        return caches.match('/offline/');
      })
    );
    return;
  }

  // Stale-while-revalidate for JS, CSS, JSON data, and local images.
  if (/\.(?:js|mjs|css|json|svg|png|webp|avif|jpg|jpeg|webmanifest)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(async cache => {
        const hit = await cache.match(req);
        const network = fetch(req).then(res => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => hit);
        return hit || network;
      })
    );
  }
});
