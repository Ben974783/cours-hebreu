/* « Mes premiers mots » : les dix jeux sont réellement joués (réponses justes et fausses), progression, sauvegarde, sans voix, hors ligne.
   Chromium par défaut, WebKit dans le travail CI « navigateurs » (NAVIGATEURS=chromium,webkit) : ni iPhone réel, ni voix hébraïque réelle (simulée). */
const {chromium,webkit}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{let ko=0,n=0;const t=(m,ok,d)=>{n++;if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+m+(ok||d===undefined?'':' → '+JSON.stringify(d).slice(0,300)))};
const FAUSSE_VOIX=()=>{const v={lang:'he-IL',name:'Carmit (test)',localService:true};window.__dit=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[v],speak:u=>{__dit.push(u.text);setTimeout(()=>u.onend&&u.onend(),10)},cancel(){},pause(){},resume(){},addEventListener(){},speaking:false}});window.SpeechSynthesisUtterance=function(t){this.text=t}};
/* joue la question affichée ; juste=false : une mauvaise réponse */
const jouer=(p,juste)=>p.evaluate(async juste=>{const attendre=ms=>new Promise(r=>setTimeout(r,ms)),clic=s=>document.querySelector(s).click();
  const q=MQ.qs[MQ.i],u=MQ.u,w=q.w&&mw(u,q.w);
  const poser=cible=>{const ordre=[],pris=new Set();cible.forEach(x=>{const k=q.b.findIndex((y,i)=>y===x&&!pris.has(i));pris.add(k);ordre.push(k)});if(!juste)ordre.reverse();ordre.forEach(k=>clic(`[data-mw=bloc][data-i="${k}"]`));clic('[data-mw=valide]')};
  if(q.g==='decouvrir'){clic('[data-mw=vu]');return q.g}
  if(q.g==='memoire'){for(const k of q.set){for(const n of q.c.map((c,i)=>c[0]===k?i:-1).filter(i=>i>=0))clic(`[data-mw=carte][data-i="${n}"]`)}}
  else if(q.g==='lettres')poser(w.he.match(/[\u05d0-\u05ea][\u0591-\u05c7]*/g));
  else if(q.g==='phrase')poser(mPhraseDe(u,w,q.i).blocs);
  else{if(q.g==='scene'&&!q.e){if(!juste){clic(`[data-mw=opt][data-i="${q.o.findIndex(k=>k!==q.w)}"]`);return'scene-faux'}clic(`[data-mw=opt][data-i="${q.o.indexOf(q.w)}"]`);return'scene-trouve'}
    if(q.g==='scene')poser(mPhraseDe(u,w,mIsc(u)).blocs);else clic(`[data-mw=opt][data-i="${q.o.findIndex(k=>(k===q.w)===juste)}"]`)}
  const fb=document.querySelector('.mw-fb');if(!fb)return q.g+':pas de retour';const bon=fb.classList.contains('ok');clic('[data-mw=suite]');return q.g+':'+(bon?'ok':'ko')},juste);
