'use strict';
const VERSION='rumbo3d-v4';
const SHELL=[
 './','./index.html','./manifest.webmanifest',
 './icons/icon-192.png','./icons/icon-512.png',
 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.0/dist/maplibre-gl.css',
 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.0/dist/maplibre-gl.js',
 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js',
 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js',
 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js',
 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js'
];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(VERSION);
  await Promise.all(SHELL.map(async url=>{try{await cache.add(url)}catch(err){console.warn('No se pudo precargar',url,err)}}));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key!==VERSION)await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.url.includes('translate_tts'))return;
 if(req.method!=='GET'||new URL(req.url).protocol==='chrome-extension:')return;
 // Cache-first para el shell; runtime cache para recursos, estilos y teselas ya visitadas.
 event.respondWith((async()=>{
  const cache=await caches.open(VERSION);
  const cached=await cache.match(req);
  if(cached)return cached;
  try{
   const response=await fetch(req);
   if(response&&(response.ok||response.type==='opaque')){
    const url=new URL(req.url);
    if(url.protocol==='https:'||url.origin===self.location.origin){
     try{await cache.put(req,response.clone())}catch(_){}
    }
   }
   return response;
  }catch(error){
   if(cached)return cached;
   if(req.mode==='navigate'){
    const shell=await cache.match('./index.html');
    if(shell)return shell;
   }
   throw error;
  }
 })());
});
