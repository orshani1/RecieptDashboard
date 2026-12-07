const CACHE='receipt-pwa-v7-1';
const APP=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const PDF='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(APP);await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('receipt-pwa-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;const same=u.origin===self.location.origin&&u.pathname.startsWith(new URL('./',self.location.href).pathname);const pdf=r.url.startsWith(PDF);if(!same&&!pdf)return;e.respondWith((async()=>{const c=await caches.open(CACHE);if(r.mode==='navigate'){try{const res=await fetch(r);if(res.ok)return res;}catch{}return await c.match('./index.html')||Response.error();}let cached=await c.match(r);if(cached)return cached;const res=await fetch(r);if(res.ok||res.type==='opaque'){try{await c.put(r,res.clone())}catch{}}return res;})());});
