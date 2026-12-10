/* Hébreu au quotidien — cache hors-ligne (la page se met à jour d'abord via le réseau) */
const CACHE='hebreu-v17';
const CORE=['./','index.html','style.css','data.js','fiches1.js','fiches2.js','fiches3.js','themes.js','dico_conj.js','dico.js','pdfview.js','debutant.js','niveaux.js','app.js','manifest.webmanifest','icon.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).catch(()=>{}));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hebreu-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin){e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res;}).catch(()=>m))));return;}
 const page=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
 if(page){e.respondWith(fetch(r).then(res=>{const cl=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cl));return res;}).catch(()=>caches.match('index.html')));return;}
 if(u.pathname.endsWith('.pdf')){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));return;}
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(CACHE).then(c=>c.put(r,cl));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));
});
