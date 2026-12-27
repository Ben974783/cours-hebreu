/* Sécurité (V89) : injections, absence de la clé hors de son emplacement, mise à jour, CSP.
   Clé FICTIVE construite à l'exécution, Gemini simulé, profils jetables. Usage : node tests/securite.js [url]
   Ne prouve pas l'absence de toute faille ; ne teste pas le vrai Gemini. */
const {chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path');const URL=process.argv[2]||'http://localhost:8123/index.html';
let ko=0,nb=0;const t=(n,ok,d)=>{nb++;if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+n+(!ok&&d!==undefined?' · '+JSON.stringify(d).slice(0,500):''))};
const CLE='AQ.'+'FICTIVE_'.repeat(5),PIEGE='"\'><img src=x data-xss onerror="window.__xss=1"><svg/onload=window.__xss=1>';
const H={'access-control-allow-origin':'*','access-control-allow-headers':'*'};
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'sec-'));
const ROUTES=['#/','#/reglages','#/sauvegardes','#/telechargements','#/diagnostic','#/confidentialite','#/cle','#/prof','#/scenes','#/libre','#/bilan-prof','#/erreurs','#/competences','#/carnet','#/reviser','#/niveaux','#/seance','#/pro','#/dico','#/recuperation','#/cours/l1','#/ecrire?l=l1'];
(async()=>{const b=await chromium.launch();const toutes=[];
const neuf=async()=>{const c=await b.newContext({viewport:{width:393,height:852},serviceWorkers:'block',acceptDownloads:true});const p=await c.newPage();p.errs=[];p.logs=[];p.urls=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>p.logs.push(m.text()));p.on('request',r=>p.urls.push(r.url()));p.on('dialog',d=>{toutes.push(d.message());d.dismiss()});await p.goto(URL);await p.waitForTimeout(500);return p};
const w=(p,ms)=>p.waitForTimeout(ms),E=(p,f,a)=>p.evaluate(f,a);
const sain=p=>E(p,()=>!window.__xss&&!document.querySelector('[data-xss],svg[onload],img[src=x]'));
const visite=async p=>{const mauvais=[];for(const r of ROUTES){await E(p,x=>go(x),r);await w(p,220);for(const d of await p.$$('#app details'))await d.evaluate(e=>e.open=true);if(!await sain(p))mauvais.push(r)}return mauvais};
/* ---- sauvegarde importée hostile ---- */
{const p=await neuf();await E(p,()=>packAll());
 const data=await E(p,z=>{S.items={'l1-w0':{b:1,d:5,seen:1}};const d=JSON.parse(JSON.stringify(S));const ped={err:[{id:'l1-w0',t:z,faux:z,juste:z,q:z,n:1,d:Date.now()}]};
   Object.assign(d,{last:z,fav:[z],favd:[z],hist:[{ref:'l1',label:z,kind:z,day:z,pct:50,t:Date.now()}],ped:Object.assign(d.ped||{},ped),resume:{ctx:{label:z,kind:'lecon',ref:'l1'},mainN:1,i:0,qs:[{t:'type',item:'l1-w0',prompt:z}],redo:[]},
   prof:{err:[{faux:z,juste:z,juste_he:z,phrase_he:z,phrase_fr:z,expl:z,cat:z,l:'l1',d:Date.now(),n:1}],last:{l:'l1',s:z,bilan:{resume:z,bien:[z],revoir:[z],mots:[{he:z,fr:z}]},t:Date.now(),d:z},cur:{l:'l1',s:z,q:1,w:[z],lines:[{w:'p',raw:z,he:z},{w:'e',raw:z,he:z}]},gard:{},dit:{l1:[z]}}});
   d.set.voice=z;d.set.profC=z;d.set.profP=z;return d},PIEGE);
 const f=path.join(TMP,'piege.json');const env={app:'hebreu-quotidien',version:3,exportedAt:PIEGE,appV:PIEGE,data};fs.writeFileSync(f,JSON.stringify(env));
 await E(p,()=>go('#/sauvegardes'));await w(p,200);await p.setInputFiles('#imp',f);await w(p,400);
 t('sauvegarde sans empreinte : refusée, rien n’est modifié',!await p.$('#dlg[open]')&&!(await E(p,()=>JSON.stringify(S).includes('data-xss'))));
 /* fichier hostile mais cohérent : l'empreinte n'est pas une signature, l'affichage doit résister */
 fs.writeFileSync(f,JSON.stringify(Object.assign(env,{controle:require('crypto').createHash('sha256').update(JSON.stringify(data)).digest('hex')})));
 await p.setInputFiles('#imp',f);await p.waitForSelector('#dlg[open]');t('sauvegarde piégée : aperçu sans injection',await sain(p));await p.click('#dlg button[value=rep]');await w(p,400);
 t('sauvegarde piégée : le texte piégé a bien été enregistré (le test porte sur l’affichage)',await E(p,()=>JSON.stringify(S).includes('data-xss')));
 const m=await visite(p);t('sauvegarde piégée : aucun HTML injecté sur '+ROUTES.length+' écrans',!m.length,m);await p.reload();await w(p,500);t('sauvegarde piégée : après rechargement',await sain(p));await p.context().close()}
/* ---- réponses hostiles de l'IA, et clé introuvable hors de son emplacement ---- */
{const p=await neuf();let mode='piege';
 await p.route('https://generativelanguage.googleapis.com/**',r=>{const q=r.request();if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});const z=PIEGE;
  if(mode==='quota')return r.fulfill({status:429,headers:H,json:{error:{message:'quota '+CLE+z}}});if(mode==='serveur')return r.fulfill({status:500,headers:H,json:{error:{message:z}}});if(mode==='cle')return r.fulfill({status:400,headers:H,json:{error:{message:'API key not valid '+CLE}}});if(mode==='interdit')return r.fulfill({status:403,headers:H,json:{error:{message:z}}});
  const rep={prof:[{he:'שלום '+z,phon:z,fr:z}],corrections:[{faux:z,juste_he:'שָׁלוֹם',juste:z,phrase_he:z,phrase_fr:z,expl:z,regle:z,type:z}],eleve:{he:'שלום '+z,phon:z},resume:z,bien:[z],revoir:[z],mots:[{he:z,fr:z}],conseil:z,nouvelle_question:true};
  const body={candidates:[{content:{parts:[{text:JSON.stringify(rep)}]}}]};
  return /alt=sse/.test(q.url())?r.fulfill({headers:{...H,'content-type':'text/event-stream'},body:'data: '+JSON.stringify(body)+'\n\n'}):r.fulfill({headers:H,json:body})});
 await E(p,c=>{pfCfgSet({k:c,live:'m-live',txt:'m-txt',txts:['m-txt']},true);S.items={'l1-w0':{b:1,d:5,seen:1}};save()},CLE);
 await E(p,()=>go('#/ecrire?l=l1'));await p.waitForSelector('#pw-in');await w(p,800);await p.fill('#pw-in','שלום '+PIEGE);await p.click('#pw-go');await w(p,900);
 t('réponse piégée de l’IA : affichée sans créer d’élément (balises retirées)',await sain(p)&&(await p.textContent('#pw-log')).includes('שלום'),(await p.textContent('#pw-log')).slice(0,200));
 const bil=await p.$('[data-pw-bilan]:not([disabled])');if(bil){await bil.click();await w(p,900)}t('bilan piégé : aucun HTML injecté',await sain(p));
 for(const[m,re]of[['quota',/Limite gratuite/],['serveur',/momentanément indisponible/],['cle',/Clé refusée/],['interdit',/refuse l’accès/]]){mode=m;await E(p,()=>{S.prof=pfNorm(null);PW=null;go('#/')});await E(p,()=>go('#/ecrire?l=l1'));await w(p,900);const x=await p.textContent('#app');
  t('erreur « '+m+' » : message en français, ni clé ni HTML du serveur',re.test(x)&&!x.includes(CLE)&&await sain(p),x.slice(0,300))}
 mode='piege';
 /* la clé n'est nulle part ailleurs */
 const dl=async act=>{const[d]=await Promise.all([p.waitForEvent('download',{timeout:8000}),act()]);return fs.readFileSync(await d.path(),'utf8')};
 await E(p,()=>{navigator.canShare=()=>false;go('#/sauvegardes')});await w(p,200);const ex=await dl(()=>p.click('[data-act=export]'));t('sauvegarde exportée : sans la clé',ex.length>100&&!ex.includes(CLE)&&!ex.includes('FICTIVE_'));
 await E(p,()=>go('#/diagnostic'));await p.waitForSelector('[data-ct=rapport]');const di=await dl(()=>p.click('[data-ct=rapport]'));t('rapport de diagnostic : sans la clé',/version/.test(di)&&!di.includes('FICTIVE_'));
 const st=await E(p,()=>({l:Object.keys(localStorage).filter(k=>(localStorage.getItem(k)||'').includes('FICTIVE_')),s:Object.keys(sessionStorage).filter(k=>sessionStorage.getItem(k).includes('FICTIVE_')),S:JSON.stringify(S).includes('FICTIVE_'),dom:document.documentElement.outerHTML.includes('FICTIVE_'),h:location.href.includes('FICTIVE_')}));
 t('stockage : la clé n’est qu’à son emplacement',st.l.join()==='hebreu-gemini'&&!st.s.length&&!st.S&&!st.dom&&!st.h,st);
 t('journaux de la console : sans la clé',!p.logs.some(x=>x.includes('FICTIVE_')),p.logs.filter(x=>x.includes('FICTIVE_')).length);
 t('adresses HTTP : la clé n’y figure jamais (envoyée en en-tête)',!p.urls.some(x=>x.includes('FICTIVE_')));
 await E(p,()=>go('#/cle'));await w(p,150);await p.click('[data-pf-del]');await w(p,200);t('suppression : plus aucune trace',await E(p,()=>![localStorage,sessionStorage].some(s=>Object.keys(s).some(k=>s.getItem(k).includes('FICTIVE_')))));
 t('aucune erreur JavaScript',!p.errs.length,p.errs);await p.context().close()}
