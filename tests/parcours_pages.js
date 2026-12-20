/* Parcours de non-régression : 5 tailles d’écran (iPhone, iPad portrait/paysage, ordinateur) × thème clair/sombre × 2 tailles de texte. Vérifie l’absence de débordement horizontal, d’erreur JavaScript et le bon placement de la correction dans un quiz. Usage : node tests/parcours_pages.js [url-de-base] */
const pw=require('playwright');
(async()=>{const br=await pw.chromium.launch();const bad=[];let n=0;
for(const [w,h] of [[393,659],[393,852],[820,1180],[1180,820],[560,800]])for(const sch of ['light','dark'])for(const size of ['m','xl']){
const p=await br.newPage({viewport:{width:w,height:h},colorScheme:sch});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto((process.argv[2]||'http://localhost:8123/')+'#/');await p.waitForTimeout(400);
await p.evaluate(s=>{S.set.size=s;S.resume=null;save();applySettings()},size);
const tag=`${w}x${h} ${sch} ${size}`;
for(const hash of ['#/','#/cours','#/cours/faux','#/cours/l1','#/cours/l1/verbs','#/vocab','#/vocab/t/saluer','#/vocab/pdf','#/reglages','#/niveaux/test','#/inter','#/plus']){
 await p.evaluate(h=>location.hash=h,hash);await p.waitForTimeout(250);n++;
 const r=await p.evaluate(()=>({ov:document.documentElement.scrollWidth>innerWidth+1,bg:getComputedStyle(document.body).backgroundColor}));
 if(r.ov)bad.push(tag+' overflow '+hash)}
// quiz
await p.evaluate(()=>{S.resume=null;let q,i=3;do{q=mkQ(ITEMS[Object.keys(ITEMS)[i++]])}while(!q.opts);startQuiz([q,q],{kind:'x',ref:'x',label:'t'})});await p.waitForTimeout(400);
await p.evaluate(()=>{const q=Q.qs[Q.i];const i=q.opts.findIndex(o=>!o.ok);document.querySelector(`[data-opt="${i}"]`).click()});await p.waitForTimeout(400);
const z=await p.evaluate(()=>{const b=document.querySelector('#nextbtn').getBoundingClientRect();const f=document.querySelector('#fb .feedback').getBoundingClientRect();const wr=document.querySelector('.q-wrap');return{sy:scrollY,bIn:b.top>=0&&b.bottom<=innerHeight,ovl:f.top<b.top&&wr.scrollHeight>wr.clientHeight?'scroll-zone':'ok',dis:document.querySelector('#nextbtn').disabled}});
if(z.sy||!z.bIn||z.dis)bad.push(tag+' quiz '+JSON.stringify(z));
if(errs.length)bad.push(tag+' errs '+errs[0]);
await p.close()}
console.log('pages',n,'problèmes',bad.length);bad.slice(0,20).forEach(x=>console.log(x));await br.close()})()
