// Guarda todos los archivos de MedStudy para abrirla sin internet. La versión cambia sola en cada compilación.
const V='medstudy-1a49101',F=["index.html", "estilo.css", "contenido.js?v=1a49101", "app.js?v=1a49101", "manifest.webmanifest", "nunito.woff2", "icono-180.png", "icono-192.png", "icono-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('medstudy-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='ya')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/medstudy/prueba/'))return;e.respondWith(caches.open(V).then(async c=>{const q=e.request.mode==='navigate'?'index.html':e.request;return(await c.match(q,{ignoreSearch:!/\.js$/.test(u.pathname)}))||(await caches.match(q))||fetch(e.request)}))});
