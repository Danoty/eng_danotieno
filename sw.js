const CACHE="dan360-public-v7.1.0"; const ASSETS=["./", "index.html", "style.css?v=7.1", "config.js?v=7.1", "qr6.js", "data.js?v=7.1", "executive.js?v=7.1", "app.js?v=7.1", "showroom.js", "dan360.js?v=7.1", "enterprise.js?v=7.1", "command7.js?v=7.1", "web-refresh.js?v=7.1", "web-refresh.css?v=7.1", "portrait.webp", "datacenter.png", "bikers-preview.png", "report-preview.png", "Daniel_Ochieng_Otieno_Executive_CV.pdf?v=7.1", "Daniel_Ochieng_Otieno_Capability_Statement.pdf?v=7.1", "manifest.webmanifest", "icon-192.png", "icon-512.png", "gerotech.html", "gerotech-logo.webp"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("dan360-public-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("message",event=>{if(event.data==="SKIP_WAITING")self.skipWaiting()});
const staticURLs=new Set(ASSETS.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener("fetch",event=>{const req=event.request;if(req.method!=="GET")return;const url=new URL(req.url);if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
if(req.mode==="navigate"){event.respondWith(fetch(req).catch(()=>caches.open(CACHE).then(cache=>cache.match(req).then(r=>r||cache.match("index.html")))));return}
if(!staticURLs.has(url.href))return;
event.respondWith(caches.open(CACHE).then(async cache=>{try{const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response}catch(e){return (await cache.match(req))||Response.error()}}));
});
