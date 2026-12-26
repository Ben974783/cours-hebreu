/* Niveaux validés et trophées : critères, célébration unique, niveau suivant, rechargement, sauvegarde et restauration, hors ligne, affichage.
   Données d'essai seulement. Usage : node tests/niveaux.js [url] */
const {chromium}=require('playwright'),path=require('path'),os=require('os');const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:393,height:852}}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
let ko=0,nb=0;const t=(n,ok,d)=>{nb++;if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+n+(ok?'':' → '+JSON.stringify(d)))};
const va=async h=>{await p.evaluate(h=>{location.hash='#/x';location.hash=h},h);await p.waitForTimeout(400)};
const app=()=>p.evaluate(()=>document.querySelector('#app').innerText);
const fin=(kind,ref,ok)=>p.evaluate(([kind,ref,ok])=>{Q={sid:'t'+Math.random(),ok:ok?10:5,ko:ok?0:5,first:ok?10:5,mainN:10,errs:[],qs:[],i:0,ctx:{kind,ref,label:'Essai',deb:/^deb/.test(kind)}};finishQ()},[kind,ref,ok]);
const etat=id=>p.evaluate(id=>({...lvEtat(id),tr:S.trophees[id]}),id);
await p.goto(URL);await p.waitForTimeout(900);
/* toutes les leçons consultées, aucune validée */
await p.evaluate(()=>{S=fresh();DEB.forEach(l=>S.prog[l.id]={sec:'x',seen:['a','b','c']});save()});
let e=await etat('debutant');t('leçons seulement consultées : en cours, pas validé',e.etat==='cours'&&e.tr===undefined,e);
/* presque tout, sans le dernier test */
await p.evaluate(()=>{DEB.forEach(l=>S.done[l.id]=1);DEB_MODULES.slice(0,-1).forEach(m=>S.done['debtest'+m.n]=1);save()});
e=await etat('debutant');t('toutes les leçons sans le dernier test : pas validé',e.etat==='cours',e);
const n=await p.evaluate(()=>DEB_MODULES.at(-1).n);
await fin('debtest',n,false);t('test raté : ni trophée ni félicitations',(await etat('debutant')).tr===undefined&&!(await p.$('.lv-fete')));
await fin('debtest',n,true);e=await etat('debutant');const quand=e.tr;
t('dernier test réussi : validé et daté',e.etat==='ok'&&Date.now()-quand<60000,e);
t('félicitations affichées',(await app()).includes('Niveau Débutant validé'));
const suiv=await p.getAttribute('.lv-fete a.btn','href');t('accès au niveau suivant',suiv==='#/cours/faux',suiv);
await p.screenshot({path:path.join(os.tmpdir(),'lv-fete.png')});
await p.click('.lv-fete a.btn');await p.waitForTimeout(500);t('le bouton ouvre Faux débutant',(await p.evaluate(()=>location.hash))==='#/cours/faux'&&(await app()).includes('Faux débutant'));
await fin('debtest',n,true);t('réussir à nouveau : pas de seconde célébration, date inchangée',!(await p.$('.lv-fete'))&&(await etat('debutant')).tr===quand);
await p.reload();await p.waitForTimeout(900);t('rechargement : trophée conservé',(await etat('debutant')).tr===quand);
await va('#/');let x=await app();t('accueil : niveau validé, date, et niveaux non commencés',x.includes('Mes niveaux')&&x.includes('Niveau validé')&&x.includes('Validé le')&&x.includes('Non commencé'),x.slice(0,300));
t('accueil : prochaine étape recommandée',x.toLowerCase().includes('prochaine étape recommandée'));
t('cinq barres de progression',(await p.$$('.home-lv .bar')).length===5);
await va('#/cours');x=await app();t('Apprendre : validé visible et étape suivante',x.includes('Niveau validé')&&x.toLowerCase().includes('prochaine étape recommandée')&&!!(await p.$('.lvrow.lv-ok')),x.slice(0,300));
await va('#/debutant');t('niveau acquis : bandeau et leçons toujours ouvertes',!!(await p.$('.card.lv-ok'))&&!!(await p.$('a[href^="#/debutant/"]')));
/* sauvegarde, effacement, restauration */
const R=await p.evaluate(async()=>{await packLoad(['centre']);const f=JSON.stringify(await faitSauvegarde(S)),L=await litSauvegarde(new File([f],'s.json'));
  const vide=fresh(),fus=mergeProg(vide,L.n),vieux=normalise({items:{},done:S.done}),anc=mergeProg(S,vieux),autre=mergeProg(S,Object.assign(fresh(),{trophees:{debutant:0}}));
  S=fresh();save();const sans=lvEtat('debutant').etat;S=normalise(L.n);save();return{err:L.err||'',dans:JSON.parse(f).data.trophees.debutant,fus:fus.trophees.debutant,anc:anc.trophees.debutant,autre:autre.trophees.debutant,sans,apres:S.trophees.debutant}});
