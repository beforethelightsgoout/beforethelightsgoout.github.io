/* Blackout Pocket Kit: keeps the whole kit on the device. Only touches its own files and its own cache. */
const CACHE='btlkit-ddd5a6f5cc';
const FILES=['./','./Blackout-Pocket-Kit.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-mask.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('btlkit-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* Saved copy first, so it opens instantly and never waits on a bad signal. Updates arrive with a new version of this file. */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const home=new URL('./',location).pathname,page=e.request.mode==='navigate'&&(u.pathname===home||u.pathname===home+'index.html');
  e.respondWith(caches.open(CACHE).then(c=>c.match(page?'./':e.request,{ignoreSearch:true})).then(r=>r?(r.redirected?new Response(r.body,{status:200,headers:r.headers}):r):fetch(e.request)));});
