const V='80dfff76',C='athlete-'+V,CORE=['index.html','seznam.enc','manifest.webmanifest','archivo.woff2','archivo-ext.woff2','anthropic.js','icon-180.png','icon-192.png'];
/* nová verze se uloží, jen když je celá: index.html musí mít stejné číslo, jinak se to zkusí příště */
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);try{for(const u of CORE){const r=await fetch(u+'?v='+V,{cache:'reload'});if(!r.ok)throw Error(u);if(u==='index.html'&&!(await r.clone().text()).includes('data-v="'+V+'"'))throw Error('verze');await c.put(u,r)}}catch(x){await caches.delete(C);throw x}await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('athlete-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true,ignoreVary:true});return h||fetch(r)})())});