const finir=async(p,max=80)=>{const vus=[];for(let i=0;i<max;i++){if(await p.evaluate(()=>!MQ||MQ.i>=MQ.qs.length))break;vus.push(await jouer(p,true))}return vus};
const aller=async(p,h)=>{await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(250)};
const M=(process.env.NAVIGATEURS||'chromium').split(',');
for(const[nomNav,moteur]of[['Chromium',chromium],['WebKit',webkit]].filter(x=>M.includes(x[0].toLowerCase()))){const b=await moteur.launch(),c=await b.newContext({viewport:{width:375,height:667},serviceWorkers:'block'}),p=await c.newPage(),err=[],req=[];
  p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));p.on('request',r=>req.push(r.url()));await p.addInitScript(FAUSSE_VOIX);
  /* WebKit réécrit http://localhost en https (« upgrade-insecure-requests », sans effet en production) : même contournement que tests/navigateurs.js */
  const sansMaj=async pg=>{if(nomNav==='WebKit')await pg.route(u=>u.pathname.endsWith('/')||u.pathname.endsWith('index.html'),async r=>{const x=await r.fetch(),h=await x.text();await r.fulfill({response:x,body:h.replace(/;?\s*upgrade-insecure-requests/,'')})})};await sansMaj(p);
  await p.goto(URL);await p.waitForFunction(()=>typeof S==='object'&&typeof route==='function'&&document.querySelector('#app').children.length>0,null,{timeout:30000}).catch(async()=>console.log('DIAGNOSTIC démarrage',JSON.stringify({err:err.slice(0,5),req:req.length,derniers:req.slice(-4),page:await p.evaluate(()=>[document.readyState,typeof S,typeof route,typeof APP_V,(document.querySelector('#app')||{}).innerHTML?.slice(0,200),document.body.innerText.slice(0,200)]).catch(e=>e.message)})));await p.waitForTimeout(500);const N=nomNav+' · ';
  t(N+'rien du parcours n’est chargé au démarrage',!req.some(u=>/mots(_data)?\.(js|css)/.test(u)));
  await aller(p,'#/debutant');const lien=await p.waitForSelector('a[href="#/mots"]',{timeout:15000}).then(()=>true,()=>false);
  t(N+'entrée dans le niveau Débutant',lien,lien?undefined:{err:err.slice(0,3),h:await p.evaluate(()=>location.hash+' | '+document.querySelector('#app').innerText.slice(0,200))});
  if(lien)await p.click('a[href="#/mots"]');else await aller(p,'#/mots');await p.waitForSelector('.mw-univ');t(N+'seize univers ouverts',await p.evaluate(()=>document.querySelectorAll('.mw-u').length===16&&document.querySelectorAll('a.mw-u').length===16));
  await p.click('a.mw-u[href="#/mots/food"]');await p.waitForSelector('.mw-grid');t(N+'dix mots, identifiants uniques présents dans le vocabulaire',await p.evaluate(()=>MOTS.food.length===10&&new Set(MOTS.food.map(motsId)).size===10&&MOTS.food.every(w=>ITEMS[motsId(w)]&&ITEMS[motsId(w)].he===w.he)),await p.evaluate(()=>MOTS.food.filter(w=>!ITEMS[motsId(w)]||ITEMS[motsId(w)].he!==w.he).map(w=>w.k)));
  t(N+'seuls les quatre mots absents sont ajoutés au vocabulaire',await p.evaluate(()=>Object.keys(ITEMS).filter(k=>k.startsWith('mots-')).sort().join()==='mots-arnav,mots-orez,mots-rats,mots-yashen'));
  t(N+'aucun défilement horizontal',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  /* séances 1 et 2 */
  await aller(p,'#/mots/food/s1');let v=await finir(p);t(N+'séance 1 jouée jusqu’au bout',v.length>15&&v.every(x=>/decouvrir|memoire|scene-|:ok/.test(x))&&await p.$('.mw-fb')===null,v);
  t(N+'5 mots découverts et comptés une seule fois',await p.evaluate(()=>mStats('food').dec===5&&new Set(S.prog['mots-food'].seen).size===S.prog['mots-food'].seen.length));
  await aller(p,'#/mots/food');await aller(p,'#/mots/food/s2');v=await finir(p);t(N+'séance 2 jouée',await p.evaluate(()=>mStats('food').dec===10),v);
  /* chaque jeu, juste puis faux */
  for(const g of ['motimg','imgmot','ecoute','trou','lettres','phrase','dialogue']){await aller(p,'#/mots/food');await aller(p,'#/mots/food/'+g);
    const a=await jouer(p,true),f=await jouer(p,false);t(N+g+' : juste acceptée, fausse refusée',a===g+':ok'&&f===g+':ko',[a,f]);
    t(N+g+' : jamais deux bonnes réponses',await p.evaluate(()=>MQ.qs.every(q=>!q.o||(new Set(q.o).size===q.o.length&&q.o.filter(k=>k===q.w).length===1&&new Set(q.o.map(k=>mw('food',k).he)).size===q.o.length))));
    await finir(p)}
  await aller(p,'#/mots/food');await aller(p,'#/mots/food/memoire');v=await finir(p);t(N+'mémoire : toutes les paires',v.join()==='memoire:ok',v);
  await aller(p,'#/mots/food/scene');let a=await jouer(p,false),a2=await p.textContent('.mw-note'),a3=await jouer(p,true),a4=await jouer(p,true);
  t(N+'scène : erreur expliquée, objet trouvé, phrase construite',a==='scene-faux'&&/Cherche encore/.test(a2)&&a3==='scene-trouve'&&a4==='scene:ok',[a,a2,a3,a4]);
  await p.click('[data-v=liste]');t(N+'scène : liste accessible à la place de l’image',await p.$$eval('.opts .opt',l=>l.length>=4));
  await finir(p);
  t(N+'homme par défaut : אֲנִי רוֹצֶה',await p.evaluate(()=>mPhraseDe('food',MOTS.food[1],1).blocs[1]==='רוֹצֶה'));
  t(N+'femme : אֲנִי רוֹצָה',await p.evaluate(()=>{S.set.parG='f';const x=mPhraseDe('food',MOTS.food[1],1).blocs[1];S.set.parG='m';return x==='רוֹצָה'}));
  t(N+'la phrase se lit de droite à gauche',await p.evaluate(()=>{location.hash='#/mots/food/phrase';return new Promise(r=>setTimeout(()=>{const l=[...document.querySelectorAll('.mw-bank .chip')];r(getComputedStyle(l[0].parentNode).direction==='rtl'&&l[0].getBoundingClientRect().right>=l[l.length-1].getBoundingClientRect().right)},300))}));
  /* indice = réponse aidée, non comptée */
  t(N+'avec indice, la lecture ne compte pas',await p.evaluate(()=>{delete S.prog['mots-food'].w.lehem;S.prog['mots-food'].w.lehem={d:{v:'2026-01-01',l:undefined}};location.hash='#/mots/food';MQ={u:'food',jeu:'motimg',qs:[{g:'motimg',w:'lehem',o:['lehem','mayim','halav','kafe'],aide:1}],i:0,ok:0,ko:0,serie:0,sc:{},sel:[]};mChoix(0);return!S.prog['mots-food'].w.lehem.d.l}));
  /* les 80 mots : chaque univers, deux séances puis chaque jeu */
  t(N+'80 mots, identifiants uniques, formes identiques au vocabulaire',await p.evaluate(()=>{const l=Object.values(MOTS).flat();return l.length===80&&new Set(l.map(motsId)).size===80&&l.every(w=>ITEMS[motsId(w)]&&ITEMS[motsId(w)].he===w.he&&MOTS_DESSINS[w.k])}));
  t(N+'deux mots d’un même univers n’ont jamais la même forme',await p.evaluate(()=>Object.values(MOTS).filter(l=>l.length).every(l=>new Set(l.map(w=>w.he)).size===10&&new Set(l.map(w=>w.fr)).size===10)));
  for(const u of['home','family','animals','colors','body','places','actions']){const fautes=[];
    for(const g of['s1','s2','motimg','trou','lettres','phrase','scene','dialogue','test']){await aller(p,'#/mots/'+u);await aller(p,`#/mots/${u}/${g}`);const x=await finir(p,90);
      if(!x.length||!x.every(y=>/decouvrir|memoire|scene-|:ok/.test(y))||await p.evaluate(()=>MQ.i<MQ.qs.length))fautes.push([g,x.filter(y=>!/:ok/.test(y)).slice(0,4)])}
    await aller(p,'#/mots/'+u);await aller(p,`#/mots/${u}/dialogue`);const d=await jouer(p,false);
    t(N+u+' : dix mots, séances, jeux et test joués jusqu’au bout',!fautes.length&&d==='dialogue:ko'&&await p.evaluate(u=>mStats(u).dec===10,u),[fautes,d])}
  t(N+'actions : homme אֲנִי אוֹכֵל, femme אֲנִי אוֹכֶלֶת',await p.evaluate(()=>{const w=MOTS.actions[0],a=mPhraseDe('actions',w,1).blocs.join(' ');S.set.parG='f';const c=mPhraseDe('actions',w,1).blocs.join(' ');S.set.parG='m';return a==='אֲנִי אוֹכֵל'&&c==='אֲנִי אוֹכֶלֶת'}));
  /* test de maîtrise */
  await aller(p,'#/mots/food');await aller(p,'#/mots/food/test');v=await finir(p,40);
  t(N+'test : 25 questions, seuil atteint, à confirmer un autre jour',v.length===25&&await p.evaluate(()=>/Seuil atteint/.test(document.querySelector('.card h2').textContent)&&!!S.prog['mots-food'].t.ok1&&!S.prog['mots-food'].t.ok2),v.length);
  t(N+'aucun mot « maîtrisé » le premier jour',await p.evaluate(()=>mStats('food').mai===0));
  t(N+'retrouvé un autre jour : maîtrisé',await p.evaluate(()=>{const e=S.prog['mots-food'].w.mayim;e.d={v:'2026-01-01',e:'2026-01-01',l:'2026-01-01',r:'2026-01-01',c:'2026-01-01'};MQ={u:'food',jeu:'imgmot',qs:[{g:'imgmot',w:'mayim',o:['mayim','lehem','halav','kafe']}],i:0,ok:0,ko:0,serie:0,sc:{},sel:[]};location.hash='#/mots/food/imgmot';mChoix(0);return mStage('food','mayim')===6}));
  /* sauvegarde, fusion, reprise */
  const avant=await p.evaluate(()=>JSON.stringify(S.prog['mots-food'].seen));
  t(N+'la progression passe la relecture d’une sauvegarde',await p.evaluate(a=>JSON.stringify(normalise(JSON.parse(JSON.stringify(S))).prog['mots-food'].seen)===a,avant));
  t(N+'fusion : aucun mot ni compétence perdus',await p.evaluate(()=>{const a={prog:{'mots-food':{seen:['lehem'],w:{lehem:{d:{v:'x'}}},xp:5}},items:{}},b={prog:{'mots-food':{seen:['mayim'],w:{lehem:{d:{e:'y'}},mayim:{d:{v:'z'}}},xp:9}},items:{}},m=mergeProg(a,b).prog['mots-food'];return m.seen.length===2&&m.w.lehem.d.v==='x'&&m.w.lehem.d.e==='y'&&!!m.w.mayim&&m.xp===9}));
  await aller(p,'#/');await p.reload();await p.waitForTimeout(1200);
  t(N+'après rechargement : progression et mot ajouté retrouvés',await p.evaluate(a=>JSON.stringify(S.prog['mots-food'].seen)===a&&!!ITEMS['mots-orez'],avant));
  await p.evaluate(()=>{S.set.noaOn=false;save()});await aller(p,'#/mots/food');await aller(p,'#/mots/food/imgmot');t(N+'Noa désactivée : les jeux fonctionnent',await p.$('.noa-cote')===null&&(await jouer(p,true))==='imgmot:ok');
  /* photos : table et fichiers d'accord, chaque image se décode, repli si une photo ne se charge pas, traduction sous les images ambiguës */
  await aller(p,'#/mots/family');await p.waitForSelector('.mw-grid');
  const ph=await p.evaluate(async()=>{const mots=Object.keys(MOTS).flatMap(u=>mL(u)),avec=mots.filter(w=>MOTS_PHOTOS[w.k]),ko=[];
    for(let i=0;i<avec.length;i+=20)await Promise.all(avec.slice(i,i+20).map(async w=>{const r=await fetch(MOTS_PHOTOS[w.k]);if(!r.ok)return ko.push(w.k);try{const b=await createImageBitmap(await r.blob());if(b.width!==256||b.height!==256)ko.push(w.k)}catch(e){ko.push(w.k)}}));
    return{mots:mots.length,avec:avec.length,uniques:new Set(mots.map(w=>w.k)).size,ko,sans:mots.filter(w=>!MOTS_PHOTOS[w.k]).map(w=>w.fr).sort()}});
  t(N+'613 mots : 611 photos, toutes décodées en 256 × 256',ph.mots===613&&ph.uniques===613&&ph.avec===611&&!ph.ko.length,ph);
  t(N+'séries complètes : 0 à 20, les sept jours, « tu » et « vous » aux deux genres',await p.evaluate(()=>{const nb=mL('numbers').map(w=>w.fr),w=mL('words').map(w=>w.fr);return[...Array(21).keys()].every(i=>nb.includes(String(i)))&&['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'].every(j=>nb.includes(j))&&['tu (masc.)','tu (fém.)','vous (masc.)','vous (fém.)'].every(x=>w.includes(x))}));
  t(N+'mot sans photo : carte texte lisible',await p.evaluate(()=>{const w=mL('clothes').find(w=>w.fr==='robe'),s=MOTS_PHOTOS[w.k];delete MOTS_PHOTOS[w.k];const h=motsImg(w,1);MOTS_PHOTOS[w.k]=s;return/mw-mot/.test(h)}));
  t(N+'parenté : la traduction reste écrite sous la photo',await p.evaluate(()=>/>frère<\/span>/.test(motsImg(mw('family','ah'),1))&&!/<span aria-hidden/.test(motsImg(mw('food','lehem'),1))));
  t(N+'photo introuvable : remplacée par le dessin, lisible',await p.evaluate(()=>new Promise(r=>{const d=document.createElement('div');const s=MOTS_PHOTOS.kafe;MOTS_PHOTOS.kafe='photos/v1/food/absente.webp';d.innerHTML=motsImg(mw('food','kafe'),1);MOTS_PHOTOS.kafe=s;d.querySelector('img').loading='eager';document.body.append(d);setTimeout(()=>{r(!!d.querySelector('svg[aria-label="café"]')&&!d.querySelector('img'));d.remove()},1500)})));
  for(let i=err.length-1;i>=0;i--)if(/404/.test(err[i]))err.splice(i,1); /* 404 provoqué par le test précédent */
  t(N+'aucune erreur JavaScript',!err.length,err.slice(0,4));await c.close();
  /* sans voix hébraïque */
  const c2=await b.newContext({serviceWorkers:'block'}),p2=await c2.newPage(),e2=[];p2.on('pageerror',e=>e2.push(e.message));
  await p2.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[],speak(){},cancel(){},addEventListener(){}}}));await sansMaj(p2);await p2.goto(URL+'#/mots/food/test');await p2.waitForTimeout(1500);
  t(N+'sans voix : le test garde ses 25 questions (écrit à la place de l’oral)',await p2.evaluate(()=>MQ.qs.length===25&&!MQ.qs.some(q=>q.g==='ecoute')&&MQ.qs.filter(q=>q.audio).length===5));
  await finir(p2,40);t(N+'sans voix : écoute « non évaluée », reste du test jouable',/non évaluée/.test(await p2.textContent('#app'))&&!e2.length,e2);
  t(N+'sans voix : validation partielle, pas de test réussi',await p2.evaluate(()=>{const x=S.prog['mots-food'].t,w=Object.values(S.prog['mots-food'].w);return/Validation partielle/.test(document.querySelector('.card h2').textContent)&&!x.ok1&&!!x.part&&!w.some(e=>e.d&&e.d.e)}));
  await p2.evaluate(()=>{location.hash='#/mots/food/ecoute'});await p2.waitForTimeout(600);
  t(N+'sans voix : « Écouter » propose automatiquement un exercice écrit',await p2.evaluate(()=>MQ.qs.length===5&&MQ.qs.every(q=>q.g!=='ecoute')&&/Aucune voix/.test(document.querySelector('.mw-son').textContent)));await c2.close();
  /* « Je ne peux pas écouter » */
  const c3=await b.newContext({serviceWorkers:'block'}),p3=await c3.newPage(),e3=[];p3.on('pageerror',e=>e3.push(e.message));
  await p3.addInitScript(FAUSSE_VOIX);await sansMaj(p3);await p3.goto(URL+'#/mots/food/ecoute');await p3.waitForSelector('[data-mw=passe]');
  const etat=()=>p3.evaluate(()=>({n:MQ.qs.length,i:MQ.i,g:MQ.qs.map(q=>q.g).join(),w:MQ.qs.map(q=>q.w).join(),ok:MQ.ok,ko:MQ.ko}));
  const e0=await etat();await p3.click('[data-mw=passe]');await p3.click('[data-mw=annule]');
  t(N+'audio : annuler ne change rien',JSON.stringify(await etat())===JSON.stringify(e0));
  await p3.click('[data-mw=passe]');await p3.click('[data-mw=sans1]');let e1=await etat();
  t(N+'audio : une seule question remplacée, même mot, rien de compté',e1.n===e0.n&&e1.i===0&&e1.w===e0.w&&e1.g==='imgmot,ecoute,ecoute,ecoute,ecoute'&&!e1.ok&&!e1.ko,e1);
  await p3.click('[data-mw=son]');t(N+'audio : réactivé, la question redevient orale',(await etat()).g===e0.g);
  await p3.click('[data-mw=passe]');await p3.click('[data-mw=sanstout]');e1=await etat();
  t(N+'audio : toute la séance sans son, même longueur',e1.n===e0.n&&e1.w===e0.w&&!/ecoute/.test(e1.g)&&!(await p3.evaluate(()=>localStorage.getItem('hebreu-mots-son'))),e1);
  t(N+'audio : son coupé, aucun message répété, une petite icône pour le remettre',await p3.evaluate(()=>!document.querySelector('.mw-son')&&document.querySelectorAll('[data-mw=son]').length===1&&!!document.querySelector('.top [data-mw=son][aria-label]')));
  await p3.click('.opt[data-i="'+await p3.evaluate(()=>MQ.qs[0].o.indexOf(MQ.qs[0].w))+'"]');
  t(N+'audio : l’exercice de remplacement ne valide pas la compréhension orale',await p3.evaluate(()=>{const w=S.prog['mots-food'].w[MQ.qs[0].w];return!!w.d.v&&!w.d.e}));
  await p3.evaluate(()=>document.dispatchEvent(new CustomEvent('voix-echec')));await p3.click('[data-mw=suite]');await p3.click('[data-mw=son]');
  t(N+'audio : retour du son pour les questions restantes',(await etat()).g==='imgmot,ecoute,ecoute,ecoute,ecoute');
  await p3.evaluate(()=>document.dispatchEvent(new CustomEvent('voix-echec')));
  t(N+'audio : échec de lecture, l’alternative est proposée',/lecture audio a échoué/.test(await p3.textContent('#app')));
  await p3.check('#mw-retenir');await p3.click('[data-mw=sans1]');
  t(N+'audio : choix mémorisé seulement si demandé',await p3.evaluate(()=>localStorage.getItem('hebreu-mots-son')==='0'));
  await p3.evaluate(()=>localStorage.removeItem('hebreu-mots-son'));
  /* séances dynamiques et reprise */
  t(N+'séances : 4 à 6 mots nouveaux, sans perte, quel que soit le volume',await p3.evaluate(()=>[4,10,23,60,70].every(n=>{const g=mDecoupe(Array.from({length:n},(_,i)=>i));return g.flat().join()===Array.from({length:n},(_,i)=>i).join()&&g.every(x=>x.length>=4&&x.length<=6)})));
  t(N+'séances : au-delà de la deuxième',await p3.evaluate(()=>{const base=MOTS.food;MOTS.food=base.concat(MOTS.home);const q=mFaire('food','s3').qs;MOTS.food=base;return q.filter(x=>x.g==='decouvrir').length===5}));
  t(N+'séances : plus longue en 20 minutes qu’en 5',await p3.evaluate(()=>{localStorage.setItem('hebreu-mots-duree','5');const a=mFaire('food','s1').qs.length;localStorage.setItem('hebreu-mots-duree','20');const c=mFaire('food','s1').qs.length;localStorage.removeItem('hebreu-mots-duree');return c>a+5}));
  await p3.goto(URL+'#/mots/food/s1');await p3.reload();await p3.waitForSelector('[data-mw=vu]');await p3.click('[data-mw=vu]');await p3.click('[data-mw=vu]');const m=(await etat()).w;
  await p3.reload();await p3.waitForSelector('[data-mw=vu]');let r=await etat();t(N+'reprise après fermeture : même séance, même endroit',r.i===2&&r.w===m,r);
  await p3.click('[data-mw=recommence]');t(N+'reprise : on peut recommencer',(await etat()).i===0);
  /* les 613 mots */
  await p3.evaluate(()=>{location.hash='#/mots'});await p3.waitForTimeout(600);
  t(N+'613 entrées distinctes en 16 thèmes (ni doublon d’identifiant ni de mot)',await p3.evaluate(()=>{const l=MOTS_UNIVERS.flatMap(u=>mL(u.id)),b=w=>w.he.replace(/[\u0591-\u05c7]/g,'').trim();return MOTS_UNIVERS.length===16&&l.length===613&&new Set(l.map(motsId)).size===613&&new Set(l.map(b)).size===613&&l.every(w=>ITEMS[motsId(w)]&&w.he&&w.tr&&w.fr)}),await p3.evaluate(()=>MOTS_UNIVERS.flatMap(u=>mL(u.id)).length));
  t(N+'aucun défilement horizontal sur la carte des thèmes',await p3.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  t(N+'mots repris : hors du test noté et des phrases',await p3.evaluate(()=>['food','numbers','words'].every(u=>['test','phrase','trou','scene','dialogue'].every(g=>mFaire(u,g).qs.every(q=>!mw(u,q.w).s)))));
  t(N+'pas deux réponses identiques parmi les choix',await p3.evaluate(()=>MOTS_UNIVERS.every(u=>mL(u.id).every(w=>{const o=[w,...mAutres(u.id,w,3)];return new Set(o.map(x=>x.fr)).size===o.length&&new Set(o.map(x=>x.he)).size===o.length}))));
  const joue=[];for(const u of['numbers','words','greetings']){await p3.evaluate(u=>{location.hash='#/mots/'+u},u);await p3.waitForTimeout(400);await p3.evaluate(u=>{MQ=null;location.hash=`#/mots/${u}/s1`},u);await p3.waitForTimeout(500);const x=await finir(p3,60);joue.push(x.length>8&&await p3.evaluate(()=>MQ.i>=MQ.qs.length))}
  t(N+'séance d’un thème sans dessin jouée jusqu’au bout',joue.every(Boolean),joue);
  /* 1.15 : sur iPhone, iPad et Mac, question, réponses et « Continuer » tiennent à l'écran */
  for(const[l,h]of[[390,664],[390,750],[768,954],[820,1106],[1024,698],[1180,750],[1440,790]]){await p3.setViewportSize({width:l,height:h});const trop=[];
    for(const g of['motimg','imgmot','ecoute','trou','lettres','phrase','dialogue','scene']){
      await p3.evaluate(()=>{MQ=null;location.hash='#/mots/food'});await p3.waitForTimeout(80);await p3.evaluate(g=>{location.hash='#/mots/food/'+g},g);await p3.waitForSelector('.mw.q-wrap .q-card');await p3.waitForTimeout(150);
      const depasse=()=>p3.evaluate(()=>{const n=document.getElementById('nav'),r=n.getBoundingClientRect(),lim=getComputedStyle(n).display!=='none'&&r.top>innerHeight/2?r.top:innerHeight,w=document.querySelector('.q-wrap'),bas=Math.max(...[...w.querySelectorAll('button,.q-card,.mw-fb')].map(e=>e.getBoundingClientRect().bottom));
        return Math.round(Math.max(bas-lim,w.scrollHeight-w.clientHeight,document.documentElement.scrollWidth-innerWidth))});
      const avant=await depasse();if(avant>1)trop.push(g+' question '+avant);
      if(g!=='scene'){await jouer(p3,false).catch(()=>{});}}
    t(N+l+'×'+h+' : les jeux tiennent sans défiler',!trop.length,trop)}
  await p3.setViewportSize({width:375,height:667});
  t(N+'audio et séances : aucune erreur JavaScript',!e3.length,e3);await c3.close();await b.close()}
/* hors ligne, avec le service worker */
{const b=await chromium.launch(),c=await b.newContext(),p=await c.newPage();await p.goto(URL);await p.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:30000}).catch(()=>{});await p.waitForTimeout(1500);
  /* un thème ouvert en ligne garde ses photos, y compris celles qui n'étaient pas à l'écran */
  await p.evaluate(()=>{location.hash='#/mots/food'});await p.waitForTimeout(5000);
  t('les 68 photos du thème sont mises en réserve à son ouverture',await p.evaluate(async()=>(await (await caches.open('photos-v1')).keys()).length===68));
  await c.setOffline(true);await p.goto(URL+'#/mots/food');await p.waitForTimeout(2000);
  t('hors ligne : le parcours et ses photos s’ouvrent',await p.evaluate(()=>document.querySelectorAll('.mw-tile img').length>=10&&[...document.querySelectorAll('.mw-tile img')].slice(0,10).every(i=>i.complete&&i.naturalWidth===256)&&getComputedStyle(document.querySelector('.mw-grid')).display==='grid'));await b.close()}
console.log(`${n-ko}/${n} contrôles réussis`);process.exit(ko?1:0)})();
