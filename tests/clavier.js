/* Clavier ouvert : sur les écrans où l'on écrit, question, champ et « Vérifier » visibles sans défiler.
   Le clavier est imité en réduisant la hauteur de la fenêtre ; ce n'est pas un iPhone réel. */
const{chromium}=require('playwright');let n=0,ko=0;const t=(nom,ok,d)=>{n++;if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+nom+(ok||d===undefined?'':' '+JSON.stringify(d)))};
(async()=>{const b=await chromium.launch(),err=[];
const mesure=p=>p.evaluate(()=>{const w=document.querySelector('.q-wrap'),vu=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.height>0&&r.top>=0&&r.bottom<=innerHeight+1};
  return{defile:w.scrollHeight-w.clientHeight,champ:vu(document.querySelector('#tin')),bouton:vu(document.querySelector('#check')),carte:vu(document.querySelector('.q-card')),noa:!document.querySelector('.noa-cote')?null:vu(document.querySelector('.noa-cote .noa-vivant')),recouvre:(()=>{const a=document.querySelector('.noa-cote .noa-vivant');if(!a)return false;const r=a.getBoundingClientRect();return['.q-card','#tin','#check','.back','.q-count'].some(s=>{const e=document.querySelector(s);if(!e)return false;const x=e.getBoundingClientRect();return r.left<x.right-1&&x.left<r.right-1&&r.top<x.bottom-1&&x.top<r.bottom-1})})(),classe:document.documentElement.className}});
/* largeur, hauteur sans clavier, hauteur restante avec le clavier (zones de sécurité déduites) */
for(const[nom,w,h,hk]of[['iPhone 15',393,759,400],['iPhone SE',375,647,330],['iPhone Pro Max',430,840,450],['iPad debout',820,1150,760],['iPad couché',1180,790,390]]){
  const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,reducedMotion:'no-preference',serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>err.push(e.message));
  await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>typeof packAll==='function');await p.evaluate(()=>packAll());
  for(const[cas,q]of[['phrase longue',{lab:null}],['dictée',{dict:true}],['phrase à compléter',{base:true}]]){
    await p.setViewportSize({width:w,height:h});await p.evaluate(q=>{document.activeElement&&document.activeElement.blur();S.resume=null;
      const l=Object.values(ITEMS).filter(x=>x.he&&x.fr.length<=110).sort((a,b)=>b.fr.length-a.fr.length)[0];
      startQuiz([{t:'type',item:l,target:l.he,prompt:l.fr,label:'Écris la phrase en hébreu',dict:q.dict,base:q.base?l.he:undefined}],{title:'Essai',back:'#/'})},q);
    await p.waitForSelector('#tin');await p.focus('#tin');await p.setViewportSize({width:w,height:hk});await p.waitForTimeout(500);
    const m=await mesure(p);t(`${nom}, ${cas} : tout tient sans défiler`,m.defile<=1&&m.champ&&m.bouton&&m.carte&&m.noa===true&&!m.recouvre,m);
    await p.fill('#tin','אני');await p.click('#check');await p.setViewportSize({width:w,height:h});await p.waitForTimeout(600);
    t(`${nom}, ${cas} : « Vérifier » répond au premier toucher et l’écran normal revient`,await p.evaluate(()=>!!document.querySelector('.feedback')&&!document.documentElement.classList.contains('clavier')))}
  await p.evaluate(()=>{S.resume=null;const l=Object.values(ITEMS).find(x=>x.he&&x.fr.length>40);startQuiz([{t:'type',item:l,target:l.he,prompt:l.fr,label:'Écris la phrase en hébreu'}],{title:'Essai',back:'#/'})});
  await p.click('[data-act=kbtoggle]');await p.waitForTimeout(500);const m=await mesure(p);
  t(`${nom}, clavier hébreu de l’application : tout tient sans défiler`,m.defile<=1&&m.champ&&m.bouton,m);
  await c.close()}
t('aucune erreur JS',!err.length,err);await b.close();console.log(n-ko+'/'+n+' contrôles réussis');process.exit(ko?1:0)})();
