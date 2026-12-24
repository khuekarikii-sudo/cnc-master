const CACHE='cncmaster-v1-10';
const FILES=['./','./index.html','./simulator3d.html','./pro-interface.css','./advanced-curriculum.js','./manifest.webmanifest','./assets/icon.svg','./assets/cnc-mill.png','./assets/app-preview.png','./assets/axis-mill.svg','./assets/axis-lathe.svg'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('cncmaster-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  event.respondWith(caches.match(req).then(cached=>{
    if(cached)return cached;
    return fetch(req).then(response=>{
      if(response.ok&&new URL(req.url).origin===self.location.origin){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}
      return response;
    }).catch(()=>{
      if(req.mode==='navigate')return caches.match('./index.html');
      return Response.error();
    });
  }));
});
