const C="thc-sim-v100";const SHELL=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","lib/xlsx.full.min.js","fonts/inter-var.woff2","fonts/jakarta-var.woff2","brand/thc-lockup.svg","brand/thc-butterfly.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();if(new URL(e.request.url).origin===location.origin)caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
