/* Centre de l'application (V87) : sauvegardes, contenus téléchargés, diagnostic, sécurité et confidentialité, récupération de données illisibles.
   Chargé avant base.js : aucune référence aux autres fichiers au chargement. Aucun de ces écrans n'affiche ni n'exporte la clé Gemini. */
const lsG=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsJ=k=>{try{return JSON.parse(lsG(k)||'null')}catch(e){return null}};
const quand=t=>{const d=new Date(t);return Number.isNaN(+d)?'date inconnue':d.toLocaleString('fr-FR',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'})};

/* ---------- contenu d'une progression ---------- */
const resumeProg=s=>({mots:Object.keys(s.items||{}).length,lecons:Object.keys(s.done||{}).filter(k=>/^(l|d|i|ip|ia)\d+$/.test(k)).length,tests:Object.keys(s.done||{}).filter(k=>/test/.test(k)).length,favoris:(s.fav||[]).length+(s.favd||[]).length,serie:s.streak||0,jours:Object.keys(s.days||{}).length,pause:s.resume&&s.resume.ctx?1:0,erreurs:((s.ped&&s.ped.err)||[]).length+((s.prof&&s.prof.err)||[]).length});
const PROG_L=[['mots','Mots vus'],['lecons','Leçons terminées'],['tests','Tests réussis'],['favoris','Favoris'],['serie','Série (jours)'],['jours','Jours d’activité'],['erreurs','Points à reprendre'],['pause','Séance en pause']];
const progDl=(a,b)=>`<table class="sv-t"><thead><tr><th scope="col"><span class="sr-only">Contenu</span></th><th scope="col">${b?'Cet appareil':'Nombre'}</th>${b?'<th scope="col">Sauvegarde</th>':''}</tr></thead><tbody>${PROG_L.map(([k,l])=>`<tr><th scope="row">${l}</th><td>${a[k]}</td>${b?`<td>${b[k]}</td>`:''}</tr>`).join('')}</tbody></table>`;

/* ---------- fichier de sauvegarde ----------
   Format 3 : {app, version, exportedAt, appV, compte, controle, data}. controle = SHA-256 de JSON.stringify(data) : détecte un fichier abîmé ou modifié, ce n'est pas une signature. */
async function empreinte(d){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(d)));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return''}}
async function faitSauvegarde(s){const data=JSON.parse(JSON.stringify(s));return{app:'hebreu-quotidien',version:VER,exportedAt:new Date().toISOString(),appV:APP_V.n,compte:resumeProg(data),controle:await empreinte(data),data}}
/* lecture sans rien modifier : {err} ou {data, n (normalisé), info, avis:[…]} */
async function litSauvegarde(file){
  if(file.size>8e6)return{err:'Ce fichier est trop gros pour être une sauvegarde de l’application.'};
  let txt,o;try{txt=await file.text()}catch(e){return{err:'Fichier illisible.'}}
  try{o=jsonSur(txt)}catch(e){return{err:'Ce fichier n’est pas un JSON valide.'}}
  const err=validateImport(o);if(err)return{err};
  const env=obj(o.data)&&o.app==='hebreu-quotidien',d=env?o.data:o,avis=[],n=normalise(d);
  /* empreinte obligatoire depuis le format 3 ; un fichier plus ancien n'est jamais restauré : il passe par une migration confirmée */
  if(env&&o.controle){const e=await empreinte(d);if(!e)return{err:'Fichier refusé : ce navigateur ne peut pas vérifier son contrôle d’intégrité.'};if(e!==o.controle)return{err:'Fichier refusé : son contrôle d’intégrité ne correspond pas (abîmé ou modifié).'}}
  else if(env&&o.version===VER)return{err:'Fichier refusé : son contrôle d’intégrité est absent.'};
  else avis.push('Ancienne sauvegarde sans empreinte : son intégrité ne peut pas être vérifiée. Compare les nombres avant de confirmer, puis crée une nouvelle sauvegarde.');
  if(env&&o.profil&&PROFIL&&o.profil!==PROFIL)avis.push('Cette sauvegarde vient d’un autre compte Google : vérifie que c’est bien la tienne.');
  if(env&&Number.isFinite(o.version)&&o.version>VER)avis.push('Créée par une version plus récente de l’application : certains éléments peuvent être ignorés.');
  const ancienne=!(env&&o.controle),brut=resumeProg(d),net=resumeProg(n);if(brut.mots>net.mots)avis.push(plural(brut.mots-net.mots,'mot écarté','mots écartés')+' : enregistrement incorrect.');
  if(obj(o.compte)&&o.compte.mots!==brut.mots)avis.push('Le nombre de mots annoncé ne correspond pas au contenu.');
  if(d.resume&&!n.resume)avis.push('La séance en pause est illisible : elle ne sera pas reprise.');
  return{data:d,n,avis,ancienne,brut:txt,info:{date:env&&typeof o.exportedAt==='string'?o.exportedAt:null,ver:env&&Number.isFinite(o.version)?o.version:2,appV:env&&typeof o.appV==='string'?o.appV.slice(0,6):null}}}
