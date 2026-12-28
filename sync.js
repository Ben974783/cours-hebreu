/* Synchronisation Google Drive, sans serveur. Chargé à la demande (paquet « sync », après « centre »).
   - Un profil par compte Google (clés locales séparées, voir base.js). Le jeton d'accès reste en mémoire de l'onglet (sessionStorage) :
     jamais dans la progression, les sauvegardes ou les journaux. Il dure environ une heure ; le renouveler demande un geste.
   - Deux fichiers au plus dans Drive (actuelle, précédente), retrouvés par leurs propriétés d'application ; portée drive.file.
   - Fusion à trois voies (dernier état commun, appareil, Drive). Détails et limites : docs/synchronisation.md. */
const SY_API='https://www.googleapis.com/drive/v3/',SY_UP='https://www.googleapis.com/upload/drive/v3/',SY_PORTEE='https://www.googleapis.com/auth/drive.file';
const SY_DOSSIER='Hébreu au quotidien',SY_NOMS={actuelle:'sauvegarde_actuelle.json',precedente:'sauvegarde_precedente.json'};
/* à augmenter quand le contrôle change : la première synchronisation relit alors les deux fichiers, révision inchangée ou non */
const SY_CTL=119;
const SY={avis:'',etat:'attente',msg:'',cours:null,encore:false,t:0,vu:0,choix:null,dossier:'',client:null,gis:null};
const syLit=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const syEcrit=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const syMeta=()=>Object.assign({auto:true},syLit(KEY+'-sync',{}));
const syPose=o=>syEcrit(KEY+'-sync',Object.assign(syMeta(),o));
const syAleatoire=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');
const syAppareil=()=>{let a=syLit('hebreu-appareil');if(!a){a=syAleatoire();syEcrit('hebreu-appareil',a)}return a};
function syJeton(){try{const j=JSON.parse(sessionStorage.getItem('hebreu-jeton'));return j&&j.pid===PROFIL&&Date.now()<j.exp?j.t:''}catch(e){return''}}
const syOublie=()=>{try{sessionStorage.removeItem('hebreu-jeton')}catch(e){}};

/* ---------- comparaison et fusion (sans effet de bord) ---------- */
const syCanon=x=>JSON.stringify(x,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.keys(v).sort().reduce((o,c)=>(o[c]=v[c],o),{}):v);
const syCopie=x=>normalise(JSON.parse(JSON.stringify(x)));
const syPareil=(a,b)=>syCanon(a)===syCanon(b);
const syVide=s=>!Object.keys(s.items).length&&!Object.keys(s.done).length&&!Object.keys(s.prog).length&&!Object.keys(s.days).length&&!s.fav.length&&!s.favd.length&&!s.hist.length;
/* une valeur : le côté qui a changé l'emporte ; les deux ont changé : « reunir » */
const sy3=(b,l,r,reunir)=>syPareil(l,r)?l:syPareil(l,b)?r:syPareil(r,b)?l:reunir(l,r);
/* table : mêmes règles clé par clé ; une suppression ne l'emporte que si l'autre côté n'a rien changé */
function syTable(b,l,r,reunir){const o={};for(const k of new Set([...Object.keys(l),...Object.keys(r)])){const v=sy3(b[k],l[k],r[k],(x,y)=>x===undefined?y:y===undefined?x:reunir(x,y,b[k],k));if(v!==undefined)o[k]=v}return o}
const syEnsemble=(b,l,r)=>[...new Set([...l,...r])].filter(x=>l.includes(x)&&r.includes(x)||!b.includes(x));
/* null : conflit que seul l'utilisateur peut trancher (réinitialisation ou remplacement d'un côté, nouveautés de l'autre) */
function syFusion(b,l,r){
  if(syPareil(l,r))return l;if(syPareil(l,b))return r;if(syPareil(r,b))return l;
  if((l.raz||0)!==(b.raz||0)||(r.raz||0)!==(b.raz||0))return null;
  const o=syCopie(l);
  o.items=syTable(b.items,l.items,r.items,(x,y)=>y.b>x.b||(y.b===x.b&&y.d>x.d)?y:x);
  o.done=syTable(b.done,l.done,r.done,()=>1);
  o.days=syTable(b.days,l.days,r.days,(x,y,z)=>Math.max(0,x+y-(z||0)));
  o.trophees=syTable(b.trophees,l.trophees,r.trophees,(x,y)=>x&&y?Math.min(x,y):x||y);
  o.prog=syTable(b.prog,l.prog,r.prog,(x,y,z,k)=>/^mots-/.test(k)?motsFusion(x,y):k==='atelier-heure'?heureFusion(x,y):(y.seen||[]).length>(x.seen||[]).length||(y.seen||[]).length===(x.seen||[]).length&&y.t>x.t?y:x);
  o.fav=syEnsemble(b.fav,l.fav,r.fav);o.favd=syEnsemble(b.favd,l.favd,r.favd);
  const h=new Map();[...l.hist,...r.hist].forEach(e=>h.set(e.sid||syCanon(e),e));o.hist=[...h.values()].sort((x,y)=>(x.day||'')<(y.day||'')?-1:1).slice(-40);
  const d=r.last>l.last?r:l;o.last=d.last;o.streak=l.last===r.last?Math.max(l.streak,r.streak):d.streak;
  o.set=syTable(b.set,l.set,r.set,x=>x);
  o.prof=sy3(b.prof,l.prof,r.prof,pfMerge);o.ped=sy3(b.ped,l.ped,r.ped,pedMerge);
  o.resume=sy3(b.resume,l.resume,r.resume,x=>x);o.placement=sy3(b.placement,l.placement,r.placement,x=>x);
  return o}
