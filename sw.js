const CACHE='daily-english-v5-daily-content';
const APP_SHELL=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];

self.addEventListener('install',e=>e.waitUntil(
  caches.open(CACHE).then(c=>c.addAll(APP_SHELL)).then(()=>self.skipWaiting())
));

self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return;

  // Daily lesson files must be network-first so today's content appears without
  // waiting for an app-shell cache refresh. Cache the clean path as offline fallback.
  if(url.pathname.includes('/lessons/')){
    const cleanUrl=new URL(url.href);cleanUrl.search='';
    const cacheKey=new Request(cleanUrl.href,{method:'GET'});
    e.respondWith((async()=>{
      try{
        const response=await fetch(e.request);
        if(response.ok){const copy=response.clone();(await caches.open(CACHE)).put(cacheKey,copy)}
        return response;
      }catch{
        return (await caches.match(cacheKey)) || Response.error();
      }
    })());
    return;
  }

  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{
      const copy=r.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy));return r;
    }).catch(()=>caches.match('./index.html')));
    return;
  }

  e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(r=>{
    const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r;
  })));
});
