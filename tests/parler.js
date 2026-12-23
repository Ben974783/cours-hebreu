/* « Parler en hébreu » (Claude, ChatGPT) : message adapté, copie réelle, lien. Usage : node tests/parler.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
let ko=0;const t=(n,ok,d)=>{if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+n+(!ok&&d?' · '+d:''))};
(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[393,852,'iPhone'],[820,1180,'iPad'],[1280,800,'Ordinateur']]){
 const c=await b.newContext({viewport:{width:w,height:h},permissions:['clipboard-read','clipboard-write']});for(const u of ['https://claude.ai/**','https://chatgpt.com/**'])await c.route(u,r=>r.fulfill({body:'ok'}));
 const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(500);
 const goh=async x=>{await p.evaluate(x=>go(x),x);await p.waitForTimeout(250)},msg=()=>p.inputValue('#par-msg');
 await goh('#/parler');t(n+' · nouvel utilisateur : Débutant',/niveau : Débutant, leçon 1 /.test(await msg()));
 await p.evaluate(()=>{S.items['l1-w0']={b:0,d:0,seen:1,k:3};S.prog.l19={sec:'dialog'};S.hist.push({kind:'lesson',ref:'l19',t:Date.now()});save();PAR.l=null});
 await goh('#/reviser');t(n+' · carte dans Réviser',await p.isVisible('.par-card'));
 await p.click('.par-card');await p.waitForTimeout(250);await p.click('.pf-alt');await p.waitForTimeout(250);let m=await msg();
 t(n+' · leçon en cours détectée',/Faux débutant, leçon 19 /.test(m),m.slice(0,300));t(n+' · mots difficiles inclus',/rate souvent[^\n]*אֲנִי \(je\)/.test(m));t(n+' · temps limités au présent',/seulement le présent/.test(m));
 await p.selectOption('[data-par=sc]','cafe');await p.selectOption('[data-par=g]','f');m=await msg();t(n+' · situation et genre pris en compte',/serveur/.test(m)&&/une femme/.test(m)&&/bloquée/.test(m));
 for(const [k,nom,u] of [['claude','Claude','https://claude.ai/new'],['gpt','ChatGPT','https://chatgpt.com/']]){
  await p.evaluate(()=>navigator.clipboard.writeText(''));
  const [pop]=await Promise.all([c.waitForEvent('page'),p.click(`[data-par-go="${k}"]`)]);await pop.waitForLoadState();
  t(n+' · '+nom+' s’ouvre',pop.url()===u,pop.url());await pop.close();
  t(n+' · message réellement copié ('+nom+')',(await p.evaluate(()=>navigator.clipboard.readText())).replace(/\r/g,'')===m);
  t(n+' · confirmation '+nom,(await p.textContent('#par-st')).includes('dans '+nom+'.'))}
 t(n+' · pas de débordement',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await p.reload();await p.waitForTimeout(500);t(n+' · choix féminin conservé',await p.evaluate(()=>S.set.parG==='f'));
 for(const [r,x] of [['debutant/d2','Débutant, leçon 2 '],['inter/i6','Intermédiaire, leçon 6 '],['plus/ip3','Intermédiaire plus, leçon 3 '],['avance/ia2','Avancé, leçon 2 ']]){await goh('#/'+r);await p.click('.par-card');await p.waitForTimeout(200);await p.click('.pf-alt');await p.waitForTimeout(250);t(n+' · depuis '+r,(await msg()).includes('niveau : '+x),(await msg()).slice(150,300))}
 const bad=await p.evaluate(()=>[...DEB,...LESSONS,...interAll().filter(l=>!l.soon)].filter(l=>{PAR.l=l.id;const m=parMessage();return/undefined|null|<[a-z]/.test(m)||m.length>3500}).map(l=>l.id));t(n+' · messages corrects pour toutes les leçons',!bad.length,bad.join());
 t(n+' · aucune erreur JavaScript',!errs.length,errs.join());await c.close()}
await b.close();console.log(ko?ko+' échec(s)':'tous les tests passent');process.exit(ko?1:0)})()
