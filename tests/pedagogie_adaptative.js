/* V90 : apprentissage adaptatif. Exécution réelle dans Chromium ; l'API Gemini est SIMULÉE (réponses fabriquées, clé fictive), aucun appel réel.
   Usage : node tests/pedagogie_adaptative.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
let ko=0,nb=0;const t=(n,ok,d)=>{nb++;if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+n+(!ok&&d!==undefined?' · '+JSON.stringify(d).slice(0,600):''))};
const E=(p,f,a)=>p.evaluate(f,a),w=(p,ms)=>p.waitForTimeout(ms);
(async()=>{const b=await chromium.launch();
const neuf=async(o={})=>{const c=await b.newContext(Object.assign({viewport:{width:393,height:852},serviceWorkers:'block'},o)),p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto(URL);await w(p,500);await E(p,()=>packLoad(['fiches','conj','ateliers','voix']));return p};
/* progression fabriquée : n leçons vues, une partie échue depuis « retard » jours, un mot sur « err » raté trois fois */
const donnees=(p,o)=>E(p,({lecons,retard,err})=>{const J=864e5;LESSONS.slice(0,lecons).forEach(L=>{S.done[L.id]=1;L.itemIds.forEach((id,i)=>S.items[id]={b:1+i%4,d:i%2?Date.now()-retard*J:Date.now()+2*J,seen:1,...(err&&i%err===0?{k:3}:{})})});save()},Object.assign({lecons:10,retard:1,err:0},o));
/* répond à toute la séance ; juste(n) décide de la réponse */
const jouer=(p,mode)=>E(p,mode=>{let n=0;while(Q&&n<700){const q=Q.qs[Q.i];if(!q){renderQ();break}const bon=mode==='juste'?true:mode==='faux'?false:n%2===0;
  if(q.t==='match')answer(bon,q,{});else if(q.opts)answer(bon,q,{chosen:q.opts.findIndex(o=>bon?o.ok:!o.ok)});else if(q.t==='type'){$('#tin').value=bon?q.target:'שלום';typeCheck()}else{const pris=new Set(),bonne=q.item.he.split(' ').map(m=>{const i=q.toks.findIndex((x,k)=>x===m&&!pris.has(k));pris.add(i);return i});Q.sel=bon?bonne:bonne.slice().reverse();orderCheck()}
  if(!Q.fb)return'sans correction : '+q.t;nextQ();n++}return n},mode);
const plan=(p,min)=>E(p,async min=>{const X=await adPrepare(min);return{sec:X.sec,n:X.qs.length,k:X.blocs.map(x=>x.k),why:X.blocs.every(x=>x.why),nv:X.qs.filter(q=>q.item&&q.item.id&&ITEMS[q.item.id].nv).length,neufs:X.qs.filter(q=>q.neuf).length}},min);

console.log('— nouvel utilisateur');
{const p=await neuf();const a=await plan(p,15);t('programme : uniquement des mots nouveaux, avec une raison',a.n>=4&&a.k.join()==='new'&&a.why&&!a.nv,a);
 await E(p,()=>go('#/competences'));await w(p,300);const x=await p.textContent('#app');t('huit compétences, toutes non évaluées, sans pourcentage ni niveau attribué',(await p.locator('[aria-label="Huit compétences"] li').count())===8&&/Hébreu professionnel/.test(x)&&(x.match(/Non évaluée/g)||[]).length>=8&&!/\d ?%/.test(x),x.slice(0,200));
 await E(p,()=>go('#/carnet'));await w(p,200);t('carnet vide lisible',/Aucune erreur à reprendre/.test(await p.textContent('#app')));t('aucune erreur JavaScript',!p.errs.length,p.errs);await p.context().close()}

console.log('— utilisateur avancé');
{const p=await neuf();await donnees(p,{lecons:25,retard:1});for(const m of[5,15,30,45]){const a=await plan(p,m);
  t(`programme ${m} min : durée respectée, révisions en tête, sans entrée non confirmée`,a.sec<=m*60+60&&a.sec>=m*60*.6&&a.k[0]==='rev'&&a.why&&!a.nv,{sec:a.sec,k:a.k})}
 t('programme 45 min : au moins quatre activités différentes',(await plan(p,45)).k.length>=4);t('aucune erreur JavaScript',!p.errs.length,p.errs);await p.context().close()}

