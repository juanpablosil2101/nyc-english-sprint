const V="nyc-1";
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||e.request.headers.has("range"))return;
  const still=/\.(mp3|jpg|png)$/.test(u.pathname);
  e.respondWith((async()=>{const c=await caches.open(V),hit=await c.match(e.request);if(still&&hit)return hit;try{const r=await fetch(e.request);if(r.status===200)c.put(e.request,r.clone());return r}catch(x){if(hit)return hit;throw x}})())});
