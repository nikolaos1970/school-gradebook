'use strict';
const CACHE='school-gradebook-v2.8.2-beta.1';
const CORE_ASSETS=[
  './','./index.html','./styles.css?v=2.8.2-beta.1',
  './gradebook-core.js?v=2.8.2-beta.1','./localization-core.js?v=2.8.2-beta.1','./app.js?v=2.8.2-beta.1','./locales/en.json',
  './manifest.webmanifest','./favicon.svg','./brand-symbol.svg','./version.json'
];
const OPTIONAL_ASSETS=['./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(CORE_ASSETS);
  for(const asset of OPTIONAL_ASSETS){try{const response=await fetch(asset,{cache:'reload'});if(response.ok)await cache.put(asset,response)}catch(_){}}
  
})()));
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('school-gradebook-')&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
  const url=new URL(request.url);
  if(url.pathname.endsWith('/version.json')){event.respondWith(fetch(request,{cache:'no-store'}));return}
  if(request.mode==='navigate'){
    event.respondWith((async()=>{try{const response=await fetch(request,{cache:'no-store'});if(response.ok){const cache=await caches.open(CACHE);await cache.put('./index.html',response.clone())}return response}catch(_){return (await caches.match('./index.html'))||Response.error()}})());
    return;
  }
  event.respondWith((async()=>{
    const cached=await caches.match(request);
    if(cached)return cached;
    try{const response=await fetch(request);if(response.ok){const cache=await caches.open(CACHE);cache.put(request,response.clone())}return response}
    catch(_){return Response.error()}
  })());
});
