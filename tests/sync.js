/* Synchronisation Google Drive avec un Google SIMULÉ (aucun compte réel, aucun appel à Google) : profils, rotation, plusieurs appareils,
   conflits, hors ligne, pannes. Données d'essai seulement. Usage : node tests/sync.js [url] */
const {chromium}=require('playwright');const URL0=process.argv[2]||'http://localhost:8123/index.html';
const G={fichiers:[],n:0,rev:0,panne:null,appels:[]};
const COMPTES={A:{permissionId:'1001',emailAddress:'a@exemple.test',displayName:'Alice Essai'},B:{permissionId:'2002',emailAddress:'b@exemple.test',displayName:'Boaz Essai'},C:{permissionId:'3003',emailAddress:'c@exemple.test',displayName:'Carmel Essai'}};
const GIS=`window.google={accounts:{oauth2:{hasGrantedAllScopes:()=>true,initTokenClient:c=>({requestAccessToken:()=>{const k=localStorage.getItem('essai-compte')||'A';setTimeout(()=>c.callback({access_token:'jeton-'+k,expires_in:3600}),20)}})}}};`;
const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'GET,POST,PATCH'};
const json=(r,o,s=200)=>r.fulfill({status:s,headers:cors,contentType:'application/json',body:JSON.stringify(o)});
async function drive(route){
  const q=route.request(),u=new URL(q.url()),m=q.method(),k=(q.headers().authorization||'').replace('Bearer jeton-','');
  if(m==='OPTIONS')return route.fulfill({status:204,headers:cors});
  G.appels.push(m+' '+u.pathname);
  if(G.panne){const p=G.panne(m,u,k);if(p==='coupe')return route.abort();if(p)return json(route,{error:{errors:[{reason:p.r}]}},p.s)}
  if(!COMPTES[k])return json(route,{error:{}},401);
  const miens=()=>G.fichiers.filter(f=>f.k===k),vu=f=>({id:f.id,name:f.name,createdTime:f.ct,modifiedTime:f.mt,headRevisionId:f.rev,appProperties:f.ap});
  const id=u.pathname.split('/files/')[1],f=id&&miens().find(x=>x.id===id),marque=x=>{x.rev='r'+(++G.rev);x.mt=new Date().toISOString()};
  const neuf=o=>{const x={k,id:'f'+(++G.n),name:o.name,ap:o.appProperties,parents:o.parents,mime:o.mimeType,texte:'',ct:new Date(Date.now()+G.n).toISOString()};marque(x);G.fichiers.push(x);return x};
  if(u.pathname.endsWith('/about'))return json(route,{user:COMPTES[k]});
  if(u.pathname.startsWith('/upload/')){
    if(m==='PATCH'){if(!f)return json(route,{},404);f.texte=q.postData();marque(f);return json(route,{id:f.id})}
    const b=q.postData().split('\r\n\r\n'),meta=JSON.parse(b[1].split('\r\n--')[0]),x=neuf(meta);x.texte=b[2].slice(0,b[2].lastIndexOf('\r\n--'));return json(route,{id:x.id})}
  if(id){if(!f)return json(route,{},404);if(m==='PATCH'){Object.assign(f,{trashed:JSON.parse(q.postData()).trashed});return json(route,{id:f.id})}return route.fulfill({status:200,headers:cors,contentType:'application/json',body:f.texte})}
  if(m==='POST')return json(route,{id:neuf(JSON.parse(q.postData())).id});
  const roles=[...u.searchParams.get('q').matchAll(/value='(\w+)'/g)].map(x=>x[1]);
  return json(route,{files:miens().filter(x=>!x.trashed&&roles.includes(x.ap&&x.ap.hq)).map(vu)})}
