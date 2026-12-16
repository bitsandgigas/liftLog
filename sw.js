const C='liftlog-pwa-v2';
const APP=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(C).then(cache=>cache.addAll(APP.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('liftlog-pwa-')&&key!==C).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).then(response=>{if(!response.ok)throw new Error('Network response unavailable');return response}).catch(async()=>{const cache=await caches.open(C);return await cache.match(request,{ignoreSearch:true})||await cache.match('./index.html')||Response.error()}));
  }else{
    event.respondWith(caches.open(C).then(cache=>cache.match(request).then(response=>response||fetch(request))));
  }
});