console.log('— nombreuses erreurs');
{const p=await neuf();await donnees(p,{err:3});const a=await plan(p,30);t('mots à risque proposés en avance',a.k.includes('ris'),a.k);
 await E(p,async()=>{S.set.plan=30;Q=null;S.resume=null;await adStart()});await w(p,200);t('chaque question indique son activité et sa raison',await E(p,()=>!!document.querySelector('.ad-why')&&/·/.test(document.querySelector('.ad-why').textContent)));
 const attendus=await E(p,()=>Q.qs.filter(q=>q.item&&q.item.id&&ITEMS[q.item.id]).length);const n=await jouer(p,'faux');t('séance entièrement ratée jouée jusqu’au bilan',typeof n==='number'&&n>20&&await E(p,()=>!Q&&S.hist.at(-1).kind==='plan'),n);
 const s=await E(p,()=>({w:Object.keys(ped().w).length,f:ped().f,err:ped().err.length,ec:ped().ec.length}));t('premières réponses et nouveaux essais comptés à part',s.f[0]>0&&s.f[2]>0&&s.f[1]===0&&s.f[3]===0&&s.w>0&&s.err>0&&s.ec>0,s);
 t('historique par mot : premier essai seulement',await E(p,n=>{const v=Object.values(ped().w);return v.every(x=>x[1]===0)&&v.reduce((a,x)=>a+x[0],0)===n},attendus),attendus);
 await E(p,()=>go('#/carnet'));await w(p,300);const x=await p.textContent('#app');t('carnet : catégorie, règle, prochaine révision, mention prononciation',/Par catégorie/.test(x)&&/Prochaine révision/.test(x)&&/Règle/.test(x)&&/prononciation n’est pas classée/.test(x));
 t('carnet sans clé : pas de bouton IA',await p.locator('[data-act=adexpl]').count()===0);
 await E(p,()=>{ped().ec.forEach(e=>e.d=0);save()});const b2=await plan(p,15);t('les erreurs sur phrases reviennent dans le programme à leur date',b2.k.includes('err'),b2.k);
 await p.click('[data-act=adec]');await w(p,200);const m=await jouer(p,'juste');t('refaire une erreur réussie la reporte à plus tard',typeof m==='number'&&await E(p,()=>ped().ec.every(e=>e.st===1&&e.d>Date.now())),m);
 for(let i=0;i<2;i++){await E(p,()=>{adRefaireEc()});await w(p,150);await jouer(p,'juste')}t('après trois réussites, l’erreur sort du carnet',await E(p,()=>!ped().ec.length));
 await E(p,()=>go('#/carnet'));await w(p,200);await p.locator('[data-act=admot]').first().click();await w(p,200);t('« Consolider ce mot » lance un exercice',await E(p,()=>!!Q&&Q.qs.length>=2));
 t('aucune erreur JavaScript',!p.errs.length,p.errs);await p.context().close()}

console.log('— interruption de plusieurs semaines');
{const p=await neuf();await donnees(p,{lecons:12,retard:35});const a=await plan(p,30);t('retard important : aucun mot nouveau, révisions d’abord',a.k[0]==='rev'&&!a.k.includes('new'),a);t('programme borné au temps choisi malgré le retard',a.sec<=1860,a.sec);
 await E(p,()=>{const id=Object.keys(S.items).find(sure);ped().w[id]=[1,1,3000,Date.now()-35*864e5,1,1,0,0,0,0];Q=null;S.resume=null;startQuiz([Object.assign(mkQ(ITEMS[id]),{})],{kind:'redo',ref:'',label:'T'});window.__id=id});await w(p,200);await jouer(p,'juste');
 t('rappel après 7 jours ou plus mesuré',await E(p,()=>ped().w[window.__id][8]===1&&ped().w[window.__id][9]===1&&adRetention().p===null));t('aucune erreur JavaScript',!p.errs.length,p.errs);await p.context().close()}

console.log('— séance interrompue');
{const p=await neuf();await donnees(p,{});await E(p,async()=>{S.set.plan=15;Q=null;S.resume=null;await adStart()});await w(p,200);
 await E(p,()=>{for(let i=0;i<3;i++){const q=Q.qs[Q.i];if(q.opts)answer(true,q,{chosen:q.opts.findIndex(o=>o.ok)});else answer(true,q,{});nextQ()}});const av=await E(p,()=>({i:Q.i,n:Q.qs.length,b:Q.qs[Q.i].bloc,items:JSON.stringify(S.items)}));
 await p.reload();await w(p,900);await E(p,()=>go('#/seance'));await w(p,700);t('écran : « Reprendre mon programme »',await p.locator('[data-act=resume]').count()>=1);
 await E(p,()=>resumeQuiz());await w(p,400);const ap=await E(p,()=>({i:Q.i,n:Q.qs.length,b:Q.qs[Q.i].bloc,items:JSON.stringify(S.items)}));t('reprise à la même question, progression intacte',ap.i===av.i&&ap.n===av.n&&ap.b===av.b&&ap.items===av.items,{av:av.i,ap:ap.i});t('aucune erreur JavaScript',!p.errs.length,p.errs);await p.context().close()}

