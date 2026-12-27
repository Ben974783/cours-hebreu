/* Suivi des leçons manquantes, navigation dans les cinq niveaux, accès à « Mes premiers mots avec Noa ». Données d'essai seulement.
   Usage : node tests/suivi.js [url] */
const {chromium}=require('playwright');const URL0=process.argv[2]||'http://localhost:8123/index.html';
let ko=0,nb=0;const t=(n,ok,d)=>{nb++;if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+n+(ok?'':' → '+JSON.stringify(d)))};
(async()=>{const b=await chromium.launch(),err=[];
const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>err.push(e.message));
await p.goto(URL0);await p.waitForTimeout(600);
const va=async h=>{await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(450)};
const txt=()=>p.innerText('#app');
/* utilisateur qui a validé des leçons dans le désordre, avec une leçon plus loin en cours */
await va('#/inter');await va('#/plus');await va('#/avance');await va('#/');
await p.evaluate(()=>{[0,1,4,9].forEach(i=>S.done[LESSONS[i].id]=1);S.prog[LESSONS[12].id]={sec:'rule',seen:['goal','rule'],t:Date.now()};[0,3].forEach(i=>S.done[DEB[i].id]=1);S.done[INTER[2].id]=1;save()});
const avant=await p.evaluate(()=>JSON.stringify([S.done,S.trophees]));
await va('#/reglages');await va('#/');
let h=await txt(),L=await p.evaluate(()=>({n3:LESSONS[2].n,id3:LESSONS[2].id,id13:LESSONS[12].id,n13:LESSONS[12].n}));
t('accueil : la première leçon manquante est proposée, pas la leçon plus loin',h.includes('Prochaine étape recommandée')&&await p.locator(`.h-go .hb-btn[href*="/${L.id3}"]`).count()===1,h.slice(0,300));
t('accueil : bouton distinct « Reprendre ma dernière leçon »',await p.locator(`.h-go .lv-dern[href="#/cours/${L.id13}"]`).count()===1);
t('accueil : Noa, 613 mots, 16 thèmes, progression',await p.locator('.h-top .nv-card[href="#/mots"]').count()===1&&/613 mots · 16 thèmes/.test(h)&&/0 découverts · 0 maîtrisés/.test(h));
t('accueil : niveaux et trophées, parcours complet, leçons restantes',/Mes niveaux et trophées/.test(h)&&/Voir mon parcours complet/.test(h)&&/Mes leçons restantes/.test(h));
await p.screenshot({path:'/tmp/suivi-accueil.png',fullPage:true});
const niveaux=[['debutant','#/debutant'],['faux','#/cours/faux'],['inter','#/inter'],['interplus','#/plus'],['avance','#/avance']];
for(const[id,hash]of niveaux){
  await va('#/niveaux');await va(hash);
  const r=await p.evaluate(id=>({att:lvPas(id).filter(x=>x.type==='l'&&!x.soon).length,vus:document.querySelectorAll('#app [data-lid]:not([data-pid])').length,suivi:!!document.querySelector('.lv-suivi'),f:document.querySelectorAll('.lv-f button').length,h:location.hash}),id);
  t(id+' : le programme complet s’ouvre (sans redirection)',r.h===hash&&r.suivi&&r.vus===r.att&&r.f===6,r);
  const compte=async f=>{await p.click(`[data-f="${f}"]`);await p.waitForTimeout(250);return p.evaluate(()=>[...document.querySelectorAll('.lv-liste > *')].map(e=>e.innerText.replace(/\n/g,' ')))};
  const m=await compte('manque'),ok=await compte('ok'),non=await compte('non'),fin=await compte('finir'),tests=await compte('tests');
  const e=await p.evaluate(id=>{const q=lvPas(id).filter(x=>!x.soon);return{reste:q.filter(x=>!S.done[x.k]).length,ok:q.filter(x=>S.done[x.k]).length,tests:q.filter(x=>x.type==='t').length,r:lvReste(id)}},id);
  t(id+' : filtres justes (manquantes, validées, non commencées, à terminer, tests)',m.length===e.reste&&ok.length===e.ok&&tests.length===e.tests&&non.length+fin.length<=m.length&&m.every(x=>!x.includes('✓ Validé'))&&ok.every(x=>x.includes('✓ Validé')),{m:m.length,ok:ok.length,e});
  t(id+' : nombre restant affiché',(await p.innerText('.lv-suivi')).includes(e.r.txt)&&e.r.l+e.r.t===e.reste,e.r);
  await compte('all');
}
/* retour depuis une leçon : filtre et position gardés */
await va('#/cours/faux');await p.click('[data-f="manque"]');await p.waitForTimeout(250);
const cible=await p.evaluate(()=>[...document.querySelectorAll('.lv-liste a[data-lid]')][15].dataset.lid);
await p.click(`.lv-liste a[data-lid="${cible}"]`);await p.waitForTimeout(700);
t('leçon : bouton permanent « Voir toutes les leçons du niveau » visible sans défiler',await p.evaluate(()=>{const r=document.querySelector('.lv-tout a').getBoundingClientRect(),n=document.querySelector('#nav').getBoundingClientRect();return r.bottom<=innerHeight&&r.top>0&&(r.bottom<=n.top+1||n.top<10)}));
await p.screenshot({path:'/tmp/suivi-lecon.png'});
await p.click('.top .back');await p.waitForTimeout(600);
t('retour : même filtre, leçon consultée visible et active',await p.evaluate(id=>{const e=document.querySelector(`.lv-liste [data-lid="${id}"]`);if(!e)return false;const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&document.activeElement===e},cible));
await p.click(`.lv-liste a[data-lid="${cible}"]`);await p.waitForTimeout(600);await p.click('.lv-tout a');await p.waitForTimeout(600);
t('« Voir toutes les leçons » : programme complet, à la place de la leçon',await p.evaluate(id=>!document.querySelector('.lv-liste')&&!!document.querySelector(`[data-lid="${id}"]`)&&document.querySelector(`[data-lid="${id}"]`).getClientRects().length>0,cible));
for(const[id,hash]of[['debutant','#/debutant'],['inter','#/inter']]){await va(hash);const l=await p.evaluate(id=>lvPas(id).filter(x=>x.type==='l'&&!x.soon)[5],id);
  await va(l.href);t(id+' : leçon avec bouton « Voir toutes les leçons »',await p.locator('.lv-tout a').count()===1);
  await va(hash);const s=await p.evaluate(k=>({x:document.querySelector(`[data-lid="${k}"]`).innerText,d:!!S.done[k]}),l.k);t(id+' : leçon consultée « En cours », non validée',s.x.includes('En cours')&&!s.d,s);
  t(id+' : « Reprendre ma dernière leçon » vise la leçon consultée',await p.getAttribute('.lv-dern','href')===l.href)}
t('aucune validation ni trophée modifiés',await p.evaluate(()=>JSON.stringify([S.done,S.trophees]))===avant);
/* menus */
await va('#/niveaux');t('Apprendre : accès direct à Noa',await p.locator('#app .nv-card').count()===1);
await va('#/vocab');await p.click('.tabs a[href="#/mots"]');await p.waitForTimeout(1200);
t('Mots : onglet « Avec Noa » en un clic',/Mes premiers mots avec Noa/.test(await txt())&&await p.getAttribute('.tabs a[href="#/mots"]','aria-selected')==='true');
const mots=await p.evaluate(()=>({n:MOTS_UNIVERS.reduce((n,u)=>n+mL(u.id).length,0),th:MOTS_UNIVERS.length,c:[MOTS_TOTAL,MOTS_THEMES]}));
t('613 mots et 16 thèmes exacts',mots.n===mots.c[0]&&mots.th===mots.c[1],mots);
/* ateliers : d'une séance à l'autre, d'autres verbes et d'autres scènes */
await va('#/ateliers');await va('#/atelier/verbes');
const tir=await p.evaluate(()=>{S.set.atAll=true;S.set.atV='all';const n=atAvail().verbs.length,s=[];for(let i=0;i<8;i++)s.push([...new Set(verbQs().map(q=>q.vk))]);return{n,s,q:verbQs().length}});
const tous=tir.s.flat();t('ateliers : 8 séances de verbes sans reprendre un verbe',tir.q===10&&new Set(tous).size===tous.length&&tir.s.every(x=>x.length>=3),{n:tir.n,tous:tous.length,uniques:new Set(tous).size});
await p.evaluate(()=>{S.set.atAll=false});
const peu=await p.evaluate(()=>{const s=[];for(let i=0;i<4;i++)s.push(verbQs().length);return{n:atAvail().verbs.length,s}});t('ateliers : toujours des questions avec peu de verbes ouverts',peu.s.every(x=>x>0),peu);
/* refonte : cinq menus, menu pendant un exercice, deux reprises distinctes */
await va('#/');t('cinq menus visibles sur téléphone, dans l’ordre',await p.evaluate(()=>[...document.querySelectorAll('#nav a')].filter(a=>a.offsetParent!==null||getComputedStyle(a).display!=='none').map(a=>a.textContent.trim()).join())==='Accueil,Apprendre,Réviser,Mots,Réglages');
await p.evaluate(()=>startQuiz(lessonQs(LESSONS[1].id),{kind:'lesson',ref:LESSONS[1].id,label:'Essai'}));await p.waitForTimeout(400);
await p.click('#nav a[href="#/vocab"]');await p.waitForTimeout(300);
t('exercice : le menu demande confirmation',await p.evaluate(()=>document.querySelector('#dlg').open&&location.hash==='#/quiz'));
await p.click('#dlg button[value="stay"]');await p.waitForTimeout(200);
t('exercice : « Rester » ne change rien',await p.evaluate(()=>location.hash==='#/quiz'&&!!Q&&Q.i===0));
await p.click('#nav a[href="#/vocab"]');await p.click('#dlg button[value="pause"]');await p.waitForTimeout(600);
t('exercice : « Mettre en pause » garde la séance',await p.evaluate(()=>location.hash==='#/vocab'&&!Q&&!!S.resume&&S.resume.ctx.ref===LESSONS[1].id));
await p.evaluate(()=>{S.resume=null;save()});
await va('#/cours/faux');t('programme : deux reprises distinctes',await p.locator('.lv-duo .lv-dern').count()===1&&await p.locator('.lv-duo .lv-nx').count()===1);
t('programme : filtres comptés',await p.evaluate(()=>[...document.querySelectorAll('.lv-f .fchip')].every(b=>/\(\d+\)$/.test(b.textContent))));
const manq=await p.evaluate(()=>{const s=JSON.stringify(S.placement);S.placement={level:'faux',mod:6,d:Date.now()};const r=[lvManque('faux').L.n,nextLesson().n];S.placement=JSON.parse(s);return r});
t('première leçon manquante : avant le point de départ',manq[0]===L.n3&&manq[1]>manq[0],manq);
/* 1.16 : statuts des modules, sélection, titres */
await p.setViewportSize({width:1280,height:800});await va('#/x');await va('#/plus');await p.waitForSelector('.md-b');
const st=()=>p.evaluate(()=>[...document.querySelectorAll('.md-b')].map(b=>({sel:b.getAttribute('aria-current')==='true',role:b.getAttribute('role'),tag:b.tagName,pill:(b.querySelector('.pill')||{}).textContent||''})));
let m=await st();t('module recommandé sans activité : « Non commencé », jamais « En cours »',m.length>2&&m.every(x=>x.pill==='Non commencé'),m.slice(0,3));
await p.locator('.md-b').nth(1).focus();await p.keyboard.press('Enter');m=await st();
t('module choisi au clavier : identifié, toujours « Non commencé »',m[1].sel&&m.filter(x=>x.sel).length===1&&m[1].pill==='Non commencé',m.slice(0,3));
t('les modules restent des boutons pour les lecteurs d’écran',m.every(x=>x.tag==='BUTTON'&&!x.role)&&await p.getAttribute('.md-nav','role')==='group');
await p.evaluate(()=>{S.prog[INTERP[0].id]={seen:[],t:Date.now()};INTERP.slice(5,10).forEach(l=>S.done[l.id]=1);save()});await va('#/x');await va('#/plus');await p.waitForSelector('.md-b');m=await st();
t('activité réelle : « En cours » ; module entièrement réussi : « Validé »',m[0].pill==='En cours'&&m[1].pill==='✓ Validé',m.slice(0,3));
await p.evaluate(()=>{delete S.prog[INTERP[0].id];INTERP.slice(5,10).forEach(l=>delete S.done[l.id]);save()});
for(const x of['#/debutant','#/cours/faux','#/inter','#/plus','#/avance']){await va('#/x');await va(x);
  t(x+' : le nom du niveau n’est affiché qu’une fois en titre',await p.evaluate(()=>{const h=document.querySelector('#app h1').textContent.trim();return[...document.querySelectorAll('#app h1,#app h2')].filter(e=>e.textContent.trim()===h&&e.offsetParent).length===1&&!!document.querySelector('#app .back')&&document.querySelectorAll('.lv-f .fchip').length===6}))}
/* écrans */
for(const[w,hh]of[[320,640],[390,844],[820,1180],[1280,800]]){await p.setViewportSize({width:w,height:hh});const d=[];
  for(const x of['#/','#/niveaux','#/debutant','#/cours/faux','#/inter','#/vocab','#/mots']){await va(x);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))d.push(x)}
  t('pas de débordement à '+w+' px',!d.length,d)}
await p.setViewportSize({width:390,height:844});await va('#/cours/faux');await p.screenshot({path:'/tmp/suivi-faux.png'});
await p.setViewportSize({width:1280,height:800});await va('#/');await p.screenshot({path:'/tmp/suivi-pc.png'});
if(process.env.AXE){const src=require('fs').readFileSync(process.env.AXE,'utf8');await p.setViewportSize({width:390,height:844});
  for(const sc of['light','dark']){await p.emulateMedia({colorScheme:sc});for(const x of['#/','#/niveaux','#/debutant','#/cours/faux','#/inter','#/mots','#/cours/l5']){await va(x);await p.evaluate(src);const v=await p.evaluate(async()=>(await axe.run()).violations.map(v=>v.id+' '+v.nodes[0].target));if(v.length)t('accessibilité '+sc+' '+x,false,v)}}t('accessibilité contrôlée',true)}
t('aucune erreur JavaScript',!err.length,err.slice(0,3));console.log((nb-ko)+'/'+nb+' contrôles réussis');await b.close();process.exit(ko?1:0)})().catch(e=>{console.log('ARRÊT',e.message.slice(0,500));process.exit(1)});
