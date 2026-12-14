const V="sala-enlaces-v20",CORE=["./","index.html","manifest.json","images/logo-escuela.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf("sala-enlaces-v")===0&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("notificationclick",e=>{
 e.notification.close();
 const target=new URL(e.notification.data&&e.notification.data.url||"./",self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(clients=>{
  const existing=clients.find(client=>client.url.startsWith(self.registration.scope));
  return existing?existing.focus():self.clients.openWindow(target);
 }));
});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;
 if(r.mode==="navigate"){
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(hit=>hit||caches.match("index.html"))));
  return;
 }
 e.respondWith(caches.match(r).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit||caches.match("index.html"));
  return hit||net;
 }));
});