const infoTxt=i=>`${i.date?'Créée le '+esc(quand(i.date)):'Date inconnue'} · format ${i.ver}${i.appV?' · application '+esc(i.appV):''}`;
/* écrit la progression choisie, relit ce qui a été écrit, et revient en arrière si ce n'est pas identique */
function poseProgression(nv){const av=S,avB=lsG(KEY),K=KEY+'-avant-restauration';
  try{localStorage.setItem(K,JSON.stringify({t:new Date().toISOString(),data:av}))}catch(e){return{ok:false,msg:'Pas assez de place pour garder une copie de ta progression actuelle. Rien n’a été changé : exporte-la d’abord.'}}
  const gel=GELE;GELE=false;S=nv;REV=+lsG(K_REV)||0;
  if(save()&&lsG(KEY)===JSON.stringify(S))return{ok:true};
  S=av;GELE=gel;try{if(avB!=null)localStorage.setItem(KEY,avB)}catch(e){}return{ok:false,msg:'L’enregistrement a échoué. Ta progression d’avant est toujours en place.'}}

/* ---------- écran « Sauvegardes » ---------- */
let SV_VU=null;
function rSauv(){const r=resumeProg(S),av=lsJ(KEY+'-avant-restauration'),sec=lsJ(K_SEC),cor=lsG(K_COR);
  return`<div class="stack"><div class="top"><a class="back" href="#/reglages">‹ Réglages</a><h1>Sauvegardes</h1></div>
  <section class="card stack" aria-labelledby="sv-e"><h2 id="sv-e">Ma progression</h2><p class="${storageOK?'good-t':'bad-t'}">${storageOK?'✓ Enregistrée sur cet appareil':'✗ Pas enregistrée : '+(storageErr==='plein'?'stockage plein':'stockage bloqué par le navigateur')}</p>
  <p class="small" id="bkinfo">${bkInfo()}</p>${progDl(r)}<p class="muted small">Format de sauvegarde ${VER}.</p>
  <button type="button" class="btn" data-act="export">Créer une sauvegarde</button><p class="muted small">Sur iPhone, iPad et Mac, choisis « Enregistrer dans Fichiers », puis iCloud Drive. Le fichier contient tes mots, leçons, favoris, réglages et erreurs. Il ne contient ni ta clé Gemini, ni ta voix.</p></section>
  <section class="card stack" aria-labelledby="sv-r"><h2 id="sv-r">Restaurer ou fusionner</h2><p class="small">Le fichier est vérifié et son contenu affiché avant tout changement.</p>
  <label class="btn ghost filebtn">Restaurer ou fusionner une sauvegarde<input type="file" id="imp" accept="application/json,.json" hidden></label>
  <label class="btn ghost filebtn">Consulter une sauvegarde, sans rien changer<input type="file" id="sv-vu" accept="application/json,.json" hidden></label><div id="sv-info" aria-live="polite">${SV_VU||''}</div>
  ${av&&av.t?`<button type="button" class="btn ghost" data-act="undoimp">Annuler la dernière restauration</button><p class="muted small">Revient à l’état du ${esc(quand(av.t))}.</p>`:''}</section>
  <section class="card stack"><h2>Passer sur un autre appareil</h2><ol class="steps"><li>Ici : « Créer une sauvegarde », dans iCloud Drive ou tout autre dossier partagé.</li><li>Sur l’autre appareil (iPhone, iPad, Mac, Android, ordinateur) : ouvre l’application, puis cet écran.</li><li>« Restaurer ou fusionner », choisis le fichier, puis « Fusionner ».</li></ol><p class="muted small">C’est un transfert à la main, pas une synchronisation : refais-le quand tu changes d’appareil. La clé Gemini n’est pas transférée, elle se saisit sur chaque appareil.</p></section>
  ${sec||cor?`<details class="card"><summary>Copies internes</summary><div class="stack">${sec?`<p class="small">Copie de secours automatique du ${esc(quand(sec.t))} : ${plural(resumeProg(sec.data||{}).mots,'mot','mots')}. <button type="button" class="linkbtn" data-ct="secours">Revenir à cette copie</button></p>`:''}${cor?'<p class="small">Une sauvegarde interne illisible a été mise de côté. <button type="button" class="linkbtn" data-ct="brut">L’exporter</button> · <button type="button" class="linkbtn" data-ct="oubcor">La supprimer</button></p>':''}<p class="muted small">Ces copies sont dans ce navigateur : elles disparaissent si tu effaces les données du site.</p></div></details>`:''}
  <button type="button" class="btn ghost danger" data-act="reset">Effacer ma progression…</button></div>`}
