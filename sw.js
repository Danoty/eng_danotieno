const CACHE="dan360-public-v7.0.0"; const ASSETS=["./", "index.html", "style.css", "config.js", "qr6.js", "data.js", "executive.js", "app.js", "showroom.js", "dan360.js", "enterprise.js", "command7.js", "portrait.webp", "datacenter.png", "bikers-preview.png", "report-preview.png", "Daniel_Ochieng_Otieno_Executive_CV.pdf", "Daniel_Ochieng_Otieno_Capability_Statement.pdf", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("dan360-public-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("message",event=>{if(event.data==="SKIP_WAITING")self.skipWaiting()});
const staticURLs=new Set(ASSETS.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener("fetch",event=>{const req=event.request;if(req.method!=="GET")return;const url=new URL(req.url);if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
if(req.mode==="navigate"){event.respondWith(fetch(req).catch(()=>caches.open(CACHE).then(cache=>cache.match("index.html"))));return}
if(!staticURLs.has(url.href))return;
event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(req))||fetch(req)));
});
