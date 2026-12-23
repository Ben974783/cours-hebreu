/* Hébreu au quotidien — hors-ligne complet.
   - « hebreu-vN » : l'application (pages, scripts, polices) : mise à jour d'abord via le réseau, sinon le cache.
   - « pdf-hebreu » : les PDF des leçons (téléchargés depuis Réglages > Hors-ligne, ou à la première ouverture) ; jamais effacé par une mise à jour. */
const CACHE='hebreu-v83',PDFC='pdf-hebreu';
const CORE=['./','index.html','style.css','design.css','data.js','fiches1.js','fiches2.js','fiches3.js','fiches_pro.js','themes.js','dico_conj.js','dico.js','verbes_gen.js','pdfview.js','debutant.js','inter_data.js','inter_data2.js','inter_data3.js','inter_data4.js','inter_data5.js','inter_data6.js','inter_data7.js','inter_data8.js','inter_data9.js','inter_data10.js','inter_data11.js','inter_data_end.js','plus_data.js','plus_data1.js','plus_data2.js','plus_data3.js','plus_data4.js','plus_data5.js','plus_data6.js','plus_data7.js','plus_data8.js','plus_data9.js','plus_data10.js','plus_data_end.js','avance_data.js','avance_data1.js','avance_data2.js','avance_data3.js','avance_data4.js','avance_data_end.js','inter.js','offline.js','niveaux.js','videos.js','ateliers_data1.js','ateliers_data2.js','ateliers_data3.js','ateliers.js','ui.js','parler.js','prof.js','prof-micro.js','app.js','manifest.webmanifest','icon.png','icon-192.png','icon-512.png','icon-maskable-512.png','lib/pdf.min.js','lib/pdf.worker.min.js',
 'fonts/inter-latin-400-normal.woff2','fonts/inter-latin-500-normal.woff2','fonts/inter-latin-600-normal.woff2','fonts/inter-latin-700-normal.woff2',
 'fonts/rubik-latin-400-normal.woff2','fonts/rubik-latin-500-normal.woff2','fonts/rubik-latin-600-normal.woff2','fonts/rubik-latin-700-normal.woff2','fonts/rubik-hebrew-400-normal.woff2','fonts/rubik-hebrew-500-normal.woff2','fonts/rubik-hebrew-600-normal.woff2','fonts/rubik-hebrew-700-normal.woff2',
 'fonts/frank-ruhl-libre-hebrew-400-normal.woff2','fonts/frank-ruhl-libre-hebrew-500-normal.woff2','fonts/frank-ruhl-libre-hebrew-700-normal.woff2',
 'fonts/frank-ruhl-libre-latin-400-normal.woff2','fonts/frank-ruhl-libre-latin-500-normal.woff2','fonts/frank-ruhl-libre-latin-700-normal.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();
  /* chaque fichier est mis en cache séparément : un fichier manquant ne bloque pas les autres */
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hebreu-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin)return;
 if(u.pathname.endsWith('.pdf')){
  e.respondWith(caches.open(PDFC).then(c=>c.match(u.pathname,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.status===200)c.put(u.pathname,res.clone());return res}))));return}
 const page=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
 if(page){e.respondWith(fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cl))}return res}).catch(()=>caches.match('index.html')));return}
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(CACHE).then(c=>c.put(r,cl))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
