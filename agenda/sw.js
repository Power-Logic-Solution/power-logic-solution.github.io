// Con internet trae siempre lo último; sin internet abre la copia guardada.
const C = 'agenda-1.3.0-a2a2a526', F = ['./', 'manifest.json', 'icono.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('agenda-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const nav = e.request.mode === 'navigate';
  e.respondWith(fetch(e.request, nav ? { cache: 'no-cache' } : {}).then(r => { if (r.ok && nav) { const q = r.clone(); e.waitUntil(caches.open(C).then(c => c.put('./', q))); } return r; }).catch(() => caches.match(nav ? './' : e.request)));
});