/* ---- CSP ---- */
{const p=await neuf();const csp=await E(p,()=>document.querySelector('meta[http-equiv="Content-Security-Policy"]').content);
 for(const d of["default-src 'self'","script-src 'self' https://accounts.google.com/gsi/client;","object-src 'none'","base-uri 'self'","form-action 'none'","frame-src https://accounts.google.com/gsi/;"])t('CSP : '+d,csp.includes(d));
/* 1.12 : seules ouvertures ajoutées, celles de la connexion Google et de Drive ; la liste reste exacte */
 t('CSP : connexions limitées à l’application, Google Drive, la connexion Google et Gemini',/connect-src 'self' https:\/\/www\.googleapis\.com https:\/\/accounts\.google\.com\/gsi\/ https:\/\/generativelanguage\.googleapis\.com wss:\/\/generativelanguage\.googleapis\.com;/.test(csp));
 const r=await E(p,async()=>{const v=[];document.addEventListener('securitypolicyviolation',e=>v.push(e.violatedDirective));const s=document.createElement('script');s.textContent='window.__inj=1';document.body.appendChild(s);const i=document.createElement('img');i.setAttribute('onerror','window.__inj=2');i.src='nexiste.png';document.body.appendChild(i);let f=true;try{await fetch('https://example.com/?x=1')}catch(e){f=false}await new Promise(o=>setTimeout(o,500));return{inj:window.__inj,f,v}});
 t('CSP : script injecté, gestionnaire en ligne et envoi ailleurs bloqués',!r.inj&&!r.f&&r.v.length>=2,r);await p.context().close()}
/* ---- aucune boîte native ouverte par un contenu ---- */
t('aucune boîte de dialogue ouverte par un contenu piégé',!toutes.length,toutes);
await b.close();console.log(nb+' contrôles · '+(ko?ko+' ÉCHEC(S)':'TOUT EST BON (Gemini simulé)'));process.exit(ko?1:0)})();
