const PREFIX = 'fsp-studio-' + self.registration.scope + '-';
const CACHE = PREFIX + '023208dec419';
const INDEX = new URL('./index.html', self.registration.scope).href;
const ASSETS = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'apple-touch-icon.png'].map(p => new URL(p, self.registration.scope).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(url => new Request(url, {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    const url = new URL(request.url);
    const root = new URL(self.registration.scope);
    if (url.pathname !== root.pathname && url.pathname !== new URL(INDEX).pathname) return;
    event.respondWith(fetch(request).then(async response => {
      if (!response.ok) throw new Error('Navigation unavailable');
      if (response.headers.get('content-type')?.includes('text/html')) {
        const cache = await caches.open(CACHE);
        await cache.put(INDEX, response.clone()).catch(() => {});
      }
      return response;
    }).catch(async () => (await caches.open(CACHE)).match(INDEX)));
  } else if (ASSETS.includes(request.url)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) || fetch(request)));
  }
});