function syAttente(){const m=syMeta(),b=m.base?syCopie(m.base):fresh(),l=syCopie(S);let n=0;
  for(const c of['items','done','days','trophees','prog'])for(const k of new Set([...Object.keys(b[c]),...Object.keys(l[c])]))if(!syPareil(b[c][k],l[c][k]))n++;
  for(const c of['fav','favd','set','prof','ped','resume','placement','raz'])if(!syPareil(b[c],l[c])&&(m.base||c!=='set'))n++;
  return n}

/* ---------- Google Drive ---------- */
const syErr=(code,msg)=>Object.assign(new Error(msg||code),{code});
async function syApi(url,o={},essai=0){
  const t=syJeton();if(!t)throw syErr('auth');
  let r;try{r=await fetch(url,Object.assign({},o,{headers:Object.assign({Authorization:'Bearer '+t},o.headers),cache:'no-store'}))}catch(e){throw syErr('hors')}
  if(r.ok)return r;
  if(r.status===401){syOublie();throw syErr('auth')}
  let raison='';try{raison=(await r.clone().json()).error.errors[0].reason}catch(e){}
  if(raison==='storageQuotaExceeded')throw syErr('plein');
  const limite=r.status===429||/ratelimit|quota/i.test(raison);
  if((limite||r.status>=500)&&essai<3){await new Promise(ok=>setTimeout(ok,(window.SY_PAUSE||1000)*2**essai));return syApi(url,o,essai+1)}
  throw syErr(limite?'quota':r.status===403?'refus':'indispo',String(r.status))}
const syChamps='id,name,createdTime,modifiedTime,headRevisionId,appProperties';
const syCherche=async roles=>{const q='('+roles.map(v=>`appProperties has { key='hq' and value='${v}' }`).join(' or ')+') and trashed=false';
  const l=(await(await syApi(SY_API+'files?pageSize=100&spaces=drive&fields=files('+syChamps+')&q='+encodeURIComponent(q))).json()).files||[];
  return l.sort((a,b)=>(a.createdTime+a.id).localeCompare(b.createdTime+b.id))};
async function syCreeDossier(){
  const d=await syCherche(['dossier']);if(d[0])return SY.dossier=d[0].id;
  const r=await syApi(SY_API+'files?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:SY_DOSSIER,mimeType:'application/vnd.google-apps.folder',appProperties:{hq:'dossier'}})});
  return SY.dossier=(await r.json()).id}
/* écrit dans le fichier du rôle (créé seulement s'il n'existe pas), puis relit : rien n'est tenu pour fait sans relecture */
async function syEcritFichier(role,fichier,texte){
  let id=fichier&&fichier.id;
  if(id)await syApi(SY_UP+'files/'+id+'?uploadType=media&fields=id',{method:'PATCH',headers:{'Content-Type':'application/json'},body:texte});
  else{const parent=await syCreeDossier(),deja=(await syCherche([role]))[0];
    if(deja)return syEcritFichier(role,deja,texte);
    const f='hq'+syAleatoire(),meta=JSON.stringify({name:SY_NOMS[role],parents:[parent],mimeType:'application/json',appProperties:{hq:role}});
    const corps=`--${f}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${f}\r\nContent-Type: application/json\r\n\r\n${texte}\r\n--${f}--`;
    id=(await(await syApi(SY_UP+'files?uploadType=multipart&fields=id',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+f},body:corps})).json()).id}
  return{id,texte:await(await syApi(SY_API+'files/'+id+'?alt=media')).text()}}
/* lit et contrôle un fichier : structure, version, compte, puis empreinte SHA-256 (obligatoire).
   « ancienne » : bien formée mais sans empreinte ; elle n'est utilisée qu'après une décision explicite.
   « bloque » : autre compte ou version plus récente ; on n'y touche pas. */
