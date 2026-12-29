'use strict';
// Prefix scoped to this collection's directory: never delete caches belonging to other apps.
const PREFIX='toyo-retro-white-room:'+self.registration.scope+':';
const CACHE=PREFIX+'3.3.10-remaster';
const ROOT=new URL('./',self.registration.scope);
const INDEX=new URL('index.html',ROOT).href;
const FILES=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll([new Request(INDEX,{cache:'reload'})]);await Promise.all(FILES.filter(url=>url!==INDEX).map(async url=>{try{await cache.add(new Request(url,{cache:'reload'}))}catch(e){}}));await self.skipWaiting()})());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);await self.clients.claim()})());
});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
 if(req.mode==='navigate'){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(INDEX)||fetch(req)})());return;
 }
 if(FILES.includes(url.href))event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(req)||fetch(req)})());
});