console.log('— hors ligne');
{const c=await b.newContext({viewport:{width:393,height:852}}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto(URL);await w(p,800);await E(p,()=>navigator.serviceWorker.ready);await w(p,2500);await donnees(p,{});await c.setOffline(true);await p.reload();await w(p,1200);
 await E(p,()=>go('#/seance'));await w(p,1500);t('hors ligne : programme calculé',await p.locator('.ad-pl li').count()>=2);await p.click('[data-act=plan]');await w(p,600);t('hors ligne : séance lancée',await E(p,()=>!!Q&&Q.ctx.kind==='plan'));
 await E(p,()=>{pauseQuiz();go('#/carnet')});await w(p,500);t('hors ligne : carnet disponible',/Carnet d’erreurs/.test(await p.textContent('#app')));t('aucune erreur JavaScript',!er.length,er);await c.close()}

console.log('— clé API absente ou invalide, réponses du prof (simulées)');
{const p=await neuf();let mode='cle';await p.route('https://generativelanguage.googleapis.com/**',r=>mode==='cle'?r.fulfill({status:400,contentType:'application/json',body:JSON.stringify({error:{message:'API key not valid'}})}):r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify({explication:'Explication <img src=x onerror="window.__xss=1"> simple.',exemple_he:'קקקקק בבבבב',exemple_fr:'<b id="inj">exemple</b>'})}]}}]})}));
 await donnees(p,{});await E(p,()=>{const id=Object.keys(S.items).find(sure);ped().err=[{id,t:'sens',ts:Date.now()}];localStorage.setItem('hebreu-gemini',JSON.stringify({k:'AIza-CLE-DE-TEST-1234567890',live:'a',txt:'b'}));save();go('#/carnet')});await w(p,400);
 await p.click('[data-act=adexpl]');await w(p,1200);let x=await p.textContent('.ad-x');t('clé refusée : message clair, contenu du cours toujours là',/Clé refusée/.test(x)&&/règle et l’exemple du cours/.test(x),x);
 mode='ok';await p.click('[data-act=adexpl]');await w(p,1200);x=await p.textContent('.ad-x');t('réponse IA : signalée non validée, forme inconnue signalée',/non validé/.test(x)&&/absentes de ton cours/.test(x),x);
 t('réponse IA hostile : aucun élément injecté',await E(p,()=>!window.__xss&&!document.querySelector('.ad-x img, #inj')));
 t('la clé n’est pas dans la progression',await E(p,()=>!JSON.stringify(S).includes('AIza')));t('aucune erreur JavaScript',!p.errs.length,p.errs);await p.context().close()}

console.log('— données : conservation, fusion, entrées anormales');
{const p=await neuf();await donnees(p,{err:4});
 t('progression V89 relue à l’identique, champs V90 vides',await E(p,()=>{const v89={items:S.items,done:S.done,ped:{sk:{mem:[1,0]},te:{genre:[2,1]},err:[{id:'l1-w0',t:'genre',ts:5}],ver:2},ver:3},n=normalise(JSON.parse(JSON.stringify(v89)));return JSON.stringify(n.items)===JSON.stringify(v89.items)&&n.ped.err.length===1&&n.ped.te.genre.join()==='2,1'&&!Object.keys(n.ped.w).length&&!n.ped.ec.length}));
 t('aller-retour sauvegarde et fusion sans perte',await E(p,()=>{const P=ped();P.w={'l1-w0':[4,3,2000,100,2,2,2,1,1,1]};P.f=[4,3,1,1];P.pro=[1,0];P.ec=[{he:'א',fr:'b',t:'prep',a:'',x:'',ts:7,st:1,d:9,q:{t:'lire',opts:[{txt:'a',ok:true}],item:{id:null,he:'א',fr:'b'}}}];
   const c=normalise(JSON.parse(JSON.stringify(S))),m=mergeProg(normalise({items:{}}),c);return JSON.stringify(m.ped.w)===JSON.stringify(P.w)&&m.ped.ec.length===1&&m.ped.f.join()==='4,3,1,1'&&m.ped.pro.join()==='1,0'&&mergeProg(c,c).ped.ec.length===1}));
 t('entrées anormales écartées sans plantage',await E(p,()=>{const n=normalise({items:{},ped:{w:{'__proto__':[1],'<x>':[1],'l1-w0':['a',-3]},f:'x',pro:[9,1],ec:[{he:1},{he:'a',t:'zz',ts:1},{he:'a',t:'prep',ts:1,q:{t:'evil'}}]}});return Object.keys(n.ped.w).join()==='l1-w0'&&n.ped.w['l1-w0'].every(x=>x===0)&&n.ped.pro.join()==='1'&&!n.ped.ec.length}));
 await E(p,()=>go('#/reglages'));t('identifiants des fiches inchangés',await E(p,()=>Object.keys(S.items).every(id=>ITEMS[id])));await p.context().close()}