async function syLis(f){
  if(!f)return null;const txt=await(await syApi(SY_API+'files/'+f.id+'?alt=media')).text();
  const ko=(raison,plus)=>Object.assign({ok:false,raison,f,txt},plus);let o;
  try{o=jsonSur(txt)}catch(e){return ko('fichier illisible ou incomplet')}
  if(!obj(o)||o.app!=='hebreu-quotidien'||!obj(o.data)||!obj(o.sync))return ko('contenu non reconnu ou incomplet');
  if(typeof o.sync.profil!=='string')return ko('compte propriétaire non indiqué');
  if(o.sync.profil!==PROFIL)return ko('cette sauvegarde appartient à un autre compte',{bloque:true});
  if(o.version>VER||o.sync.format>1)return ko('créée par une version plus récente : mets l’application à jour',{bloque:true});
  if(!Number.isInteger(o.version)||o.sync.format!==1||typeof o.sync.rid!=='string'||!o.sync.rid||validateImport(o)||!obj(o.data.done))return ko('contenu non reconnu ou incomplet');
  const sans=o.controle===undefined||o.controle==='';
  if(!sans){const e=await empreinte(o.data);if(!e)return ko('intégrité impossible à vérifier sur ce navigateur');if(e!==o.controle)return ko('contrôle d’intégrité différent : fichier abîmé ou modifié')}
  const lu={f,txt,d:syCopie(o.data),sync:o.sync,date:o.sync.date};
  return sans?ko('sans empreinte de contrôle : intégrité impossible à vérifier',Object.assign(lu,{ancienne:true})):Object.assign({ok:true},lu)}
async function syEnveloppe(data,rid,ancien){const e=await faitSauvegarde(data);
  if(!e.controle)throw syErr('integrite');
  e.sync={format:1,profil:PROFIL,rid,revision:(ancien&&ancien.revision||0)+1,ancetres:ancien?[...new Set([ancien.rid,...(ancien.ancetres||[])])].slice(0,200):[],date:e.exportedAt,appareil:syAppareil()};
  return JSON.stringify(e)}

/* ---------- synchronisation ---------- */
const syOccupe=()=>!!(Q||(typeof PV!=='undefined'&&PV)||(typeof PW!=='undefined'&&PW&&PW.busy));
/* pose le résultat sur l'appareil ; ce qui a été fait pendant l'échange est conservé.
   Rien n'est tenu pour réussi sans copie de sécurité relue puis écriture relue ; sinon l'état précédent reste. */
function syApplique(avant,resultat){
  const ici=syCopie(S),o=syPareil(ici,avant)?resultat:syFusion(avant,ici,resultat)||mergeProg(ici,resultat),neuf=!syPareil(ici,o);
  if(!neuf&&storageOK&&!GELE)return;
  if(GELE)throw syErr('ecriture');
  if(neuf){const cle=KEY+'-avant-synchro',copie={t:Date.now(),data:ici};if(!syEcrit(cle,copie)||lsG(cle)!==JSON.stringify(copie))throw syErr('copie')}
  const av=S,avB=lsG(KEY),defait=()=>{S=av;try{if(avB!=null)localStorage.setItem(KEY,avB)}catch(e){}throw syErr('ecriture')};
  S=syCopie(o);REV=+lsG(K_REV)||0;SY.applique=true;let ok=false;try{ok=save()}finally{SY.applique=false}
  if(!ok)defait();
  let lu=null;try{lu=JSON.parse(lsG(KEY))}catch(e){}
  if(!lu||!syPareil(syCopie(lu),syCopie(S)))defait();
  if(!neuf)return;
  applySettings();const k=packMissing(packsOfState());(k.length?packLoad(k):Promise.resolve()).then(()=>{if(!syOccupe())route()},()=>{})}
