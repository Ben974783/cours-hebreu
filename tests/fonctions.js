/* Tests fonctionnels des nouveautés et de la compatibilité des sauvegardes. Usage : node tests/fonctions.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
let ko=0;const t=(nom,ok,det)=>{if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+nom+(det?' · '+det:''))};
(async()=>{const b=await chromium.launch();
for(const vp of [{width:393,height:852,n:'iPhone'},{width:820,height:1180,n:'iPad'}]){
const ctx=await b.newContext({viewport:{width:vp.width,height:vp.height},hasTouch:vp.width<500});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
/* 1. une progression enregistrée par la version en production est relue telle quelle */
await p.goto(URL);await p.waitForTimeout(500);await p.evaluate(()=>packAll());
const old={items:{'l1-w0':{b:2,d:Date.now()-1000,seen:1},'l1-w1':{b:4,d:Date.now()+9e8,seen:1}},done:{l1:1},streak:5,last:'2026-12-19',days:{'2026-12-19':3},set:{size:'m'},hist:[],fav:['l1-w0']};
await p.evaluate(o=>{localStorage.setItem('hebreu-quotidien-v1',JSON.stringify(o))},old);await p.reload();await p.waitForTimeout(600);await p.evaluate(()=>packAll());
const kept=await p.evaluate(()=>({b:S.items['l1-w1'].b,done:S.done.l1,streak:S.streak,fav:S.fav.length}));
t(vp.n+' · sauvegarde existante relue sans perte',kept.b===4&&kept.done===1&&kept.streak===5&&kept.fav===1,JSON.stringify(kept));
/* 2. réponse fausse : explication de l’erreur */
await p.evaluate(()=>{const it=ITEMS['l1-w0'];let q;for(let i=0;i<40;i++){q=mkQ(it);if(q.t==='he2fr'||q.t==='fr2he')break}startQuiz([q,mkQ(ITEMS['l1-w1'])],{kind:'x',ref:'x',label:'Test'})});await p.waitForTimeout(300);
await p.evaluate(()=>{const q=Q.qs[Q.i];const i=q.opts.findIndex(o=>!o.ok);document.querySelector(`[data-opt="${i}"]`).click()});await p.waitForTimeout(300);
t(vp.n+' · une erreur de QCM est expliquée (« Tu as choisi… »)',await p.evaluate(()=>!!document.querySelector('.fb-why')&&/Tu as choisi/.test(document.querySelector('.fb-why').textContent)));
/* 3. fin de séance : la page défile (pas de verrou du quiz) */
await p.evaluate(()=>{while(Q){const q=Q.qs[Q.i];if(!Q.locked){const i=q.opts?q.opts.findIndex(o=>o.ok):-1;if(i>=0)document.querySelector(`[data-opt="${i}"]`).click();else answer(true,q,{})}const nb=document.querySelector('#nextbtn');if(nb)nb.click();else break}});await p.waitForTimeout(400);
const sc=await p.evaluate(()=>({w:document.querySelector('#app').dataset.w,ov:getComputedStyle(document.documentElement).overflowY,h:location.hash}));
t(vp.n+' · bilan : défilement libre',sc.w!=='quiz'&&sc.ov!=='hidden'&&sc.h==='#/bilan',JSON.stringify(sc));
t(vp.n+' · bilan : bouton « Refaire ces mots maintenant »',await p.evaluate(()=>!!document.querySelector('[data-act="redoerrs"]')));
await p.click('[data-act="redoerrs"]');await p.waitForTimeout(300);
t(vp.n+' · refaire les erreurs lance une séance',await p.evaluate(()=>!!Q&&Q.ctx.kind==='redo'));
await p.evaluate(()=>{Q=null;S.resume=null;save()});
/* 4. saisie : orthographe pleine acceptée, mot différent refusé */
const ty=await p.evaluate(()=>{const it={id:null,he:'מְאֻחָר',fr:'tard',tr:''};startQuiz([mkType(it),mkType(it)],{kind:'x',ref:'y',label:'T'});
  document.querySelector('#tin').value='מאוחר';typeCheck();const a=Q.fb&&Q.fb.ok&&Q.fb.plene;document.querySelector('#nextbtn').click();
  document.querySelector('#tin').value='מאחרים';typeCheck();const r=Q.fb&&!Q.fb.ok;Q=null;S.resume=null;save();return{a,r}});
t(vp.n+' · saisie « מאוחר » acceptée pour « מְאֻחָר »',ty.a===true);t(vp.n+' · saisie fausse refusée',ty.r===true);
/* 5. mots difficiles */
await p.evaluate(()=>{['l1-w2','l1-w3','l1-w4'].forEach(id=>{S.items[id]={b:0,d:Date.now()+9e8,seen:1,k:3}});save();go('#/')});await p.waitForTimeout(400);
t(vp.n+' · lien « Mes mots difficiles » sur Aujourd’hui',await p.evaluate(()=>!!document.querySelector('[data-act="hard"]')));
await p.click('[data-act="hard"]');await p.waitForTimeout(300);t(vp.n+' · séance « mots difficiles » lancée',await p.evaluate(()=>!!Q&&Q.ctx.kind==='hard'));
await p.evaluate(()=>{Q=null;S.resume=null;save()});
/* 6. une erreur incrémente le compteur sans toucher aux autres champs */
const k=await p.evaluate(()=>{S.items['l1-w5']={b:2,d:0,seen:1};touch('l1-w5',false);return S.items['l1-w5']});t(vp.n+' · erreur comptée (k) et mot remis en boîte 0',k.k===1&&k.b===0);
/* 7. restauration : l’état précédent est conservé et peut être rétabli */
const before=await p.evaluate(()=>JSON.stringify(S.items));
await p.evaluate(async()=>{const f=new File([JSON.stringify({app:'hebreu-quotidien',version:2,data:{items:{'l2-w0':{b:1,d:0,seen:1}},done:{},streak:0}})],'s.json');window.ask=async()=>'rep';await doImport(f)});await p.waitForTimeout(300);
const mid=await p.evaluate(()=>Object.keys(S.items).length);await p.evaluate(()=>undoImport());await p.waitForTimeout(200);
const after=await p.evaluate(()=>JSON.stringify(S.items));t(vp.n+' · restauration annulable sans perte',mid===1&&after===before);
t(vp.n+' · aucune erreur JavaScript',errs.length===0,errs.join(' | '));await ctx.close()}
await b.close();console.log(ko?ko+' échec(s)':'tous les tests passent');process.exit(ko?1:0)})()
