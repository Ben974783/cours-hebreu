/* V88 : format réel des réponses Gemini, repli de modèle en écrit, passifs, lecteur PDF. Gemini est SIMULÉ ici (vrai service : gemini_reel.js et gemini_recette.js). */
const {chromium}=require('playwright');const U=process.argv[2]||'http://localhost:8123/index.html';let ko=0;const t=(n,ok,d)=>{if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+n+(ok||d===undefined?'':' · '+JSON.stringify(d).slice(0,300)))};
(async()=>{const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),p=await ctx.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
let mode='objet';const vus=[];const H={'access-control-allow-origin':'*','access-control-allow-headers':'*'};
await p.route('https://generativelanguage.googleapis.com/**',async r=>{const q=r.request();if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});const m=q.url().split('/models/')[1].split(':')[0];vus.push(m);
 if(mode==='503'&&m==='m-un')return r.fulfill({status:503,headers:H,json:{error:{message:'x'}}});if(mode==='cle')return r.fulfill({status:401,headers:H,json:{error:{message:'API key not valid'}}});
 const rep={prof:{he:'שָׁלוֹם',phon:'shalom',fr:'Bonjour'},corrections:{type:'preposition',faux:'et',juste:'le'}};return r.fulfill({headers:H,json:{candidates:[{content:{parts:[{text:JSON.stringify(mode==='texte'?{prof:'שָׁלוֹם',corrections:{}}:rep)}]}}]}})});
await p.goto(U);await p.waitForTimeout(800);await p.evaluate(()=>packAll());
await p.evaluate(()=>sessionStorage.setItem('hebreu-gemini',JSON.stringify({k:'fausse-cle-de-test',txt:'m-un',txts:['m-deux'],live:'x'})));
const call=()=>p.evaluate(async()=>{try{return await pfJson('s','t')}catch(e){return{err:e.message}}});
let a=await call();t('« prof » reçu en objet : remis en liste',Array.isArray(a.prof)&&a.prof[0].he==='שָׁלוֹם'&&Array.isArray(a.corrections)&&a.corrections.length===1,a);
mode='texte';a=await call();t('« prof » reçu en texte, correction vide : acceptés',Array.isArray(a.prof)&&a.prof[0].he==='שָׁלוֹם'&&a.corrections.length===0,a);
mode='503';vus.length=0;a=await call();t('modèle saturé : on passe au suivant',!a.err&&vus.join()==='m-un,m-deux',[a,vus]);
mode='cle';vus.length=0;a=await call();t('clé refusée : message clair, pas d’autre essai',/Clé refusée/.test(a.err||'')&&vus.length===1,[a,vus]);
const v=await p.evaluate(()=>{const f=CJ_PV.map(x=>[x.p.length,x.a.length,x.f.length].join());let bad=0,n=0;for(let i=0;i<20;i++)for(const q of cjQsPass(12)){n++;if(q.opts.filter(o=>o.ok).length!==1||new Set(q.opts.map(o=>o.txt)).size!==q.opts.length)bad++}return{b:Object.keys(CJ_BIN).length,f,bad,n}});
t('sept binyanim, tableaux passifs complets, exercices sans ambiguïté',v.b===7&&v.f.every(x=>x==='4,9,8')&&!v.bad&&v.n>100,v);
const pdf=await p.evaluate(async()=>{const l=await loadPdfjs(),d=await l.getDocument({url:PDFS[1],disableRange:true,disableStream:true}).promise,pg=await d.getPage(1),vp=pg.getViewport({scale:.5}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvas:c,viewport:vp}).promise;const x=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let ink=0;for(let i=0;i<x.length;i+=4)if(x[i]<128&&x[i+3]>0)ink++;return{v:l.version,n:d.numPages,ink}});
t('PDF.js 6 : un document s’ouvre et s’affiche',/^6\./.test(pdf.v)&&pdf.n>0&&pdf.ink>100,pdf);
/* navigateur plus ancien simulé : fonctions récentes retirées dans la page et dans le worker */
{const RM='delete Promise.withResolvers;delete Promise.try;delete URL.parse;delete Map.prototype.getOrInsertComputed;delete WeakMap.prototype.getOrInsertComputed;delete Uint8Array.prototype.toHex;delete Uint8Array.prototype.toBase64;delete Uint8Array.fromBase64;delete Math.sumPrecise;delete Set.prototype.union;delete Set.prototype.intersection;delete Set.prototype.difference;delete AbortSignal.any;\n';
const c2=await b.newContext({serviceWorkers:'block'});await c2.addInitScript(RM);await c2.route('**/lib/pdf.compat.mjs',async r=>{const o=await r.fetch();r.fulfill({response:o,body:RM+await o.text()})});
const p2=await c2.newPage();await p2.goto(U);await p2.waitForTimeout(600);
const n=await p2.evaluate(async()=>{try{const l=await loadPdfjs();let ok=0;for(const k of [1,101,201,301]){const d=await l.getDocument({url:PDFS[k]}).promise,pg=await d.getPage(1),vp=pg.getViewport({scale:.4}),cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;await pg.render({canvas:cv,viewport:vp}).promise;ok++}return ok}catch(e){return e.message}});
t('PDF sur un navigateur sans les fonctions récentes (simulé)',n===4,n);await c2.close()}
/* index du dictionnaire : aucune entrée de la V87 ne doit disparaître (repères : tests/ref_dico.json).
   Une entrée corrigée en V89 doit être présente sous sa forme corrigée, listée une à une dans tests/ref_corrections.json */
const dico=await p.evaluate(async()=>{const D=dicoBuild(),out=[];for(const e of D.nouns.concat(D.verbs)){const b=new TextEncoder().encode((e.he+'|'+e.fr).normalize('NFC')),h=await crypto.subtle.digest('SHA-1',b);out.push([...new Uint8Array(h)].slice(0,5).map(x=>x.toString(16).padStart(2,'0')).join(''))}return{noms:D.nouns.length,verbes:D.verbs.length,cles:out}});
const ref=require('./ref_dico.json'),a2=new Set(dico.cles),corr=require('./ref_corrections.json'),perdu=ref.cles.filter(k=>!a2.has(k)&&!(corr[k]&&a2.has(corr[k].k))).length,fusions=Object.keys(corr).length-new Set(Object.values(corr).map(x=>x.k).filter(k=>!ref.cles.includes(k))).size;
t('dictionnaire : aucune entrée perdue ('+ref.noms+' noms, '+ref.verbes+' verbes en V87)',!perdu&&dico.noms>=ref.noms-fusions&&dico.verbes>=ref.verbes,[perdu,dico.noms,dico.verbes]);
t('chaque script du démarrage est préchargé',await p.evaluate(()=>[...document.querySelectorAll('body script[src]')].every(s=>document.querySelector('link[rel=preload][href="'+s.getAttribute('src')+'"]'))));
t('aucune erreur JavaScript',!err.length,err);await b.close();console.log(ko?ko+' ÉCHEC(S)':'V88 : TOUT EST BON');process.exit(ko?1:0)})();
