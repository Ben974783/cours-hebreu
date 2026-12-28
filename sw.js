/* Hébreu au quotidien — hors-ligne complet.
   - « hebreu-vN » : l'application (pages, scripts, polices). Chaque version a son cache, rempli en entier AVANT d'être activée.
   - « pdf-hebreu » : les PDF des leçons (téléchargés depuis Réglages > Hors-ligne, ou à la première ouverture) ; jamais effacé par une mise à jour.
   Règle de sécurité : si un seul fichier critique manque, l'installation échoue, l'ancienne version reste active avec son cache complet
   et le navigateur réessaiera plus tard. Les polices et les icônes sont facultatives : leur absence ne bloque rien. */
const V='122',CACHE='hebreu-v'+V,PDFC='pdf-hebreu';
const CORE=['index.html','style.css','design.css','mots.css','heure.css','version.js','data.js','niveaux_meta.js','packs.js','themes.js','pdfview.js','debutant.js','inter.js','pdf_tailles.js','offline.js','videos.js','niveaux.js','ateliers.js','ui.js','scenes.js','prof_scenes.js','prof_libre.js','prof_situations.js','prof.js','phonetique.js','pedago.js','seances.js','adaptatif.js','reponses.js','noa.js','base.js','audio.js','revision.js','questions.js','exercices.js','pages.js','reglages.js','app.js','fiches1.js','fiches2.js','fiches3.js','fiches_pro.js','pro_data.js','lexique.js','inter_data.js','inter_data2.js','inter_data3.js','inter_data4.js','inter_data5.js','inter_data6.js','inter_data7.js','inter_data8.js','inter_data9.js','inter_data10.js','inter_data11.js','inter_data_end.js','plus_data.js','plus_data1.js','plus_data2.js','plus_data3.js','plus_data4.js','plus_data5.js','plus_data6.js','plus_data7.js','plus_data8.js','plus_data9.js','plus_data10.js','plus_data_end.js','avance_data.js','avance_data1.js','avance_data2.js','avance_data3.js','avance_data4.js','avance_data_end.js','ateliers_data1.js','ateliers_data2.js','ateliers_data3.js','dico_conj.js','dico_plus.js','dico.js','verbes_gen.js','conjug.js','prof_fiab.js','prof_ia.js','prof_voix.js','prof_ecrit.js','prononcer.js','centre.js','heure_data.js','heure.js','gconfig.js','sync.js','son_reponses.js','mots_data.js','mots_data2.js','mots_ext.js','mots_dessins.js','mots_photos.js','mots.js','prof-micro.js','manifest.webmanifest'];
const EXTRA=['img/noa/ivoire-mini.webp','img/noa/noire-mini.webp','img/noa/business-mini.webp','img/noa/bordeaux-mini.webp','img/noa/ivoire.webp','img/noa/noire.webp','img/noa/business.webp','img/noa/bordeaux.webp','icon.png','icon-192.png','icon-512.png','icon-maskable-512.png','lib/pdf.min.mjs','lib/pdf.worker.min.mjs','lib/pdf.compat.mjs','lib/pdf.worker.compat.mjs',
 'fonts/inter-latin-400-normal.woff2','fonts/inter-latin-500-normal.woff2','fonts/inter-latin-600-normal.woff2','fonts/inter-latin-700-normal.woff2',
 'fonts/rubik-latin-400-normal.woff2','fonts/rubik-latin-500-normal.woff2','fonts/rubik-latin-600-normal.woff2','fonts/rubik-latin-700-normal.woff2','fonts/rubik-hebrew-400-normal.woff2','fonts/rubik-hebrew-500-normal.woff2','fonts/rubik-hebrew-600-normal.woff2','fonts/rubik-hebrew-700-normal.woff2',
 'fonts/frank-ruhl-libre-hebrew-400-normal.woff2','fonts/frank-ruhl-libre-hebrew-500-normal.woff2','fonts/frank-ruhl-libre-hebrew-700-normal.woff2',
 'fonts/frank-ruhl-libre-latin-400-normal.woff2','fonts/frank-ruhl-libre-latin-500-normal.woff2','fonts/frank-ruhl-libre-latin-700-normal.woff2'];
