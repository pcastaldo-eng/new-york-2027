// New York 2027: prima la rete (cosi' arrivano gli aggiornamenti), senza rete la copia sul telefono
const VERSIONE = "ny-1798303171";
const FILE = ["./", "index.html", "manifest.webmanifest", "icona-192.png", "icona-512.png", "img/bethesda.jpg", "img/broadway.jpg", "img/brooklyn.jpg", "img/dumbo.jpg", "img/edge.jpg", "img/ferry.jpg", "img/grandcentral.jpg", "img/highline.jpg", "img/liberty.jpg", "img/memorial.jpg", "img/times.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSIONE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSIONE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
