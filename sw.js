/*
 * Service worker "di pulizia".
 * La vecchia versione teneva in memoria sul telefono il vecchio programma:
 * questa cancella quella memoria e da ora in poi prende sempre tutto da internet,
 * così l'app mostra sempre la versione aggiornata.
 */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const chiavi = await caches.keys();
    await Promise.all(chiavi.map(k => caches.delete(k)));
    await self.clients.claim();
    // ricarica le finestre aperte, che potrebbero mostrare ancora la versione vecchia
    const finestre = await self.clients.matchAll({ type: 'window' });
    finestre.forEach(f => f.navigate(f.url));
  })());
});

// Passa tutto direttamente dalla rete, senza salvare niente.
// (Serve averlo: alcune versioni di Chrome mostrano "Installa app" solo se c'è.)
self.addEventListener('fetch', event => {
  event.respondWith(fetch(event.request));
});
