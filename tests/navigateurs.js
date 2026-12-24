/* Parcours essentiels sur plusieurs moteurs et appareils SIMULÉS. Ce n'est pas un essai sur iPhone, iPad ou Android réels, ni sur Safari :
   « webkit » est le moteur de Playwright, proche de Safari mais différent.
   Usage : NAVIGATEURS=chromium,firefox,webkit node tests/navigateurs.js [url]   (chromium seul par défaut) */
const P=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
/* pas de waitForFunction : sous WebKit, la politique de sécurité de la page (pas d'eval) le bloque ; evaluate, lui, passe */
const attendre=async(p,f)=>{for(let i=0;i<150;i++){try{if(await p.evaluate(f))return}catch(e){}await p.waitForTimeout(200)}
  throw new Error('page pas prête : '+await p.evaluate(()=>[document.readyState,typeof APP_V,typeof ITEMS,typeof S,document.body.innerText.slice(0,80)].join(' | ')).catch(e=>e.message))};
const M=(process.env.NAVIGATEURS||'chromium').split(',');
const APPAREILS={chromium:['Desktop Chrome','Pixel 7'],firefox:['Desktop Firefox'],webkit:['Desktop Safari','iPhone 13','iPad (gen 7)']};
(async()=>{let ko=0,n=0;const t=(nom,ok,d)=>{n++;if(!ok){ko++;console.log('ÉCHEC '+nom+(d===undefined?'':' → '+JSON.stringify(d).slice(0,300)))}else console.log('ok   '+nom)};
for(const m of M){const b=await P[m].launch();
  for(const a of APPAREILS[m]){const c=await b.newContext({...P.devices[a],serviceWorkers:'block'}),p=await c.newPage(),err=[],q=m+' / '+a+' : ';p.on('pageerror',e=>err.push(e.message));
    /* WebKit réécrit même http://localhost en https à cause de « upgrade-insecure-requests » (sans effet en production, servie en HTTPS) :
       on retire cette seule directive de la page de test, le reste de la politique de sécurité reste appliqué */
    if(m==='webkit')await p.route(u=>u.pathname.endsWith('/')||u.pathname.endsWith('index.html'),async r=>{const x=await r.fetch(),h=await x.text();await r.fulfill({response:x,body:h.replace(/;?\s*upgrade-insecure-requests/,'')})});
    try{await p.goto(URL);await attendre(p,()=>typeof ITEMS==='object'&&Object.keys(ITEMS).length>50);
      for(const h of['#/cours','#/cours/l4','#/inter/i6','#/reviser','#/vocab','#/dico','#/ateliers','#/conjuguer','#/prof','#/sauvegardes','#/reglages','#/']){
        await p.evaluate(x=>{location.hash=x},h);await p.waitForTimeout(350);
        const e=await p.evaluate(()=>({l:document.body.innerText.length,d:document.documentElement.scrollWidth-innerWidth}));
        if(e.l<80||e.d>1)t(q+h+' s’affiche sans débordement',false,e)}
      t(q+'11 écrans parcourus',true);
      t(q+'recherche dans le dictionnaire',await p.evaluate(async()=>{await packAll();DICO=null;const D=dicoBuild();return D.vmap.size>100}));
      await p.evaluate(()=>{startQuiz(buildSession(LESSONS[0].itemIds,6),{kind:'test'})});await p.waitForTimeout(500);
      t(q+'exercice : question affichée et réponse prise en compte',await p.evaluate(()=>{if(!Q)return false;const id=Object.keys(ITEMS)[0];touch(id,true);return!!S.items[id]}));
      await p.reload();await attendre(p,()=>typeof S==='object');
      t(q+'progression conservée après rechargement',await p.evaluate(()=>Object.keys(S.items).length>0));
      t(q+'sauvegarde produite et relue',await p.evaluate(async()=>{await packAll();const f=await faitSauvegarde(S),L=await litSauvegarde(new File([JSON.stringify(f)],'s.json'));return!L.err&&Object.keys(L.n.items).length===Object.keys(S.items).length}));
    }catch(e){t(q+'parcours terminé',false,e.message.split('\n')[0])}
    t(q+'aucune erreur JavaScript',!err.length,err.slice(0,3));await c.close()}
  await b.close()}
console.log(n-ko+'/'+n+' contrôles réussis');process.exit(ko?1:0)})();
