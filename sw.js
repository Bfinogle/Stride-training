const CACHE='stride-v2.2.0';
const FILES=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('stride-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const req=e.request;if(req.mode==='navigate'||new URL(req.url).pathname.endsWith('/index.html')){e.respondWith(fetch(req).then(r=>{caches.open(CACHE).then(c=>c.put(req,r.clone()));return r}).catch(()=>caches.match(req).then(r=>r||caches.match('./index.html'))));return;}e.respondWith(caches.match(req).then(r=>r||fetch(req).then(net=>{if(net.ok)caches.open(CACHE).then(c=>c.put(req,net.clone()));return net;})));});