async function sauvVoir(file){const x=await litSauvegarde(file);SV_VU=x.err?`<p class="bad-t">${esc(x.err)}</p>`:`<div class="note-gen"><p><b>${esc(file.name.slice(0,80))}</b><br>${infoTxt(x.info)}</p>${progDl(resumeProg(S),resumeProg(x.n))}${x.n.resume?`<p class="small">Séance en pause : ${esc(x.n.resume.ctx.label)}.</p>`:''}${x.avis.map(a=>`<p class="warn-t small">⚠ ${esc(a)}</p>`).join('')}<p class="muted small">Rien n’a été changé.</p></div>`;const e=document.getElementById('sv-info');if(e)e.innerHTML=SV_VU;SV_VU=null}
function telecharge(nom,txt,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:type||'application/json'}));a.download=nom;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}

/* ---------- données illisibles ---------- */
/* mots et leçons encore lisibles dans un texte JSON coupé ou abîmé. On ne garde que des entrées complètes : rien n'est deviné. */
function recupere(raw){const o={items:{},done:{},days:{}};let m;const it=/"([\w-]{1,80})":(\{"b":[0-4],"d":\d{1,16}(?:,"(?:seen|k|r)":\d{1,6})*\})/g;while(m=it.exec(raw))try{o.items[m[1]]=JSON.parse(m[2])}catch(e){}
  const bloc=k=>{const i=raw.indexOf('"'+k+'":{');if(i<0)return'';const j=raw.indexOf('}',i);return raw.slice(i,j<0?undefined:j)};
  for(const x of bloc('done').matchAll(/"([\w-]{1,80})":1/g))o.done[x[1]]=1;for(const x of bloc('days').matchAll(/"(\d{4}-\d\d-\d\d)":(\d{1,4})/g))o.days[x[1]]=+x[2];
  const s=/"streak":(\d{1,5})/.exec(raw),l=/"last":"(\d{4}-\d\d-\d\d)"/.exec(raw);if(s)o.streak=+s[1];if(l)o.last=l[1];return normalise(o)}
function rRecup(){const raw=lsG(K_COR)||lsG(KEY)||'',r=resumeProg(recupere(raw)),sec=lsJ(K_SEC),s=sec&&obj(sec.data)?resumeProg(normalise(sec.data)):null,li=(x)=>`${plural(x.mots,'mot','mots')}, ${plural(x.lecons,'leçon terminée','leçons terminées')}`;
  return`<div class="stack"><h1>Ta progression est illisible</h1><section class="card stack" role="alert"><p>Les données enregistrées sur cet appareil sont abîmées. <b>Rien n’a été effacé</b>, et rien ne sera enregistré tant que tu n’as pas choisi.</p><button type="button" class="btn ghost" data-ct="brut">Exporter d’abord le fichier abîmé</button></section>
  ${s?`<section class="card stack"><h2>Copie de secours</h2><p>Du ${esc(quand(sec.t))} : ${li(s)}.</p><button type="button" class="btn" data-ct="secours">Reprendre cette copie</button></section>`:''}
  ${r.mots||r.lecons?`<section class="card stack"><h2>Ce qui est encore lisible</h2><p>${li(r)}.</p><button type="button" class="btn ${s?'ghost':''}" data-ct="lisible">Récupérer ces éléments</button></section>`:''}
  <section class="card stack"><h2>Autres choix</h2><label class="btn ghost filebtn">Restaurer un fichier de sauvegarde<input type="file" id="imp" accept="application/json,.json" hidden></label><button type="button" class="btn ghost danger" data-ct="zero">Recommencer à zéro…</button></section></div>`}

