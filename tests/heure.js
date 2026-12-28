/* 1.19 : atelier « Apprendre à dire l'heure » (règles, horloge, exercices, progression, hors connexion, accessibilité automatique)
   et migration d'une ancienne sauvegarde par fichier. Usage : node tests/heure.js [url] ; AXE=/chemin/axe.min.js pour axe-core.
   Ne prouve pas la justesse de l'hébreu : elle demande une relecture humaine. */
const {chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),H=require('../heure_data.js');
const URL=process.argv[2]||'http://localhost:8123/index.html',A=process.env.AXE,AXE=A&&fs.existsSync(A)?fs.readFileSync(A,'utf8'):'';
let ko=0,nb=0;const t=(n,ok,d)=>{nb++;if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+n+(!ok&&d!==undefined?' · '+JSON.stringify(d).slice(0,400):''))};
/* ---- règles : les 1440 minutes ---- */
{const bad=[],vus=new Map(),croise=[];const formes=new Map();
 for(let m=0;m<1440;m++){const f=H.hrFormes(m),p=H.hrPhrase(m,1),s=H.hrPhrase(m,0);
  if(!f.length||[p.plein,p.ptr,s.plein,...f.flatMap(x=>[x.he,x.tr])].some(x=>!x||/undefined|NaN|null/.test(x)))bad.push(m);
  if(vus.has(p.plein))croise.push([vus.get(p.plein),m]);else vus.set(p.plein,m);
  if(m<720)for(const x of f){if(formes.has(x.he)&&formes.get(x.he)!==m)croise.push([x.he,formes.get(x.he),m]);formes.set(x.he,m)}}
 t('1440 minutes : phrase hébraïque, phonétique et formes toujours produites',!bad.length,bad.slice(0,5));
 t('aucune phrase ambiguë : deux heures différentes ne se disent jamais pareil',!croise.length,croise.slice(0,5));
 const de=m=>H.hrFormes(m).map(x=>x.he);
 t('quart, demie, moins le quart, moins cinq',de(615)[0].endsWith('וָרֶבַע')&&de(510)[0].endsWith('וָחֵצִי')&&de(705)[0].startsWith('רֶבַע לִ')&&de(535)[0].startsWith('חֲמִישָּׁה לְ'),[de(615)[0],de(510)[0],de(705)[0],de(535)[0]]);
 t('midi et minuit',/שְׁתֵּים עֶשְׂרֵה בַּצּוֹהֳרַיִים/.test(H.hrPhrase(720,1).plein)&&/חֲצוֹת/.test(H.hrPhrase(0,1).plein),[H.hrPhrase(720,1).plein,H.hrPhrase(0,1).plein]);
 t('lecture en français (12 h et 24 h)',/8/.test(H.hrFr(510))&&!!H.hrNum(1439).match(/^23:59$/)&&H.hrNum(0)==='00:00',[H.hrFr(510),H.hrNum(1439)])}
