// New York 2027: prima la rete (cosi' arrivano gli aggiornamenti), senza rete la copia sul telefono
const VERSIONE = "ny-1798413530";
const FILE = ["./", "index.html", "manifest.webmanifest", "icona-192.png", "icona-512.png", "img/bethesda.jpg", "img/broadway.jpg", "img/brooklyn.jpg", "img/dumbo.jpg", "img/edge.jpg", "img/ferry.jpg", "img/grandcentral.jpg", "img/highline.jpg", "img/liberty.jpg", "img/m_airtrain.jpg", "img/m_chambers.jpg", "img/m_duffy.jpg", "img/m_gct.jpg", "img/m_high.jpg", "img/m_hy.jpg", "img/m_s49.jpg", "img/m_s50ce.jpg", "img/m_s50l1.jpg", "img/m_s59.jpg", "img/m_sferry.jpg", "img/m_sutphin.jpg", "img/m_tsq.jpg", "img/m_whitehall.jpg", "img/memorial.jpg", "img/times.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSIONE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSIONE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
