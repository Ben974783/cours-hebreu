/* V87, chantier 3 : le prof. Micro factice de Chromium et FAUX serveur Gemini : contrôle ce que fait l'application, ne prouve rien sur le vrai modèle.
   Usage : node tests/prof_v87.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
let ko=0,nb=0;const t=(n,ok,d)=>{nb++;if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+n+(!ok&&d!==undefined?' · '+JSON.stringify(d).slice(0,500):''))};
(async()=>{const b=await chromium.launch({args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext({viewport:{width:393,height:852},permissions:['microphone'],serviceWorkers:'block'}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));const w=ms=>p.waitForTimeout(ms);
const M={setups:[],sent:[],ws:[],ann:{},stat:200,lent:0,req:0,txt:[],garde:0};const H={'access-control-allow-origin':'*','access-control-allow-headers':'*'};
await p.route('https://generativelanguage.googleapis.com/**',async r=>{const q=r.request();if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});if(/models\?/.test(q.url()))return r.fulfill({headers:H,json:{models:[]}});M.req++;M.txt.push(q.postData());const st=M.stat,an=M.ann,le=M.lent;if(le)await new Promise(k=>setTimeout(k,le));if(st!==200)return r.fulfill({status:st,headers:H,json:{error:{message:st===429?'quota':'x'}}});
  const J={candidates:[{content:{parts:[{text:JSON.stringify(/2 à 4 mots utiles/.test(q.postData())?{mots:[],phrases:[]}:an)}]}}]};return r.fulfill(/stream/.test(q.url())?{headers:Object.assign({'content-type':'text/event-stream'},H),body:'data: '+JSON.stringify(J)+'\n\n'}:{headers:H,json:J}).catch(()=>{})});
await p.routeWebSocket(/generativelanguage/,ws=>{M.ws.push(ws);ws.onMessage(d=>{const j=JSON.parse(d);if(j.setup){M.setups.push(j.setup);ws.send(JSON.stringify({setupComplete:{}}))}else if(!(j.realtimeInput&&j.realtimeInput.audio))M.sent.push(j)})});
const S1=x=>M.ws.at(-1).send(JSON.stringify(Object.assign({serverContent:x}))),SON=Buffer.alloc(9600).toString('base64');
const ann=(u,q,o)=>Object.assign({prof:[{he:q,phon:'phon',fr:'traduction de '+q}],eleve:{he:u,phon:'x',fr:''},corrections:[],nouvelle_question:true},o||{});
const tour=async(u,q,o)=>{M.ann=ann(u,q,o);if(u)S1({inputTranscription:{text:u}});S1({outputTranscription:{text:q}});S1({turnComplete:true});await w(150)};
const txt=s=>p.textContent(s||'#app');
await p.goto(URL);await w(400);/* le moteur du prof se charge à l'ouverture d'un écran ; ici, on appelle ses fonctions directement */await p.evaluate(()=>packLoad(['voix']));
await p.evaluate(()=>{localStorage.setItem('hebreu-gemini',JSON.stringify({k:'CLE-DE-TEST-1234567890-abc',live:'gemini-3.8-live',txt:'a',txts:['a']}));LESSONS.filter(l=>l.n<19).forEach(L=>{S.done[L.id]=1;L.itemIds.forEach((i,k)=>S.items[i]={b:k%4,d:0,seen:1})});S.hist.push({kind:'lesson',ref:'l18',t:1,day:'2026-12-20',pct:80});S.ped=pedNorm({err:[{id:'l1-w5',t:'genre',ts:5,n:3}],vb:{'לרצות':[4,1,5]}});save()});
/* ---- modes et situations ---- */
const sit=await p.evaluate(()=>[...PF_QUO,...PF_TRA].map(s=>{const x=PF_SITU[s],q=pfPrompt({l:'libre',s,q:0,lines:[]});return[s,x.length===9&&x.every(y=>y),/MISE EN SITUATION/.test(q)&&/Objectif de l’élève/.test(q)&&/Structures à me faire employer/.test(q)&&/Pistes possibles/.test(q)&&!/undefined|null|\[object/.test(q),!!PF_SVG[PF_SC[s][3]]]}));
t('27 situations (V91) : onze du quotidien, seize de travail, toutes complètes',sit.length===27&&sit.filter(x=>x[0][0]==='q').length===11&&sit.every(x=>x[1]&&x[2]&&x[3]),sit.filter(x=>!(x[1]&&x[2]&&x[3])));
const P=await p.evaluate(()=>({corr:pfPrompt({l:'libre',s:'m-corr',q:0,lines:[]}),imm:pfPrompt({l:'libre',s:'m-imm',q:0,lines:[]}),lib:pfPrompt({l:'libre',s:'d-tout',q:0,lines:[]}),lec:pfPrompt({l:'l18',s:pfScenes(parFind('l18'))[0],q:0,lines:[]})}));
t('correction intensive : travaille les points fragiles des exercices',/CORRECTION INTENSIVE/.test(P.corr)&&/masculin \/ féminin/.test(P.corr)&&/לרצות/.test(P.corr));
t('immersion : hébreu seul, français sur demande',/IMMERSION/.test(P.imm)&&/N’emploie le français que si je le demande/.test(P.imm));
t('mémoire : points fragiles transmis en leçon et en discussion, sans identifiant, date ni clé',[P.lib,P.lec].every(x=>/Mes points fragiles/.test(x)&&!/l1-w5|CLE-DE-TEST|\b20\d\d-\d\d/.test(x)));
t('doute : demander de répéter plutôt que corriger',Object.values(P).every(x=>/DOUTE\./.test(x)&&/demande-moi de répéter/.test(x)));
const int=await p.evaluate(()=>['e','b','i'].map(k=>{S.set.profC=k;return pfPrompt({l:'libre',s:'d-tout',q:0,lines:[]})}));t('trois intensités de correction, une seule consigne à la fois',/ESSENTIELLES/.test(int[0])&&/ÉQUILIBRÉES/.test(int[1])&&/INTENSIVES/.test(int[2])&&int.every(x=>(x.match(/CORRECTIONS (ESS|ÉQU|INT)/g)||[]).length===1&&!/Corrige légèrement/.test(x)));
await p.evaluate(()=>{delete S.set.profC;go('#/libre')});await w(150);t('écran : modes et situations accessibles',/Correction intensive/.test(await txt())&&/Immersion/.test(await txt())&&await p.locator('details.card .item').count()===27);
/* ---- conversation ---- */
await p.evaluate(()=>go('#/prof?l=libre&s=w-incident'));await w(200);t('avant de commencer : état « Prêt », niveau, interlocuteur',/Prêt/.test(await txt('.pf-eta'))&&/Avancé/.test(await txt('.pf-tt'))&&/Avec /.test(await txt('.pf-tt')));
await p.evaluate(()=>{const b=document.querySelector('[data-pf-start]');b.click();b.click();pfStart()});await w(1200);t('double clic sur « Commencer » : une seule connexion, un seul micro',M.ws.length===1&&M.setups.length===1,[M.ws.length]);
const st=M.setups[0];t('fin de tour : uniquement la détection de Gemini, silence réglable',st.realtimeInputConfig.automaticActivityDetection.silenceDurationMs===2500&&!st.realtimeInputConfig.automaticActivityDetection.disabled&&!M.sent.some(x=>x.realtimeInput&&(x.realtimeInput.activityStart||x.realtimeInput.activityEnd)));
await tour('שלום','מה קרה');await tour('יש תקלה','מתי זה התחיל');
t('traduction associée à la bonne phrase, identifiants différents',await p.evaluate(()=>{const l=PV.log;return l.length===2&&l[0].id!==l[1].id&&l[0].p.ph[0].fr==='traduction de מה קרה'&&l[1].p.ph[0].fr==='traduction de מתי זה התחיל'}));
/* traduction lente : la réponse du tour 3 arrive après celle du tour 4 */
M.lent=900;const a3=ann('אחת','שאלה שלוש');M.ann=a3;S1({inputTranscription:{text:'אחת'}});S1({outputTranscription:{text:'שאלה שלוש'}});S1({turnComplete:true});await w(60);M.lent=0;await tour('שתיים','שאלה ארבע');
t('traduction lente : la conversation continue, « Traduction… » visible',await p.evaluate(()=>PV.log[2].att===true&&!PV.log[2].p.ph&&PV.log[3].p.ph[0].fr==='traduction de שאלה ארבע')&&/Traduction…/.test(await txt('#pf-log')));
await w(1100);t('traduction arrivée en retard : rangée au bon endroit, sans doublon',await p.evaluate(()=>PV.log.length===4&&PV.log[2].p.ph.length===1&&PV.log[2].p.ph[0].fr==='traduction de שאלה שלוש'&&PV.log[3].p.ph[0].fr==='traduction de שאלה ארבע'));
/* traduction échouée, puis relancée */
M.stat=503;await tour('שלוש','שאלה חמש');await w(200);M.stat=200;await tour('ארבע','שאלה שש');
t('traduction échouée : texte gardé, bouton pour la relancer',/שאלה חמש/.test(await txt('#pf-log'))&&await p.locator('[data-pf-retr]').count()===1);M.ann=ann('שלוש','שאלה חמש');await p.click('[data-pf-retr]');await w(250);t('relance : la bonne phrase est traduite, le bouton disparaît',await p.evaluate(()=>PV.log[4].p.ph&&PV.log[4].p.ph[0].fr==='traduction de שאלה חמש')&&await p.locator('[data-pf-retr]').count()===0);
/* version incomplète */
t('traduction incomplète : ne remplace pas un texte déjà complet',await p.evaluate(async()=>{const x=PV.log[0];x.p.ph=[{he:'א',phon:'',fr:'un'},{he:'ב',phon:'',fr:'deux'}];await pfAnnotate(PV,x);return x.p.ph.length===2}));
/* transcription douteuse */
await tour('הלך כלב ירח','לא שמעתי טוב, אפשר לחזור',{eleve:{he:'הָלַךְ כֶּלֶב',phon:'x',fr:'',incertain:true},corrections:[{type:'genre',faux:'halakh',juste:'halkha',juste_he:'הָלְכָה',phrase_he:'x',pourquoi:'x'}]});
t('transcription incertaine : signalée, aucune correction',/Transcription incertaine/.test(await txt('#pf-log'))&&await p.evaluate(()=>PV.log.at(-1).co.length===0));
/* correction typée */
await tour('היא רוצה קפה','היא רוצה קפה',{corrections:[{type:'preposition',faux:'et habayit',juste:'labayit',juste_he:'לַבַּיִת',phrase_he:'אֲנִי הוֹלֵךְ לַבַּיִת',phrase_phon:'ani holekh labayit',phrase_fr:'Je vais à la maison',pourquoi:'לְ introduit la destination'},{type:'<img src=x onerror=alert(1)>',faux:'a',juste:'b<script>',juste_he:'',phrase_he:'',pourquoi:''}]});
t('correction : phrase juste, type, règle, bouton pour répéter',/Petits mots et prépositions/.test(await txt('.pf-b.co'))&&/introduit la destination/.test(await txt('.pf-b.co'))&&await p.locator('[data-pf-rept]').count()===1);t('réponse de l’IA : jamais insérée comme du HTML',await p.locator('#pf-log img, #pf-log script').count()===0&&await p.evaluate(()=>PV.log.at(-1).co.every(c=>c.te===undefined||PED_TE[c.te])));
await p.click('[data-pf-rept]');await w(80);t('« Me la faire répéter » : demande envoyée au prof',M.sent.some(x=>x.realtimeInput&&/fais-la-moi répéter : אֲנִי הוֹלֵךְ/.test(x.realtimeInput.text||'')));
/* interruption */
S1({modelTurn:{parts:[{inlineData:{mimeType:'audio/pcm;rate=24000',data:Buffer.alloc(24000*2*3).toString('base64')}}]}});await w(150);const pa=await p.evaluate(()=>[PV.st,PV.src.size]);await p.click('[data-pf-int]');await w(80);const ap=await p.evaluate(()=>[PV.st,PV.src.size,PV.skip]);t('interruption volontaire : le son s’arrête tout de suite',pa[0]==='pa'&&pa[1]===1&&ap[0]==='ec'&&ap[1]===0&&ap[2]===true,[pa,ap]);
S1({modelTurn:{parts:[{inlineData:{mimeType:'audio/pcm;rate=24000',data:SON}}]}});await w(80);t('après l’interruption : la fin de l’ancienne réponse n’est pas jouée',await p.evaluate(()=>PV.src.size)===0);S1({interrupted:true});await w(60);
/* silence, coupure, reconnexion */
await p.click('[data-pf-mute]');await w(3200);t('silence prolongé : la séance reste ouverte, rien n’est relancé',await p.evaluate(()=>!!PV&&PV.ok)&&M.ws.length===1);await p.click('[data-pf-mute]');
const avant=await p.evaluate(()=>PV.log.length);await M.ws.at(-1).close({code:1011,reason:'internal'});await w(1500);t('coupure : reconnexion automatique, échanges gardés',M.ws.length===2&&await p.evaluate(n=>PV&&PV.ok&&PV.log.length===n&&PV.mes.re===1,avant));
await tour('עכשיו עובד','מצוין');const mes=await p.evaluate(()=>PV.mes);t('mesures : traductions, requêtes et échecs comptés (le 503, puis le tour suivant pendant le repos du modèle), sans contenu',mes.tr.length>5&&mes.req>=mes.tr.length&&mes.ko===2&&!/[א-ת]/.test(JSON.stringify(mes)),mes);
/* arrière-plan, micro */
await p.evaluate(()=>{window._v=PV;window._tr=PV.stream.getTracks()[0];Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await w(150);
t('mise en arrière-plan : pause, micro arrêté, son et connexion fermés',await p.evaluate(()=>!PV&&_tr.readyState==='ended'&&_v.ctx.state==='closed'&&_v.ws===null&&_v.src.size===0)&&/En pause/.test(await txt('.pf-eta')));await p.evaluate(()=>Object.defineProperty(document,'hidden',{value:false,configurable:true}));
/* oral → écrit : même séance */
const n1=await p.evaluate(()=>PF_OLD.log.length);await p.evaluate(()=>go('#/ecrire?l=libre&s=w-incident'));await w(300);t('passage à l’écrit : la conversation orale est toujours là',await p.evaluate(n=>PW.log.length===n,n1)&&/שאלה שלוש/.test(await txt('#pw-log')));
M.ann=ann('אני בסדר','יופי',{corrections:[]});await p.fill('#pw-in','אני בסדר');await p.click('#pw-go');await w(300);t('message écrit : réponse et traduction',await p.evaluate(n=>PW.log.length===n+1,n1)&&/traduction de יופי/.test(await txt('#pw-log')));
await p.click('.pf-top [data-pw-bilan]');await w(500);const bl=await txt();t('bilan : durée réelle, échanges, erreur, exercice conseillé',/échanges · 1 min/.test(bl)&&/Exercices conseillés/.test(bl)&&/labayit/.test(bl)&&!/\d+ ?%/.test(bl),bl.slice(0,300));
await p.click('[data-pf-type]');await w(200);t('bilan : accès direct à une séance sur l’erreur relevée',await p.evaluate(()=>!!Q&&/^(duree|cible)$/.test(Q.ctx.kind)));await p.evaluate(()=>{Q=null;S.resume=null;save()});
t('erreurs du prof : dédoublonnées, avec leur type',await p.evaluate(()=>{const e=S.prof.err;return e.length>=1&&e.some(x=>x.te==='prep')&&new Set(e.map(x=>x.faux+x.juste)).size===e.length}));
/* rien de sensible dans la sauvegarde ni dans les mesures */
t('sauvegarde et mesures : ni clé, ni voix',await p.evaluate(()=>{const x=JSON.stringify(S)+localStorage.getItem('hebreu-mesures');return!/CLE-DE-TEST|UklGR|audio\/wav/.test(x)&&JSON.parse(localStorage.getItem('hebreu-mesures')).l.length>=1}));
/* quota, clé refusée, micro refusé */
await p.evaluate(()=>go('#/prof?l=libre&s=d-tout'));await w(200);await p.click('[data-pf-start]');await w(900);await M.ws.at(-1).close({code:1011,reason:'You exceeded your current quota'});await w(200);t('quota épuisé : message clair, état « Interrompu », pas de nouvel essai',/Limite gratuite/.test(await txt('#pf-msg'))&&/Interrompu/.test(await txt('.pf-eta'))&&await p.evaluate(()=>!PV));
await p.click('[data-pf-start]');await w(900);await M.ws.at(-1).close({code:1008,reason:'API key not valid'});await w(200);t('clé refusée : message clair',/Clé refusée/.test(await txt('#pf-msg')));
await p.evaluate(()=>{navigator.mediaDevices._g=navigator.mediaDevices.getUserMedia;navigator.mediaDevices.getUserMedia=()=>Promise.reject(Object.assign(new Error('x'),{name:'NotAllowedError'}))});await p.click('[data-pf-start]');await w(300);t('micro refusé : comment l’autoriser, rien ne reste ouvert',/micro est bloqué/.test(await txt('#pf-msg'))&&await p.evaluate(()=>!PV));await p.evaluate(()=>{navigator.mediaDevices.getUserMedia=navigator.mediaDevices._g});
/* immersion : français caché */
await p.evaluate(()=>go('#/prof?l=libre&s=m-imm'));await w(150);await p.click('[data-pf-start]');await w(900);await tour('שלום','מה שלומך');t('immersion : traduction masquée, visible sur demande',!/traduction de/.test(await txt('#pf-log'))&&await p.locator('[data-pf-vfr]').count()===1);await p.click('[data-pf-vfr]');await w(60);t('immersion : traduction affichée après le toucher',/traduction de מה שלומך/.test(await txt('#pf-log')));
/* quitter l'écran */
await p.evaluate(()=>{window._tr=PV.stream.getTracks()[0];go('#/')});await w(200);t('quitter la conversation : micro arrêté',await p.evaluate(()=>_tr.readyState==='ended'&&!PV));
const l1=await p.evaluate(()=>PF_OLD.log.length);S1({outputTranscription:{text:'ישן'}});await w(80);t('message d’une session terminée : ignoré',await p.evaluate(n=>PF_OLD.log.length===n&&!PV,l1));
/* prononciation */
await p.evaluate(()=>{voiceState='ok';go('#/prononcer')});await w(200);await p.click('[data-pn=rec]');await w(1300);await p.evaluate(()=>{window._s=PN_REC.st.getTracks()[0]});await p.click('[data-pn=rec]');await w(200);
t('prononciation : enregistrement local, micro relâché, pas de note',await p.evaluate(()=>!!PN.wav&&_s.readyState==='ended'&&!PN_REC)&&!/\d ?%|score|\/10/i.test(await txt()));t('prononciation : rien n’est envoyé sans demande',!M.txt.some(x=>/prononcer l’hébreu/.test(x)));
M.ann={avis:'Le son est clair. Travaille le ח : racle davantage.'};await p.click('[data-pn=avis]');await w(300);t('prononciation : avis qualitatif, présenté comme une estimation',/Travaille le/.test(await txt())&&/Ce n’est pas une note/.test(await txt()));await p.click('[data-pn=suiv]');await w(80);t('prononciation : enregistrement effacé à la phrase suivante',await p.evaluate(()=>PN.wav===null&&PN.avis===''));
/* effacement et conservation */
t('conservation : une erreur vieille de plus de 6 mois s’efface',await p.evaluate(()=>{const n=pfNorm({err:[{faux:'a',juste:'b',t:Date.now()-200*864e5},{faux:'c',juste:'d',t:Date.now()}]});return n.err.length===1}));
await p.evaluate(()=>go('#/reglages'));await w(200);await p.click('[data-pf-oubli]');await w(100);await p.click('#dlg button[value=ok]');await w(200);t('effacer mes conversations : erreurs, bilan et mesures partis, mots gardés',await p.evaluate(()=>!S.prof.err.length&&!S.prof.last&&!localStorage.getItem('hebreu-mesures')&&knownIds().length>50&&!!pfCfg()));
t('voix : les trois lectures disent bien le mot',await p.evaluate(()=>['plene','nik','dag'].every(m=>{const o=S.set.saym;S.set.saym=m;const r=spoken('שָׁלוֹם');S.set.saym=o;return typeof r==='string'&&/ש/.test(r)})));
t('aucune erreur JavaScript',!errs.length,errs);await b.close();console.log(nb+' contrôles · '+(ko?ko+' ÉCHEC(S)':'TOUT EST BON (serveur simulé)'));process.exit(ko?1:0)})().catch(e=>{console.log('ÉCHEC exécution',e.message);process.exit(1)});
