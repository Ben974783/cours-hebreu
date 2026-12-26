/* Navigation rapide pendant le chargement des paquets : jamais d'écran « Chargement du contenu… » qui reste, reprise après un fichier
   manquant, lien « Aller au contenu ». Réseau ralenti et fichier coupé : simulés par interception, sans service worker. */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{let ko=0,n=0;const t=(m,ok,d)=>{n++;if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+m+(ok||d===undefined?'':' → '+JSON.stringify(d).slice(0,400)))};
const b=await chromium.launch(),ouvrir=async(regle)=>{const c=await b.newContext({viewport:{width:375,height:667},serviceWorkers:'block'}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));if(regle)await regle(p);
  await p.goto(URL);await p.waitForFunction(()=>typeof route==='function'&&document.querySelector('#app').children.length>0,null,{timeout:30000});return{c,p,err}};
const lent=p=>p.route(/\/(inter_|plus_|avance_|fiches|mots|dico|conjug|verbes|ateliers_|pro_|prof|centre|prononcer)[^/]*\.js/,async r=>{await new Promise(x=>setTimeout(x,120+Math.random()*500));await r.continue()});
const ROUTES=['#/','#/cours','#/vocab','#/reviser','#/reglages','#/dico','#/ateliers','#/mots','#/plus','#/avance','#/inter','#/conjuguer','#/scenes','#/prononcer','#/mots/food','#/niveaux','#/debutant','#/carnet','#/sons','#/competences'];
const fin=async(p,h)=>{await p.evaluate(h=>{location.hash=h},h);await p.waitForFunction(()=>!document.querySelector('.pk-wait')&&!document.querySelector('#app').hasAttribute('aria-busy'),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(400);
  return p.evaluate(()=>({h:location.hash,attente:!!document.querySelector('.pk-wait'),occupe:document.querySelector('#app').hasAttribute('aria-busy'),titre:(document.querySelector('#app h1')||{}).textContent||'',texte:document.querySelector('#app').innerText.length}))};
let graine=7;const alea=n=>{graine=(graine*48271)%2147483647;return graine%n};
for(let serie=1;serie<=3;serie++){const{c,p,err}=await ouvrir(lent);
  /* cas d'origine : une rubrique lourde, puis aussitôt une rubrique déjà prête */
  await p.evaluate(()=>{location.hash='#/dico'});await p.waitForTimeout(20);let e=await fin(p,'#/reglages');await p.waitForTimeout(1500);e=await fin(p,'#/reglages');
  t(`série ${serie} : rubrique lourde quittée aussitôt, le nouvel écran reste`,!e.attente&&!e.occupe&&/Réglages/.test(e.titre),e);
  for(let i=0;i<60;i++){const h=ROUTES[alea(ROUTES.length)];await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(alea(4)*60)}
  e=await fin(p,'#/cours');await p.waitForTimeout(1500);e=await fin(p,'#/cours');
  t(`série ${serie} : 60 changements rapides, aucun écran bloqué`,!e.attente&&!e.occupe&&e.texte>200,e);
  const vides=[];for(const h of ROUTES){const x=await fin(p,h);if(x.attente||x.occupe||x.texte<30)vides.push([h,x])}
  t(`série ${serie} : les ${ROUTES.length} rubriques s'affichent ensuite`,!vides.length,vides.slice(0,3));
  t(`série ${serie} : aucune erreur JavaScript`,!err.length,err.slice(0,4));await c.close()}
/* un fichier coupé une seule fois : relance automatique */
{let coupes=0;const{c,p}=await ouvrir(p=>p.route(/\/dico\.js/,r=>coupes++?r.continue():r.abort()));await p.evaluate(()=>{location.hash='#/dico'});await p.waitForTimeout(4000);
  const e=await fin(p,'#/dico');t('fichier manquant une fois : relance automatique, la rubrique s’ouvre',coupes>=2&&!e.attente&&e.texte>200&&!/indisponible/.test(e.titre),{coupes,...e});await c.close()}
/* fichier toujours absent : message et bouton, pas de boucle, les autres rubriques restent utilisables */
{let coupes=0;const{c,p}=await ouvrir(p=>p.route(/\/dico\.js/,r=>{coupes++;return r.abort()}));await p.evaluate(()=>{location.hash='#/dico'});await p.waitForTimeout(5000);
  let e=await fin(p,'#/dico');t('fichier toujours absent : message et « Réessayer », une seule relance',/Contenu indisponible/.test(e.titre)&&!!await p.$('#app [data-act=reload]')&&coupes<=3,{coupes,...e});
  e=await fin(p,'#/reglages');t('les autres rubriques restent utilisables',/Réglages/.test(e.titre),e);await c.close()}
/* « Aller au contenu » */
{const{c,p}=await ouvrir();for(const h of['#/cours','#/vocab','#/reglages','#/mots']){await fin(p,h);await p.focus('a.skip');await p.keyboard.press('Enter');await p.waitForTimeout(300);
    const x=await p.evaluate(()=>({h:location.hash,dedans:document.querySelector('#app').contains(document.activeElement)}));t(`« Aller au contenu » sur ${h} : reste sur la page, focus dans le contenu`,x.h===h&&x.dedans,x)}
  await c.close()}
/* les cinq onglets depuis chaque sous-page : l'adresse ET l'écran doivent suivre, même si l'onglet est déjà « actif » */
{const{c,p,err}=await ouvrir();await p.evaluate(()=>packAll());const ids=await p.evaluate(()=>({l:LESSONS[0].id,d:DEB[0].id,i:INTER[0].id,t:THEMES[0].id,f:FICHES[0].id,a:ATELIERS[0].id}));
  const PAGES=['#/cours/'+ids.l,'#/cours/'+ids.l+'/dialog','#/cours/faux','#/debutant','#/debutant/'+ids.d,'#/inter','#/inter/'+ids.i,'#/plus','#/avance','#/niveaux','#/vocab/mots','#/vocab/pdf','#/vocab/t/'+ids.t,'#/vocab/f/'+ids.f,'#/dico',
    '#/ateliers','#/atelier/'+ids.a,'#/conjuguer','#/scenes','#/libre','#/bilan-prof','#/erreurs','#/prononcer','#/cle','#/reglages','#/sons','#/sauvegardes','#/telechargements','#/diagnostic','#/confidentialite','#/reviser','#/competences','#/carnet','#/seance','#/pro','#/mots','#/mots/food','#/noa'];
  const fautes=[];let clics=0;
  for(const de of PAGES){for(let i=0;i<5;i++){await fin(p,de);const a=p.locator('#nav a').nth(i);if(!await a.isVisible())continue;const href=await a.getAttribute('href');await a.click();clics++;await p.waitForTimeout(150);
      const x=await p.evaluate(()=>({h:location.hash||'#/',cur:(document.querySelector('#nav a[aria-current]')||{getAttribute:()=>null}).getAttribute('href'),texte:document.querySelector('#app').innerHTML.slice(0,4000)}));
      await fin(p,'#/sons');await fin(p,href);const ref=await p.evaluate(()=>(document.querySelector('#app h1')||{}).textContent||'');await fin(p,de);await a.click();await p.waitForTimeout(250);
      const titre=await p.evaluate(()=>(document.querySelector('#app h1')||{}).textContent||'');
      if(x.h!==href||x.cur!==href||titre!==ref)fautes.push({de,href,h:x.h,cur:x.cur,titre,ref})}}
  t(`onglets depuis ${PAGES.length} sous-pages (${clics} clics) : la bonne page s'affiche`,clics>100&&!fautes.length,fautes.slice(0,4));
  await fin(p,'#/cours');await p.evaluate(()=>window.scrollTo(0,600));await p.click('#nav a[href="#/cours"]');await p.waitForTimeout(900);t('onglet de la page déjà ouverte : remonte en haut',await p.evaluate(()=>scrollY===0&&location.hash==='#/cours'));
  t('sous-pages : aucune erreur JavaScript',!err.length,err.slice(0,4));await c.close()}
await b.close();console.log(`${n-ko}/${n} contrôles réussis`);process.exit(ko?1:0)})();
