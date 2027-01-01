// Guarda la app completa para que abra sin internet. VERSION y ARCHIVOS los escribe scripts/web.mjs.
const VERSION = '__VERSION__';
const ARCHIVOS = __ARCHIVOS__;
const PREFIJO = 'vicematic-';

// La versión va en la dirección para no recibir una copia anterior de los servidores intermedios.
async function guardar() {
  const nueva = await caches.open(PREFIJO + VERSION);
  await Promise.all(ARCHIVOS.map(async ruta => {
    const r = await fetch(`${ruta}?v=${VERSION}`, { cache: 'reload' });
    if (!r.ok) throw new Error(`No se pudo bajar ${ruta}`);
    await nueva.put(ruta, r);
  }));
  await self.skipWaiting();
}

// Hasta la 1.0.8 la página no sabía actualizarse sola: a esas se les abre la versión nueva desde aquí.
async function activar() {
  const viejas = (await caches.keys()).filter(k => k.startsWith(PREFIJO) && k !== PREFIJO + VERSION);
  let sinAviso = false;
  for (const k of viejas) {
    const registro = await (await caches.open(k)).match('registro.js', { ignoreSearch: true });
    if (registro && !(await registro.text()).includes('controllerchange')) sinAviso = true;
    await caches.delete(k);
  }
  await self.clients.claim();
  if (sinAviso) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
}

self.addEventListener('install', e => e.waitUntil(guardar()));
self.addEventListener('activate', e => e.waitUntil(activar()));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const pedido = e.request.mode === 'navigate' ? './' : e.request;
  // Audio y otros pedidos por partes van directo a la red.
  if (e.request.headers.has('range')) return;
  e.respondWith(caches.open(PREFIJO + VERSION).then(c => c.match(pedido, { ignoreSearch: true })).then(r => r ?? fetch(e.request)));
});
