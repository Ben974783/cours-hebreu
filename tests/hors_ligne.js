/* Mise à jour et hors-ligne, avec un vrai service worker et un petit serveur local dont on coupe des fichiers.
   Usage : node tests/hors_ligne.js */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');const R=path.join(__dirname,'..');
let ko=0;const t=(n,ok,d)=>{if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+n+(!ok&&d!==undefined?' · '+JSON.stringify(d).slice(0,300):''))};
const M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2','.pdf':'application/pdf','.webmanifest':'application/manifest+json'};
const Z={manque:null,v:null};const V=/n:'(\d+)'/.exec(fs.readFileSync(path.join(R,'version.js'),'utf8'))[1];
const s=http.createServer((q,r)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f==='/')f='/index.html';if(Z.manque===f){r.writeHead(404);return r.end()}
 try{let b=fs.readFileSync(path.join(R,f));if(Z.v&&/\/(index\.html|sw\.js|version\.js)$/.test(f))b=Buffer.from(b.toString().replaceAll('?v='+V,'?v='+Z.v).replace("const V='"+V+"'","const V='"+Z.v+"'").replace("n:'"+V+"'","n:'"+Z.v+"'"));r.writeHead(200,{'content-type':M[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});r.end(b)}catch(e){r.writeHead(404);r.end()}});
let socks=new Set();s.on('connection',c=>{socks.add(c);c.on('close',()=>socks.delete(c))});
const on=()=>new Promise(o=>s.listen(8199,o)),off=()=>new Promise(o=>{socks.forEach(c=>c.destroy());s.close(o)});
(async()=>{await on();const b=await chromium.launch();const c=await b.newContext();const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const U='http://localhost:8199/';
const etat=()=>p.evaluate(async()=>{const k=await caches.keys(),o={};for(const x of k)o[x]=(await(await caches.open(x)).keys()).length;const r=await navigator.serviceWorker.getRegistration();return{o,actif:!!(r&&r.active),attente:!!(r&&(r.waiting||r.installing)),ctl:!!navigator.serviceWorker.controller}});
const maj=async()=>{await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();try{await r.update()}catch(e){}});await p.waitForTimeout(2500)};
/* première installation avec un fichier critique absent */
Z.manque='/plus_data6.js';await p.goto(U);await p.waitForTimeout(3000);let e=await etat();t('première installation incomplète : rien n’est activé, pas de demi-cache',!e.actif&&!e.o['hebreu-v'+V],e);
Z.manque=null;await p.reload();await p.waitForTimeout(4000);e=await etat();t('installation complète ensuite',e.actif&&e.o['hebreu-v'+V]>90,e);
await p.evaluate(async()=>{const c=await caches.open('pdf-hebreu');await c.put('/pdf/test.pdf',new Response('x'));S.items['ip3-w0']={b:1,d:0,seen:1};save()});
/* hors connexion : les cinq niveaux, les mots et le dictionnaire */
await p.reload();await p.waitForTimeout(500);await off();await p.goto(U+'#/');await p.reload();await p.waitForTimeout(1200);
t('hors ligne : accueil',await p.isVisible('.hero-blue'));
for(const h of ['#/debutant/d3','#/cours/l12','#/inter/i20','#/plus/ip33','#/avance/ia14','#/vocab','#/dico','#/scenes?l=ip4']){await p.evaluate(h=>go(h),h);await p.waitForTimeout(900);t('hors ligne : '+h,await p.evaluate(()=>!!document.querySelector('#app h1')&&!/indisponible|introuvable/i.test(document.querySelector('#app h1').textContent)))}
/* mise à jour cassée : l'ancienne version reste */
await on();Z.v='999';Z.manque='/inter_data7.js';await p.reload();await p.waitForTimeout(800);await maj();e=await etat();
t('mise à jour incomplète : ancien cache intact, nouveau supprimé',e.o['hebreu-v'+V]>90&&!e.o['hebreu-v999']&&e.actif,e);
await off();await p.goto(U+'#/');await p.reload();await p.waitForTimeout(1200);t('hors ligne après une mise à jour cassée : version '+V+' complète',await p.evaluate(()=>APP_V.n)===V&&await p.isVisible('.hero-blue'));
/* mise à jour réussie */
await on();Z.manque=null;await p.reload();await p.waitForTimeout(800);await maj();await p.waitForTimeout(1500);e=await etat();t('mise à jour complète : nouveau cache seul, PDF conservés',e.o['hebreu-v999']>90&&!e.o['hebreu-v'+V]&&e.o['pdf-hebreu']===1,e);
await p.reload();await p.waitForTimeout(800);t('nouvelle version affichée, progression conservée',await p.evaluate(()=>APP_V.n==='999'&&!!S.items['ip3-w0']));
/* retour en arrière */
Z.v=null;await maj();await p.reload();await p.waitForTimeout(1000);e=await etat();t('retour à la version '+V+' : possible, progression conservée',await p.evaluate(()=>APP_V.n)===V&&await p.evaluate(()=>!!S.items['ip3-w0']),e);
t('aucune erreur JavaScript',!errs.length,errs);await b.close();await off();console.log(ko?ko+' échec(s)':'tous les tests passent');process.exit(ko?1:0)})().catch(e=>{console.error('ÉCHEC',e);process.exit(1)});
