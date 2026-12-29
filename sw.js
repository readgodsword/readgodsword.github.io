// Works offline: the network first, the saved copy when there is none.
const C="rgw-2",F=["./","index.html","books.json?v=2","fonts/bitter-latin-wght-normal.woff2","fonts/montserrat-latin-wght-normal.woff2","manifest.webmanifest","icon-192.png"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("rgw-")&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