let ko=0,nb=0;const t=(n,ok,d)=>{nb++;if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+n+(ok?'':' → '+JSON.stringify(d)))};
const err=[];let b;
async function appareil(compte){
  const c=await b.newContext({viewport:{width:393,height:852},serviceWorkers:'block'});
  await c.addInitScript(k=>{window.SY_DELAI=150;window.SY_PAUSE=5;if(!localStorage.getItem('essai-compte'))localStorage.setItem('essai-compte',k)},compte);
  await c.route('**/gconfig.js*',r=>r.fulfill({contentType:'text/javascript',body:"const G_CLIENT='essai.apps.googleusercontent.com';"}));
  await c.route('https://accounts.google.com/**',r=>r.fulfill({contentType:'text/javascript',body:GIS}));
  await c.route('https://www.googleapis.com/**',drive);
  const p=await c.newPage();p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(/Content Security Policy|Refused/.test(m.text()))err.push(m.text())});
  await p.goto(URL0);await p.waitForTimeout(700);return p}
const va=async(p,h)=>{await p.evaluate(h=>{location.hash='#/x';location.hash=h},h);await p.waitForTimeout(500)};
const calme=async p=>{await p.waitForTimeout(400);await p.waitForFunction(()=>typeof SY!=='undefined'&&!SY.cours,null,{timeout:15000}).catch(()=>{});await p.waitForTimeout(250)};
const sync=async(p,choix)=>{await p.evaluate(c=>{clearTimeout(SY.t);return syLance(c)},choix);await calme(p)};
const etat=p=>p.evaluate(()=>({e:SY.etat,m:SY.msg,pb:SY.pb&&SY.pb.pb,n:syAttente(),done:Object.keys(S.done).sort(),profil:PROFIL}));
/* valide des leçons sans déclencher l'envoi automatique */
const apprend=(p,...ids)=>p.evaluate(ids=>{const a=syMeta().auto;syPose({auto:false});ids.forEach(i=>S.done['essai'+i]=1);save();syPose({auto:a})},ids);
const connecte=async(p,reponse)=>{await va(p,'#/sync');await p.waitForTimeout(500);const nav=p.waitForEvent('load',{timeout:8000}).catch(()=>null);
  await p.click('[data-sy=connexion]');if(reponse){await p.click('dialog[open] [data-v='+reponse+'], dialog[open] button:has-text("'+({oui:'C’est la mienne',non:'Ce n’est pas la mienne'})[reponse]+'")')}await nav;await p.waitForTimeout(900);await calme(p);await va(p,'#/sync')};
