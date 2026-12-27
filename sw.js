// ออฟไลน์: เปิดจากของที่เก็บไว้ก่อนเสมอ ตัวเกมรุ่นใหม่หน้าเกมเป็นคนโหลดมาใส่เอง
const CN='phaendin-app',ICONS=3,HOME=new URL('index.html',self.registration.scope).href,CORE=['index.html','app.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CN).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 if(r.mode=='navigate'){if(u.origin==location.origin)e.respondWith(caches.match(HOME).then(h=>h||fetch(r)));return}
 if(u.origin==location.origin){if(u.search||u.pathname.endsWith('v.txt'))return;e.respondWith(caches.match(r).then(h=>h||fetch(r)));return}
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith(caches.match(r.url).then(h=>h||fetch(r).then(x=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(CN).then(c=>c.put(r.url,y))}return x})))});