/* fichiers critiques absents du cache de cette version */
const manque=async()=>{const c=await caches.open(CACHE);const r=await Promise.all(CORE.map(async u=>(await c.match(u))?null:u));return r.filter(Boolean)};
/* demandes de l'application :
   etat    : version et fichiers manquants (diagnostic) ;
   reparer : retélécharge seulement les fichiers manquants ;
   propre  : efface les anciennes versions, si cette version est complète et qu'aucun autre onglet n'est ouvert. */
self.addEventListener('message',e=>{const m=e.data||{},rep=x=>e.ports[0]&&e.ports[0].postMessage(x);
  e.waitUntil((async()=>{try{
    if(m.t==='etat')return rep({v:V,manque:await manque(),total:CORE.length});
    if(m.t==='reparer'){const c=await caches.open(CACHE);for(const u of await manque())try{await c.add(neuf(u))}catch(x){}return rep({v:V,manque:await manque(),total:CORE.length})}
    if(m.t==='propre'&&m.v===V){const cl=await self.clients.matchAll({type:'window',includeUncontrolled:true});if(cl.length>1||(await manque()).length)return;
      await Promise.all((await caches.keys()).filter(k=>k.startsWith('hebreu-')&&k!==CACHE).map(k=>caches.delete(k)))}
  }catch(x){rep({erreur:1})}})())});
const neuf=u=>new Request(u,{cache:'reload'});
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const neufCache=!(await caches.has(CACHE)),c=await caches.open(CACHE);
  try{await c.addAll(CORE.map(neuf))}
  catch(err){if(neufCache)await caches.delete(CACHE);throw err}
  await Promise.all(EXTRA.map(u=>c.add(neuf(u)).catch(()=>{})));
  await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  /* l'ancienne version n'est pas effacée ici : un autre onglet peut encore s'en servir. Voir « propre » plus bas. */
  await self.clients.claim()})())});
const delai=(p,ms)=>new Promise((ok,ko)=>{const t=setTimeout(()=>ko(new Error('délai')),ms);p.then(x=>{clearTimeout(t);ok(x)},x=>{clearTimeout(t);ko(x)})});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin)return;
 if(u.pathname.endsWith('.pdf')){
  e.respondWith(caches.open(PDFC).then(c=>c.match(u.pathname,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.status===200)c.put(u.pathname,res.clone());return res}))));return}
 /* animation de Noa : téléchargée à la première utilisation seulement, puis gardée pour le hors-ligne (dossier jamais modifié : un
    changement de moteur prendra un nouveau dossier) */
 if(/\/noa\/v(7|12|40|62)\//.test(u.pathname)){e.respondWith(caches.open('noa-v7').then(c=>c.match(u.pathname,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.status===200)e.waitUntil(c.put(u.pathname,res.clone()));return res}))));return}
 /* photos du vocabulaire : même règle, dans leur propre réserve ; les mises à jour ne les retéléchargent pas */
 if(/\/photos\/v1\//.test(u.pathname)){e.respondWith(caches.open('photos-v1').then(c=>c.match(u.pathname,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.status===200)e.waitUntil(c.put(u.pathname,res.clone()).catch(()=>{}));return res}))));return}
 const mem=(k)=>caches.open(CACHE).then(c=>c.match(k,{ignoreSearch:true}));
 const page=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
 /* page : réseau d'abord (pour recevoir les mises à jour), cache si le réseau échoue, répond mal ou tarde plus de 4 secondes.
    La page reçue n'est jamais copiée dans ce cache : page et scripts en cache restent toujours de la même version. */
 if(page){e.respondWith(delai(fetch(r),4000).then(res=>res.ok?res:mem('index.html').then(m=>m||res),()=>mem('index.html').then(m=>m||fetch(r))));return}
 /* fichier demandé avec le numéro de cette version : cache d'abord (démarrage rapide, même sans réseau) */
 const v=u.searchParams.get('v');
 if(v===V||!v&&/\/(fonts|lib)\//.test(u.pathname)){e.respondWith(mem(r).then(m=>m||fetch(r)));return}
 /* onglet resté sur une autre version : ses fichiers viennent du cache de SA version, jamais de celle-ci */
 if(v&&/^\d+$/.test(v)){e.respondWith(caches.has('hebreu-v'+v).then(h=>h?caches.open('hebreu-v'+v).then(c=>c.match(r,{ignoreSearch:true})):null).then(m=>m||fetch(r)));return}
 e.respondWith(fetch(r).then(res=>res.ok?res:mem(r).then(m=>m||res)).catch(()=>mem(r).then(m=>m||Response.error())))});