async function syTour(choix){
  if(!await empreinte({}))throw syErr('integrite');
  const fichiers=await syCherche(['actuelle','precedente']);
  const de=r=>fichiers.filter(f=>f.appProperties.hq===r),fa=de('actuelle')[0],fp=de('precedente')[0];
  const doublons=[...de('actuelle').slice(1),...de('precedente').slice(1)];
  const m=syMeta(),L=syCopie(S),base=m.base?syCopie(m.base):null;
  /* rien de neuf des deux côtés : un seul appel */
  if(fa&&base&&!choix&&m.ctl===SY_CTL&&!doublons.length&&fa.headRevisionId===m.hr&&syPareil(L,base))return{ok:true,inchange:true};
  let A=await syLis(fa);const P=!A||!A.ok?await syLis(fp):null;
  if(A&&A.bloque)return{pb:'bloque',raison:A.raison};
  SY.avis='';
  if(m.ctl!==SY_CTL&&fp&&A&&A.ok){const V=await syLis(fp);if(!V.ok)SY.avis='La sauvegarde précédente n’a pas passé le contrôle ('+V.raison+'). Elle sera remplacée au prochain changement.'}
  /* sauvegarde d'avant le contrôle obligatoire : rien sans décision ; « migre » réunit (rien n'est retiré) puis réécrit avec empreinte */
  const migre=choix==='migre'&&!!(A&&A.ancienne);
  if(A&&A.ancienne&&!migre&&choix!=='ici')return{pb:'ancienne',drive:resumeProg(A.d),ici:resumeProg(L),date:A.date,precedente:!!(P&&P.ok)};
  if(A&&!A.ok&&!migre&&choix!=='ici')return{pb:'abime',raison:A.raison,precedente:!!(P&&P.ok)};
  /* actuelle disparue : on n'écrit pas sans demander si la précédente contient quelque chose que l'appareil n'a pas */
  if(!fa&&P&&P.ok&&!choix&&(syVide(L)||!syPareil(syCopie(mergeProg(syCopie(L),P.d)),L)))return{pb:'abime',raison:'sauvegarde actuelle absente',precedente:true};
  /* le fichier refusé qui va être remplacé est d'abord gardé sur l'appareil */
  if(A&&!A.ok&&!syEcrit(KEY+'-drive-ecarte',{t:Date.now(),texte:A.txt}))throw syErr('place');
  if(migre&&!syEcrit(KEY+'-avant-synchro',{t:Date.now(),data:L}))throw syErr('place');
  const R=A&&(A.ok||migre)?A.d:null;let res=!R&&choix==='fusion'&&P&&P.ok?mergeProg(syCopie(L),P.d):L;
  if(R){
    const perdu=m.rid&&A.sync.rid!==m.rid&&!(A.sync.ancetres||[]).includes(m.rid);
    if(migre)res=mergeProg(L,R);
    else if(choix)res=choix==='drive'?R:choix==='fusion'?mergeProg(L,R):L;
    else if(syPareil(L,R))res=L;
    else if(!base){if(!syVide(L))return{pb:'premiere',drive:resumeProg(R),ici:resumeProg(L),date:A.date};res=R}
    /* notre dernière écriture n'est pas dans la filiation : un autre appareil l'a recouverte ; rien n'est retiré */
    else if(perdu){if((L.raz||0)!==(R.raz||0))return{pb:'conflit',drive:resumeProg(R),ici:resumeProg(L),date:A.date};res=mergeProg(L,R)}
    else{res=syFusion(base,L,R);if(!res)return{pb:'conflit',drive:resumeProg(R),ici:resumeProg(L),date:A.date}}}
  /* un doublon n'est mis à la corbeille que s'il a été vérifié et réuni */
  const reunis=[];for(const f of doublons){const D=await syLis(f);if(D&&D.ok){res=mergeProg(res,D.d);reunis.push(f)}}
  if(reunis.length<doublons.length)SY.avis='Un fichier en double n’a pas passé le contrôle : il reste dans ton Drive, sans être utilisé.';
  res=syCopie(res);
  const fini=async(rid,hr,dA,dP)=>{syApplique(L,res);if(!syPose({base:res,rid,hr,dA,dP:dP||m.dP||null,ctl:SY_CTL}))throw syErr('ecriture');if(migre)syPose({migre:new Date().toISOString()});
    for(const f of reunis)await syApi(SY_API+'files/'+f.id+'?fields=id',{method:'PATCH',headers:{'Content-Type':'application/json'},body:'{"trashed":true}'});
    return{ok:true}};
  if(R&&!migre&&syPareil(res,R))return fini(A.sync.rid,fa.headRevisionId,A.date,fp&&fp.modifiedTime);
  let dP=null;
  /* 1. la sauvegarde actuelle, valide, devient la précédente ; confirmé avant d'aller plus loin */
  if(R&&!migre){const c=await syEcritFichier('precedente',fp,A.txt);if(c.texte!==A.txt)throw syErr('verif');dP=A.date}
  /* 2. personne n'a écrit entre-temps ? sinon on recommence */
  const apres=(await syCherche(['actuelle']))[0];
  if((apres&&apres.headRevisionId)!==(fa&&fa.headRevisionId))return{encore:true};
  /* 3. écriture, puis relecture */
  const rid=syAleatoire(),texte=await syEnveloppe(res,rid,R?A.sync:P&&P.ok?{rid:m.rid||P.sync.rid,revision:(P.sync.revision||0)+1,ancetres:[P.sync.rid,...(P.sync.ancetres||[])]}:null),c=await syEcritFichier('actuelle',apres,texte);
  /* la version retenue est celle dont le contenu relu APRÈS est le nôtre : sinon un autre appareil vient d'écrire */
  const maj=(await syCherche(['actuelle']))[0],relu=await(await syApi(SY_API+'files/'+c.id+'?alt=media')).text();
  if(c.texte!==texte||relu!==texte){if(/"sync":/.test(relu)&&!relu.includes('"rid":"'+rid+'"'))return{encore:true};throw syErr('verif')}
  return fini(rid,maj&&maj.headRevisionId,JSON.parse(texte).sync.date,dP)}
const SY_MSG={auth:'Reconnexion Google nécessaire.',hors:'Hors connexion : les changements seront envoyés au retour du réseau.',plein:'Ton Google Drive est plein. Libère de la place : rien n’est perdu sur cet appareil.',
  quota:'Limite gratuite de Google atteinte pour le moment. Nouvel essai plus tard.',refus:'Google refuse l’accès. Reconnecte-toi et accepte l’accès aux fichiers de l’application.',
  indispo:'Google Drive est momentanément indisponible.',integrite:'Ce navigateur ne peut pas calculer l’empreinte de contrôle : rien n’est lu ni écrit dans Drive.',place:'Pas assez de place pour garder une copie du fichier à remplacer : rien n’a changé.',verif:'L’écriture n’a pas pu être vérifiée. La sauvegarde précédente est gardée.',
  copie:'Impossible de garder une copie de sécurité sur cet appareil : la synchronisation n’est pas appliquée et rien n’a changé ici.',
  ecriture:'Enregistrement sur cet appareil impossible : la synchronisation n’est pas terminée. Ta progression d’avant est gardée.'};
