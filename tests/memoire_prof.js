/* Conversations avec le prof : mémoire des sujets et des questions, variété, longueur. Réponses de Gemini simulées. */
const{chromium}=require('playwright');let n=0,ko=0;const t=(nom,ok,d)=>{n++;if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+nom+(ok||d===undefined?'':' '+JSON.stringify(d).slice(0,600)))};
(async()=>{const b=await chromium.launch(),c=await b.newContext({serviceWorkers:'block'}),p=await c.newPage(),err=[],vus=[];p.on('pageerror',e=>err.push(e.message));let i=0;
await c.route('https://generativelanguage.googleapis.com/**',r=>{vus.push(r.request().postData()||'');i++;r.fulfill({contentType:'application/json',body:JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify({prof:[{he:'מָה אָכַלְתָּ אֶתְמוֹל '+'אבגדהוזחטיכלמ'[i%13]+'?',phon:'ma akhalta etmol',fr:'Qu’as-tu mangé hier ?'}],corrections:[],nouvelle_question:true,theme:'Le repas <b>d’hier</b>'})}]}}]})})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>typeof packAll==='function');await p.evaluate(()=>packAll());
await p.evaluate(()=>{pfCfgSet({k:'cle-fictive-de-test-0123456789abcdef',txt:'m1',tts:'',live:''},false);go('#/ecrire?l=l19&s=cafe')});
await p.waitForSelector('#pw-in');await p.waitForFunction(()=>pfStore().mem.qs.length===1);
const m=await p.evaluate(()=>pfStore().mem);t('sujet et question mémorisés, sans balise',m.th.length===1&&m.th[0].t==='Le repas d’hier'&&/אָכַלְתָּ/.test(m.qs[0]),m);
await p.fill('#pw-in','אכלתי לחם');await p.click('#pw-go');await p.waitForFunction(()=>pfStore().mem.qs.length===2);
const s=vus[vus.length-1];t('le prof reçoit les sujets abordés et les questions déjà posées',/Sujets que nous avons déjà abordés : Le repas d’hier/.test(s)&&/Questions que tu m’as déjà posées/.test(s)&&/אָכַלְתָּ/.test(s));
t('la consigne demande d’inventer, sans ordre fixe',/pas un questionnaire/.test(s)&&!/une question par étape/.test(s));
t('la séance compte 20 questions',/La séance compte 20 questions/.test(s)&&await p.getAttribute('.pf-bar','aria-label')==='Question 2 sur 20');
/* quatre séances de la même leçon : les mots mis en avant changent */
const f=await p.evaluate(()=>{const L=parFind('l26'),o=[];for(let k=0;k<3;k++){pfStore().cur=null;pfStore().gard={};pfOuvre('l26',pfScenes(L)[0]);o.push(pfStore().cur.f)}
  return{o,total:(L.itemIds||[]).filter(i=>ITEMS[i]&&ITEMS[i].kind!=='phrase'&&!/racine| · (masc|fém)/.test(ITEMS[i].fr)).length}});
t('les mots mis en avant tournent d’une séance à l’autre',new Set(f.o.flat()).size===Math.min(f.total,f.o.flat().length),[f.total,new Set(f.o.flat()).size]);
const lib=await p.evaluate(()=>pfPrompt({l:'libre',s:'d-tout',q:0,lines:[]},true));
t('discussion libre : vocabulaire étudié, mémoire, pas de fin',/mots que j’ai déjà étudiés/.test(lib)&&/Sujets que nous avons déjà abordés/.test(lib)&&/pas de fin prévue/.test(lib)&&!/La séance compte/.test(lib));
await p.evaluate(()=>{pfOuvre('libre','d-tout');pfStore().cur.q=19;go('#/ecrire?l=libre&s=d-tout')});await p.waitForSelector('#pw-in');await p.waitForTimeout(600);
for(let k=0;k<3;k++){await p.fill('#pw-in','כן '+k);await p.click('#pw-go');await p.waitForTimeout(500)}
t('discussion libre : ne se termine pas d’elle-même',await p.evaluate(()=>!PW.fini&&!document.querySelector('#pw-go').disabled));
const sv=await p.evaluate(()=>{save();const x=JSON.parse(localStorage.getItem('hebreu-quotidien-v1')).prof.mem,a=pfMerge({mem:{th:[{t:'A',d:1,n:1}],qs:['א?']}},{mem:{th:[{t:'B',d:2,n:1}],qs:['ב?']}}).mem;return{x:x.th.length,a:a.th.map(y=>y.t),q:a.qs.length,vide:pfNorm(null).mem,abime:pfNorm({mem:{th:'x',qs:[1,null],w:[]}}).mem}});
t('mémoire enregistrée, fusionnée avec une sauvegarde, et robuste',sv.x>0&&sv.a.join()==='A,B'&&sv.q===2&&!sv.vide.th.length&&!sv.abime.qs.length,sv);
await p.evaluate(()=>go('#/libre'));await p.waitForTimeout(400);t('liste « Sujets déjà abordés » affichée',/Sujets déjà abordés/.test(await p.textContent('#app')));
t('aucune erreur JS',!err.length,err);await b.close();console.log(n-ko+'/'+n+' contrôles réussis');process.exit(ko?1:0)})();
