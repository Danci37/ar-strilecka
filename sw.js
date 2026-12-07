// jednoduchý service worker: vždy nejdřív síť (aby byla vidět nejnovější verze), offline záloha z cache
const C="ars-v69";
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  // obrázky: verzované grafika/*?v= rovnou z cache (rychlé menu i na slabém signálu), img/ z cache a na pozadí aktualizovat
  if(/\/(grafika|img)\//.test(u.pathname)){e.respondWith(caches.open(C).then(c=>c.match(e.request).then(hit=>{const net=()=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(!hit)return net();if(!/[?&]v=/.test(u.search))net().catch(()=>{});return hit})));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request)))});