/* ---------- contenus téléchargés ---------- */
const TL_N=[['faux','Faux débutant',n=>n<100],['inter','Intermédiaire',n=>n>100&&n<200],['plus','Intermédiaire plus',n=>n>200&&n<300],['avance','Avancé',n=>n>300]];
const TL={en:null,ko:{},ouvert:null};/* en : {file, i, ac} pendant un téléchargement */
const tlCle=n=>new URL(PDFS[n],location.href).pathname,tlTaille=n=>typeof PDF_KO!=='undefined'&&PDF_KO[n]?PDF_KO[n]*1000:null;
async function tlEtat(){try{const c=await caches.open('pdf-hebreu'),h=new Set((await c.keys()).map(k=>decodeURIComponent(new URL(k.url).pathname)));return new Set(Object.keys(PDFS).map(Number).filter(n=>h.has(decodeURIComponent(tlCle(n)))))}catch(e){return null}}
const tlListe=k=>Object.keys(PDFS).map(Number).filter(TL_N.find(x=>x[0]===k)[2]).sort((a,b)=>a-b);
const somme=l=>l.reduce((s,n)=>s+(tlTaille(n)||0),0);
const tlTitre=n=>n<100?PDF_TITLES[n]||'Leçon '+n:(typeof pdfTitle==='function'&&pdfTitle(n))||'Leçon '+n%100;
async function tlHtml(){const H=await tlEtat();if(!H)return'<section class="card"><p>Ce navigateur ne permet pas de garder des fichiers hors connexion.</p></section>';
  const T=Object.keys(PDFS).map(Number);let est='';try{const e=await navigator.storage.estimate();if(e&&e.quota)est=`<p class="muted small">Espace utilisé par l’application : ${poids(e.usage||0)}. Place accordée par le navigateur : environ ${poids(e.quota)}.</p>`}catch(e){}
  const D=TL.en,manq=T.filter(n=>!H.has(n)),ko=Object.keys(TL.ko).map(Number).filter(n=>!H.has(n));
  return`<section class="card stack" aria-labelledby="tl-t"><h2 id="tl-t">PDF des leçons</h2><p><b>${H.size} sur ${T.length}</b> sur cet appareil · ${poids(somme([...H]))}</p>
  ${D?`<div class="bar" role="progressbar" aria-label="Téléchargement" aria-valuemin="0" aria-valuemax="${D.file.length}" aria-valuenow="${D.i}"><i style="width:${Math.round(100*D.i/D.file.length)}%"></i></div><p role="status">${D.i} sur ${D.file.length} téléchargés. Tu peux quitter cet écran.</p><button type="button" class="btn ghost" data-ct="tlstop">Arrêter</button>`
   :manq.length?`<button type="button" class="btn" data-ct="tl" data-k="tout">${H.size?'Télécharger les '+manq.length+' manquants':'Tout télécharger'} (${poids(somme(manq))})</button>`:'<p class="good-t">✓ Tout est disponible sans connexion.</p>'}
  ${ko.length&&!D?`<p class="warn-t small">⚠ ${plural(ko.length,'fichier non téléchargé','fichiers non téléchargés')} : connexion coupée ou place insuffisante. Relance pour continuer là où ça s’est arrêté.</p>`:''}${est}</section>
  ${TL_N.map(([k,t])=>{const l=tlListe(k),a=l.filter(n=>H.has(n)),m=l.filter(n=>!H.has(n));return`<details class="card" data-tlk="${k}" ${TL.ouvert===k?'open':''}><summary><b>${t}</b> <span class="muted small">· ${a.length} sur ${l.length}</span></summary><div class="stack"><div class="pf-2">${m.length?`<button type="button" class="btn small" data-ct="tl" data-k="${k}" ${D?'disabled':''}>Télécharger (${poids(somme(m))})</button>`:''}${a.length?`<button type="button" class="btn small ghost danger" data-ct="tldel" data-k="${k}" ${D?'disabled':''}>Supprimer (${poids(somme(a))})</button>`:''}</div>
  <ul class="tl-l">${l.map(n=>`<li><span class="grow">${esc(tlTitre(n))}<br><small class="muted">${poids(tlTaille(n))}${TL.ko[n]&&!H.has(n)?' · échec':''}</small></span>${H.has(n)?`<button type="button" class="btn small ghost" data-ct="tldel" data-n="${n}" aria-label="Supprimer : ${esc(tlTitre(n))}" ${D?'disabled':''}>Supprimer</button>`:`<button type="button" class="btn small ghost" data-ct="tl" data-n="${n}" aria-label="Télécharger : ${esc(tlTitre(n))}" ${D?'disabled':''}>Télécharger</button>`}</li>`).join('')}</ul></div></details>`}).join('')}
  <p class="muted small">Supprimer un PDF ne change ni ta progression, ni tes leçons. Les leçons, le vocabulaire, le dictionnaire et les exercices sont déjà enregistrés avec l’application.</p>`}
