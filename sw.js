// Simpan berkas aplikasi agar bisa dibuka tanpa internet. Naikkan V setiap kali aplikasi diperbarui.
const V='dompet-1',F=['./','index.html','manifest.webmanifest','figtree.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dompet-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{const net=fetch(e.request).then(r=>{if(r.ok&&!r.redirected){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
