/* Prof intégré (Gemini Live) contre un FAUX serveur Gemini et un micro simulé : protocole, bulles, corrections, bilan, erreurs reprises, clé.
   Ne prouve pas le comportement du vrai service. Usage : node tests/prof.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html',CAP=process.argv[3];
let ko=0;const t=(n,ok,d)=>{if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+n+(!ok&&d!==undefined?' · '+String(d).slice(0,400):''))};
const PCM=Buffer.alloc(24000*2*.3).toString('base64'),KEY='CLE-DE-TEST-123';
const ANN={eleve:{he:'אֲנִי רוֹצֶה שָׁלוֹשׁ תַּפּוּזִים',phon:'ani rotsé shalosh tapouzim'},prof:[{he:'אֲנִי רוֹצֶה שְׁלוֹשָׁה תַּפּוּזִים',phon:'ani rotsé shlosha tapouzim',fr:'Je veux trois oranges'}],corrections:[{faux:'shalosh',juste:'shlosha',juste_he:'שְׁלוֹשָׁה',phrase_he:'אֲנִי רוֹצֶה שְׁלוֹשָׁה תַּפּוּזִים',phrase_phon:'ani rotsé shlosha tapouzim',phrase_fr:'Je veux trois oranges',pourquoi:'« tapouz » est masculin'}],nouvelle_question:true,scene:'marche'};
const BIL={mots:[{he:'שׁוּק',phon:'shouk',fr:'marché'}],phrases:[{he:'אֲנִי רוֹצֶה שְׁלוֹשָׁה תַּפּוּזִים',phon:'ani rotsé shlosha tapouzim',fr:'Je veux trois oranges'}]};
(async()=>{const b=await chromium.launch({args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required']});
for(const [w,h,n] of [[393,852,'iPhone'],[820,1180,'iPad'],[1280,800,'Ordinateur']]){
 const c=await b.newContext({viewport:{width:w,height:h},permissions:['microphone'],deviceScaleFactor:CAP?2:1,serviceWorkers:'block'}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/Content Security/.test(m.text()))errs.push(m.text())});
 const M={setups:[],aud:0,non0:0,txt:[],ws:null,url:'',rest:[],mode:200};
 await p.routeWebSocket(/generativelanguage/,ws=>{M.ws=ws;M.url=ws.url();ws.onMessage(d=>{const j=JSON.parse(d);if(j.setup){M.setups.push(j.setup);ws.send(Buffer.from(JSON.stringify({setupComplete:{}})));ws.send(JSON.stringify({sessionResumptionUpdate:{newHandle:'H1',resumable:true}}))}
  const r=j.realtimeInput;if(r&&r.audio){M.aud++;if(Buffer.from(r.audio.data,'base64').some(x=>x))M.non0++;M.mime=r.audio.mimeType;M.len=Buffer.from(r.audio.data,'base64').length}if(r&&r.text)M.txt.push(r.text)})});
 await p.route('https://generativelanguage.googleapis.com/**',async r=>{const q=r.request(),k=q.headers()['x-goog-api-key'];M.rest.push([q.url(),k]);const H={'access-control-allow-origin':'*','access-control-allow-headers':'*'};
  if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
  if(k!==KEY)return r.fulfill({status:400,headers:H,json:{error:{message:'API key not valid.'}}});
  if(/models\?/.test(q.url()))return r.fulfill({headers:H,json:{models:[{name:'models/gemini-3.8-live',supportedGenerationMethods:['bidiGenerateContent']},{name:'models/gemini-3.5-flash-lite',supportedGenerationMethods:['generateContent']},{name:'models/gemini-3.8-flash',supportedGenerationMethods:['generateContent']}]}});
  if(M.mode!==200)return r.fulfill({status:M.mode,headers:H,json:{error:{message:'quota'}}});
  const bil=/2 à 4 mots utiles/.test(q.postData());return r.fulfill({headers:H,json:{candidates:[{content:{parts:[{text:JSON.stringify(bil?BIL:ANN)}]}}]}})});
 const tour=async(u,q)=>{if(u)M.ws.send(JSON.stringify({serverContent:{inputTranscription:{text:u}}}));M.ws.send(Buffer.from(JSON.stringify({serverContent:{modelTurn:{parts:[{inlineData:{mimeType:'audio/pcm;rate=24000',data:PCM}}]}}})));M.ws.send(JSON.stringify({serverContent:{outputTranscription:{text:q}}}));await p.waitForTimeout(80);M.ws.send(JSON.stringify({serverContent:{turnComplete:true}}));await p.waitForTimeout(250)};
 const shot=async x=>{if(CAP)await p.screenshot({path:CAP+'/'+n+'-'+x+'.png'})},larg=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
 await p.goto(URL);await p.waitForTimeout(500);
 t(n+' · nouvel utilisateur : accueil complet',await p.isVisible('.hero-blue')&&await p.isVisible('.pf-hero'));
 await p.evaluate(()=>{LESSONS[0].itemIds.slice(0,6).forEach((i,k)=>S.items[i]={b:0,d:0,seen:1,k:k<2?3:0});S.prog.l19={sec:'dialog',seen:['dialog'],t:1};S.hist.push({kind:'lesson',ref:'l19',t:Date.now(),day:dayKey()});save();go('#/')});await p.waitForTimeout(300);
 t(n+' · accueil : masculin par défaut',await p.getAttribute('[data-pf-g=m]','aria-pressed')==='true');t(n+' · accueil : leçon en cours',/Leçon 19/.test(await p.textContent('.pf-hero')));
 await shot('accueil');await p.click('text=Choisir une autre scène');await p.waitForTimeout(250);
 t(n+' · leçon 19 : quatre scènes de la maquette',(await p.$$eval('.pf-sb b',e=>e.map(x=>x.textContent).join()))==='Au marché,Au café,En famille,Au téléphone');await shot('scenes');
 t(n+' · toutes les leçons ont 4 scènes distinctes',await p.evaluate(()=>[...DEB,...LESSONS,...interAll().filter(l=>!l.soon)].every(l=>{const s=pfScenes(l);return s.length===4&&new Set(s).size===4&&s.every(x=>PF_SC[x]&&PF_SVG[x])})));
 await p.click('.pf-sc');await p.waitForTimeout(250);t(n+' · clé demandée la première fois',await p.isVisible('#pf-key'));await shot('cle');
 await p.fill('#pf-key','mauvaise');await p.click('[data-pf-form] button');await p.waitForTimeout(250);t(n+' · mauvaise clé refusée',/refusée/.test(await p.textContent('#pf-kst'))&&!(await p.evaluate(()=>localStorage.getItem('hebreu-gemini'))));
 await p.fill('#pf-key',KEY);await p.click('[data-pf-form] button');await p.waitForTimeout(300);
 t(n+' · modèles choisis',await p.evaluate(()=>{const g=pfCfg();return g.live==='gemini-3.8-live'&&g.txt==='gemini-3.5-flash-lite'}));t(n+' · clé jamais dans l’adresse des requêtes texte',M.rest.every(r=>!r[0].includes('CLE')));
 t(n+' · clé absente de la sauvegarde',await p.evaluate(k=>!JSON.stringify(S).includes(k),KEY));
 await p.click('[data-pf-start]');await p.waitForTimeout(1500);
 const s0=M.setups[0]||{},sys=s0.systemInstruction?s0.systemInstruction.parts[0].text:'';
 t(n+' · connexion : modèle, voix, transcriptions',s0.model==='models/gemini-3.8-live'&&s0.generationConfig.responseModalities[0]==='AUDIO'&&!!s0.inputAudioTranscription&&!!s0.outputAudioTranscription,JSON.stringify(s0).slice(0,300));
 t(n+' · consigne : leçon, genre, règles',/leçon 19/.test(sys)&&/parle-moi au masculin/.test(sys)&&/montre un chiffre/.test(sys)&&/deux blocages/.test(sys)&&/toutes les 4 questions/.test(sys)&&/vraies erreurs/.test(sys)&&!/undefined|null/.test(sys));
 t(n+' · micro envoyé en PCM 16 kHz',M.aud>3&&M.non0>0&&M.mime==='audio/pcm;rate=16000'&&M.len===3200,JSON.stringify([M.aud,M.non0,M.len]));t(n+' · le prof commence',M.txt.length===1);
 await tour('','כמה תפוזים אתה רוצה?');await tour('אני רוצה שלוש תפוזים','אני רוצה שלושה תפוזים. כמה זה עולה?');
 t(n+' · bulles avec voyelles et phonétique',await p.evaluate(()=>/שָׁלוֹשׁ/.test(document.querySelector('.pf-b.me').textContent)&&/shlosha tapouzim/.test(document.querySelector('.pf-b.pr').textContent)));
 t(n+' · correction affichée',/shalosh.*shlosha.*masculin/.test(await p.textContent('.pf-b.co')));t(n+' · tableau : bon mot surligné',(await p.textContent('.pf-tab mark'))==='שְׁלוֹשָׁה');
 t(n+' · question 2 sur 8',await p.getAttribute('.pf-bar','aria-label')==='Question 2 sur 8',await p.getAttribute('.pf-bar','aria-label'));
 t(n+' · « Écouter un natif » masqué sans enregistrement',!(await p.isVisible('[data-pf-nat]')));t(n+' · pas de débordement (conversation)',await larg());await shot('conversation');
 const co0=await p.locator('.pf-b.co').count();await tour('יש לי 3 ילדים','תגיד שוב?');t(n+' · chiffre transcrit : aucune correction',await p.locator('.pf-b.co').count()===co0);
 await p.waitForTimeout(500);const st=await p.textContent('#pf-st');t(n+' · retour à « À toi de parler »',st==='À toi de parler',st);
 await p.click('[data-pf-rep]');await p.waitForTimeout(80);t(n+' · Répéter rejoue le prof',/prof parle/.test(await p.textContent('#pf-st')));await p.waitForTimeout(700);
 await p.click('[data-pf-mute]');await p.waitForTimeout(250);M.non0=0;await p.waitForTimeout(400);t(n+' · micro coupé : silence envoyé',M.non0===0,M.non0);await p.click('[data-pf-mute]');
 M.ws.close({code:1011,reason:'x'});await p.waitForTimeout(1300);t(n+' · reconnexion avec reprise de session',M.setups.length===2&&M.setups[1].sessionResumption.handle==='H1',M.setups.length);
 await p.evaluate(()=>go('#/cours'));await p.waitForTimeout(250);t(n+' · quitter l’écran coupe le micro',await p.evaluate(()=>PV===null));
 await p.evaluate(()=>go('#/'));await p.waitForTimeout(250);t(n+' · accueil : reprise',/Reprendre/.test(await p.textContent('.pf-hero .btn'))&&/Question [23] sur 8/.test(await p.textContent('.pf-hero')));
 await p.click('.pf-hero .btn');await p.waitForTimeout(200);t(n+' · échanges conservés',await p.locator('.pf-b').count()>=4);
 await p.click('[data-pf-start]');await p.waitForTimeout(1000);t(n+' · consigne de reprise',/Nous reprenons/.test(M.setups[2].systemInstruction.parts[0].text));
 const jour0=await p.evaluate(()=>sessionsToday());await tour('כן','יופי. מה עוד?');await tour('תודה','בבקשה!');
 await p.click('.pf-top [data-pf-bilan]');await p.waitForTimeout(500);const bt=await p.textContent('#app');
 t(n+' · bilan : erreur, mot nouveau, 3 phrases',/shalosh/.test(bt)&&/shouk, marché/.test(bt)&&await p.locator('.pf-phr>div').count()===3,bt);t(n+' · bilan : erreur dédoublonnée',await p.locator('.pf-l').count()===1);t(n+' · pas de débordement (bilan)',await larg());await shot('bilan');
 t(n+' · séance comptée dans la journée',await p.evaluate(()=>sessionsToday())===jour0+1);t(n+' · erreur enregistrée',await p.evaluate(()=>S.prof.err.length===1));
 await p.reload();await p.waitForTimeout(500);t(n+' · erreurs conservées après rechargement',await p.evaluate(()=>S.prof.err.length===1&&S.prof.last.phr.length===3));
 t(n+' · erreur dans la consigne suivante',await p.evaluate(()=>/shalosh/.test(pfPrompt({l:'l19',s:'cafe',q:0,lines:[]}))&&/shalosh/.test((PAR.l='l19',parMessage()))));
 t(n+' · consignes valides pour toutes les leçons',await p.evaluate(()=>[...DEB,...LESSONS,...interAll().filter(l=>!l.soon)].filter(l=>pfScenes(l).some(s=>/undefined|null|NaN|<[a-z]/.test(pfPrompt({l:l.id,s,q:0,lines:[]})))).map(l=>l.id).join())==='');
 t(n+' · fusion de sauvegarde sans doublon',await p.evaluate(()=>{const m=mergeProg(S,JSON.parse(JSON.stringify(S)));return m.prof.err.length===1&&normalise({items:{},prof:{err:'x',cur:{l:1}}}).prof.err.length===0}));
 /* modèle texte indisponible : la conversation continue, texte brut */
 M.mode=429;await p.evaluate(()=>{S.set.parG='f';save();go('#/prof?l=l19&s=cafe')});await p.waitForTimeout(250);await p.click('[data-pf-start]');await p.waitForTimeout(900);
 t(n+' · féminin transmis',/parle-moi au féminin/.test(M.setups.at(-1).systemInstruction.parts[0].text));await tour('שלום','שלום! מה שלומך?');t(n+' · sans annotation : texte brut et compteur',/מה שלומך/.test(await p.textContent('.pf-b.pr'))&&/Question 1/.test(await p.getAttribute('.pf-bar','aria-label')));
 await p.click('.pf-top [data-pf-bilan]');await p.waitForTimeout(500);t(n+' · bilan de secours : 3 phrases de la leçon',await p.locator('.pf-phr>div').count()===3);
 await p.evaluate(()=>go('#/prof?l=l19&s=famille'));await p.waitForTimeout(200);await p.click('[data-pf-start]');await p.waitForTimeout(900);await p.evaluate(()=>{PV.handle=null});M.ws.close({code:1011,reason:'You exceeded your current quota'});await p.waitForTimeout(300);t(n+' · quota : message clair',/Limite gratuite/.test(await p.textContent('#pf-msg')));
 await p.evaluate(()=>go('#/erreurs'));await p.waitForTimeout(200);await p.click('[data-pf-ok]');await p.waitForTimeout(200);t(n+' · « C’est acquis » retire l’erreur',await p.evaluate(()=>S.prof.err.length===0));
 await p.evaluate(()=>go('#/scenes'));await p.waitForTimeout(200);await p.click('.pf details summary');await p.click('[data-pf-del]');t(n+' · clé supprimée',await p.evaluate(()=>!localStorage.getItem('hebreu-gemini')));
 const pet=[];for(const r of ['#/','#/scenes','#/prof','#/bilan','#/erreurs']){await p.evaluate(r=>go(r),r);await p.waitForTimeout(150);pet.push(...await p.evaluate(r=>[...document.querySelectorAll('.pf button,.pf .btn,.pf select,[data-pf-g],a.pf-ar,.pf-dark,.pf-hero .btn')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<44).map(e=>r+e.className+e.getBoundingClientRect().height),r));if(!await larg())pet.push('déborde '+r)}
 t(n+' · boutons de 44 px au moins, sans débordement',!pet.length,pet.join(' | '));
 t(n+' · aucune erreur JavaScript',!errs.length,errs.join(' | '));await c.close()}
await b.close();console.log(ko?ko+' échec(s)':'tous les tests passent');process.exit(ko?1:0)})().catch(e=>{console.error('ÉCHEC',e);process.exit(1)})