function rTelech(){setTimeout(tlDraw,0);return'<div class="stack"><div class="top"><a class="back" href="#/reglages">‹ Réglages</a><h1>Contenus téléchargés</h1></div><div id="tl-c" class="stack"><p class="muted">Lecture…</p></div></div>'}
async function tlDraw(){const e=document.getElementById('tl-c');if(!e)return;const h=await tlHtml(),y=scrollY,f=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.ct:null;if(!e.isConnected)return;e.innerHTML=h;window.scrollTo(0,y);e.querySelectorAll('[data-tlk]').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)TL.ouvert=d.dataset.tlk;else if(TL.ouvert===d.dataset.tlk)TL.ouvert=null}));if(f){const b=e.querySelector(`[data-ct="${f}"]:not([disabled])`);if(b)b.focus({preventScroll:true})}}
async function tlLance(L){if(TL.en||OFF.busy)return;const H=await tlEtat();if(!H)return;L=L.filter(n=>!H.has(n));if(!L.length)return;const D=TL.en={file:L,i:0,ac:new AbortController()};tlDraw();
  try{const c=await caches.open('pdf-hebreu');for(const n of L){if(D.ac.signal.aborted)break;delete TL.ko[n];
    try{const r=await fetch(PDFS[n],{signal:D.ac.signal});if(r.status!==200||!/pdf|octet/.test(r.headers.get('content-type')||''))throw new Error(String(r.status));await c.put(tlCle(n),r);D.i++}
    catch(e){if(D.ac.signal.aborted)break;TL.ko[n]=1;if(e&&e.name==='QuotaExceededError'){toast('Plus assez de place pour continuer.');break}if(navigator.onLine===false)break}tlDraw()}}
  finally{TL.en=null;if(D.i)toast(plural(D.i,'PDF téléchargé','PDF téléchargés')+'.');tlDraw()}}
async function tlSuppr(L){const H=await tlEtat();L=L.filter(n=>H&&H.has(n));if(!L.length)return;const r=await ask({title:L.length>1?'Supprimer ces PDF ?':'Supprimer ce PDF ?',body:`<p>${L.length>1?plural(L.length,'fichier','fichiers')+', '+poids(somme(L)):esc(tlTitre(L[0]))+', '+poids(tlTaille(L[0]))}. Tu pourras les télécharger de nouveau. Ta progression ne change pas.</p>`,actions:[{v:'no',l:'Garder',primary:1},{v:'ok',l:'Supprimer',danger:1}]});if(r!=='ok')return;
  const c=await caches.open('pdf-hebreu');for(const n of L)await c.delete(tlCle(n),{ignoreSearch:true});toast('Supprimé de cet appareil.');tlDraw()}

