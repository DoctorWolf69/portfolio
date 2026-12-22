// Saves the site on the first visit so the maze also runs offline.
// Serves the saved copy at once and refreshes it in the background, so a new deploy shows up on the next visit.
const V='maze-v1',CORE=['/','/index.html','/content.js','/sound.js','/shared.css','/404.html','/share.png','/Syed-Faraz-Ahmad-Resume.pdf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),mine=u.origin===location.origin;
  if(r.method!=='GET'||!(mine||/(^|\.)(jsdelivr\.net|gstatic\.com|googleapis\.com)$/.test(u.hostname)))return; // stats and everything else go straight to the network
  e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:mine});
    const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res})
      .catch(()=>hit||(r.mode==='navigate'?c.match(u.pathname==='/'?'/index.html':'/404.html'):Response.error()));
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
