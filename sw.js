// Poco a Poco: offline cache. Pages load from the network when online (so updates arrive), from cache when offline.
const C='pap-v17';
self.addEventListener('install',e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./img/pico-wave.webp','./img/pico-celebrate.webp','./img/pico-encourage.webp','./img/pico-trophy.webp','./img/pico-relax.webp','./img/pico-map.webp','./img/pico-coffee.webp','./img/pico-sunglasses.webp','./img/pico-think.webp'])).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url);
  if(u.hostname.includes('generativelanguage')) return;
  const sameOrigin = u.origin===location.origin;
  if(sameOrigin){
    e.respondWith(fetch(r).then(res=>{ const cp=res.clone(); caches.open(C).then(c=>c.put(r,cp)); return res; }).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
  } else if(/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{ const cp=res.clone(); caches.open(C).then(c=>c.put(r,cp)); return res; })));
  }
});