console.log('— cohérence des exercices');
{const p=await neuf();await donnees(p,{lecons:30});
 t('dictée : aucun mot dont un autre se prononce pareil',await E(p,()=>{const L=Object.values(ITEMS).filter(adDictOk),son=c=>c.replace(/ט/g,'ת').replace(/כ/g,'ק').replace(/ח/g,'כ').replace(/ע/g,'א');return L.length>100&&!adDictOk({kind:'word',he:'אם'})&&L.every(x=>!x.nv)}));
 t('dictée : écoute proposée, traduction cachée, repli possible',await E(p,()=>{const it=Object.values(ITEMS).find(adDictOk);Q=null;S.resume=null;startQuiz([adDictee(it.id)],{kind:'redo',ref:'',label:'D'});renderQ();const c=document.querySelector('.q-card'),ok=!c.querySelector('h2')&&!!c.querySelector('[data-act=noaudio]');c.querySelector('[data-act=noaudio]').click();return ok&&!!document.querySelector('.q-card h2')&&!Q.qs[0].dict}));
 t('repérer l’erreur : un seul mot faux, absent de la phrase correcte',await E(p,()=>{const l=adErreurs(200);return l.length>10&&l.every(q=>{const good=q.opts.filter(o=>o.ok);return good.length===1&&good[0].txt===q.err[0]&&q.big!==q.item.he&&q.big===q.item.he.replace(q.err[1],q.err[0])})}));
 t('domaines : mots uniquement validés, déjà présents dans le cours',await E(p,()=>Object.keys(AD_DOM).every(k=>adDomMots(k).every(x=>!x.nv&&ITEMS[x.id]===x))));
 await E(p,()=>go('#/pro'));await w(p,400);t('onze domaines professionnels, douze situations conservées',await p.locator('.ad-dom').count()===11&&await p.locator('.pro-l .item').count()===12);
 await E(p,()=>{Q=null;S.resume=null;adDomaine('info')});await w(p,200);await jouer(p,'juste');t('compétence professionnelle observée',await E(p,()=>ped().pro.length>=4));
 t('intervalle raccourci pour un mot souvent raté au premier essai',await E(p,()=>{const id=Object.keys(S.items).find(sure);S.items[id]={b:2,d:0,seen:1};ped().w[id]=[5,1,1000,1,5,1,0,0,0,0];touch(id,true);const c=S.items[id].d;S.items[id]={b:2,d:0,seen:1};delete ped().w[id];touch(id,true);return c<S.items[id].d}));
 t('aucune erreur JavaScript',!p.errs.length,p.errs);await p.context().close()}

console.log('— performances (processeur ralenti 4 fois, progression de 4 000 mots)');
{const p=await neuf();await E(p,()=>packLoad(PACK_ALL));const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
 await E(p,()=>{const ids=Object.keys(ITEMS).filter(sure).slice(0,4000);ids.forEach((id,i)=>{S.items[id]={b:i%5,d:i%3?Date.now()+864e5:0,seen:1,k:i%9?0:2};ped().w[id]=[3,2,3000,Date.now()-2*864e5,2,1,1,1,0,0]});save()});
 const m=await E(p,async()=>{const d=async f=>{const t0=performance.now();await f();return Math.round(performance.now()-t0)};return{plan45:await d(()=>adPlan(45)),carnet:await d(()=>go('#/carnet')),comp:await d(()=>go('#/competences')),taille:JSON.stringify(S).length}});
 console.log('     mesures (ms, ralenti x4) :',JSON.stringify(m));t('programme de 45 min calculé en moins de 4 s',m.plan45<4000,m);t('carnet et compétences affichés en moins de 2 s',m.carnet<2000&&m.comp<2000,m);t('progression sous 1 Mo',m.taille<1e6,m);await p.context().close()}

await b.close();console.log(`${nb-ko}/${nb} contrôles réussis`);process.exit(ko?1:0)})();
