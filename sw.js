const CACHE = "horacero-v4";
const ARCHIVOS = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];
self.addEventListener("install", function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ARCHIVOS); })); self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(n){ return n !== CACHE; }).map(function(n){ return caches.delete(n); })); })); self.clients.claim(); });
self.addEventListener("fetch", function(e){
  if (e.request.method !== "GET") { return; }
  e.respondWith(fetch(e.request).then(function(r){ const c = r.clone(); caches.open(CACHE).then(function(ch){ ch.put(e.request, c); }); return r; }).catch(function(){ return caches.match(e.request); }));
});
