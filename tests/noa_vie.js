/* Noa animée (V95) : chargement à la demande, états pédagogiques, démonstration, préférences, replis et hors connexion.
   Chromium dans la machine de test : ni iPhone réel, ni conversation Gemini, ni voix hébraïque réelle. Usage : node tests/noa_vie.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{let ko=0,n=0;const t=(m,ok,d)=>{n++;if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+m+(ok||d===undefined?'':' → '+JSON.stringify(d).slice(0,300)))};
const b=await chromium.launch();
const page=async(o={})=>{const c=await b.newContext({viewport:{width:393,height:852},serviceWorkers:'block',...o.ctx}),p=await c.newPage(),err=[],req=[];
  p.on('pageerror',e=>err.push(e.message));p.on('request',r=>req.push(r.url()));if(o.avant)await o.avant(p);await p.goto(URL);await p.waitForTimeout(600);return{c,p,err,req}};
const quiz=p=>p.evaluate(async()=>{await packAll();Q=null;S.resume=null;startQuiz(buildSession(lessonById('l1').itemIds,8),{kind:'test',ref:'',label:'Essai'})});
const vie=p=>p.waitForFunction(()=>NOA_VIE.m&&document.querySelector('.noa-toile')&&document.querySelector('.noa-toile').isConnected,null,{timeout:20000}).then(()=>true,()=>false);
const v7=r=>r.filter(u=>/noa\/v7\//.test(u)).length;
{const{c,p,err,req}=await page();
  t('accueil : rien de l’animation n’est téléchargé',v7(req)===0);
  await quiz(p);t('exercice : Noa animée à côté de la question',await vie(p));
  const etat=()=>p.evaluate(()=>[document.querySelector('.noa-cote')?.dataset.peda,document.querySelectorAll('.noa-cote').length,document.querySelectorAll('.noa-toile').length]);
  t('attente : « À toi »',JSON.stringify(await etat())==='["attente",1,1]',await etat());
  await p.evaluate(()=>answer(true,Q.qs[Q.i]));await p.waitForTimeout(500);t('bonne réponse : « Bravo »',(await etat())[0]==='reussite',await etat());
  t('expression de réussite appliquée',await p.evaluate(()=>NOA_VIE.m.avatar.current)==='smile90');
  await p.evaluate(()=>{nextQ();answer(false,Q.qs[Q.i])});await p.waitForTimeout(500);t('mauvaise réponse : « Correction »',(await etat())[0]==='correction',await etat());
  await p.evaluate(()=>nextQ());await p.waitForTimeout(400);t('question suivante : un seul moteur, un seul dessin',(await etat())[2]===1&&(await etat())[0]==='attente',await etat());
  t('bouton « Continuer » visible sans défiler',await p.evaluate(()=>{const b=document.querySelector('#nx')||document.querySelector('#check');return!b||b.hidden||b.getBoundingClientRect().bottom<=innerHeight+1}));
  t('pas de débordement horizontal',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await p.evaluate(()=>{location.hash='#/cours/l1'});await p.waitForTimeout(600);t('leçon : « Explication »',(await etat())[0]==='explication',await etat());
  /* la voix de l'application ne donne aucun minutage : bouche au repos pendant la lecture */
  const r=await p.evaluate(async()=>{noaPeda('mot');await new Promise(r=>setTimeout(r,600));return NOA_VIE.m.avatar.lastRendered});
  t('lecture d’un mot : bouche au repos',r.to==='rest'&&(r.from==='rest'||r.weight===1),r);
  await p.evaluate(()=>{location.hash='#/noa'});await p.waitForTimeout(600);await vie(p);await p.click('[data-noa-demo]');await p.waitForTimeout(2200);
  const d=()=>p.evaluate(()=>({joue:!!noaDemo&&!noaDemo.a.paused,pose:NOA_VIE.m.avatar.lastRendered.to,t:noaDemo?noaDemo.a.currentTime:null,etat:NOA_VIE.m.avatar.state}));
  const poses=new Set();for(let i=0;i<8;i++){await p.waitForTimeout(230);poses.add((await d()).pose)}
  t('démonstration : le son avance et les lèvres bougent',(await d()).t>2&&poses.size>=3,[...poses]);
  await p.evaluate(()=>noaDemo.a.pause());await p.waitForTimeout(500);t('pause : bouche au repos',(await d()).pose==='rest'&&(await d()).etat==='idle',await d());
  await p.evaluate(()=>noaDemo.a.play());await p.waitForTimeout(600);t('reprise : les lèvres repartent',(await d()).etat==='speaking',await d());
  await p.evaluate(()=>{window.__a=noaDemo.a;location.hash='#/'});await p.waitForTimeout(600);
  t('changement d’écran : le son s’arrête et le moteur se met en pause',await p.evaluate(()=>!noaDemo&&__a.paused&&!document.querySelector('.noa-toile')));
  await p.evaluate(()=>{NOA_VIE.delai=1500;clearTimeout(NOA_VIE.fin);NOA_VIE.fin=0;NOA_VIE.monter()});await p.waitForTimeout(2200);t('après un long moment hors écran (3 min, raccourci ici) : mémoire du moteur libérée',await p.evaluate(()=>NOA_VIE.m===null));
  /* moteur lissé (V9) par défaut, V7 au choix */
  await p.evaluate(()=>{location.hash='#/noa'});await p.waitForTimeout(500);await vie(p);
  await p.click('.noa-av summary');await p.click('[data-noa-set="noaHD"]');await p.waitForTimeout(500);await vie(p);
  t('V40 décochée : retour au moteur lissé V9',await p.evaluate(()=>NOA_VIE.m.avatar.constructor.name)==='NoaAvatarV9');
  await p.click('[data-noa-set="noaLisse"]');await p.waitForTimeout(500);await vie(p);
  t('bouche lissée désactivée : retour au moteur V7',await p.evaluate(()=>NOA_VIE.m.avatar.constructor.name)==='NoaAvatarV7');
  await p.click('[data-noa-set="noaLisse"]');await p.waitForTimeout(500);await vie(p);
  /* conversation : Noa reste visible et sa bouche suit le volume (son de synthèse, sans Gemini) */
  await p.evaluate(()=>{pfCfgSet({k:'CLE-FICTIVE-DE-TEST-0000000000000000000',live:'modele-fictif',txt:'modele-fictif',txts:['modele-fictif']},true);location.hash='#/prof?l=l1&s='+pfScenes(lessonById('l1'))[0]});await p.waitForTimeout(600);await vie(p);
  await p.evaluate(()=>{document.getElementById('pf-log').innerHTML='<p style="height:2000px">texte</p>';window.scrollTo(0,900)});await p.waitForTimeout(500);
  const rect=await p.evaluate(()=>{const r=document.querySelector('.noa-conv').getBoundingClientRect();return[r.top,r.bottom,innerHeight,scrollY]});t('conversation défilée : Noa reste à l’écran',rect[3]>500&&rect[0]>=-1&&rect[1]<=rect[2]*.55,rect);
  const son=async ampli=>p.evaluate(async a=>{const ctx=window.__ctx=window.__ctx||new AudioContext();await ctx.resume();const b=ctx.createBuffer(1,24000,24000),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.floor(i/3000)%2?a:0)*Math.sin(i/9);noaParle(ctx,b,ctx.currentTime);const vues=new Set();for(let i=0;i<14;i++){await new Promise(r=>setTimeout(r,70));vues.add(NOA_VIE.m.avatar.current)}return[...vues]},ampli);
  const parle=await son(.5);t('la bouche s’ouvre avec le son et se ferme dans les silences',parle.includes('rest')&&parle.length>=2,parle);
  await p.waitForTimeout(900);t('après le son : bouche fermée, plus de minuterie',await p.evaluate(()=>NOA_VIE.m.avatar.current==='rest'&&!noaBoucheT));
  await p.evaluate(()=>{const b=__ctx.createBuffer(1,48000,24000);b.getChannelData(0).fill(.4);noaParle(__ctx,b,__ctx.currentTime);noaTais()});await p.waitForTimeout(200);t('interruption : bouche fermée tout de suite',await p.evaluate(()=>NOA_VIE.m.avatar.current==='rest'&&!noaBoucheT));
  t('image allégée et cadence réduite au repos',await p.evaluate(()=>NOA_VIE.m.avatar.canvas.width<=400&&NOA_VIE.m.avatar.maxFPS<=15));
  await p.evaluate(()=>localStorage.removeItem('hebreu-gemini'));
  /* préférences */
  await p.evaluate(()=>{location.hash='#/noa'});await p.waitForTimeout(500);await vie(p);
  await p.$eval('[data-noa-force]',e=>{e.value=50;e.dispatchEvent(new Event('change',{bubbles:true}))});
  t('intensité réglée et appliquée',await p.evaluate(()=>S.set.noaInt===50&&NOA_VIE.m.avatar.intensity===.5));
  t('voix désactivée : Noa muette, sans toucher au reste',await p.evaluate(()=>{document.querySelector('[data-noa-set=noaSon]').click();const r=noaMuette()&&S.set.noaSon===false;document.querySelector('[data-noa-set=noaSon]').click();return r&&!noaMuette()}));
  await p.click('[data-noa-set="noaVie"]');await p.waitForTimeout(500);t('animations désactivées : portrait fixe et moteur arrêté',await p.evaluate(()=>!NOA_VIE.m&&!document.querySelector('.noa-toile')));
  await p.click('[data-noa-set="noaVie"]');await p.waitForTimeout(500);t('animations réactivées',await vie(p));
  await p.click('[data-noa-set="noaPetit"]');await quiz(p);await p.waitForTimeout(600);t('affichage réduit',await p.evaluate(()=>document.querySelector('.noa-cote.petit .noa-vivant').getBoundingClientRect().width<=60));
  await p.evaluate(()=>{S.set.noaOn=false;save();nextQ();renderQ()});await p.waitForTimeout(600);t('Noa masquée : ni portrait ni dessin',await p.evaluate(()=>!document.querySelector('.noa-cote,.noa-toile')));
  t('aucune erreur JavaScript',!err.length,err.slice(0,3));await c.close()}
