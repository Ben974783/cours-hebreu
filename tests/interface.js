/* Interface v78 : navigation à 4 onglets + réglages, écran Réviser alimenté par les vraies données, police de l’hébreu.
   Usage : node tests/interface.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
let ko=0;const t=(nom,ok,det)=>{if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+nom+(det?' · '+det:''))};
(async()=>{const b=await chromium.launch();
for(const vp of [{w:393,h:852,n:'iPhone'},{w:820,h:1180,n:'iPad'},{w:1280,h:800,n:'Ordinateur'}]){
 const p=await b.newPage({viewport:{width:vp.w,height:vp.h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(URL);await p.waitForTimeout(500);await p.evaluate(()=>packAll());
 await p.evaluate(()=>{LESSONS[0].itemIds.forEach((id,i)=>S.items[id]={b:i%5,d:i%2?Date.now()-1000:Date.now()+9e8,seen:1,k:i%4===0?2:0});S.done.l1=1;save();go('#/')});await p.waitForTimeout(300);
 const tabs=await p.evaluate(()=>[...document.querySelectorAll('#nav a')].filter(a=>getComputedStyle(a).display!=='none').map(a=>a.textContent.trim()));
 const exp=['Accueil','Apprendre','Réviser','Mots','Réglages']; /* cinq menus sur tous les appareils depuis la 1.14 */
 t(vp.n+' · onglets visibles',JSON.stringify(tabs)===JSON.stringify(exp),tabs.join(', '));
 if(vp.w<900)t(vp.n+' · réglages accessibles depuis la barre de titre',await p.evaluate(()=>!!document.querySelector('.appbar .ab-set[href="#/reglages"]')));
 await p.evaluate(()=>go('#/reviser'));await p.waitForTimeout(300);
 const r=await p.evaluate(()=>{const dd=[...document.querySelectorAll('.tiles dd')].map(x=>+x.textContent);return{dd,due:due().length,m:mastered(),cur:document.querySelector('#nav a[aria-current]').textContent.trim()}});
 t(vp.n+' · Réviser : chiffres = données réelles',r.dd[0]===r.m&&r.dd[1]===r.due&&r.dd[2]===1,JSON.stringify(r));
 t(vp.n+' · Réviser : onglet actif',r.cur==='Réviser');
 await p.click('[data-act="revcards"]');await p.waitForTimeout(300);
 t(vp.n+' · révision en cartes lancée',await p.evaluate(()=>!!document.querySelector('#flip')));
 await p.click('#flip');await p.click('#yes');await p.waitForTimeout(200);
 t(vp.n+' · carte « Je connais » enregistrée',await p.evaluate(()=>/Carte 2/.test(document.querySelector('#qcount').textContent)));
 await p.evaluate(()=>go('#/cours/faux'));await p.waitForTimeout(300);
 t(vp.n+' · parcours : carte d’avancement',await p.evaluate(()=>/1 \/ 41 leçons terminées/.test(document.querySelector('.lv-head').textContent)));
 await p.evaluate(()=>{S.set.hefont='serif';save();applySettings()});const f=await p.evaluate(()=>getComputedStyle(document.querySelector('.he')||document.body).fontFamily);
 t(vp.n+' · police classique (Frank Ruhl) disponible',/Frank Ruhl/.test(f),f);
 await p.evaluate(()=>{S.set.hefont='sans';save();applySettings()});
 t(vp.n+' · aucune erreur JavaScript',errs.length===0,errs.join(' | '));await p.close()}
await b.close();console.log(ko?ko+' échec(s)':'tous les tests passent');process.exit(ko?1:0)})()
