// Guarda la app completa para que abra sin internet. VERSION y ARCHIVOS los escribe scripts/web.mjs.
const VERSION = '__VERSION__';
const ARCHIVOS = __ARCHIVOS__;
const PREFIJO = 'vicematic-';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(PREFIJO + VERSION)
    .then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIJO) && k !== PREFIJO + VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const pedido = e.request.mode === 'navigate' ? './' : e.request;
  // Audio y otros pedidos por partes van directo a la red.
  if (e.request.headers.has('range')) return;
  e.respondWith(caches.open(PREFIJO + VERSION).then(c => c.match(pedido, { ignoreSearch: true })).then(r => r ?? fetch(e.request)));
});