const de=k=>G.fichiers.filter(f=>f.k===k&&!f.trashed&&f.mime!=='application/vnd.google-apps.folder');
const lu=(k,role)=>{const f=de(k).find(x=>x.ap.hq===role);return f&&JSON.parse(f.texte)};
const fic2=role=>de('A').find(f=>f.ap.hq===role);
const nLecons=o=>o?Object.keys(o.data.done).length:-1;
(async()=>{b=await chromium.launch();
/* 1. premier appareil, progression locale rattachée au compte */
const pc=await appareil('A');await pc.evaluate(()=>{S.done[DEB[0].id]=1;S.done[DEB[1].id]=1;save()});
await connecte(pc,'oui');let e=await etat(pc);
t('rattachement de la progression locale au profil A',e.profil==='1001'&&e.done.length===2,e);
t('synchronisé seulement après écriture relue',e.e==='ok'&&nLecons(lu('A','actuelle'))===2,e);
t('dossier unique et un seul fichier au départ',G.fichiers.filter(f=>f.ap.hq==='dossier').length===1&&de('A').length===1,de('A').map(f=>f.name));
const tout=await pc.evaluate(()=>JSON.stringify(localStorage));
t('jeton jamais dans localStorage ni dans les fichiers Drive',!tout.includes('jeton-')&&!G.fichiers.some(f=>f.texte.includes('jeton-')));
t('copie de sécurité de la progression sans compte',/avant-google/.test(tout));
/* 2. vingt sauvegardes successives */
for(let i=2;i<22;i++){await apprend(pc,i);await sync(pc)}
t('20 sauvegardes : toujours deux fichiers exactement',de('A').length===2&&de('A').map(f=>f.name).sort().join()==='sauvegarde_actuelle.json,sauvegarde_precedente.json',de('A').map(f=>f.name));
t('actuelle = dernière, précédente = avant-dernière',nLecons(lu('A','actuelle'))===22&&nLecons(lu('A','precedente'))===21,[nLecons(lu('A','actuelle')),nLecons(lu('A','precedente'))]);
let av=G.fichiers.map(f=>f.rev).join();G.appels=[];await sync(pc);
t('données inchangées : aucune rotation, un seul appel',G.fichiers.map(f=>f.rev).join()===av&&G.appels.length===1,G.appels);
/* 3. nouvel appareil vide */
const tel=await appareil('A');await connecte(tel);e=await etat(tel);
t('nouvel appareil : progression récupérée',e.done.length===22&&e.e==='ok',e);
/* 4. modifications des deux côtés */
await apprend(pc,22);await apprend(tel,23);await sync(pc);await sync(tel);await sync(pc);
let a=await etat(pc),c=await etat(tel);t('deux appareils modifiés : les deux réussites conservées',a.done.length===24&&c.done.length===24,[a.done.length,c.done.length]);
/* écritures simultanées */
await apprend(pc,24);await apprend(tel,25);await Promise.all([sync(pc),sync(tel)]);await sync(pc);await sync(tel);await sync(pc);
a=await etat(pc);c=await etat(tel);t('écritures simultanées : rien de perdu, deux fichiers',a.done.length===26&&c.done.length===26&&de('A').length===2,[a.done.length,c.done.length,de('A').length]);
/* 5. hors ligne */
await pc.context().setOffline(true);await apprend(pc,26);await sync(pc);e=await etat(pc);t('hors ligne : état gris, changement en attente',e.e==='hors'&&e.n>0,e);
await pc.context().setOffline(false);await calme(pc);await sync(pc);e=await etat(pc);t('retour du réseau : envoyé',e.e==='ok'&&e.n===0&&nLecons(lu('A','actuelle'))===27,e);
/* 6. pannes */
await apprend(pc,27);av=nLecons(lu('A','actuelle'));
for(const[nom,p,attendu]of[['Drive indisponible',()=>({s:503,r:'backendError'}),'erreur'],['Drive plein',(m)=>m!=='GET'&&{s:403,r:'storageQuotaExceeded'},'erreur'],['quota dépassé',()=>({s:429,r:'rateLimitExceeded'}),'erreur'],['autorisation expirée',()=>({s:401,r:'authError'}),'auth']]){
  await pc.evaluate(()=>{const j=JSON.parse(sessionStorage.getItem('hebreu-jeton'))||{t:'jeton-A',pid:PROFIL};j.exp=Date.now()+3e6;sessionStorage.setItem('hebreu-jeton',JSON.stringify(j))});
  G.panne=p;await sync(pc);G.panne=null;e=await etat(pc);t(nom+' : signalé, progression locale gardée, sauvegarde intacte',e.e===attendu&&e.done.length===28&&nLecons(lu('A','actuelle'))===av,e)}
await pc.evaluate(()=>sessionStorage.setItem('hebreu-jeton',JSON.stringify({t:'jeton-A',pid:PROFIL,exp:Date.now()+3e6})));
G.panne=(m,u)=>m==='PATCH'&&u.pathname.startsWith('/upload/')&&G.fichiers.some(f=>u.pathname.endsWith(f.id)&&f.ap.hq==='actuelle')&&'coupe';
await sync(pc);G.panne=null;t('coupure pendant la rotation : une sauvegarde valide reste',nLecons(lu('A','actuelle'))===av&&nLecons(lu('A','precedente'))===av&&(await etat(pc)).e!=='ok');
await sync(pc);t('nouvel essai : terminé',(await etat(pc)).e==='ok'&&nLecons(lu('A','actuelle'))===28);
/* 7. sauvegarde actuelle corrompue */
const fa=de('A').find(f=>f.ap.hq==='actuelle');fa.texte='{"abime';fa.rev='r'+(++G.rev);await apprend(pc,28);await sync(pc);e=await etat(pc);
t('actuelle corrompue : erreur, rien d’écrasé, précédente proposée',e.e==='erreur'&&e.pb==='abime'&&fa.texte==='{"abime'&&!!(await pc.evaluate(()=>(va=>document.querySelector('[data-sy=restaure][data-r=precedente]'))())),e);
await sync(pc,'ici');t('réparation volontaire depuis cet appareil',(await etat(pc)).e==='ok'&&nLecons(lu('A','actuelle'))===29);
/* 8. restauration de la précédente */
await va(pc,'#/sync');const prec=nLecons(lu('A','precedente'));await pc.click('[data-sy=restaure][data-r=precedente]');await pc.waitForSelector('dialog[open]');
t('aperçu avant restauration',/leçon/.test(await pc.innerText('dialog[open]')));await pc.click('dialog[open] button:has-text("Remplacer")');await calme(pc);
e=await etat(pc);t('précédente restaurée puis envoyée',e.done.length===prec&&e.e==='ok'&&nLecons(lu('A','actuelle'))===prec,[e,prec]);
await sync(tel);c=await etat(tel);t('l’autre appareil (sans changement) suit la restauration',c.done.length===prec,c);
/* 9. réinitialisation volontaire contre nouveautés : on demande */
await pc.evaluate(()=>{const set=S.set,nv=fresh();nv.set=set;nv.raz=Date.now();S=nv;save()});await sync(pc);
await apprend(tel,40);await sync(tel);c=await etat(tel);t('réinitialisation + nouveautés ailleurs : décision demandée, rien écrasé',c.pb==='conflit'&&c.done.length===prec+1&&nLecons(lu('A','actuelle'))===0,c);
await sync(tel,'drive');c=await etat(tel);t('choix « version de Drive » respecté',c.done.length===0&&c.e==='ok',c);
/* 10. familles : trois comptes, même appareil */
await apprend(pc,0,1,2);await sync(pc);
await pc.evaluate(()=>localStorage.setItem('essai-compte','B'));await va(pc,'#/sync');await apprend(pc,3);
await pc.context().setOffline(true);await apprend(pc,4);await pc.context().setOffline(false);
let nav=pc.waitForEvent('load');await pc.click('[data-sy=changer]');await nav;await pc.waitForTimeout(900);await calme(pc);e=await etat(pc);
t('compte B : profil vide, aucune donnée de A',e.profil==='2002'&&e.done.length===0,e);
await apprend(pc,10);await sync(pc);t('B écrit dans son propre Drive',nLecons(lu('B','actuelle'))===1&&!('essai10' in lu('A','actuelle').data.done),[nLecons(lu('B','actuelle')),nLecons(lu('A','actuelle'))]);
await va(pc,'#/sync');nav=pc.waitForEvent('load');await pc.click('[data-sy=profil][data-id="1001"]');await nav;await pc.waitForTimeout(900);await calme(pc);e=await etat(pc);
t('retour au profil A : changements en attente conservés',e.profil==='1001'&&e.done.length===5&&e.e==='auth',e);
await pc.evaluate(()=>localStorage.setItem('essai-compte','A'));await va(pc,'#/sync');await pc.waitForTimeout(400);await pc.click('[data-sy=connexion]');await calme(pc);
t('après reconnexion : envoyés dans le Drive de A seulement',nLecons(lu('A','actuelle'))===5&&nLecons(lu('B','actuelle'))===1);
const cc=await appareil('C');await connecte(cc);e=await etat(cc);t('compte C : isolé',e.profil==='3003'&&e.done.length===0&&de('C').length===1,e);
t('jamais plus de deux fichiers par compte',['A','B','C'].every(k=>de(k).length<=2),['A','B','C'].map(k=>de(k).length));
/* 1.16 : intégrité obligatoire */
{const x=await appareil('A');await x.evaluate(()=>localStorage.setItem('essai-compte','A'));await connecte(x);await sync(x);await apprend(x,40);await sync(x);await apprend(x,41);await sync(x);
const fic=role=>de('A').find(f=>f.ap.hq===role),actu=fic('actuelle'),prec=fic('precedente'),saine=actu.texte,sainePrec=prec.texte;
const pose=async(texte,i)=>{actu.texte=texte;actu.rev='r'+(++G.rev);await apprend(x,i);await sync(x);return etat(x)};
const mod=fn=>{const o=JSON.parse(saine);fn(o);return JSON.stringify(o)};
t('nouvelle sauvegarde : empreinte SHA-256 de 64 caractères, et elle correspond',await x.evaluate(async s=>{const o=JSON.parse(s);return/^[0-9a-f]{64}$/.test(o.controle)&&await empreinte(o.data)===o.controle},saine));
let n=50;for(const[nom,texte,pb]of[['contenu modifié',mod(o=>{o.data.done.pirate=1}),'abime'],['fichier tronqué',saine.slice(0,saine.length>>1),'abime'],['structure incomplète',mod(o=>{delete o.data.items}),'abime'],['version absente',mod(o=>{delete o.version}),'abime'],
  ['empreinte fausse',mod(o=>{o.controle='0'.repeat(64)}),'abime'],['autre compte',mod(o=>{o.sync.profil='2002'}),'bloque'],['version plus récente',mod(o=>{o.version=999}),'bloque']]){
  const avant=await x.evaluate(()=>Object.keys(S.done).length),e=await pose(texte,n++);
  t('refus '+nom+' : rien d’écrit, précédente et appareil intacts',e.pb===pb&&actu.texte===texte&&prec.texte===sainePrec&&e.done.length===avant+1&&!e.done.includes('pirate'),e)}
await va(x,'#/sync');t('autre compte ou version récente : pas de bouton « Remplacer »',!(await x.$('.sy-pb [data-c=ici]')));
/* sans empreinte */
const ancienne=mod(o=>{delete o.controle;o.data.done.essaiAncienne=1});let e=await pose(ancienne,n++);await va(x,'#/sync');
t('sans empreinte : signalée, ni fusionnée ni remplacée',e.pb==='ancienne'&&actu.texte===ancienne&&prec.texte===sainePrec&&!e.done.includes('essaiAncienne')&&/intégrité ne peut pas être vérifiée/.test(await x.innerText('.sy-pb')),e);
await x.click('.sy-pb [data-c=migre]');await x.waitForSelector('dialog[open]');
t('migration : aperçu et accord demandés, rien d’écrit avant',actu.texte===ancienne&&/ne peut pas être vérifiée/.test(await x.innerText('dialog[open]')),0);
await x.click('dialog[open] [value=ok]');await calme(x);e=await etat(x);const neuve=JSON.parse(actu.texte);
t('migration demandée : réunie, réécrite avec empreinte, précédente intacte, copie gardée',e.e!=='erreur'&&e.done.includes('essaiAncienne')&&/^[0-9a-f]{64}$/.test(neuve.controle)&&!!neuve.data.done.essaiAncienne&&prec.texte===sainePrec&&await x.evaluate(()=>/essaiAncienne/.test(localStorage.getItem(KEY+'-drive-ecarte'))),e);
/* les deux fichiers inutilisables */
actu.texte='{"abime';actu.rev='r'+(++G.rev);prec.texte='{"abime aussi';await apprend(x,n++);await sync(x);await va(x,'#/sync');
t('actuelle et précédente abîmées : dit clairement, rien d’écrit',actu.texte==='{"abime'&&prec.texte==='{"abime aussi'&&/Aucune sauvegarde précédente vérifiée/.test(await x.innerText('.sy-pb')));
await x.click('.sy-pb [data-c=ici]');await calme(x);t('remplacement demandé : la sauvegarde actuelle redevient vérifiable',/^[0-9a-f]{64}$/.test(JSON.parse(actu.texte).controle));
/* 1.18 : actuelle disparue, précédente plus riche que l'appareil */
await apprend(x,n++);await sync(x);
{const p=JSON.parse(prec.texte);p.data.done.seulementPrecedente=1;p.controle=await x.evaluate(d=>empreinte(d),p.data);prec.texte=JSON.stringify(p)}
fic('actuelle').trashed=true;await apprend(x,n++);await sync(x);e=await etat(x);
t('actuelle absente, précédente plus complète : rien n’est écrit sans demander',e.pb==='abime'&&!fic2('actuelle'),e);
await va(x,'#/sync');await x.click('.sy-pb [data-c=fusion]');await calme(x);e=await etat(x);
t('réunir avec la précédente : rien n’est perdu, actuelle recréée',e.done.includes('seulementPrecedente')&&!!fic2('actuelle')&&!!JSON.parse(fic2('actuelle').texte).data.done.seulementPrecedente,e);
/* première vérification après mise à jour, révision inchangée */
{const g=fic('precedente'),bon=g.texte;g.texte='{"abime';await x.evaluate(()=>syPose({ctl:0}));const n0=G.appels.length;await sync(x);await va(x,'#/sync');
 t('après mise à jour : les deux fichiers sont relus même sans changement',G.appels.length-n0>1&&/précédente n’a pas passé le contrôle/.test(await x.innerText('#sy-z')));
 const n1=G.appels.length;await sync(x);t('ensuite : révision déjà vérifiée, un seul appel',G.appels.length-n1===1,G.appels.slice(n1));g.texte=bon}
/* désactivation de la synchronisation automatique */
{await va(x,'#/sync');await x.evaluate(()=>{window.SY_DELAI=600;S.done.essaiAuto=1;save()});await x.click('[data-sy-auto]');const n0=G.appels.length;await x.waitForTimeout(1200);
 t('désactivation : l’envoi programmé est annulé',G.appels.length===n0,G.appels.slice(n0));
 await x.evaluate(()=>syPlanifie(100));await x.waitForTimeout(1000);t('désactivée : un déclenchement programmé relit le réglage',G.appels.length===n0);
 await x.click('[data-sy=maintenant]');await calme(x);t('désactivée : la synchronisation manuelle reste possible',!!JSON.parse(fic2('actuelle').texte).data.done.essaiAuto)}
/* écriture refusée par Drive */
{const sa=fic2('actuelle').texte;G.panne=(m,u)=>m==='PATCH'&&u.pathname.startsWith('/upload/')?{s:403,r:'forbidden'}:0;await x.evaluate(()=>{window.SY_DELAI=150});await apprend(x,n++);await sync(x);e=await etat(x);G.panne=null;
 t('écriture Drive refusée : signalée, fichier et appareil intacts',e.e==='erreur'&&fic2('actuelle').texte===sa&&e.done.includes('essaiAuto'),e)}
/* 1.19 : échecs locaux pendant la synchronisation — jamais de faux succès */
{const autre=async nom=>{const g=fic2('actuelle'),o=JSON.parse(g.texte);o.data.done[nom]=1;o.sync.ancetres=[o.sync.rid,...o.sync.ancetres];o.sync.rid='x'+(++G.rev);o.controle=await x.evaluate(d=>empreinte(d),o.data);g.texte=JSON.stringify(o);g.rev='r'+(++G.rev)};
 const casse=mode=>x.evaluate(mode=>{window.__set=window.__set||Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(this===localStorage){if(mode==='plein'&&k===KEY)throw new DOMException('q','QuotaExceededError');if(mode==='copie'&&k===KEY+'-avant-synchro')throw new DOMException('q','QuotaExceededError');if(mode==='muet'&&k===KEY)return}return window.__set.call(this,k,v)}},mode);
 const repare=()=>x.evaluate(()=>{Storage.prototype.setItem=window.__set});
 const vu=()=>x.evaluate(()=>({last:syMeta().last,m:SY.msg,e:SY.etat,s:!!S.done.venuDeDrive,l:/venuDeDrive/.test(localStorage.getItem(KEY)),base:JSON.stringify(syMeta().base)}));
 await sync(x);await autre('venuDeDrive');const av=await vu();
 for(const[nom,mode,re]of[['copie de sécurité refusée','copie',/copie de sécurité/],['enregistrement refusé (stockage plein)','plein',/Enregistrement sur cet appareil impossible/],['écriture sans effet, détectée à la relecture','muet',/Enregistrement sur cet appareil impossible/]]){
   await casse(mode);await sync(x);const v=await vu();await repare();
   t('1.19 '+nom+' : signalé, état d’avant gardé, pas de date de réussite',v.e==='erreur'&&re.test(v.m)&&!v.s&&!v.l&&v.last===av.last&&v.base===av.base,v)}
 await sync(x);let v=await vu();t('1.19 stockage rétabli : la synchronisation aboutit',v.e==='ok'&&v.s&&v.l,v);
 /* coupure réseau au moment d'écrire */
 const sa=fic2('actuelle').texte;await x.evaluate(()=>{window.__f=window.fetch;window.fetch=(u,o)=>o&&o.method==='PATCH'?Promise.reject(new TypeError('coupure')):window.__f(u,o);S.done.pendantCoupure=1;save()});await sync(x);v=await vu();
 t('1.19 coupure réseau à l’écriture : hors ligne annoncé, fichier intact',v.e==='hors'&&fic2('actuelle').texte===sa,v);
 await x.evaluate(()=>{window.fetch=window.__f});await sync(x);t('1.19 réseau revenu : changement envoyé',!!JSON.parse(fic2('actuelle').texte).data.done.pendantCoupure);
 /* changement de compte pendant l'échange : le jeton d'un autre compte n'est jamais utilisé */
 const avantA=fic2('actuelle').texte,avantB=lu('B','actuelle')&&JSON.stringify(lu('B','actuelle'));
 await x.evaluate(()=>{window.__f=window.fetch;window.fetch=async(u,o)=>{const r=await window.__f(u,o);const j=JSON.parse(sessionStorage.getItem('hebreu-jeton'));j.pid='2002';sessionStorage.setItem('hebreu-jeton',JSON.stringify(j));return r};S.done.changementDeCompte=1;save()});await sync(x);v=await vu();
 t('1.19 compte changé pendant l’échange : arrêt, rien d’écrit chez l’un ni chez l’autre',v.e==='auth'&&fic2('actuelle').texte===avantA&&(!avantB||JSON.stringify(lu('B','actuelle'))===avantB),v);
 await x.evaluate(()=>{window.fetch=window.__f;const j=JSON.parse(sessionStorage.getItem('hebreu-jeton'));j.pid=PROFIL;sessionStorage.setItem('hebreu-jeton',JSON.stringify(j))})}
/* 1.19 : progression de l'atelier de l'heure, fusionnée entre appareils */
t('1.19 atelier de l’heure : fusion sans rien perdre',await x.evaluate(()=>{const b=fresh(),l=syCopie(b),r=syCopie(b);l.prog['atelier-heure']={seen:['e1'],c:{'heures pleines':[3,4]},fin:{best:60,t:1},badge:5,err:{}};r.prog['atelier-heure']={seen:['e2'],c:{quarts:[2,2]},fin:{best:80,t:2},err:{'0|lire|60':{n:1,t:3}}};
 const o=syFusion(b,l,r).prog['atelier-heure'],m=mergeProg(syCopie(l),r).prog['atelier-heure'];return[o,m].every(p=>p.seen.length===2&&p.c['heures pleines']&&p.c.quarts&&p.fin.best===80&&p.badge===5&&p.err['0|lire|60'])}));
t('toujours deux fichiers au plus',de('A').length<=2,de('A').length);await x.context().close()}
/* 11. déconnexion */
await va(cc,'#/sync');nav=cc.waitForEvent('load');await cc.click('[data-sy=sortir]');await nav;await cc.waitForTimeout(700);
t('déconnexion : sans compte, jeton effacé',await cc.evaluate(()=>PROFIL===''&&!sessionStorage.getItem('hebreu-jeton')));
/* 12. affichage */
await va(pc,'#/');t('pastille sur l’accueil',/Synchronisé|attente/.test(await pc.innerText('#sy-ind')));
await pc.setViewportSize({width:320,height:640});await pc.emulateMedia({colorScheme:'dark'});
for(const h of['#/','#/sync','#/reglages']){await va(pc,h);t('pas de débordement à 320 px '+h,await pc.evaluate(()=>document.documentElement.scrollWidth<=320))}
await va(pc,'#/sync');await pc.screenshot({path:require('os').tmpdir()+'/sync.png',fullPage:true});
t('aucune erreur JavaScript ni blocage de sécurité',!err.length,err.slice(0,4));console.log((nb-ko)+'/'+nb+' contrôles réussis');await b.close();process.exit(ko?1:0)})().catch(e=>{console.log('ARRÊT',e.message.slice(0,600),err.slice(0,3));process.exit(1)});
