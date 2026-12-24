/* Performances en laboratoire, reproductibles : téléphone simulé (393 px, processeur ralenti 4×, 4G simulée 10 Mbit/s, 40 ms), Chromium.
   Ce ne sont pas des mesures de terrain ni d'un iPhone réel.
   Usage : node tests/performance.js            compare aux seuils de tests/ref_perf.json
           node tests/performance.js --ref      mesure et réécrit les références (après un changement voulu)
   Bloquant : poids et nombre de fichiers (stables). Les temps dépendent de la machine : seuil large (2,5 fois la référence, au moins +300 ms). */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),os=require('os');
const REF=path.join(__dirname,'ref_perf.json'),URL=process.argv.find(a=>a.startsWith('http'))||'http://localhost:8123/index.html';
const med=l=>l.slice().sort((a,b)=>a-b)[l.length>>1];
(async()=>{const b=await chromium.launch(),runs=[];
for(let i=0;i<3;i++){const c=await b.newContext({viewport:{width:393,height:852},serviceWorkers:'block'}),p=await c.newPage(),cdp=await c.newCDPSession(p);
  await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:40,downloadThroughput:1.25e6,uploadThroughput:6e5});
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  let octets=0,fich=0;cdp.on('Network.loadingFinished',e=>{octets+=e.encodedDataLength;fich++});
  await p.goto(URL);await p.waitForFunction(()=>typeof ITEMS==='object'&&document.querySelector('main,#app,#view')?.textContent.length>100,null,{timeout:30000});
  const m={affichage_ms:Math.round(await p.evaluate(()=>performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0)),utilisable_ms:Math.round(await p.evaluate(()=>performance.now()))};
  await p.waitForTimeout(800);m.accueil_ko=Math.round(octets/1024);m.accueil_fichiers=fich;
  Object.assign(m,await p.evaluate(async()=>{const T=async f=>{const t=performance.now();await f();await new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));return Math.round(performance.now()-t)};
    const o={tout_le_contenu_ms:await T(()=>packAll())};
    for(const[n,h]of[['ouvrir_lecon_ms','#/cours/l4'],['ouvrir_dictionnaire_ms','#/dico'],['ouvrir_vocabulaire_ms','#/vocab'],['ouvrir_ateliers_ms','#/ateliers']])o[n]=await T(()=>{location.hash=h;return new Promise(r=>setTimeout(r))});
    o.index_dictionnaire_ms=await T(()=>{DICO=null;dicoBuild()});o.programme_du_jour_ms=await T(()=>{adPlan(15)});return o}));
  await cdp.send('HeapProfiler.enable');await cdp.send('HeapProfiler.collectGarbage');await cdp.send('Performance.enable');const h=(await cdp.send('Performance.getMetrics')).metrics.find(x=>x.name==='JSHeapUsedSize');m.memoire_js_mo=Math.round(h.value/1048576);
  m.total_ko=Math.round(octets/1024);runs.push(m);await c.close()}
await b.close();
const R=Object.fromEntries(Object.keys(runs[0]).map(k=>[k,med(runs.map(r=>r[k]))]));
if(process.argv.includes('--ref'))fs.writeFileSync(REF,JSON.stringify({conditions:'393 px, processeur 4x, 10 Mbit/s, 40 ms, médiane de 3',machine:os.cpus()[0].model+' x'+os.cpus().length,date:new Date().toISOString().slice(0,10),mesures:R},null,1)+'\n');
const ref=JSON.parse(fs.readFileSync(REF,'utf8')).mesures;let ko=0;
console.log('mesure | référence | seuil | résultat');
for(const[k,v]of Object.entries(R)){const s=/_ko$/.test(k)?Math.round(ref[k]*1.05)+5:/_fichiers$/.test(k)?ref[k]+2:/_mo$/.test(k)?Math.round(ref[k]*1.3):Math.max(Math.round(ref[k]*2.5),ref[k]+300);
  const ok=v<=s;if(!ok)ko++;console.log(`${ok?'ok   ':'ÉCHEC '}${k} : ${v} (référence ${ref[k]}, seuil ${s})`)}
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'## Performances (laboratoire)\n\n| mesure | valeur | référence |\n|---|---|---|\n'+Object.entries(R).map(([k,v])=>`| ${k} | ${v} | ${ref[k]} |`).join('\n')+'\n\n');
process.exit(ko?1:0)})();
