/* Chantier 8 : pannes et pièges de Gemini (réponses SIMULÉES, clés fictives, aucun appel réel) et adresses hostiles. */
const {chromium}=require('playwright'),U=process.argv[2]||'http://localhost:8123/index.html';
let ko=0;const t=(n,ok,d)=>{console.log((ok?'OK   ':'ÉCHEC ')+n+(ok?'':' · '+JSON.stringify(d)));if(!ok)ko++};
(async()=>{const b=await chromium.launch(),c=await b.newContext({serviceWorkers:'block'}),p=await c.newPage(),err=[],logs=[];
p.on('pageerror',e=>err.push(e.message));p.on('console',m=>logs.push(m.text()));
let mode={status:200,body:''},vus=[];
await c.route('https://generativelanguage.googleapis.com/**',async r=>{vus.push({url:r.request().url(),h:r.request().headers()});if(mode.abort)return r.abort('internetdisconnected');
  if(mode.redirect)return r.fulfill({status:302,headers:{location:'https://exemple.invalid/vol','access-control-allow-origin':'*'}});
  r.fulfill({status:mode.status,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:mode.body})});
await p.goto(U);await p.waitForTimeout(700);await p.evaluate(()=>packAll());
const CLE='cle-fictive-de-test-0123456789abcdef';
const gem=async(m,fn='json')=>{mode=m;vus=[];return p.evaluate(async([fn,k])=>{pfCfgSet({k,live:'l',txt:'m1',txts:['m1','m2','m3','m4','m5','m6']},false);Object.keys(PF_REPOS).forEach(x=>delete PF_REPOS[x]);
  try{const r=fn==='json'?await pfJson('consigne','texte'):await pfAnnot('consigne',[{text:'x'}],()=>{});return{ok:r}}catch(e){return{m:e.message,s:e.status}}},[fn,CLE])};
const corps=o=>JSON.stringify(o),rep=txt=>corps({candidates:[{content:{parts:[{text:txt}]}}]});
for(const [nom,st,re] of [['401',401,/Clé refusée/],['403',403,/refuse l’accès/],['429 (quota)',429,/Limite gratuite/],['500',500,/indisponible/],['503',503,/indisponible/],['404 (modèle retiré)',404,/plus disponible/]]){
  const r=await gem({status:st,body:corps({error:{message:'refus '+CLE}})});t('Gemini '+nom+' : message clair, sans la clé',re.test(r.m||'')&&!String(r.m).includes(CLE),r);
  t('Gemini '+nom+' : nombre d’appels borné ('+vus.length+')',vus.length<=(st===401||st===403?1:3),vus.length)}
let r=await gem({status:429,body:'{}'},'flux');t('quota en continu : au plus un appel par modèle',vus.length<=6&&/Gemini 429|Limite/.test(r.m||''),[vus.length,r]);
r=await gem({abort:true});t('connexion coupée : message clair, un seul essai',/Connexion à Gemini impossible/.test(r.m||'')&&vus.length===1,[r,vus.length]);
r=await gem({status:200,body:''});t('réponse vide : message clair en français',/illisible ou vide/.test(r.m||''),r);
r=await gem({status:200,body:rep('{pas du json')});t('réponse malformée : message clair',/illisible ou vide/.test(r.m||''),r);
r=await gem({status:200,body:'data: '+rep('a'.repeat(300000))+'\n\n'},'flux');t('réponse trop longue : abandonnée',!r.ok&&/trop longue|Gemini|JSON|abort/i.test(r.m||''),String(r.m).slice(0,80));
r=await gem({redirect:true});t('redirection refusée : la clé ne part pas ailleurs',!r.ok&&vus.every(v=>v.url.startsWith('https://generativelanguage.googleapis.com/')),[r,vus.map(v=>v.url)]);
r=await gem({status:200,body:rep(corps({prof:[{he:'שָׁלוֹם',fr:'<img src=x onerror="window.PWN=1">',phon:'<script>window.PWN=1</script>'}],action:'effacer'}))});
t('clé envoyée en en-tête, jamais dans l’adresse (mode écrit)',vus.length&&vus.every(v=>!v.url.includes(CLE)&&v.h['x-goog-api-key']===CLE),vus.map(v=>v.url));
const inj=await p.evaluate(a=>{const d=document.createElement('div');d.innerHTML=pfBub({id:1,u:{w:'e',raw:'<img src=x onerror="window.PWN=1">'},p:{w:'p',raw:'',ph:pfPh(a.prof)},co:[{faux:'<b onclick=1>a</b>',juste:'<img src=x onerror=window.PWN=1>',pourquoi:'<iframe>'}]});return{n:d.querySelectorAll('img,script,iframe,b[onclick],[onerror]').length,pwn:!!window.PWN}},r.ok||{});
t('réponse piégée : affichée comme du texte, rien n’est exécuté',inj.n===0&&!inj.pwn,inj);
const k=await p.evaluate(()=>pfSansCle('refus wss://x?key=abc123&z avec cle-SECRETE-xyz','cle-SECRETE-xyz'));t('motif de Google affiché sans la clé',!k.includes('SECRETE')&&!k.includes('abc123'),k);
const cle=await p.evaluate(k=>{const out={};pfCfgSet({k:k+'-ancienne'},true);pfCfgSet({k},false);out.session=!!sessionStorage.getItem('hebreu-gemini');out.local=localStorage.getItem('hebreu-gemini');
  out.ancienne=JSON.stringify([Object.entries(localStorage),Object.entries(sessionStorage)]).includes('-ancienne');save();out.progression=(localStorage.getItem('hebreu-quotidien-v1')||'').includes(k);pfCfgSet(null);out.reste=JSON.stringify([Object.entries(localStorage),Object.entries(sessionStorage)]).includes(k);return out},CLE);
t('remplacement efface l’ancienne clé ; hors progression ; suppression totale',cle.session&&!cle.local&&!cle.ancienne&&!cle.progression&&!cle.reste,cle);
await p.evaluate(()=>{location.hash='#/cle'});await p.waitForTimeout(400);
const f=await p.evaluate(()=>({type:document.getElementById('pf-key')?.type,defaut:document.querySelector('[name=pf-dur]:checked')?.value}));
t('champ masqué et conservation limitée à la session par défaut',f.type==='password'&&f.defaut==='t',f);
/* adresses hostiles */
const P='<img src=x onerror=window.PWN=1>';
for(const h of ['#/scenes?l='+P,'#/prof?l='+P+'&s='+P,'#/fiche?id='+P,'#/lecon?id='+P,'#/dico?q='+P,'#/conjuguer?v='+P,'#/'+P,'#/seance?t='+P,'#/atelier/'+P,'#/grammaire/'+P,'#/video/'+P,'#/pdf/'+P,'#/theme?t=javascript:alert(1)','#/__proto__','#/constructor']){
  await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(120)}
const x=await p.evaluate(()=>({pwn:!!window.PWN,n:document.querySelectorAll('[onerror],a[href^="javascript:"]').length,app:document.getElementById('app').children.length}));
t('adresses hostiles : rien d’injecté, l’application reste affichée',!x.pwn&&!x.n&&x.app>0,x);
t('clé absente de la console',!logs.some(l=>l.includes(CLE)),logs.filter(l=>l.includes(CLE)).length);
t('aucune erreur JavaScript',!err.length,err.slice(0,3));
await b.close();console.log(ko?ko+' ÉCHEC(S)':'CHANTIER 8 : TOUT EST BON');process.exit(ko?1:0)})();