/* ---------- diagnostic ---------- */
const swDit=t=>new Promise(ok=>{const c=navigator.serviceWorker&&navigator.serviceWorker.controller;if(!c)return ok(null);const m=new MessageChannel(),to=setTimeout(()=>ok(null),t==='reparer'?60000:4000);m.port1.onmessage=e=>{clearTimeout(to);ok(e.data)};c.postMessage({t},[m.port2])});
let DG=null;
/* chaque ligne : [nom, ok | avis | grave, texte] */
async function diagnostic(){const L=[],add=(n,e,t)=>L.push([n,e,t]),sw=await swDit('etat'),reg=navigator.serviceWorker?await navigator.serviceWorker.getRegistration().catch(()=>null):null,G=pfCfg(),r=resumeProg(S),raw=lsG(KEY);
  add('Application','ok','version '+APP_NOM+' du '+APP_V.d);
  const vs=[...document.querySelectorAll('script[src*="?v="]')].map(s=>/v=(\d+)/.exec(s.src)[1]);add('Fichiers chargés',vs.every(v=>v===APP_V.n)?'ok':'grave',vs.every(v=>v===APP_V.n)?'tous de la même version':'versions mélangées : recharge la page');
  add('Service hors connexion',!navigator.serviceWorker?'avis':sw&&sw.v?(sw.v===APP_V.n?'ok':'avis'):'avis',!navigator.serviceWorker?'non pris en charge par ce navigateur':sw&&sw.v?'version '+sw.v+(sw.v===APP_V.n?'':' : ferme puis rouvre l’application'):'pas encore actif : recharge la page une fois');
  if(sw&&sw.v)add('Fichiers essentiels',sw.manque.length?'grave':'ok',sw.manque.length?plural(sw.manque.length,'fichier manquant','fichiers manquants')+' sur '+sw.total:sw.total+' sur '+sw.total+' en cache');
  if(reg&&reg.waiting)add('Mise à jour','avis','une nouvelle version attend la fermeture de l’application');
  add('Connexion',navigator.onLine===false?'avis':'ok',navigator.onLine===false?'hors connexion':'en ligne');
  let lis=false;try{lis=!raw||!!obj(JSON.parse(raw)).items}catch(e){}add('Progression',GELE||!lis?'grave':!storageOK?'grave':'ok',GELE||!lis?'illisible : ouvre « Sauvegardes »':!storageOK?'pas enregistrée ('+(storageErr==='plein'?'stockage plein':'stockage bloqué')+')':plural(r.mots,'mot','mots')+', '+plural(r.lecons,'leçon','leçons')+', '+poids((raw||'').length*2));
  const hors=Object.keys(S.items).filter(i=>!ITEMS[i]).length;if(PACK_ALL.every(k=>PACK_OK.has(k)))add('Mots rattachés au contenu',hors?'avis':'ok',hors?plural(hors,'mot sans contenu','mots sans contenu')+', conservés':'tous retrouvés');
  const bk=bkGet();add('Dernière sauvegarde',!bk?(r.mots>50?'avis':'ok'):Date.now()-new Date(bk)>30*DAY?'avis':'ok',bk?quand(bk):'aucune');
  try{const e=await navigator.storage.estimate(),p=await navigator.storage.persisted();add('Espace',e.quota&&e.usage/e.quota>.9?'avis':'ok',poids(e.usage||0)+' utilisés sur '+poids(e.quota||0)+' environ');add('Protection contre l’effacement',p?'ok':'avis',p?'accordée par le navigateur':'non accordée : le navigateur peut effacer les données d’un site peu utilisé. Garde une sauvegarde')}catch(e){}
  const pd=await tlEtat();if(pd)add('PDF hors connexion','ok',pd.size+' sur '+Object.keys(PDFS).length);
  add('Voix hébraïque',voiceState==='ok'?'ok':'avis',voiceState==='ok'?'disponible':'aucune : l’écoute et la dictée ne sont pas possibles');
  let mic='inconnue';try{const x=await navigator.permissions.query({name:'microphone'});mic={granted:'autorisé',denied:'refusé',prompt:'sera demandé à la première conversation'}[x.state]||mic}catch(e){}add('Micro',mic==='refusé'?'avis':'ok',mic+(microOuvert()?' · ouvert en ce moment':' · fermé'));
  add('Gemini','ok',G?'clé '+(pfCfgTemp()?'gardée jusqu’à la fermeture':'enregistrée sur cet appareil')+' · '+(G.live||'pas de modèle vocal'):'non configuré : le prof est désactivé');
  const m=pfMes().l.slice(-10);if(m.length){const md=k=>pfMed(m.map(x=>x[k]).filter(Number.isFinite));add('Prof, 10 dernières séances',m.reduce((s,x)=>s+(x.re||0),0)>5?'avis':'ok',`réponse ${md('rep')!=null?md('rep')+' ms':'non mesurée'} · traduction ${md('tr1')!=null?md('tr1')+' ms':'non mesurée'} · ${plural(m.reduce((s,x)=>s+(x.re||0),0),'reconnexion','reconnexions')}`)}
  return{t:Date.now(),L}}