t('la sauvegarde contient le trophée et sa date',!R.err&&R.dans===quand,R);t('restauration : trophée retrouvé',R.sans==='non'&&R.apres===quand&&R.fus===quand,R);
t('fusion avec des données sans date : la date est gardée',R.anc===quand&&R.autre===quand,R);
/* progression d'avant la 1.10 : trophée sans date inventée, sans animation */
await p.evaluate(()=>{delete S.trophees.debutant;save()});await p.reload();await p.waitForTimeout(900);await va('#/');e=await etat('debutant');
t('ancienne progression : validée, date non disponible, sans célébration',e.etat==='ok'&&e.tr===0&&(await app()).includes('Date de validation non disponible')&&!(await p.$('.lv-fete')),e);
/* les quatre autres niveaux peuvent être validés */
const T=await p.evaluate(async()=>{await packAll();return['faux','inter','interplus','avance'].map(id=>{const{l,t}=lvContenu(id);l.forEach(x=>S.done[x.id]=1);t.forEach(k=>S.done[k]=1);return[id,lvEtat(id).complet,l.length,t.length]})});
t('les autres niveaux se valident avec leurs leçons et tests',T.every(x=>x[1]),T);
await p.evaluate(()=>{lvSync(Date.now());save()});await va('#/cours');t('tout validé : aucune étape inventée',!(await app()).toLowerCase().includes('prochaine étape'));
/* hors ligne */
await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(2500);await p.reload();await p.waitForTimeout(1500);await c.setOffline(true);await p.reload();await p.waitForTimeout(1500);await va('#/');
t('hors ligne : trophées affichés',(await p.$$('.home-lv .lvrow.lv-ok')).length===5,await p.$$eval('.home-lv .lvrow',l=>l.length));await c.setOffline(false);
/* mouvement réduit, sombre, petit écran */
await p.emulateMedia({reducedMotion:'reduce',colorScheme:'dark'});await p.setViewportSize({width:320,height:640});
await p.evaluate(()=>{S.done={};S.trophees={};S.hist=[];DEB.forEach(l=>S.done[l.id]=1);DEB_MODULES.slice(0,-1).forEach(m=>S.done['debtest'+m.n]=1);save()});await fin('debtest',n,true);await p.waitForTimeout(300);
const A=await p.evaluate(()=>({conf:getComputedStyle(document.querySelector('.lv-conf')).display,anim:getComputedStyle(document.querySelector('.lv-grande')).animationName,large:document.documentElement.scrollWidth<=320}));
t('réduction des animations respectée',A.conf==='none'&&A.anim==='none',A);t('pas de débordement à 320 px (célébration)',A.large,A);
await p.screenshot({path:path.join(os.tmpdir(),'lv-sombre.png')});
for(const h of['#/','#/cours']){await va(h);t('pas de débordement à 320 px '+h,await p.evaluate(()=>document.documentElement.scrollWidth<=320))}
t('aucune erreur JavaScript',!err.length,err.slice(0,3));console.log((nb-ko)+'/'+nb+' contrôles réussis');await b.close();process.exit(ko?1:0)})();
