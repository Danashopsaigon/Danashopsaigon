const CACHE_NAME='dana-product-images-v1';
const IMAGE_HOST='.supabase.co';
const IMAGE_PATH='/storage/v1/object/public/dana-products/';
self.addEventListener('install',event=>{self.skipWaiting()});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('dana-product-images-')&&k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||req.destination!=='image')return;
 const url=new URL(req.url);
 if(!url.hostname.endsWith(IMAGE_HOST)||!url.pathname.includes(IMAGE_PATH))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE_NAME);
  const cached=await cache.match(req);
  if(cached)return cached;
  try{
   const response=await fetch(req);
   if(response.ok){
    await cache.put(req,response.clone());
    const keys=await cache.keys();
    if(keys.length>800)await cache.delete(keys[0]);
   }
   return response;
  }catch(error){return new Response('',{status:504,statusText:'Image unavailable'})}
 })());
});