const DG_E={ok:['✓','Normal'],avis:['!','À surveiller'],grave:['✗','Critique']};
function rDiag(){if(!DG)setTimeout(dgRun,0);return`<div class="stack"><div class="top"><a class="back" href="#/reglages">‹ Réglages</a><h1>Diagnostic</h1></div><div id="dg-c" class="stack">${dgHtml()}</div></div>`}
function dgHtml(){if(!DG)return'<p class="muted" role="status">Contrôle en cours…</p>';const g=DG.L.filter(x=>x[1]==='grave').length,a=DG.L.filter(x=>x[1]==='avis').length,rep=DG.L.some(x=>x[0]==='Fichiers essentiels'&&x[1]==='grave');
  return`<section class="card stack"><p role="status"><b>${g?plural(g,'problème critique','problèmes critiques'):a?'Tout fonctionne, '+plural(a,'point','points')+' à surveiller':'Tout fonctionne'}</b></p><ul class="dg-l">${DG.L.map(([n,e,t])=>`<li class="dg-${e}"><span class="dg-i" aria-hidden="true">${DG_E[e][0]}</span><span class="grow"><b>${esc(n)}</b><br><span class="muted small">${esc(t)}</span></span><span class="sr-only">${DG_E[e][1]}</span></li>`).join('')}</ul>
  ${rep?'<button type="button" class="btn" data-ct="reparer">Retélécharger les fichiers manquants</button>':''}<button type="button" class="btn ghost" data-ct="diag">Relancer le contrôle</button><button type="button" class="btn ghost" data-ct="rapport">Exporter le rapport technique</button><p class="muted small">Le rapport contient les lignes ci-dessus et le type d’appareil. Ni ta clé, ni tes conversations, ni ta voix, ni tes mots.</p></section>`}
async function dgRun(){DG=await diagnostic();const e=document.getElementById('dg-c');if(e)e.innerHTML=dgHtml()}
const dgRapport=()=>JSON.stringify({application:'hebreu-quotidien',version:APP_V.n,date:new Date(DG.t).toISOString(),navigateur:navigator.userAgent.slice(0,200),ecran:innerWidth+'x'+innerHeight,controles:DG.L.map(([n,e,t])=>({nom:n,etat:DG_E[e][1],detail:t}))},null,1);

/* ---------- sécurité et confidentialité ---------- */
function rConf(){const g=pfCfg(),P=pfStore(),n=P.err.length+(P.last?1:0)+(P.cur?1:0)+Object.keys(P.gard||{}).length;
  return`<div class="stack"><div class="top"><a class="back" href="#/reglages">‹ Réglages</a><h1>Sécurité et confidentialité</h1></div>
  <section class="card stack"><h2>Micro</h2><p>${microOuvert()?'<b class="bad-t">● Ouvert en ce moment</b>':'<b class="good-t">Fermé</b>'}</p><p class="small">Il s’ouvre seulement quand tu touches « Commencer à parler » ou « M’enregistrer », et se ferme quand tu quittes l’écran, changes d’application ou verrouilles l’appareil.</p></section>
  <section class="card stack"><h2>Clé Gemini</h2><p>${g?'Configurée, '+(pfCfgTemp()?'jusqu’à la fermeture de l’application':'enregistrée sur cet appareil')+'.':'Aucune clé sur cet appareil.'}</p><p class="small">Elle reste dans ce navigateur. Elle n’est ni dans le code, ni dans les sauvegardes, ni dans le rapport de diagnostic. Elle n’est envoyée qu’à Google, pour se connecter. Une page web ne peut pas la cacher à quelqu’un qui utilise ton appareil déverrouillé : si tu as un doute, supprime-la ici et sur Google AI Studio.</p><a class="btn ghost" href="#/cle">${g?'Gérer ma clé':'Configurer le prof'}</a></section>
  <section class="card stack"><h2>Sur cet appareil</h2><ul class="plain"><li>Tes mots, leçons, dates de révision, favoris et réglages.</li><li>Tes erreurs et l’état de tes compétences.</li><li>Les dernières répliques des séances en cours avec le prof (12 au plus) et le dernier bilan.</li><li>Des mesures techniques du prof : délais et nombre de coupures, sans texte.</li></ul><p class="small">Il n’y a ni compte, ni publicité, ni mesure d’audience.</p></section>
  <section class="card stack"><h2>Envoyé à Google pendant une conversation</h2><ul class="plain"><li>Ta voix, ou le texte que tu écris.</li><li>Ton niveau, des mots de ta leçon, ton genre grammatical, tes erreurs récentes, et ton objectif si tu en écris un.</li><li>Un enregistrement de prononciation, seulement si tu demandes un avis.</li></ul><p class="small">Google traite ces données selon ses propres règles. Avec une clé gratuite, elles peuvent servir à améliorer ses services et être lues par des personnes : ne dis rien de confidentiel, ni sur toi, ni sur ton travail. <a href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noopener noreferrer">Conditions de Gemini</a></p></section>
  <section class="card stack"><h2>Google Drive (facultatif)</h2><p class="small">Sans connexion, ta progression reste sur cet appareil. Si tu connectes ton compte Google, elle est copiée dans ton propre Drive (dossier « Hébreu au quotidien », deux fichiers au plus). L’application ne voit que les fichiers qu’elle crée. L’autorisation n’est jamais écrite dans les sauvegardes. La clé Gemini n’est jamais envoyée dans ton Drive. Le suivi pédagogique du prof fait partie de la progression copiée.</p><a class="btn ghost" href="#/sync">Gérer la synchronisation</a></section>
  <section class="card stack"><h2>Mes conversations</h2><p>${n?'Il reste des données de conversation sur cet appareil ('+plural(P.err.length,'erreur relevée','erreurs relevées')+' par le prof).':'Aucune donnée de conversation.'}</p>${n?'<button type="button" class="btn ghost danger" data-pf-oubli>Effacer mes conversations avec le prof</button>':''}<p class="muted small">Tes leçons, tes mots et tes révisions ne changent pas.</p></section></div>`}