for(const[nom,o]of[['mouvement réduit (système)',{ctx:{reducedMotion:'reduce'}}],['mode économie',{avant:p=>p.addInitScript(()=>Object.defineProperty(navigator,'connection',{value:{saveData:true},configurable:true}))}]]){
  const{c,p,err,req}=await page(o);await quiz(p);await p.waitForTimeout(1500);
  t(nom+' : portrait fixe, rien de l’animation n’est téléchargé',v7(req)===0&&await p.locator('.noa-cote img').count()===1&&!err.length,[v7(req),err]);await c.close()}
{const{c,p,err}=await page({avant:p=>p.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k==='webgl'?null:g.call(this,k,...a)}})});
  await quiz(p);t('sans WebGL : repli sur le moteur V6',await vie(p)&&await p.evaluate(()=>!NOA_VIE.m.avatar.motionAvailable)&&!err.length,err);await c.close()}
{const{c,p,err}=await page({avant:p=>p.route(/noa\/v7\/atlas-vowels/,r=>r.abort())});
  await quiz(p);await p.waitForTimeout(2500);t('image d’animation manquante : portrait fixe, exercice intact',await p.evaluate(()=>NOA_VIE.ko&&!document.querySelector('.noa-toile')&&!!document.querySelector('.noa-cote img')&&document.querySelectorAll('.q-wrap').length===1)&&!err.length,err);await c.close()}
{const c=await b.newContext({viewport:{width:393,height:852}}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
  await p.goto(URL);await p.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:60000});await quiz(p);await vie(p);
  await p.waitForFunction(async()=>(await(await caches.open('noa-v7')).keys()).length>=8,null,{timeout:20000}).catch(()=>{});
  await c.setOffline(true);await p.reload();await p.waitForTimeout(1500);await quiz(p);t('hors connexion, après une première utilisation : Noa reste animée',await vie(p)&&!err.length,err);await c.close()}
