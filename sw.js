const CACHE='btlgo-2027-01-02-v10';
const FILES=['./','./images/blackout-manual-cover.webp','./images/operation-lights-out-cover.webp','./images/blackout-manual-ch2.webp','./images/blackout-manual-ch3.webp','./images/blackout-manual-ch4.webp','./images/blackout-manual-ch5.webp','./images/blackout-manual-ch6.webp','./images/blackout-manual-ch7.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('btlgo-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Pages: newest version first, saved copy when offline. Pictures: saved copy first.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin||new URL(e.request.url).pathname.startsWith(new URL('./pocket-kit/',location).pathname))return; // the kit has its own
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put('./',c));}return r;}).catch(()=>caches.match('./')));
  }else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
