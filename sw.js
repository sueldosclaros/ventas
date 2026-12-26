const C="ventas-v9";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.json","icono-192.png","aviso-dolar.png","icono/dolar-alas-amarillas-transparente.png"])).then(()=>self.skipWaiting())));
self.addEventListener("fetch",e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.openWindow("./"))});
// Aviso de venta: el servidor solo "toca el timbre"; acá se pregunta cuál fue la última venta.
self.addEventListener("push",e=>e.waitUntil((async()=>{
  let t="💰 ¡Nueva venta!",b="Abrí la app para ver el detalle.";
  try{const j=await (await fetch("https://metas-claras-ventas.metasclaras.workers.dev/ventas",{cache:"no-store"})).json();const v=j.ventas[0];
    if(v){t="💰 ¡Nueva venta! US$ "+v.monto;b=v.nombre+" · "+({DO:"Dominicana",CO:"Colombia",BR:"Brasil",AR:"Argentina",MX:"México",PE:"Perú"}[v.pais]||v.pais||"")+(v.anuncio?" · "+v.anuncio:"");}}catch(err){}
  await self.registration.showNotification(t,{body:b,icon:"icono-192.png",badge:"aviso-dolar.png",vibrate:[200,100,200],tag:"venta-"+Date.now()});
})()));
