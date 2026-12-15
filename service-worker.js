"use strict";
const CACHE="idc-shell-1.9";
const ASSETS=["./","./index.html","./styles.css","./app.js","./phenotypes.js","./scales.js","./narrative.js","./discovery.js","./battle.js","./experience.js","./persistence.js","./core.mjs","./database.mjs","./protocols.json","./font.css","./config.json","./manifest.webmanifest","./signature.svg","./signature-192.png","./signature-512.png"];
self.addEventListener("install",event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(path=>new Request(new URL(path,self.registration.scope),{cache:"reload"})));})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith("idc-shell-")&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener("fetch",event=>{const req=event.request,u=new URL(req.url);if(req.method!=="GET"||u.origin!==new URL(self.registration.scope).origin||!u.href.startsWith(self.registration.scope))return;const urls=ASSETS.map(p=>new URL(p,self.registration.scope).href);if(req.mode==="navigate"){event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(new URL("./index.html",self.registration.scope))||fetch(req)})());return}if(urls.includes(u.href))event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(req)||fetch(req)})())});

self.addEventListener("message",event=>{if(event.data?.type==="SKIP_WAITING")event.waitUntil(self.skipWaiting())});
