// Netz zuerst (Updates kommen an), ohne Empfang aus dem Speicher
const C='trainingsplan-1', F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
  const slow=new Promise((_,no)=>setTimeout(no,3000));
  e.respondWith(Promise.race([net,slow]).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await caches.match('./'))||net));
});