/* ---------- gestes ---------- */
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-ct]');if(!b)return;const k=b.dataset.ct;
  if(k==='tl'||k==='tldel'){const L=b.dataset.n?[+b.dataset.n]:b.dataset.k==='tout'?Object.keys(PDFS).map(Number):tlListe(b.dataset.k);return void(k==='tl'?tlLance(L):tlSuppr(L))}
  if(k==='tlstop'){if(TL.en)TL.en.ac.abort();return}
  if(k==='diag'){DG=null;const c=document.getElementById('dg-c');if(c)c.innerHTML=dgHtml();return void dgRun()}
  if(k==='reparer'){b.disabled=true;b.textContent='Téléchargement…';await swDit('reparer');return void dgRun()}
  if(k==='rapport'){if(DG)telecharge('hebreu-diagnostic-'+dayKey()+'.json',dgRapport());return}
  if(k==='brut'){const r=lsG(K_COR)||lsG(KEY);if(r)telecharge('hebreu-donnees-abimees-'+dayKey()+'.txt',r,'text/plain');return}
  if(k==='oubcor'){const r=await ask({title:'Supprimer cette copie ?',body:'<p>La copie illisible sera supprimée. Exporte-la d’abord si tu veux la garder.</p>',actions:[{v:'no',l:'Garder',primary:1},{v:'ok',l:'Supprimer',danger:1}]});if(r==='ok'){try{localStorage.removeItem(K_COR)}catch(x){}route()}return}
  if(k==='secours'||k==='lisible'){const s=lsJ(K_SEC),n=k==='secours'?s&&obj(s.data)&&normalise(s.data):recupere(lsG(K_COR)||lsG(KEY)||'');if(!n)return void toast('Copie introuvable.');
    if(!GELE){const r=await ask({title:'Revenir à cette copie ?',body:`<p>Ta progression actuelle sera remplacée par celle du ${esc(quand(s.t))}. Tu pourras annuler.</p>${progDl(resumeProg(S),resumeProg(n))}`,actions:[{v:'no',l:'Annuler',primary:1},{v:'ok',l:'Revenir à la copie'}]});if(r!=='ok')return}
    const x=poseProgression(n);if(!x.ok)return void toast(x.msg);storageCorrupt=false;applySettings();toast('Progression récupérée.');go('#/');return}
  if(k==='zero'){const r=await ask({title:'Recommencer à zéro ?',body:'<p>Une progression vide remplacera les données abîmées. Le fichier abîmé reste de côté : Réglages › Sauvegardes › Copies internes.</p>',actions:[{v:'no',l:'Annuler',primary:1},{v:'ok',l:'Recommencer à zéro',danger:1}]});if(r!=='ok')return;GELE=false;storageCorrupt=false;S=fresh();save();go('#/')}});
document.addEventListener('change',e=>{if(e.target.id==='sv-vu'&&e.target.files[0]){sauvVoir(e.target.files[0]);e.target.value=''}});