/* V12 : option d'essai, chargée seulement si choisie, repli sur le moteur habituel */
{const{c,p,err,req}=await page({});await p.evaluate(()=>{S.set.noaHD=false;save()});await quiz(p);await vie(p);t('V12 non choisie : rien de noa/v12 n’est chargé',!req.some(u=>String(u.url?u.url():u).includes('/noa/v12/')));
  await p.evaluate(()=>{S.set.noaHD=false;S.set.noaNet=true;save();NOA_VIE.liberer();nextQ();renderQ()});t('V12 choisie : Noa animée par le moteur V12',await vie(p)&&await p.evaluate(()=>NOA_VIE.m.avatar.constructor.name==='NoaAvatarV12')&&!err.length,[err,await p.evaluate(()=>NOA_VIE.m&&NOA_VIE.m.avatar.constructor.name)]);await c.close()}
{const{c,p,err}=await page({avant:p=>p.route(/noa\/v12\//,r=>r.abort())});await p.evaluate(()=>{S.set.noaHD=false;S.set.noaNet=true;save()});await quiz(p);
  t('V12 indisponible : repli sur le moteur habituel',await vie(p)&&await p.evaluate(()=>NOA_VIE.m.avatar.constructor.name==='NoaAvatarV9')&&!err.length,err);await c.close()}
/* V40 : essai, chargé seulement si choisi, quatre poses de plus, démonstration animée, repli */
{const{c,p,err,req}=await page({});await quiz(p);await vie(p);t('V62 (dérivé de V40) par défaut, sans rien cocher',await p.evaluate(()=>NOA_VIE.m.avatar.constructor.name==='NoaAvatarLiveV45'));
  await p.evaluate(()=>{NOA_VIE.liberer();nextQ();renderQ()});const ok=await vie(p);const m=await p.evaluate(()=>NOA_VIE.m&&{n:NOA_VIE.m.avatar.constructor.name,e:NOA_VIE.m.avatar.states.size,r:NOA_VIE.m.avatar.renderer});
  t('par défaut : moteur V62 (dérivé de V40), 34 poses',ok&&m.n==='NoaAvatarLiveV45'&&m.e===34&&!err.length,[m,err]);
  const d=await p.evaluate(async()=>{const a=NOA_VIE.m.avatar,piste=[{t:0,pose:'rest'},{t:.3,pose:'M'},{t:.6,pose:'A55'},{t:1,pose:'rest'}];const cle=Object.keys(piste[0]).join();const T=await (await fetch(new URL('noa/v7/noa-timeline.json',document.baseURI))).json();
    const l=Array.isArray(T)?T:T.track||T.cues;a.offlineTrack=a.states&&l;const px=[];for(const x of [.4,1.2,2.5]){a.offlineTime=x;a.render('rest','rest',0,0);px.push(a.canvas.toDataURL().length)}a.offlineTrack=null;return{px,warp:a.warpBackend||null}});
  t('V40 : la bouche change le long de la démonstration',new Set(d.px).size>1&&!err.length,[d,err]);await c.close()}
{const{c,p,err}=await page({avant:p=>p.route(/noa\/v40\//,r=>r.abort())});await p.evaluate(()=>{S.set.noaHD=true;save()});await quiz(p);
  t('V40 indisponible : repli sur le moteur habituel',await vie(p)&&await p.evaluate(()=>NOA_VIE.m.avatar.constructor.name==='NoaAvatarV9')&&!err.length,err);await c.close()}
await b.close();console.log(n-ko+'/'+n+' contrôles réussis');process.exit(ko?1:0)})();
