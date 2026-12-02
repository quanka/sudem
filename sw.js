const C="hafifsohbet-v3";
self.addEventListener("install",e=>{self.skipWaiting()});
// "hs-media" (fotoğraf önbelleği) silinmez, sadece eski uygulama önbellekleri temizlenir
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("hafifsohbet-")&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Ağ öncelikli (304 ile çok az veri), internet yoksa önbellekten aç
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||e.request.method!=="GET")return;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{
    const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;
  }).catch(()=>caches.match(e.request)));
});