const syMessage=c=>(SY_MSG[c]||'Synchronisation interrompue. Ta progression reste sur cet appareil.')+(c==='copie'||c==='ecriture'?storageErr==='bloque'?' Le navigateur bloque le stockage (navigation privée ?).':' Libère de la place sur l’appareil, puis réessaie.':'');
function syEtat(etat,msg){SY.etat=etat;SY.msg=msg||'';syDessine()}
/* une seule synchronisation à la fois */
function syLance(choix,manuel){manuel=manuel||!!choix;
  if(!PROFIL||!G_CLIENT)return Promise.resolve();
  if(SY.cours){SY.encore=true;return SY.cours}
  if(navigator.onLine===false){syEtat('hors',SY_MSG.hors);return Promise.resolve()}
  if(!syJeton()){syEtat('auth',SY_MSG.auth);return Promise.resolve()}
  if(syOccupe()){syPlanifie(30000,manuel);syEtat('attente','Envoi après la séance en cours.');return Promise.resolve()}
  if(GELE)return Promise.resolve();
  syEtat('sync');
  return SY.cours=(async()=>{
    try{let r;for(let i=0;i<3;i++){r=await syTour(choix);if(!r.encore)break}
      SY.vu=Date.now();
      if(r.ok){SY.pb=null;if(!syPose({last:new Date().toISOString()}))throw syErr('ecriture');syEtat(syAttente()?'attente':'ok')}
      else{SY.pb=r.encore?{pb:'conflit'}:r;syEtat('erreur',r.encore?'Un autre appareil écrit en même temps. Réessaie dans un instant.':r.pb==='abime'||r.pb==='ancienne'||r.pb==='bloque'?'La sauvegarde Drive n’a pas passé le contrôle. Ta progression sur cet appareil est intacte.':'Une décision est nécessaire.')}}
    catch(e){syEtat(e.code==='auth'?'auth':e.code==='hors'?'hors':'erreur',syMessage(e.code))}
    finally{SY.cours=null;if(SY.encore){SY.encore=false;if(SY.etat==='ok'||SY.etat==='attente')syPlanifie(3000)}}})()}
/* le réglage est relu au moment du déclenchement ; seul un envoi demandé à la main s'en passe */
function syPlanifie(ms,manuel){clearTimeout(SY.t);SY.t=setTimeout(()=>{if(manuel||syMeta().auto)syLance('',manuel)},window.SY_DELAI!=null?window.SY_DELAI:ms)}
/* appelé par save() */
function syncNote(){if(!PROFIL||SY.applique||!syMeta().auto)return;if(SY.etat==='ok'&&syAttente())syEtat('attente');syPlanifie(8000)}

/* ---------- connexion et profils ---------- */
function syGis(){return SY.gis||(SY.gis=new Promise((ok,ko)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=()=>{SY.gis=null;s.remove();ko()};document.head.appendChild(s)}).then(()=>{
  SY.client=google.accounts.oauth2.initTokenClient({client_id:G_CLIENT,scope:SY_PORTEE,callback:syRecu,error_callback:()=>toast('Connexion Google annulée ou fenêtre bloquée.')})}))}
/* à appeler directement depuis un toucher : la fenêtre Google doit s'ouvrir tout de suite */
function syConnecte(choisir){
  if(!SY.client){syGis().then(()=>toast('Prêt : touche à nouveau le bouton.'),()=>toast('Google est injoignable : vérifie ta connexion.'));return}
  const c=syLit('hebreu-comptes',{l:[]}).l.find(x=>x.id===PROFIL);
  SY.client.requestAccessToken(choisir||!c?{prompt:'select_account'}:{prompt:'',login_hint:c.email})}
