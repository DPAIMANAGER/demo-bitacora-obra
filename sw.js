/* Solo muestra los avisos y abre la bitácora al tocarlos. No guarda páginas. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>{const v=c.find(x=>!x.url.includes('/web/'));return v?v.focus():self.clients.openWindow('./')}))});
