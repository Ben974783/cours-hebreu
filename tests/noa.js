/* Noa (chantier 6) : états reliés au moteur du professeur, dressing, préférences, mode sans avatar, hors connexion des images.
   Événements du moteur appelés directement : ce n'est pas une conversation Gemini réelle. Usage : node tests/noa.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{let ko=0,n=0;const t=(m,ok,d)=>{n++;if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+m+(ok||d===undefined?'':' → '+JSON.stringify(d).slice(0,300)))};
const b=await chromium.launch(),c=await b.newContext({viewport:{width:393,height:852},serviceWorkers:'block'}),p=await c.newPage(),err=[],req=[];
p.on('pageerror',e=>err.push(e.message));p.on('request',r=>req.push(r.url()));
const att=(ms=350)=>p.waitForTimeout(ms),aller=async h=>{await p.evaluate(x=>{location.hash=x},h);await att()};
await p.goto(URL);await att(700);
t('accueil : carte « Apprendre avec Noa » avec la tenue ivoire',await p.evaluate(()=>document.querySelector('.noa-carte figure')?.dataset.tenue==='ivoire'));
t('l’animation n’est pas téléchargée par défaut',!req.some(u=>/accueil\.gif/.test(u)));
await aller('#/noa');t('dressing : quatre tenues proposées',await p.locator('[data-noa-voir]').count()===4);
for(const k of['noire','business','bordeaux','ivoire']){await p.click(`[data-noa-voir="${k}"]`);await att(150);t('aperçu '+k+' et image chargée',await p.evaluate(x=>{const f=document.querySelector('.noa-apercu'),i=f.querySelector('img');return f.dataset.tenue===x&&i.complete&&i.naturalWidth>400},k))}
await p.click('[data-noa-voir="bordeaux"]');await att(150);t('un aperçu ne change pas la tenue avant confirmation',await p.evaluate(()=>noaChoix())==='ivoire');
await p.click('[data-noa-ok]');await att(200);await p.reload();await att(700);t('tenue confirmée, conservée après rechargement',await p.evaluate(()=>noaChoix())==='bordeaux');
t('la préférence est dans la sauvegarde et survit à sa relecture',await p.evaluate(async()=>{await packAll();const f=await faitSauvegarde(S),L=await litSauvegarde(new File([JSON.stringify(f)],'s.json'));return L.n.set.noaTenue==='bordeaux'}));
t('selon l’activité : pro, libre, révision, quotidien',await p.evaluate(()=>{S.set.noaMode='auto';const r=['pro','libre','revision',''].map(noaTenue).join();S.set.noaMode='manuel';return r})==='business,noire,bordeaux,ivoire');
t('une par jour : une des quatre tenues, stable dans la journée',await p.evaluate(()=>{S.set.noaMode='jour';const a=noaTenue('pro'),b=noaTenue('');S.set.noaMode='manuel';return a===b&&a in NOA_TENUES}));
t('valeur inconnue : retour à l’ivoire',await p.evaluate(()=>{S.set.noaTenue='<x>';const r=noaTenue('');S.set.noaTenue='ivoire';return r})==='ivoire');
/* conversation */
await p.evaluate(()=>{localStorage.setItem('hebreu-gemini','CLE-FICTIVE-DE-TEST-0000000000000000000')});await aller('#/libre');
await p.evaluate(()=>packAll());await aller('#/prof?l=l1&s='+await p.evaluate(()=>pfScenes(lessonById('l1'))[0]));await att(700);
const fig=()=>p.evaluate(()=>{const f=document.querySelector('.noa-conv');return f?[f.dataset.etat,f.querySelector('.noa-et').textContent]:null});
t('conversation : Noa à la place de l’illustration',await fig()!==null&&await p.evaluate(()=>pfWho('l1',pfScenes(lessonById('l1'))[0]).n)==='Noa',await p.evaluate(()=>document.querySelector('#app').innerText.slice(0,200)));
for(const[st,att_]of[['co','reflexion'],['ec','ecoute'],['pa','parole'],['fi','reflexion'],['ec','ecoute'],['ho','erreur']]){
  const r=await p.evaluate(x=>{PV={st:'',mute:false};pfState(x);PV=null;return document.querySelector('.noa-conv').dataset.etat},st);t('moteur « '+st+' » → Noa « '+att_+' »',r===att_,r)}
t('micro coupé signalé',await p.evaluate(()=>{PV={mute:true};pfState('ec');PV=null;return document.querySelector('.noa-conv').dataset.etat})==='coupe');
await p.click('[data-noa-plein]');t('plein écran',await p.evaluate(()=>getComputedStyle(document.querySelector('.noa-scene')).position==='fixed'));
await p.keyboard.press('Escape');t('Échap quitte le plein écran',await p.evaluate(()=>!document.querySelector('.noa-scene.plein')));
t('pas de débordement horizontal',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
/* sans avatar */
await aller('#/noa');await p.click('[data-noa-set="noaOn"]');await att(200);await aller('#/');t('sans avatar : plus de carte à l’accueil',await p.locator('.noa').count()===0);
await aller('#/prof?l=l1&s='+await p.evaluate(()=>pfScenes(lessonById('l1'))[0]));await att(500);t('sans avatar : le professeur et son illustration restent',await p.locator('.noa').count()===0&&await p.locator('#pf-artw svg').count()>0);
await p.evaluate(()=>{localStorage.removeItem('hebreu-gemini')});
t('aucune erreur JavaScript',!err.length,err.slice(0,3));console.log(n-ko+'/'+n+' contrôles réussis');await b.close();process.exit(ko?1:0)})();
