/* Nouveautés de la V85 : contenus à la demande, sauvegarde et séances en pause, imports hostiles, pédagogie, phonétique, dictionnaire,
   prof par écrit et reconnexion (faux serveur Gemini), intégrité des corrections linguistiques. Usage : node tests/v85.js [url] */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const URL=process.argv[2]||'http://localhost:8123/index.html';
let ko=0;const t=(n,ok,d)=>{if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+n+(!ok&&d!==undefined?' · '+JSON.stringify(d).slice(0,400):''))};
const csv=f=>{const s=fs.readFileSync(path.join(__dirname,'../docs',f),'utf8').replace(/^\ufeff/,'');const out=[];let r=[''],q=false;const sep=s.split('\n')[0].includes(';')?';':',';for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='"'){if(s[i+1]==='"'){r[r.length-1]+='"';i++}else q=false}else r[r.length-1]+=c}else if(c==='"')q=true;else if(c===sep)r.push('');else if(c==='\n'){out.push(r);r=['']}else if(c!=='\r')r[r.length-1]+=c}if(r.length>1)out.push(r);const h=out.shift();return out.map(x=>Object.fromEntries(h.map((k,i)=>[k,x[i]])))};
(async()=>{const b=await chromium.launch({args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required']});
const neuf=async(o={})=>{const c=await b.newContext(Object.assign({viewport:{width:393,height:852},serviceWorkers:'block'},o));const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));return p};
const attend=(p,ms=300)=>p.waitForTimeout(ms);
{/* ---- chargement à la demande ---- */
 const p=await neuf();const req=[];p.on('request',r=>req.push(r.url()));await p.goto(URL);await attend(p,700);
 t('démarrage : aucun paquet de niveau ni de fiche chargé',!req.some(u=>/inter_data|plus_data|avance_data|fiches\d|fiches_pro/.test(u)),req.filter(u=>/_data|fiches/.test(u)));
 t('en-têtes : 120 leçons connues sans leur contenu',await p.evaluate(()=>interAll().length===120&&interAll().every(l=>l.stub&&l.title)));
 for(const [r,k] of [['#/inter','inter'],['#/plus/ip7','plus'],['#/avance/ia3','avance']]){await p.evaluate(r=>go(r),r);await attend(p,700);t('ouvrir '+r+' charge « '+k+' » seulement à ce moment',await p.evaluate(k=>PACK_OK.has(k)&&!!document.querySelector('#app h1')&&packArr(k).every(l=>!l.stub),k))}
 t('fiches toujours pas chargées',await p.evaluate(()=>!PACK_OK.has('fiches')));
 await p.evaluate(()=>go('#/vocab'));await attend(p,900);t('Mots : tous les contenus présents (16 162 entrées)',await p.evaluate(()=>allIds().length)===16162);
 t('aucune erreur JavaScript',!p.errs.length,p.errs);await p.context().close()}
{/* mots et séance en pause d'un niveau : retrouvés au démarrage */
 const p=await neuf();await p.goto(URL);await attend(p);await p.evaluate(()=>packAll());
 await p.evaluate(()=>{['ip3-w0','ia2-w1','animaux-0-1'].forEach(i=>S.items[i]={b:1,d:0,seen:1});startQuiz(interQs(interById('i5')),{kind:'int',ref:'i5',label:'Leçon 5'})});await attend(p);
 const a=await p.evaluate(()=>({n:due().length,i:S.resume.i,q:S.resume.qs.length}));await p.goto(URL+'#/');await p.reload();await attend(p,900);
 t('mots à revoir de tous les niveaux comptés dès l’accueil',await p.evaluate(()=>due().length)===a.n);
 await p.click('[data-act=resumeq]');await attend(p);t('séance Intermédiaire en pause reprise après rechargement',await p.evaluate(()=>!!Q&&Q.ctx.ref==='i5'&&Q.qs.length)===a.q);
 await p.evaluate(()=>go('#/cours'));await attend(p,150);t('message de mise en pause à jour',/accueil/.test(await p.textContent('#toast'))&&!/Aujourd/.test(await p.textContent('#toast')),await p.textContent('#toast'));
 await p.context().close()}
{/* fichier manquant : message, progression intacte */
 const p=await neuf();await p.route('**/plus_data4.js*',r=>r.abort());await p.goto(URL);await attend(p);await p.evaluate(()=>{S.items['l1-w0']={b:2,d:0,seen:1};save();go('#/plus')});await attend(p,900);
 t('contenu introuvable : message clair et bouton « Réessayer »',await p.isVisible('[data-act=reload]')&&await p.evaluate(()=>S.items['l1-w0'].b===2));
 await p.evaluate(()=>go('#/'));await attend(p,200);t('le reste de l’application marche toujours',await p.isVisible('.hero-blue'));await p.context().close()}
{/* ---- sauvegarde, restauration, séances en pause ---- */
 const p=await neuf();await p.goto(URL);await attend(p);
 const jeu=async(f,rep,pre)=>p.evaluate(async([f,rep,pre])=>{S=fresh();S.items['l1-w0']={b:1,d:0,seen:1};S.resume=null;if(pre){const q=[mkQ(ITEMS['l1-w0']),mkQ(ITEMS['l1-w1'])];S.resume={sid:'ICI',ctx:{kind:'lesson',ref:'l1',label:'Séance d’ici'},qs:q.map(ser),i:0,mainN:2,ok:0,ko:0,first:0,redo:[],errs:[],fb:null}}save();
   const d=JSON.parse(JSON.stringify(S));d.items={'l1-w0':{b:3,d:0,seen:1}};if(f){const q=[mkQ(ITEMS['l1-w2']),mkQ(ITEMS['l1-w3'])];d.resume={sid:'BK',ctx:{kind:'lesson',ref:'l1',label:'Séance de la sauvegarde'},qs:q.map(ser),i:1,mainN:2,ok:1,ko:0,first:1,redo:[],errs:[],fb:null}}else d.resume=null;
   const vus=[];const r=rep.slice();window.ask=async o=>{vus.push(o.title);return r.shift()};await doImport(new File([JSON.stringify({app:'hebreu-quotidien',version:2,data:d})],'s.json'));return{sid:S.resume&&S.resume.sid,b:S.items['l1-w0'].b,vus}},[f,rep,pre]);
 let r=await jeu(true,['merge'],false);t('fusion : la séance en pause de la sauvegarde est gardée',r.sid==='BK'&&r.b===3,r);
 r=await jeu(false,['merge'],true);t('fusion : la séance en pause de l’appareil est gardée',r.sid==='ICI'&&r.vus.join('|')==='Migrer une ancienne sauvegarde ?|Créer la nouvelle sauvegarde ?',r);
 r=await jeu(true,['merge','bk'],true);t('deux séances en pause : l’application demande laquelle garder',r.sid==='BK'&&r.vus[1]==='Deux séances en pause',r);
 r=await jeu(true,['rep','ici'],true);t('remplacement : on peut garder celle de l’appareil',r.sid==='ICI'&&r.b===3,r);
 r=await jeu(false,['rep','no'],true);t('remplacement annulé : rien ne change',r.sid==='ICI'&&r.b===1,r);
 r=await p.evaluate(()=>{const q=[mkQ(ITEMS['l1-w0']),mkQ(ITEMS['l1-w1'])];S.resume={sid:'Z',ctx:{kind:'lesson',ref:'l1',label:'x'},qs:q.map(ser),i:1,mainN:2,ok:1,ko:0,first:1,redo:[],errs:[],fb:null};const d=normalise(JSON.parse(JSON.stringify(S)));return!!d.resume&&d.resume.i===1});t('une séance en pause valide n’est jamais écartée',r);
 /* imports hostiles */
 r=await p.evaluate(async()=>{S.resume=null;const av=JSON.stringify(S);window.ask=async()=>'rep';const imp=async x=>doImport(new File([x],'s.json'));
  await imp('{"items":{"l1-w0":{"b":9,"d":0}}}');const a=JSON.stringify(S)===av;await imp('pas du json');await imp('[]');await imp('{"items":[]}');const b=JSON.stringify(S)===av;
  await imp('{"app":"hebreu-quotidien","data":{"items":{"l1-w0":{"b":1,"d":0},"<img src=x onerror=1>":{"b":1,"d":0},"__proto__":{"b":1,"d":0,"pollue":1}},"set":{"__proto__":{"pollue":1},"size":"l"},"hist":[{"day":"2026-12-01","label":"x","pct":"<img src=x onerror=window.PWN=1>"}],"days":{"2026-12-01":"<b>"},"resume":{"sid":"1","ctx":{"kind":"atelier","ref":"\\"><img src=x onerror=window.PWN=1>","label":"x"},"qs":[{"t":"lire"}],"i":0,"mainN":1}}}');
  go('#/reviser');go('#/');await new Promise(r=>setTimeout(r,300));return{a,b,ids:Object.keys(S.items),pollue:({}).pollue,set:S.set.pollue,hist:S.hist.length,days:Object.keys(S.days).length,resume:S.resume,pwn:window.PWN,size:S.set.size}});
 t('import invalide refusé, progression intacte',r.a&&r.b);t('import hostile : clés dangereuses, balises et types faux écartés',r.ids.join()==='l1-w0'&&!r.pollue&&!r.set&&!r.hist&&!r.days&&r.resume===null&&!r.pwn&&r.size==='l',r);
 t('fichier trop gros refusé',await p.evaluate(async()=>{const av=JSON.stringify(S);await doImport(new File(['x'.repeat(9e6)],'g.json'));return JSON.stringify(S)===av}));
 t('export puis import : favoris, compétences et erreurs conservés',await p.evaluate(()=>{S.favd=['n:x|y'];S.ped=pedNorm({sk:{mem:[1,0,1]},te:{genre:[2,1]},err:[{id:'l1-w0',t:'genre',ts:5}],or:{n:3,co:1}});const n=normalise(JSON.parse(JSON.stringify(S)));const m=mergeProg(fresh(),n);return n.favd[0]==='n:x|y'&&m.ped.sk.mem.length===3&&m.ped.err.length===1&&m.ped.or.n===3&&m.favd.length===1}));
 t('version affichée dans les réglages',await p.evaluate(()=>{go('#/reglages');return document.querySelector('#app').textContent.includes('Version '+APP_NOM)}));
 t('aucune erreur JavaScript (sauvegardes)',!p.errs.length,p.errs);await p.context().close()}
{/* ---- pédagogie ---- */
 const p=await neuf();await p.goto(URL);await attend(p);await p.evaluate(()=>packAll());/* séances lancées et remplies aussitôt */
 const ty=await p.evaluate(()=>{const it=(he,fr)=>({id:null,he,fr,tr:''}),ecrit=(he,you)=>pedType(mkType(it(he,'x')),{you}),qcm=(a,c)=>pedType({t:'he2fr',item:it('x',a),opts:[{txt:a,ok:true},{txt:c}]},{chosen:1}),fr2=(a,c)=>pedType({t:'fr2he',item:it(a,'x'),opts:[{txt:a,ok:true},{txt:c}]},{chosen:1});
  return{genre:ecrit('גָּדוֹל','גדולה'),nombre:fr2('יְלָדִים','יֶלֶד'),nombre2:ecrit('סְפָרִים טוֹבִים','ספרים טוב'),ortho:ecrit('תַּפּוּחַ','טפוח'),ordre:ecrit('בַּיִת גָּדוֹל','גדול בית'),prep:ecrit('שֶׁלִּי','שלך'),genre2:qcm('grand (masc.)','grand (fém.)'),sens:qcm('maison','voiture'),conj:pedType({t:'he2fr',vf:true,item:it('x','y'),opts:[]},{chosen:0}),ecoute:pedType({t:'listen',item:it('x','maison'),opts:[{txt:'maison',ok:true},{txt:'pain'}]},{chosen:1})}});
 t('erreurs classées par type',ty.genre==='genre'&&ty.nombre==='nombre'&&ty.nombre2==='nombre'&&ty.ortho==='ortho'&&ty.ordre==='ordre'&&ty.prep==='prep'&&ty.genre2==='genre'&&ty.sens==='sens'&&ty.conj==='conj'&&ty.ecoute==='ecoute',ty);
 await p.evaluate(()=>{LESSONS.slice(0,6).forEach(L=>{S.done[L.id]=1;L.itemIds.forEach((id,i)=>S.items[id]={b:i%4,d:i%2?0:Date.now()+9e8,seen:1})});save();go('#/')});await attend(p);
 const n=await p.evaluate(()=>[5,10,15].map(pedNb));t('séances de 5, 10 et 15 minutes de longueur croissante',n[0]<n[1]&&n[1]<n[2],n);
 for(const m of [5,10,15]){await p.evaluate(()=>{Q=null;S.resume=null;save();go('#/')});await attend(p,150);await p.click(`[data-act=duree][data-min="${m}"]`);await attend(p);t('séance de '+m+' min lancée, sans mot en double',await p.evaluate(()=>{const i=Q.qs.map(q=>q.item.id);return Q.ctx.kind==='duree'&&i.length>=6&&new Set(i).size===i.length}))}
 /* une erreur : type, règle affichée, liste ciblée ; les boîtes suivent la règle habituelle */
 const e=await p.evaluate(()=>{Q=null;S.resume=null;const it=ITEMS['l1-w1'];S.items['l1-w1']={b:2,d:0,seen:1};startQuiz([mkType(it),mkType(it)],{kind:'x',ref:'y',label:'T'});document.querySelector('#tin').value='שלום';typeCheck();return{te:Q.fb.te,regle:!!document.querySelector('.fb-rule'),n:ped().err.length,b:S.items['l1-w1'].b,sk:ped().sk.mem.length}});
 t('erreur : type enregistré, règle expliquée, mot remis en boîte 0',PED(e),e);function PED(e){return e.te&&e.regle&&e.n===1&&e.b===0&&e.sk===1}
 await p.evaluate(()=>{Q=null;S.resume=null;S.ped.err=[{id:'l1-w0',t:'genre',ts:1},{id:'l1-w2',t:'genre',ts:2}];save();go('#/reviser')});await attend(p,200);await p.click('.ped-r summary');await p.click('[data-act=cible]');await attend(p);
 t('révision ciblée par type d’erreur',await p.evaluate(()=>Q.ctx.kind==='cible'&&Q.ctx.ref==='genre'&&Q.qs.length===2));
 t('mot réussi : retiré de la liste du type',await p.evaluate(()=>{const id=Q.qs[0].item.id;answer(true,Q.qs[0],{});return!S.ped.err.some(x=>x.id===id)}));
 t('aide progressive : débutant avec tout, avancé sans voyelles, réglable',await p.evaluate(()=>{const q={t:'he2fr'},it={id:'l2-w0'};S.items['l2-w0']={b:3,d:0,seen:1};S.set.aide='auto';ped().sk.lec=[1,1];const a=pedAide(q,it);ped().sk.lec=Array(20).fill(1);const b=pedAide(q,it);S.set.aide='full';const c=pedAide(q,it);S.set.aide='none';const d=pedAide(q,it);S.set.aide='auto';return a===null&&b&&b.nik===false&&c===null&&d.nik===false}));
 t('sans voyelles pendant la question, avec voyelles après la réponse',await p.evaluate(()=>{Q=null;S.resume=null;const it=ITEMS['l1-w0'];let q;do q=mkQ(it);while(q.t!=='he2fr');q.aide={nik:false,tr:false};startQuiz([q],{kind:'x',ref:'y',label:'T'});const av=document.querySelector('.q-card').textContent;answer(true,q,{chosen:q.opts.findIndex(o=>o.ok)});return!/[\u05b0-\u05bb]/.test(av)&&AIDE===null&&H('אֲנִי')==='אֲנִי'}));
 /* V87 : l'entraînement par compétence est passé de « Réviser » au tableau « Mes compétences » (sept compétences) */
 for(const k of ['voc','lec','gra','cjg']){await p.evaluate(()=>{Q=null;S.resume=null;save();go('#/competences')});await attend(p,150);await p.click(`[data-act=comp][data-ck=${k}]`);await attend(p,200);t('entraînement par compétence : '+k,await p.evaluate(k=>Q&&Q.qs.length>=4&&Q.qs.every(q=>pedOb(q)===k),k))}
 t('aucune erreur JavaScript (pédagogie)',!p.errs.length,p.errs);
 /* quiz des cinq niveaux */
 await p.evaluate(()=>packAll());for(const [n,f] of [['Débutant','debQs?debQs(DEB[2]):[]'],['Faux débutant',"lessonQs('l7')"],['Intermédiaire',"interQs(interById('i9'))"],['Intermédiaire plus',"interQs(interById('ip9'))"],['Avancé',"interQs(interById('ia9'))"]]){
  const o=await p.evaluate(f=>{let q;try{q=eval(f)}catch(e){return String(e)}return q.length>=5&&q.every(x=>x.t&&(!x.opts||(x.opts.filter(o=>o.ok).length===1&&new Set(x.opts.map(o=>o.txt)).size===x.opts.length)))},f).catch(e=>String(e));t('quiz '+n+' : une seule bonne réponse, aucune en double',o===true,o)}
 await p.context().close()}
{/* ---- phonétique et dictionnaire ---- */
 const p=await neuf();const brut={};await p.goto(URL);await attend(p);await p.evaluate(()=>packAll());
 const ph=await p.evaluate(()=>{const it=allIds().map(i=>ITEMS[i]).filter(x=>x.tr);return{n:it.length,ch:it.filter(x=>!/^d\d/.test(x.src)&&/ch/i.test(x.tr)).length,idem:it.every(x=>trKey(trStd(x.tr,x.he))===trKey(x.tr)),v:['chalom','shalom'].map(trKey),h:["h'aver",'khaver','haver'].map(trKey),k:trStd('mikhtav','מִכְתָּב'),m:trStd('anakhnou','אֲנַחְנוּ'),s:trStd('chérout','שֵׁרוּת'),a:trStd('ahava','אַהֲבָה')}});
 t('phonétique : même convention partout, jamais une autre prononciation',ph.idem&&ph.ch<=6,ph);t('variantes équivalentes à la recherche',ph.v[0]===ph.v[1]&&new Set(ph.h).size===1,ph);t('ח, כ, ה distingués d’après l’hébreu',ph.k==='mikhtav'&&ph.m==="anah'nou"&&ph.s==='shérout'&&ph.a==='ahava',ph);
 await p.evaluate(()=>go('#/dico'));await attend(p);const ch=async q=>{await p.fill('#dq',q);await attend(p,250);return p.$$eval('.dr',l=>l.slice(0,8).map(x=>x.textContent).join('|'))};
 for(const [q,w] of [['chalom','שָׁלוֹם'],['khaver','חָבֵר'],['famille','מִשְׁפָּחָה'],['הלכתי','לָלֶכֶת'],['משפחה','famille']])t('dictionnaire : « '+q+' »',(await ch(q)).includes(w));
 await p.fill('#dq','');await attend(p,200);
 for(const [k,f] of [['nouns',"e=>e.c==='nom'"],['adj',"e=>e.c==='adjectif'"],['expr',"e=>e.c==='expression'"],['verbs','e=>!!e.forms']]){await p.click(`[data-dtab=${k}]`);t('filtre '+k,await p.evaluate(f=>{const r=dicoSearch().list;return r.length>50&&r.every(eval(f))},f))}
 await p.click('[data-dtab=nouns]');await p.click('[data-dg=f]');t('filtre féminin',await p.evaluate(()=>{const r=dicoSearch().list;return r.length>50&&r.every(e=>e.g==='f')}));
 await p.click('.dr-fav');await p.click('[data-dg=""]');await p.click('[data-dtab=fav]');t('favori ajouté et retrouvé',await p.evaluate(()=>S.favd.length===1&&document.querySelectorAll('.dr').length===1));
 await p.click('.dr-l');await attend(p);t('fiche d’un mot : genre affiché',/féminin/.test(await p.textContent('.dm-dl')));
 t('exemples : contiennent la forme, viennent du cours',await p.evaluate(()=>{const l=dicoEx(['מִשְׁפָּחָה'],4);return l.length>=2&&l.every(x=>/משפחה/.test(strip(x.he))&&ITEMS[x.id])}));
 t('genre et pluriel seulement depuis les sources',await p.evaluate(()=>dicoBuild().nouns.every(e=>{const d=DPLUS[e.he.trim().replace(/\.$/,'').normalize('NFC')];return(!e.pl||d)&&(!e.g||d||/\((masc|fém)/.test(e.fr))})));
 /* intégrité linguistique */
 const reg=csv('V85_registre_corrections.csv');const cur=await p.evaluate(()=>Object.fromEntries(allIds().map(i=>[i,{he:ITEMS[i].he,fr:ITEMS[i].fr}])));const k=Object.keys(reg[0]);brut.k=k;
 const id=k.find(x=>/ident|^id/i.test(x)),nh=k.find(x=>/nouv/i.test(x)&&/h[ée]b/i.test(x)),nf=k.find(x=>/nouv/i.test(x)&&/fran/i.test(x));
 const bad=reg.filter(r=>{const c=cur[r[id]];return!c||(nh&&r[nh]&&r[nh].normalize('NFC')!==c.he.normalize('NFC'))||(nf&&r[nf]&&r[nf]!==c.fr)});t('les '+reg.length+' corrections du registre sont bien dans l’application',!!id&&!bad.length,[k,bad.slice(0,3)]);
 t('vocaguil : corrections demandées',cur['vocaguil-0-25'].he==='עֶשֶׂר שָׁנִים'&&Object.values(cur).some(x=>x.he==='יַלְדוּת'&&/enfance/.test(x.fr))&&/âge bête/.test(cur['vocaguil-0-13'].fr)&&!/^âgé/.test(Object.values(cur).find(x=>x.he==='מְבֻגָּר').fr));
 t('aucune erreur JavaScript (dictionnaire)',!p.errs.length,p.errs);await p.context().close()}
{/* ---- prof : écrit, interruption, reconnexion, cohérence, clé ---- */
 const p=await neuf({permissions:['microphone']}),KEY='CLE-DE-TEST-1234567890-abc',M={setups:[],txt:[],mode:200,body:[]};
 const A=[{prof:[{he:'שָׁלוֹם, אֲנִי נֹעָה. מָה אַתָּה רוֹצֶה?',phon:'shalom, ani noa. ma ata rotsé',fr:'Bonjour, je suis Noa. Que veux-tu ?'}],corrections:[],nouvelle_question:true},
  {eleve:{he:'אֲנִי רוֹצֶה שָׁלוֹשׁ תַּפּוּזִים',phon:'ani rotsé shalosh tapouzim'},prof:[{he:'שְׁלוֹשָׁה תַּפּוּזִים. עוֹד מַשֶּׁהוּ?',phon:'shlosha tapouzim. od mashehou',fr:'Trois oranges. Autre chose ?'}],corrections:[{faux:'shalosh',juste:'shlosha',juste_he:'שְׁלוֹשָׁה',phrase_he:'אֲנִי רוֹצֶה שְׁלוֹשָׁה תַּפּוּזִים',phrase_phon:'ani rotsé shlosha tapouzim',phrase_fr:'Je veux trois oranges',pourquoi:'tapouz est masculin'}],nouvelle_question:true},
  {eleve:{he:'',phon:''},prof:[{he:'בְּסֵדֶר.',phon:'beséder',fr:'D’accord.'}],corrections:[{faux:'shlosha',juste:'shalosh',juste_he:'שָׁלוֹשׁ'}],nouvelle_question:false}];let ia=0;
 await p.route('https://generativelanguage.googleapis.com/**',async r=>{const q=r.request(),H={'access-control-allow-origin':'*','access-control-allow-headers':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});if(/models\?/.test(q.url()))return r.fulfill({headers:H,json:{models:[{name:'models/gemini-3.8-live',supportedGenerationMethods:['bidiGenerateContent']},{name:'models/gemini-3.5-flash-lite',supportedGenerationMethods:['generateContent']}]}});
  if(M.mode!==200)return r.fulfill({status:M.mode,headers:H,json:{error:{message:'x'}}});const d=q.postData();M.body.push(d);const o=/PAR ÉCRIT/.test(d)?A[Math.min(ia++,2)]:/2 à 4 mots utiles/.test(d)?{mots:[],phrases:[]}:{eleve:{},prof:[],corrections:[],nouvelle_question:true};const J={candidates:[{content:{parts:[{text:JSON.stringify(o)}]}}]};return r.fulfill(/stream/.test(q.url())?{headers:Object.assign({'content-type':'text/event-stream'},H),body:'data: '+JSON.stringify(J)+'\n\n'}:{headers:H,json:J})});
 await p.routeWebSocket(/generativelanguage/,ws=>{M.ws=ws;if(M.refus){setTimeout(()=>ws.close({code:1011,reason:'x'}),20);return}ws.onMessage(d=>{const j=JSON.parse(d);if(j.setup){M.setups.push(j.setup);ws.send(JSON.stringify({setupComplete:{}}));if(!M.sans)ws.send(JSON.stringify({sessionResumptionUpdate:{newHandle:'H',resumable:true}}))}if(j.realtimeInput&&j.realtimeInput.text)M.txt.push(j.realtimeInput.text)})});
 await p.goto(URL+'#/ecrire?l=l19&s=marche');await attend(p,500);t('mode écrit : clé demandée',await p.isVisible('#pf-key'));
 await p.fill('#pf-key','abc');await p.click('[data-pf-form] .btn');await attend(p,100);t('clé mal formée refusée sans être envoyée',/ne ressemble pas/.test(await p.textContent('#pf-kst')));
 await p.fill('#pf-key',KEY);await p.uncheck('#pf-gard');await p.click('[data-pf-form] .btn');await attend(p,600);
 t('clé non gardée : jusqu’à la fermeture seulement',await p.evaluate(()=>!localStorage.getItem('hebreu-gemini')&&!!sessionStorage.getItem('hebreu-gemini')));
 t('mode écrit : le prof commence, sans micro',/אֲנִי נֹעָה/.test(await p.textContent('#pw-log'))&&M.setups.filter(s=>s.systemInstruction).length===0/* seul le test de la clé a ouvert une connexion */);
 t('consigne écrite : étapes de la scène, genre, pas de voix',await p.evaluate(()=>{const s=pfPrompt({l:'l19',s:'marche',q:0,lines:[]},true);return/Pistes pour cette situation/.test(s)&&/JE SUIS UN HOMME/.test(s)&&!/débit/.test(s)}));
 await p.fill('#pw-in','אני רוצה שלוש תפוזים');await p.click('#pw-go');await attend(p,500);const lg=await p.textContent('#pw-log');
 t('correction affichée, marquée comme venant de l’IA',/shlosha/.test(lg)&&/(non validée|proposée par l’IA)/.test(lg),lg);t('champ vidé après l’envoi',await p.inputValue('#pw-in')==='');
 await p.click('.pw-f [data-act=kbtoggle]');await p.click('#kb [data-k="ש"]');t('clavier hébreu utilisable',await p.inputValue('#pw-in')==='ש');await p.fill('#pw-in','תודה');await p.click('#pw-go');await attend(p,400);
 t('correction contradictoire écartée et signalée',/contredit/.test(await p.textContent('#pw-log')));
 M.mode=500;await p.fill('#pw-in','כן');await p.click('#pw-go');await attend(p,400);t('échec du réseau : message gardé et bouton « Réessayer »',await p.isVisible('[data-pw-re]')&&await p.inputValue('#pw-in')==='כן');M.mode=200;await p.click('[data-pw-re]');await attend(p,400);t('nouvel essai réussi',!(await p.isVisible('[data-pw-re]')));
 t('pas de débordement (écrit)',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await p.click('.pf-top [data-pw-bilan]');await attend(p,600);t('bilan écrit : réponses et oral comptés',/réponses/.test(await p.textContent('.pf-res'))&&await p.evaluate(()=>ped().or.n)===3,await p.textContent('#app'));
 await p.evaluate(()=>{const e=S.prof.err[0]||{faux:'a',juste:'b',phrase_he:'אֲנִי רוֹצֶה שְׁלוֹשָׁה תַּפּוּזִים',phrase_fr:'Je veux trois oranges',phrase_phon:'x',t:1};delete e.dout;S.prof.err=[e];save();go('#/erreurs')});await attend(p,200);await p.click('[data-pf-redo=all]');await attend(p,300);t('erreurs du prof transformées en exercice',await p.evaluate(()=>!!Q&&Q.ctx.kind==='erreurs'&&Q.qs[0].t==='order'));
 await p.evaluate(()=>{Q=null;S.resume=null;save()});
 t('erreur répétée : reprise en premier',await p.evaluate(()=>{S.prof.err=[{faux:'a',juste:'b',t:1,n:3},{faux:'c',juste:'d',t:9}];return pfErrTop(1)[0].faux==='a'}));
 t('forme du cours reconnue, forme inconnue non validée',await p.evaluate(()=>!!pfVerif({juste_he:ITEMS['l1-w0'].he})&&!pfVerif({juste_he:'בְּלַבְּלֻבָּה'})));
 /* voix : interruption et reconnexion */
 const PCM=Buffer.alloc(24000*2*2).toString('base64'),son=()=>M.ws.send(JSON.stringify({serverContent:{modelTurn:{parts:[{inlineData:{mimeType:'audio/pcm;rate=24000',data:PCM}}]}}}));
 await p.evaluate(()=>go('#/prof?l=l19&s=cafe'));await attend(p,200);await p.click('[data-pf-start]');await attend(p,1200);son();await attend(p,250);t('« Interrompre » actif quand le prof parle',await p.isEnabled('[data-pf-int]'));
 await p.click('[data-pf-int]');await attend(p,80);t('interruption : silence immédiat, à toi de parler',await p.evaluate(()=>PV.src.size===0&&PV.st==='ec'));son();await attend(p,80);t('la fin de la phrase coupée n’est pas jouée',await p.evaluate(()=>PV.src.size===0));
 M.ws.send(JSON.stringify({serverContent:{turnComplete:true}}));son();await attend(p,150);t('phrase suivante jouée normalement',await p.evaluate(()=>PV.st==='pa'));
 const n0=M.setups.length;M.ws.close({code:1011,reason:'x'});await attend(p,1500);t('coupure : reprise de la même session',M.setups.length===n0+1&&M.setups.at(-1).sessionResumption.handle==='H');
 M.sans=1;await p.evaluate(()=>{PV.handle=null;PV.c.q=3;PV.c.lines=[{w:'p',raw:'מה שלומך',he:'מָה שְׁלוֹמְךָ'}]});M.ws.close({code:1011,reason:'x'});await attend(p,2500);t('session perdue : nouvelle session avec les derniers échanges',M.setups.length===n0+2&&/Nous reprenons/.test(M.setups.at(-1).systemInstruction.parts[0].text)&&/Reprends/.test(M.txt.at(-1)));
 await p.context().setOffline(true);M.ws.close({code:1006>4000?1006:1011,reason:''});await attend(p,600);t('hors connexion : le prof attend le réseau',/j’attends le réseau/.test(await p.textContent('#pf-st')),await p.textContent('#pf-st'));
 await p.context().setOffline(false);await attend(p,2800);t('réseau revenu : conversation reprise seule',await p.evaluate(()=>!!PV&&PV.ok===true));
 M.refus=1;M.ws.close({code:1011,reason:'x'});await attend(p,25000);t('après 5 essais : message clair, séance gardée',await p.evaluate(()=>PV===null&&!!S.prof.cur)&&/séance est gardée/.test(await p.textContent('#pf-msg')));
 t('réglages de rythme transmis',await p.evaluate(()=>{S.set.profR='n';const a=/débit normal/.test(pfPrompt({l:'l19',s:'cafe',q:0,lines:[]}));S.set.profR='l';return a&&/débit lent/.test(pfPrompt({l:'l19',s:'cafe',q:0,lines:[]}))}));
 t('clé absente de la sauvegarde',await p.evaluate(k=>!JSON.stringify(S).includes(k),KEY));t('aucune erreur JavaScript (prof)',!p.errs.length,p.errs);await p.context().close()}
await b.close();console.log(ko?ko+' échec(s)':'tous les tests passent');process.exit(ko?1:0)})().catch(e=>{console.error('ÉCHEC',e);process.exit(1)});
