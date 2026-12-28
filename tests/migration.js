/* Mise à jour et retour arrière avec de vraies anciennes versions (V84, V86, V87, V88 en production, V90) :
   progression créée par l'ancienne application, vraie mise à jour du service worker vers la version du dépôt, puis retour à la version en production.
   Demande l'historique Git complet (CI : fetch-depth 0). Chromium seulement ; ne remplace pas un essai sur iPhone. Usage : node tests/migration.js */
const {chromium}=require('playwright'),fs=require('fs');
const {extraire,serveur,ROOT}=require('./serveur_bascule');
const PROD='38efa4b'; /* 1.21 en ligne : à changer à chaque publication */
const VERSIONS=[['V84','0ff8921'],['V86','90f1221'],['V87','5f2a9be'],['V88','8450432'],['V90','78bb622'],['V92','8ca08e7'],['V94','398d97f'],['V95','b02295b'],['V98','2de4a37'],['V99','9c35aa2'],['V100','1ecc479'],['V101','df464d1'],['V102','ae14aec'],['V103','572f8f0'],['V104','2a2d69f'],['V105','371fc43'],['V106','5a976ea'],['V107','594c108'],['V108','8129000'],['V109','f826023'],['V110','f62cf92'],['V111','282bff5'],['V112','7007844'],['V113','e9dd782'],['V114','a615e5b'],['V115','71335bf'],['V116','b8c5cc8'],['V117','9b1000b'],['V118','0fa85a6'],['V119','daab466'],['V120','5c7d823'],['V121',PROD]];
let ko=0,n=0;const t=(nom,ok,d)=>{n++;if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+nom+(ok||d===undefined?'':' → '+JSON.stringify(d).slice(0,300)))};
const attend=ms=>new Promise(r=>setTimeout(r,ms));
/* ce qui ne doit jamais disparaître ni reculer */
function perdu(a,b){const L=[];
  for(const[id,v]of Object.entries(a.items||{})){const w=(b.items||{})[id];if(!w)L.push('mot '+id);else for(const k of['b','d','r','k','seen'])if(v[k]!==undefined&&w[k]!==v[k])L.push(id+'.'+k)}
  for(const k of['done','days'])for(const[x,v]of Object.entries(a[k]||{}))if((b[k]||{})[x]!==v)L.push(k+'.'+x);
  for(const k of['fav','favd'])for(const x of a[k]||[])if(!(b[k]||[]).includes(x))L.push(k+'.'+x);
  for(const k of['streak','last','placement'])if(a[k]&&JSON.stringify(a[k])!==JSON.stringify(b[k]))L.push(k);
  for(const h of a.hist||[])if(!(b.hist||[]).some(x=>x.day===h.day&&x.n===h.n))L.push('historique '+h.day);
  for(const[k,v]of Object.entries(a.set||{}))if(!['saymV','profVer'].includes(k)&&(b.set||{})[k]!==v)L.push('réglage '+k);
  return L}
const lit=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('hebreu-quotidien-v1')));
const version=p=>p.evaluate(()=>typeof APP_V==='object'?APP_V.n:String(typeof CACHE==='string'?CACHE:''));
const pret=async p=>{await p.waitForFunction(()=>typeof S==='object'&&typeof ITEMS==='object'&&Object.keys(ITEMS).length>50,null,{timeout:20000});await attend(300)};
(async()=>{
  const actuel=extraire('HEAD');
  /* la version testée est celle du dossier de travail, pas seulement le dernier commit */
  for(const f of fs.readdirSync(ROOT))if(/\.(js|css|html)$/.test(f))fs.copyFileSync(ROOT+'/'+f,actuel+'/'+f);
  const prod=extraire(PROD),vProd=/n:'(\d+)'/.exec(fs.readFileSync(prod+'/version.js','utf8'))[1],b=await chromium.launch(),crees=[actuel,prod];
  for(const[nom,ref]of VERSIONS){console.log('— '+nom);
    const vieux=extraire(ref);crees.push(vieux);const srv=await serveur(vieux),c=await b.newContext(),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
    await p.goto(srv.url);await pret(p);
    await p.evaluate(()=>navigator.serviceWorker.ready);
    await p.evaluate(()=>{const ids=Object.keys(ITEMS).filter(i=>!ITEMS[i].nv).slice(0,30);
      ids.forEach((id,i)=>{S.items[id]={b:i%5,d:Date.now()+(i-10)*864e5,seen:1,...(i%7===0?{k:2}:{})}});
      S.done.l1=1;S.done.l2=1;S.days['2026-12-01']=2;S.days['2026-12-02']=1;S.streak=2;S.last='2026-12-02';S.fav=[ids[0],ids[1]];
      S.hist=[{day:'2026-12-02',n:10,ok:8}];S.set.size='l';S.set.nik=false;S.set.parG='f';save()});
    await p.reload();await pret(p);
    const avant=await lit(p);t(nom+' : progression créée par l’ancienne application',Object.keys(avant.items).length===30&&avant.fav.length===2);
    /* la nouvelle version arrive sur le serveur : mise à jour comme chez l'utilisateur */
    srv.bascule(actuel);await p.reload();await pret(p);
    await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()});
    const attendu=await p.evaluate(()=>APP_V.n);
    await p.waitForFunction(v=>caches.has('hebreu-v'+v),attendu,{timeout:30000});await attend(1500);await p.reload();await pret(p);
    const etat=await p.evaluate(v=>new Promise(ok=>{const m=new MessageChannel();m.port1.onmessage=e=>ok(e.data);setTimeout(()=>ok(null),5000);navigator.serviceWorker.controller.postMessage({t:'etat'},[m.port2])}),attendu);
    t(nom+' : mise à jour installée, cache complet',etat&&etat.v===attendu&&etat.manque.length===0,etat);
    await p.evaluate(()=>save());let apres=await lit(p),L=perdu(avant,apres);t(nom+' : rien de perdu après la mise à jour',!L.length,L);
    await c.setOffline(true);await p.reload();await pret(p);
    t(nom+' : la nouvelle version démarre sans réseau avec la progression',await p.evaluate(()=>Object.keys(S.items).length)===30&&await p.evaluate(()=>APP_V.n)===attendu);
    await c.setOffline(false);
    /* une séance dans la nouvelle version, puis retour arrière vers la production */
    await p.evaluate(()=>{const id=Object.keys(ITEMS).filter(i=>!ITEMS[i].nv&&!S.items[i])[0];touch(id,true);S.done.l3=1;save()});
    const nouveau=await lit(p);
    srv.bascule(prod);await p.reload();await pret(p);
    await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()});await attend(3000);await p.reload();await pret(p);
    await p.evaluate(()=>save());const retour=await lit(p);L=perdu(nouveau,retour);
    t(nom+' : retour à la version en production sans perte',!L.length&&await p.evaluate(()=>APP_V.n)===vProd,L.length?L:await p.evaluate(()=>APP_V.n));
    t(nom+' : aucune erreur JavaScript',!err.length,err);
    await c.close();await srv.ferme()}
  await b.close();crees.forEach(d=>fs.rmSync(d,{recursive:true,force:true}));
  console.log(n-ko+'/'+n+' contrôles réussis');process.exit(ko?1:0)})();
