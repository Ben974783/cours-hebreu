/* Exercice sur tablette (Chromium aux dimensions d'un iPad, pas un iPad réel) : en-tête sous la zone estompée par iPadOS,
   colonne élargie en paysage, réponses et bouton visibles. Usage : node tests/tablette.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{let ko=0,n=0;const t=(m,ok,d)=>{n++;if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+m+(ok?'':' → '+JSON.stringify(d)))};const b=await chromium.launch();
for(const[w,h]of[[1148,766],[1148,420],[798,1116]]){const c=await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block',hasTouch:true}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
  await p.goto(URL);await p.waitForTimeout(400);await p.evaluate(async()=>{await packAll();startQuiz(buildSession(lessonById('l17').itemIds,12),{kind:'test'})});await p.waitForTimeout(500);
  const r=await p.evaluate(()=>{const g=s=>document.querySelector(s).getBoundingClientRect(),q=document.querySelector('.q-wrap');return{haut:g('#app>.top').top,larg:g('#app').width,debut:g('.q-wrap>:first-child').top-g('.q-wrap').top,bas:g('#nx').bottom,h:innerHeight,x:document.documentElement.scrollWidth-innerWidth}});
  const q=w+'×'+h+' : ';if(h>=600)t(q+'en-tête à au moins 20 px du haut',r.haut>=20,r);if(w>h)t(q+'colonne élargie en paysage',r.larg>=700,r);
  t(q+'le début de la question reste atteignable',r.debut>=0,r);t(q+'bouton dans l’écran, sans défilement horizontal',r.bas<=r.h+1&&r.x<=0,r);t(q+'aucune erreur',!err.length,err);await c.close()}
await b.close();console.log(n-ko+'/'+n+' contrôles réussis');process.exit(ko?1:0)})();
