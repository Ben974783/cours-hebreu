/* V103 : barre de progression sur une seule ligne, cartes d'ateliers sans grand vide. */
const {chromium}=require('playwright'),URL='http://localhost:8123/index.html';
let ko=0,n=0;const t=(nom,ok,d)=>{n++;if(!ok){ko++;console.log('ÉCHEC '+nom,d??'')}};
(async()=>{const b=await chromium.launch();
for(const[w,h]of[[320,568],[390,844],[820,1180]]){const c=await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block'}),p=await c.newPage();
  await p.goto(URL);await p.waitForTimeout(1200);
  await p.evaluate(()=>{location.hash='#/prof?l=l1&s='+pfScenes(lessonById('l1'))[0]});await p.waitForTimeout(900);
  const bar=await p.evaluate(()=>{const l=[...document.querySelectorAll('.pf-bar i')];return{n:l.length,lignes:new Set(l.map(i=>Math.round(i.getBoundingClientRect().top))).size,min:Math.min(...l.map(i=>i.getBoundingClientRect().width))}});
  t(w+' px : 20 repères sur une seule ligne',bar.n===20&&bar.lignes===1&&bar.min>=6,bar);
  await p.evaluate(()=>{location.hash='#/ateliers'});await p.waitForTimeout(900);
  const vides=await p.evaluate(()=>[...document.querySelectorAll('.ateliers .item.atl')].map(a=>Math.round(a.getBoundingClientRect().height-a.querySelector('.grow').getBoundingClientRect().height)));
  t(w+' px : pas de vide dans les cartes d’ateliers',vides.length>0&&vides.every(v=>v<=40),vides);await c.close()}
await b.close();console.log(`${n-ko}/${n} contrôles réussis`);process.exit(ko?1:0)})();