(async()=>{const b=await chromium.launch();const err=[];
const neuf=async(o={})=>{const c=await b.newContext(Object.assign({viewport:{width:390,height:844},serviceWorkers:'block'},o));const p=await c.newPage();p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_INTERNET/.test(m.text())&&err.push(m.text()));await p.goto(URL);await p.waitForSelector('#app h1');return p};
const va=async(p,h,s)=>{await p.evaluate(x=>go(x),h);await p.waitForSelector(s||'#app h1');await p.waitForTimeout(250)};
const hub=p=>va(p,'#/atelier/heure','#hr .hr-svg');
const bonne=async(p,juste=true)=>{const reg=await p.$('[data-hr=valider]');
  if(reg){await p.evaluate(j=>{const s=S.prog['atelier-heure'].s,q=s.q[s.i];hrPose(q[2]+(j?0:7))},juste);await p.click('[data-hr=valider]')}
  else{const i=await p.evaluate(j=>{const s=S.prog['atelier-heure'].s,q=s.q[s.i];const k=q[4].indexOf(q[2]);return j?k:(k+1)%q[4].length},juste);await p.click(`[data-hr=rep][data-i="${i}"]`)}};
const etat=p=>p.evaluate(()=>JSON.parse(JSON.stringify(S.prog['atelier-heure']||{})));
let p=await neuf();
/* accès */
await va(p,'#/ateliers');t('accès depuis Apprendre → Ateliers, sans niveau préalable',!!(await p.$('a[href="#/atelier/heure"]')));
await va(p,'#/mots/numbers');t('accès depuis Noa → Nombres, dates et heures',!!(await p.$('a[href="#/atelier/heure"]')));
await va(p,'#/inter/i22');await p.waitForSelector('a[href="#/atelier/heure"]',{timeout:8000}).catch(()=>{});t('accès depuis la leçon 22 Intermédiaire, sans mention « en attente de validation »',!!(await p.$('a[href="#/atelier/heure"]'))&&!/attente de validation/i.test(await p.innerText('#app')));
const avant=await p.evaluate(()=>JSON.stringify([S.done,S.trophees,S.items]));
/* horloge */
await hub(p);
const angles=m=>p.evaluate(m=>{hrPose(m);return[...document.querySelectorAll('.hr-h .hr-svg .aig')].map(e=>+/rotate\(([\d.]+)/.exec(e.getAttribute('transform'))[1])},m);
for(const[n,m,h,mm]of[['8:30',510,255,180],['10:15',615,307.5,90],['11:45',705,352.5,270],['12:00',720,0,0]]){const a=await angles(m);t('aiguilles à '+n,a[0]===h&&a[1]===mm,a)}
await angles(1439);await p.click('[data-hr=aj][data-d="1"]');t('passage de minuit dans les deux sens',(await p.innerText('.hr-num'))==='00:00'&&await p.evaluate(()=>{hrPose(HR.t-1);return HR.t===1439}));
await p.fill('[data-hr=saisie]','16:45');await p.dispatchEvent('[data-hr=saisie]','change');t('saisie au clavier : affichage, hébreu et français',(await p.innerText('.hr-num'))==='16:45'&&/לְ/.test(await p.innerText('.hr-lit'))&&/Il est/.test(await p.innerText('.hr-lit')),await p.innerText('.hr-lit'));
await p.focus('[data-hr=aj][data-d="5"]');await p.keyboard.press('Enter');t('boutons utilisables au clavier',(await p.innerText('.hr-num'))==='16:50');
await p.click('[data-hr=moment][data-m=am]');t('sélecteur matin / après-midi / soir',(await p.innerText('.hr-num'))==='04:50',await p.innerText('.hr-num'));
await p.evaluate(()=>{hrPose(180);document.querySelector('.hr-h .hr-svg').scrollIntoView({block:'center'})});
{const r=await (await p.$('.hr-h .hr-svg')).boundingBox(),cx=r.x+r.width/2,cy=r.y+r.height/2;await p.mouse.move(cx,cy-r.height*.42);await p.mouse.down();await p.mouse.move(cx,cy+r.height*.42,{steps:8});await p.mouse.up();t('glisser la grande aiguille',(await p.innerText('.hr-num'))==='03:30',await p.innerText('.hr-num'))}
t('cibles tactiles d’au moins 44 px',await p.evaluate(()=>[...document.querySelectorAll('#hr button,#hr a,#hr input,#hr summary')].every(e=>e.getBoundingClientRect().height>=43.5||e.tagName==='SUMMARY')),await p.evaluate(()=>[...document.querySelectorAll('#hr button,#hr a,#hr input')].filter(e=>e.getBoundingClientRect().height<43.5).map(e=>e.outerHTML.slice(0,80))));
t('huit étapes',(await p.$$('#hr .item')).length===8);
/* toutes les étapes et tous les modes : une seule bonne réponse parmi les choix */
t('exercices : une seule bonne réponse, jamais de doublon (8 étapes × 8 modes)',await p.evaluate(()=>{for(let e=0;e<8;e++)for(const m of Object.keys(HR_MODES))for(let i=0;i<60;i++){const q=hrQ(m,e);if(m==='regler'||m==='ecoute')continue;const o=q[4].map(x=>hrOption(q,x));if(o.length<3||new Set(o).size!==o.length||q[4].filter(x=>x===q[2]).length!==1||o.some(x=>/undefined|NaN/.test(x)))return false}return true}));
/* axe */
const axe=async nom=>{if(!AXE)return console.log('IGNORÉ axe-core ('+nom+')');await p.evaluate(AXE);const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']})).violations.map(v=>[v.id,v.nodes[0].target.join(' ')]));t('axe-core sans violation : '+nom,!v.length,v)};
for(const sombre of['light','dark']){await p.emulateMedia({colorScheme:sombre});await hub(p);await axe('atelier '+sombre)}
/* séance : correction, pause, reprise après rechargement */
await p.click('[data-hr=seance][data-n="10"]');await p.waitForSelector('.hr-q');await axe('question');
await bonne(p,false);t('erreur : annoncée par le texte, avec la règle, et mémorisée',/✗/.test(await p.innerText('[role=status]'))&&Object.keys((await etat(p)).err).length===1);await axe('correction');
await p.click('[data-hr=suite]');await bonne(p);t('réussite annoncée par le texte',/✓ Bonne réponse/.test(await p.innerText('[role=status]')));await p.click('[data-hr=suite]');
await p.reload();await p.waitForSelector('#app h1');await hub(p);t('séance interrompue : reprise proposée après rechargement',/question 3 sur 10/.test(await p.innerText('#hr')),await p.innerText('#hr-t3'));
await p.click('a[href="#/atelier/heure/seance"]');await p.waitForSelector('.hr-q');for(let i=2;i<10;i++){await bonne(p);await p.click('[data-hr=suite]')}
t('fin de séance : score affiché',/9 \/ 10/.test(await p.innerText('#hr')),await p.innerText('#hr'));
await p.click('[data-hr=revision]');await p.waitForSelector('.hr-q');await bonne(p);t('révision des erreurs : erreur levée après réussite',await p.evaluate(()=>hrErreurs().length===0));
/* test final */
const test=async n=>{await hub(p);await p.click('[data-hr=test]');await p.waitForSelector('.hr-q');for(let i=0;i<20;i++){await bonne(p,i<n);await p.click('[data-hr=suite]')}return etat(p)};
let e=await test(13);t('13 / 20 (65 %) : pas de badge',!e.badge&&e.fin.best===65&&/à refaire/.test(await p.innerText('#hr')),e.fin);
e=await test(14);t('14 / 20 (70 %) : badge « Je sais dire l’heure »',e.badge>0&&/Je sais dire l’heure/.test(await p.innerText('#hr')),e.fin);
await p.reload();await p.waitForSelector('#app h1');t('progression enregistrée après rechargement',(await etat(p)).badge===e.badge);
t('niveaux, leçons, mots et trophées inchangés',await p.evaluate(()=>JSON.stringify([S.done,S.trophees,S.items]))===avant);
for(const e2 of['e1','e8'])await va(p,'#/atelier/heure/'+e2,'#hr .hr-ex');await axe('étape');
await p.setViewportSize({width:320,height:640});for(const h of['#/atelier/heure','#/atelier/heure/e6']){await va(p,h,'#hr .hr-svg');t('pas de débordement à 320 px '+h,await p.evaluate(()=>document.documentElement.scrollWidth<=320))}
await p.context().close();
/* sans voix hébraïque */
p=await neuf();await hub(p);await p.evaluate(()=>{heVoice=null;pickVoice=()=>{}});await p.click('[data-hr=seance][data-n="30"]');await p.waitForSelector('.hr-q');
t('sans voix hébraïque : aucune question d’écoute, rien n’est pénalisé',await p.evaluate(()=>S.prog['atelier-heure'].s.q.every(q=>q[0]!=='ecoute')));await p.context().close();
/* hors connexion */
{const c=await b.newContext({viewport:{width:390,height:844}}),q=await c.newPage();q.on('pageerror',e=>err.push(e.message));await q.goto(URL);await q.waitForSelector('#app h1');await q.evaluate(()=>navigator.serviceWorker.ready);
 await q.waitForFunction(async()=>{for(const k of await caches.keys()){const c=await caches.open(k);if(await c.match('heure.js',{ignoreSearch:true})&&await c.match('heure.css',{ignoreSearch:true}))return true}return false},null,{timeout:60000});
 await q.reload();await q.waitForSelector('#app h1');await c.setOffline(true);await q.reload();await q.waitForSelector('#app h1');await q.evaluate(()=>go('#/atelier/heure'));
 await q.waitForSelector('#hr .hr-svg',{timeout:10000}).catch(()=>{});t('hors connexion : atelier et mise en forme disponibles',!!(await q.$('#hr .hr-svg'))&&await q.evaluate(()=>getComputedStyle(document.querySelector('.hr-durees')).display==='grid'));await c.close()}
/* ancienne sauvegarde par fichier : migration seulement */
{p=await neuf();await p.evaluate(()=>{S.done.ici=1;save()});await va(p,'#/sauvegardes','#imp >> xpath=..');
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'mig-')),f=path.join(dir,'ancienne.json');
 fs.writeFileSync(f,JSON.stringify({items:{'l1-w0':{b:1,d:5}},done:{venuAncien:1},days:{},streak:0}));
 const ouvre=async()=>{await va(p,'#/sauvegardes','.filebtn');await p.setInputFiles('#imp',f);await p.waitForSelector('dialog[open]')};
 await ouvre();const txt=await p.innerText('dialog[open]');t('fichier sans empreinte : écran de migration, aperçu et avertissement',/Migrer une ancienne sauvegarde/.test(txt)&&/ne peut pas être vérifiée/.test(txt)&&/1 mot/.test(txt),txt);
 await p.click('dialog[open] [value=no]');t('annulation : rien n’a changé',await p.evaluate(()=>!S.done.venuAncien&&!!S.done.ici&&!localStorage.getItem(KEY+'-ancienne-copie')));
 await ouvre();await p.click('dialog[open] [value=merge]');await p.waitForSelector('dialog[open] h2 >> text=Créer la nouvelle sauvegarde');
 t('migration : réunie, copies de sécurité gardées',await p.evaluate(()=>!!S.done.venuAncien&&!!S.done.ici&&/venuAncien/.test(localStorage.getItem(KEY+'-ancienne-copie'))&&!!localStorage.getItem(KEY+'-avant-restauration')));
 const [dl]=await Promise.all([p.waitForEvent('download'),p.click('dialog[open] [value=ok]')]);const neuve=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));
 t('nouvelle sauvegarde : empreinte présente et vérifiée par relecture',/^[0-9a-f]{64}$/.test(neuve.controle)&&await p.evaluate(async o=>await empreinte(o.data)===o.controle,neuve));
 neuve.data.done.pirate=1;fs.writeFileSync(f,JSON.stringify(neuve));await va(p,'#/sauvegardes','.filebtn');await p.setInputFiles('#imp',f);await p.waitForTimeout(800);
 t('empreinte fausse : refusée, rien ne change',!(await p.$('dialog[open]'))&&await p.evaluate(()=>!S.done.pirate));await p.context().close()}
t('aucune erreur JavaScript',!err.length,err.slice(0,4));console.log((nb-ko)+'/'+nb+' contrôles réussis');await b.close();process.exit(ko?1:0)})().catch(e=>{console.log('ARRÊT',e.message.slice(0,600));process.exit(1)});
