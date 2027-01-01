const C='mata-v36',F=['./','index.html','intro_variant.mp4','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith((async()=>{
 const hit=await caches.match(e.request.url,{ignoreSearch:true});if(!hit)return fetch(e.request);
 const m=/bytes=(\d+)-(\d*)/.exec(e.request.headers.get('range')||'');if(!m)return hit;
 const b=await hit.blob(),a=+m[1],z=m[2]?Math.min(+m[2],b.size-1):b.size-1;
 return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'video/mp4','Content-Range':`bytes ${a}-${z}/${b.size}`,'Content-Length':z-a+1,'Accept-Ranges':'bytes'}});
})());});
