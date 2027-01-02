const CACHE='mi-refugio-v200';
const CORE=['./traffic.js?v=28','./imagenes/actividades/camara-incles-simulada.svg?v=1','./traffic.css?v=1','./imagenes/actividades/trafico-carretera-nevada.webp?v=1','./weather-dashboard.css?v=6','./weather-dashboard.js?v=8','./','./index.html','./manifest.webmanifest','./icon.svg','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./wifi-qr.js','./i18n.js?v=2','./i18n-core.js?v=103','./i18n-apartment.js?v=2','./i18n-stay.js','./i18n-arrival.js','./i18n-guest.js','./i18n-esim.js?v=2','./i18n-content.js?v=19','./restaurantes.geojson?v=9','./servicios.json?v=32','./estado-pistas.html','./camaras.html','./hero.png','./imagenes/actividades/peretol-nocturno.jpg?v=1.3.15','./imagenes/actividades/estado-pistas.webp?v=1.4.16','./imagenes/actividades/meteo-grandvalira.webp?v=1.4.16','./imagenes/actividades/camaras-pistas.webp?v=1.4.16'];
// Opportunistic cleanup when the worker is active; a closed browser cannot run on a deadline.
function purgeRefugeExpiredSnapshots(){
 if(!('indexedDB'in self))return Promise.resolve();
 return new Promise(resolve=>{
  let req;try{req=indexedDB.open('refuge-private-v1',1)}catch(_){resolve();return}
  req.onupgradeneeded=()=>req.result.createObjectStore('bookings');
  req.onerror=()=>resolve();
  req.onsuccess=()=>{
   const db=req.result;let tx;try{tx=db.transaction('bookings','readwrite')}catch(_){db.close();resolve();return}
   const finish=()=>{db.close();resolve()};tx.oncomplete=finish;tx.onerror=finish;tx.onabort=finish;
   const now=Date.now(),cursorReq=tx.objectStore('bookings').openCursor();
   cursorReq.onsuccess=()=>{const cursor=cursorReq.result;if(!cursor)return;const expiry=cursor.value?.expiresAt;if(!Number.isFinite(expiry)||expiry<=now)cursor.delete();cursor.continue()};
  };
 });
}
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(path=>path==='./'||path==='./index.html'?new Request(path,{cache:'reload'}):path))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([
 caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mi-refugio-')&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim(),purgeRefugeExpiredSnapshots()
])));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 // Ningún POST, consulta privada o recurso externo pasa por la caché de la PWA.
 if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
 // El parte de nieve es dinámico: no servir respuestas antiguas desde el service worker.
 if(url.pathname.endsWith('/datos/estado-pistas.json'))return;
 // Nunca cachear respuestas personalizadas ni URLs con credenciales.
 if(e.request.mode!=='navigate'&&(url.searchParams.has('reserva')||url.searchParams.has('token')))return;
 if(e.request.mode==='navigate'){
  e.waitUntil(purgeRefugeExpiredSnapshots());
  // Cachear solo la guía sin parámetros; nunca una navegación con credencial.
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>r.ok?r:Promise.reject(Error('offline'))).catch(()=>caches.match('./index.html')));return;
 }
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.type!=='opaque'&&!/no-store|private/i.test(r.headers.get('Cache-Control')||'')){
  const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)));
 }return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())));
});