async function syRecu(rep){
  if(!rep||!rep.access_token){toast('Autorisation Google refusée.');return}
  if(window.google&&google.accounts.oauth2.hasGrantedAllScopes&&!google.accounts.oauth2.hasGrantedAllScopes(rep,SY_PORTEE)){toast('Coche l’accès aux fichiers de l’application pour synchroniser.');return}
  let u;try{const r=await fetch(SY_API+'about?fields=user(permissionId,emailAddress,displayName,photoLink)',{headers:{Authorization:'Bearer '+rep.access_token},cache:'no-store'});u=(await r.json()).user}catch(e){}
  if(!u||!/^\d{1,40}$/.test(u.permissionId||'')){toast('Compte Google non reconnu. Réessaie.');return}
  const pid=u.permissionId,C=syLit('hebreu-comptes',{a:'',l:[]});
  C.l=C.l.filter(x=>x.id!==pid).concat({id:pid,nom:String(u.displayName||'').slice(0,80),email:String(u.emailAddress||'').slice(0,120),photo:/^https:\/\/[a-z0-9-]+\.googleusercontent\.com\//.test(u.photoLink||'')?u.photoLink:''});
  try{sessionStorage.setItem('hebreu-jeton',JSON.stringify({t:rep.access_token,exp:Date.now()+((+rep.expires_in||3600)-60)*1000,pid}))}catch(e){}
  if(pid===PROFIL){syEcrit('hebreu-comptes',C);syLance();return}
  const cle='hebreu-quotidien-v1@'+pid;
  /* premier rattachement : la progression sans compte de cet appareil */
  if(!PROFIL&&!localStorage.getItem(cle)&&!syVide(syCopie(S))){
    const n=resumeProg(S),r=await ask({title:'À qui est la progression de cet appareil ?',body:`<p>Cet appareil contient ${plural(n.mots,'mot','mots')} et ${plural(n.lecons,'leçon terminée','leçons terminées')}. Compte choisi : <b>${esc(u.emailAddress)}</b>.</p><p>Rattache-la seulement si c’est la tienne.</p>`,
      actions:[{v:'oui',l:'C’est la mienne',primary:1},{v:'non',l:'Ce n’est pas la mienne'},{v:'annule',l:'Annuler'}]});
    if(r!=='oui'&&r!=='non'){syOublie();return}
    if(r==='oui'){const txt=JSON.stringify(S);
      if(!syEcrit(KEY+'-avant-google',{t:Date.now(),data:S})){toast('Pas assez de place pour garder une copie : rien n’a changé.');return}
      try{localStorage.setItem(cle,txt);const v=fresh();v.set=S.set;localStorage.setItem(KEY,JSON.stringify(v))}catch(e){toast('L’enregistrement a échoué : rien n’a changé.');return}}}
  C.a=pid;syEcrit('hebreu-comptes',C);location.reload()}
function syProfil(id){const C=syLit('hebreu-comptes',{a:'',l:[]});if(id&&!C.l.some(x=>x.id===id))return;if(Q)persist();save();C.a=id;syEcrit('hebreu-comptes',C);syOublie();location.reload()}

/* ---------- écran et pastille ---------- */
const SY_ET={ok:['vert','Synchronisé'],sync:['bleu','Synchronisation…'],attente:['orange','Changements en attente'],hors:['gris','Hors ligne'],auth:['orange','Reconnexion Google'],erreur:['rouge','Synchronisation : à vérifier']};
const syPuce=()=>{const[c,t]=SY_ET[SY.etat]||SY_ET.attente;return`<a class="sy-puce sy-${c}" id="sy-ind" href="#/sync" aria-live="polite"><span aria-hidden="true"></span>${t}</a>`};
const syDate=d=>d?new Date(d).toLocaleString('fr-FR',{dateStyle:'medium',timeStyle:'short'}):'aucune';
function syDessine(){const p=document.getElementById('sy-ind');if(p)p.outerHTML=syPuce();const z=document.getElementById('sy-z');if(z)z.innerHTML=syCorps()}
function syCorps(){
  if(!G_CLIENT)return'<div class="card stack"><p><b>Pas encore activée.</b> La synchronisation demande un identifiant Google gratuit, à créer une fois (voir le guide du projet).</p><p class="muted small">En attendant : <a href="#/sauvegardes">sauvegarde et restauration par fichier</a>.</p></div>';
  const C=syLit('hebreu-comptes',{l:[]}),u=C.l.find(x=>x.id===PROFIL),m=syMeta(),n=PROFIL?syAttente():0,pb=SY.pb;
  const autres=C.l.filter(x=>x.id!==PROFIL);
  const profils=autres.length||PROFIL?`<section class="card stack"><h2>Profils sur cet appareil</h2>${autres.map(x=>`<button type="button" class="btn ghost" data-sy="profil" data-id="${esc(x.id)}">${esc(x.nom||x.email)}</button>`).join('')}${PROFIL?'<button type="button" class="btn ghost" data-sy="profil" data-id="">Sans compte</button>':''}</section>`:'';
  if(!u)return`<section class="card stack"><p>Connecte ton compte Google personnel : ta progression sera copiée dans <b>ton</b> Drive, dossier « ${SY_DOSSIER} ».</p><p class="muted small">L’application ne voit que les fichiers qu’elle crée.</p><button type="button" class="btn" data-sy="connexion">Se connecter avec Google</button></section>${profils}`;
  const choix=pb&&(pb.pb==='premiere'||pb.pb==='conflit')&&pb.drive?`<section class="card stack sy-pb" role="alert"><h2>${pb.pb==='premiere'?'Une sauvegarde existe déjà':'Deux versions différentes'}</h2><p>Drive (${syDate(pb.date)}) : ${plural(pb.drive.mots,'mot','mots')}, ${plural(pb.drive.lecons,'leçon','leçons')}.<br>Cet appareil : ${plural(pb.ici.mots,'mot','mots')}, ${plural(pb.ici.lecons,'leçon','leçons')}.</p><button type="button" class="btn" data-sy="choix" data-c="fusion">Réunir les deux</button><button type="button" class="btn ghost" data-sy="choix" data-c="drive">Garder la version de Drive</button><button type="button" class="btn ghost" data-sy="choix" data-c="ici">Garder cet appareil</button></section>`
    :pb&&pb.pb==='abime'?`<section class="card stack sy-pb" role="alert"><h2>Sauvegarde actuelle inutilisable</h2><p>${esc(pb.raison)}. Ta progression sur cet appareil est intacte.</p>${pb.precedente?'<button type="button" class="btn" data-sy="restaure" data-r="precedente">Voir la sauvegarde précédente</button><button type="button" class="btn ghost" data-sy="choix" data-c="fusion">Réunir avec la précédente</button>':'<p class="small">Aucune sauvegarde précédente vérifiée n’est disponible.</p>'}<button type="button" class="btn ghost" data-sy="choix" data-c="ici">Remplacer par cet appareil</button></section>`
    :pb&&pb.pb==='ancienne'?`<section class="card stack sy-pb" role="alert"><h2>Sauvegarde sans empreinte de contrôle</h2><p>Son intégrité ne peut pas être vérifiée. Elle n’est ni utilisée ni supprimée sans ton accord.</p><p>Drive (${syDate(pb.date)}) : ${plural(pb.drive.mots,'mot','mots')}, ${plural(pb.drive.lecons,'leçon','leçons')}.<br>Cet appareil : ${plural(pb.ici.mots,'mot','mots')}, ${plural(pb.ici.lecons,'leçon','leçons')}.</p><button type="button" class="btn" data-sy="choix" data-c="migre">Les chiffres sont justes : réunir et sécuriser</button>${pb.precedente?'<button type="button" class="btn ghost" data-sy="restaure" data-r="precedente">Voir la sauvegarde précédente</button>':''}<button type="button" class="btn ghost" data-sy="choix" data-c="ici">Remplacer par cet appareil</button></section>`
    :pb&&pb.pb==='bloque'?`<section class="card sy-pb" role="alert"><p>${esc(pb.raison)}.</p></section>`:'';
  return`<section class="card stack"><div class="sy-qui">${u.photo?`<img src="${esc(u.photo)}" alt="" width="44" height="44" referrerpolicy="no-referrer">`:''}<div><b>${esc(u.nom)}</b><br><span class="muted small">${esc(u.email)}</span></div></div>
    <p>${syPuce()}</p>${SY.msg?`<p class="small" role="status">${esc(SY.msg)}</p>`:''}
    <dl class="sy-dl"><dt>Connexion</dt><dd>${syJeton()?'autorisée pour cet onglet':'à renouveler'}</dd><dt>Dernière synchronisation confirmée</dt><dd>${syDate(m.last)}</dd><dt>Sauvegarde actuelle</dt><dd>${syDate(m.dA)}</dd><dt>Sauvegarde précédente</dt><dd>${syDate(m.dP)}</dd><dt>Changements en attente</dt><dd>${n}</dd>${m.migre?`<dt>Reprise sans empreinte</dt><dd>${syDate(m.migre)} : le contenu d’avant n’a pas pu être vérifié</dd>`:''}</dl>${SY.avis?`<p class="warn-t small" role="status">⚠ ${esc(SY.avis)}</p>`:''}
    ${syJeton()?'<button type="button" class="btn" data-sy="maintenant">Synchroniser maintenant</button>':'<button type="button" class="btn" data-sy="connexion">Se reconnecter et synchroniser</button>'}
    <label class="switch"><span>Synchronisation automatique</span><input type="checkbox" data-sy-auto ${m.auto?'checked':''}></label>
    <a class="btn ghost" href="${SY.dossier?'https://drive.google.com/drive/folders/'+encodeURIComponent(SY.dossier):'https://drive.google.com/drive/my-drive'}" target="_blank" rel="noopener">Ouvrir mon Google Drive</a></section>
  ${choix}
  <section class="card stack"><h2>Restaurer une sauvegarde</h2><button type="button" class="btn ghost" data-sy="restaure" data-r="actuelle">Sauvegarde actuelle</button><button type="button" class="btn ghost" data-sy="restaure" data-r="precedente">Sauvegarde précédente</button><a class="btn ghost" href="#/sauvegardes">Depuis un fichier</a></section>
  <section class="card stack"><h2>Compte</h2><button type="button" class="btn ghost" data-sy="changer">Changer de compte</button><button type="button" class="btn ghost" data-sy="sortir">Déconnexion</button><p class="muted small">La déconnexion garde sur cet appareil la progression de ce profil, avec ses changements en attente.</p></section>${profils}`}
function rSync(){if(G_CLIENT)syGis().catch(()=>{});if(PROFIL&&!SY.dossier&&syJeton())syCherche(['dossier']).then(d=>{if(d[0]){SY.dossier=d[0].id;syDessine()}},()=>{});
  return`<div class="stack"><div class="top"><a class="back" href="#/reglages">‹ Réglages</a><h1>Google Drive</h1></div><div class="stack" id="sy-z">${syCorps()}</div></div>`}
/* sauvegarde sans empreinte : jamais de restauration ordinaire. Seulement une migration, après aperçu et accord. */
const SY_SANS='<p>Ce fichier n’a pas d’empreinte de contrôle : <b>son intégrité ne peut pas être vérifiée</b>, et la nouvelle sauvegarde ne la certifiera pas après coup. Vérifie les nombres avant de continuer.</p>';
const syApercu=(d,date)=>{const a=resumeProg(d),b=resumeProg(S);return`<p>Sauvegarde du ${syDate(date)} : ${plural(a.mots,'mot','mots')}, ${plural(a.lecons,'leçon','leçons')}, ${plural(a.tests,'test','tests')}.<br>Cet appareil : ${plural(b.mots,'mot','mots')}, ${plural(b.lecons,'leçon','leçons')}, ${plural(b.tests,'test','tests')}.</p>`};
/* copie locale du fichier d'origine, relue : sans elle, la migration ne commence pas */
const syGardeAncienne=txt=>{const cle=KEY+'-ancienne-copie',c={t:Date.now(),texte:txt};return syEcrit(cle,c)&&lsG(cle)===JSON.stringify(c)};
async function syMigreDemande(){
  let X;try{X=await syLis((await syCherche(['actuelle']))[0])}catch(e){toast(syMessage(e.code));return}
  if(!X||!X.ancienne){SY.pb=null;return syLance('')}
  const r=await ask({title:'Migrer une ancienne sauvegarde ?',body:SY_SANS+syApercu(X.d,X.date)+'<p>Les deux sont réunis (rien n’est retiré), puis une nouvelle sauvegarde avec empreinte est écrite et relue. Une copie de l’ancien fichier et de l’état actuel reste sur cet appareil.</p>',actions:[{v:'ok',l:'Migrer',primary:1},{v:'no',l:'Annuler'}]});
  if(r!=='ok')return;if(!syGardeAncienne(X.txt)){toast(syMessage('copie'));return}SY.pb=null;await syLance('migre')}
async function syRestaure(role){
  if(!syJeton()){toast(SY_MSG.auth);return}
  let X;try{X=await syLis((await syCherche([role]))[0])}catch(e){toast(SY_MSG[e.code]||'Lecture impossible.');return}
  if(!X){toast('Cette sauvegarde n’existe pas encore.');return}if(!X.ok&&!X.ancienne){toast('Sauvegarde refusée : '+X.raison+'. Rien n’a changé sur cet appareil.');return}
  const r=await ask(X.ancienne?{title:'Migrer une ancienne sauvegarde ?',body:SY_SANS+syApercu(X.d,X.date)+'<p>Son contenu <b>remplacera</b> celui de cet appareil, puis une nouvelle sauvegarde avec empreinte sera écrite et relue. Une copie de l’ancien fichier et de l’état actuel est gardée.</p>',actions:[{v:'ok',l:'Migrer et remplacer',primary:1},{v:'no',l:'Annuler'}]}
    :{title:'Restaurer cette sauvegarde ?',body:`<p><b>${SY_NOMS[role]}</b>.</p>`+syApercu(X.d,X.date)+'<p>Elle remplacera la progression de cet appareil. Une copie de l’état actuel est gardée.</p>',actions:[{v:'ok',l:'Remplacer',primary:1},{v:'no',l:'Annuler'}]});
  if(r!=='ok')return;if(X.ancienne&&!syGardeAncienne(X.txt)){toast(syMessage('copie'));return}
  const nv=syCopie(X.d);nv.raz=Date.now();const p=poseProgression(nv);if(!p.ok){toast(p.msg);return}
  applySettings();SY.pb=null;await syLance('ici');
  toast(!X.ancienne?'Progression restaurée.':SY.etat==='ok'?'Progression restaurée et nouvelle sauvegarde vérifiée dans Drive.':'Progression restaurée sur cet appareil. La nouvelle sauvegarde Drive n’est pas encore écrite.')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sy]');if(!b)return;const a=b.dataset.sy;
  if(a==='connexion')syConnecte();else if(a==='changer')syConnecte(true);else if(a==='sortir')syProfil('');else if(a==='profil')syProfil(b.dataset.id);
  else if(a==='maintenant')syLance('',true);else if(a==='choix'){if(b.dataset.c==='migre')return void syMigreDemande();SY.pb=null;syLance(b.dataset.c)}else if(a==='restaure')syRestaure(b.dataset.r)});
document.addEventListener('change',e=>{if(!e.target.hasAttribute('data-sy-auto'))return;syPose({auto:e.target.checked});if(e.target.checked)return void syLance();clearTimeout(SY.t);SY.encore=false;if(SY.cours)toast('L’échange en cours se termine ; plus aucun envoi automatique ensuite.')});
function syDemarre(){if(!PROFIL||!G_CLIENT)return;
  syGis().catch(()=>{});
  if(syMeta().auto)syLance();else syEtat(syAttente()?'attente':'auth');
  addEventListener('online',()=>{if(syMeta().auto)syLance()});addEventListener('offline',()=>syEtat('hors',SY_MSG.hors));
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&syMeta().auto&&Date.now()-SY.vu>60000)syLance()})}
