/* Hébreu au quotidien — routeur, navigation, événements et démarrage. Chargé en dernier. */
/* ========== OUTILS D'INTERFACE ========== */
function announce(t){const l=$('#live');if(!l)return;l.textContent='';setTimeout(()=>{l.textContent=t},30)}
function ask({title,body,actions}){return new Promise(res=>{
  const d=$('#dlg');d.innerHTML=`<form method="dialog" class="dlg-in"><h2 id="dlg-t">${esc(title)}</h2><div class="dlg-b">${body}</div><div class="dlg-a">${actions.map(a=>`<button class="btn ${a.primary?'':'ghost'} ${a.danger?'danger':''}" value="${a.v}">${esc(a.l)}</button>`).join('')}</div></form>`;
  d.setAttribute('aria-labelledby','dlg-t');d.onclose=()=>res(d.returnValue||'no');d.returnValue='';
  try{d.showModal()}catch(e){res('no')}})}
const SECS=[['goal','Objectif'],['rule','Grammaire'],['dialog','Le texte'],['words','Vocabulaire'],['verbs','Verbes à retenir'],['use','Phrases utiles'],['train','S’entraîner'],['oral','À l’oral'],['res','Ressources']];
const DEF_SEC='goal';
const OBJ={l1:'dire qui je suis et où j’habite',l2:'désigner une chose (ceci, cela) et dire ce que je fais'};
const TEST_PDF={1:3,2:6,4:13,8:25,12:47,13:49};  /* vérifié : au moins la moitié des phrases du test figurent dans ce PDF */
const lessonById=id=>LESSONS.find(l=>l.id===id);
const nextLesson=()=>placementNext()||LESSONS.find(l=>!S.done[l.id]);
const lessonSecs=L=>SECS.filter(t=>t[0]==='goal'||t[0]==='res'||t[0]==='rule'||t[0]==='use'||(t[0]==='dialog'&&L.dialogue.length)||(t[0]==='words'&&L.words.length)||(t[0]==='verbs'&&L.verbs.length)||t[0]==='train'||t[0]==='oral');
const lessonStatus=id=>S.done[id]?'done':((S.prog[id]&&S.prog[id].seen&&S.prog[id].seen.length)||(S.resume&&S.resume.ctx&&S.resume.ctx.ref===id)?'doing':isSkipped(id)?'skip':'todo');
const STATUS_LBL={done:'Terminée',doing:'En cours',todo:'À faire',skip:'Passée après le test'};
const lessonInProgress=()=>LESSONS.find(l=>lessonStatus(l.id)==='doing');
const modOf=lid=>MODULES.find(m=>m.lessons&&m.lessons.includes(lid));
const modDone=m=>m.lessons.every(l=>S.done[l]);
const ICON={trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v3M8.5 20h7M10 17h4"/>',sprout:'<path d="M12 20v-8M12 12C12 8 9 6 5 6c0 4 3 6 7 6zM12 14c0-3.5 2.5-5.5 7-5.5 0 3.5-3 5.5-7 5.5z"/>',peak:'<path d="M3 19 10 6l4 7 2-3 5 9z"/>',drive:'<path d="M8.5 4h7L22 15.5 18.5 21h-13L2 15.5zM8.5 4 15 15.5M15.5 4 9 15.5M2 15.5h20"/>',mic:'<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',today:'<path d="M3.5 11.2 12 4l8.5 7.2"/><path d="M5.5 9.8V20h4.5v-5.5h4V20h4.5V9.8"/>',course:'<path d="M12 6.5C10.3 5.2 7.9 4.6 4 4.8v13.4c3.9-.2 6.3.4 8 1.7 1.7-1.3 4.1-1.9 8-1.7V4.8c-3.9-.2-6.3.4-8 1.7z"/><path d="M12 6.5v13.4"/>',rev:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3.5V8h4.5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20.5V16h-4.5"/>',vocab:'<path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M5 16.5a3 3 0 0 1 3-3h11"/><path d="M9 8.5h6"/>',dico:'<circle cx="11" cy="11" r="6"/><path d="m20 20-4.2-4.2"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M10.5 3h3l.5 2.6 1.6.9 2.5-.9 1.5 2.6-2 1.8v2l2 1.8-1.5 2.6-2.5-.9-1.6.9-.5 2.6h-3l-.5-2.6-1.6-.9-2.5.9-1.5-2.6 2-1.8v-2l-2-1.8 1.5-2.6 2.5.9 1.6-.9z"/>',book:'<path d="M12 6.5C10.3 5.2 7.9 4.6 4 4.8v13.4c3.9-.2 6.3.4 8 1.7 1.7-1.3 4.1-1.9 8-1.7V4.8c-3.9-.2-6.3.4-8 1.7z"/><path d="M12 6.5v13.4"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',check:'<circle cx="12" cy="12" r="8.5"/><path d="m8.3 12.2 2.5 2.5 4.9-5"/>',chart:'<path d="M5 19V11M10 19V6M15 19v-9M20 19V4"/>',cards:'<rect x="6" y="4" width="13" height="16" rx="2"/><path d="M3.5 7.5v11a2 2 0 0 0 2 2h9"/>'};
const svgI=(k,c)=>`<svg class="ic ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
function renderNav(){const t=[['today','#/','Accueil'],['course','#/cours','Apprendre'],['rev','#/reviser','Réviser'],['vocab','#/vocab','Mots'],['set','#/reglages','Réglages']];
  $('#nav').innerHTML='<span class="brand" aria-hidden="true"><span class="he" lang="he">א</span>Hébreu au quotidien</span>'+t.map(x=>`<a href="${x[1]}" class="nv-${x[0]}" ${view&&view.tab===x[0]?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[x[0]]}</svg><span>${x[2]}</span></a>`).join('');
  $('#nav').hidden=!!(view&&(view.pdf||view.prof))}

/* ========== ROUTEUR (adresses #/… compatibles GitHub Pages et rechargement direct) ==========
 #/ · #/cours · #/cours/l5 · #/cours/l5/dialog · #/vocab · #/vocab/mots · #/vocab/f/aeroport · #/reglages · #/quiz */
let curHash=null,retId=null;
function parse(h){const [path,qs]=h.replace(/^#\/?/,'').split('?');const p=path.split('/').filter(Boolean);return{p,q:new URLSearchParams(qs||'')}}
function go(h){if((location.hash||'#/')===h){route();return}location.hash=h;route()}
function route(){packStop();const h=location.hash||'#/',miss=packsFor(h);if(miss.length){curHash=h;packWait(h,miss);return}
  route0();try{decorate()}catch(e){}}
const CT_ECR={noa:()=>rNoa(),sauvegardes:()=>rSauv(),telechargements:()=>rTelech(),diagnostic:()=>rDiag(),confidentialite:()=>rConf(),cle:()=>rCle(),recuperation:()=>rRecup()};
/* une adresse inventée (« #/constructor ») ne doit pas désigner une propriété héritée et vider l'écran */
const ctEcr=k=>Object.hasOwn(CT_ECR,k)?CT_ECR[k]:null;
let LV_PREV='';
function route0(){
  const h=location.hash||'#/';curHash=h;const{p,q}=parse(h);
  /* retour d'une leçon vers son programme : on revient à sa place dans la liste */
  {const l=/^#\/(cours\/faux|debutant|inter|plus|avance)$/.exec(h),v=/^#\/(cours|debutant|inter|plus|avance)\/([\w-]+)/.exec(LV_PREV);
    if(l&&v&&v[2]!=='faux'&&l[1].split('/')[0]===v[1])retId=v[2]}
  if(h!=='#/quiz')LV_PREV=h;
  if(GELE&&p[0]!=='recuperation'){view={tab:'today'};$('#app').dataset.w='read';$('#nav').hidden=true;$('#app').innerHTML=rRecup();return}
  if(p[0]==='diagnostic')DG=null;
  DEBMODE=p[0]==='debutant'||(p[0]==='quiz'&&!!(((Q||restoreResume())||{}).ctx||{}).deb)||(p[0]==='quiz'&&(((Q||restoreResume())||{}).ctx||{}).kind==='atelier');
  if(Q&&h!=='#/quiz'){pauseQuiz();toast('Exercice mis en pause : « Continuer » sur l’accueil le reprend.')}
  AIDE=null;let v={tab:'today'},html='';
  if(p[0]==='quiz'){
    if(!Q){Q=restoreResume();if(!Q){S.resume=null;history.replaceState(null,'','#/');return route()}}
    const k=((Q.ctx||{}).kind)||'';view={tab:/^(lesson|test|atelier)$/.test(k)?'course':/^(fiche|theme)$/.test(k)?'vocab':/^(review|erreurs)$/.test(k)?'rev':'today'};$('#app').dataset.w='quiz';renderNav();return renderQ()}
  if(PT&&!(p[0]==='niveaux'&&p[1]==='test'))PT=null;
  if(p[0]==='ateliers'||p[0]==='atelier'){const A=p[0]==='atelier'&&ATELIERS.find(x=>x.id===p[1]);DEBMODE=!!A;view={tab:'course',at:p[1]||'list'};$('#app').dataset.w=A?'read':'wide';renderNav();
    $('#app').innerHTML=p[0]==='atelier'?rAtelier(p[1]):rAteliers();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='niveaux'){const sub=p[1]==='test'?'test':p[1]==='debutant'&&p[2]==='apercu'?'apercu':p[1]||'';
    view={tab:'course',lv:sub||'list'};$('#app').dataset.w=sub==='test'||sub==='apercu'?'read':'wide';renderNav();
    $('#app').innerHTML=sub==='test'?rTest():sub==='apercu'?rPreview():sub?rProgram(sub):rLevels();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='inter'||p[0]==='plus'||p[0]==='avance'){const pl=p[0]==='inter'?false:p[0],L=p[1]&&interById(p[1]);view={tab:'course',inter:p[1]||'list'};$('#app').dataset.w=L?'lesson':'wide';renderNav();$('#app').innerHTML=L?rIntLesson(p[1]):rInter(pl);if(L)$('#app').insertAdjacentHTML('beforeend',lvTout(L.lv==='avance'?'avance':L.lv==='plus'?'interplus':'inter'));else mdLayout(retId);window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}if(!L)lvRetour();return}
  if(p[0]==='mots'){view={tab:'vocab'};$('#app').dataset.w=p[2]?'quiz':'read';renderNav();return motsRoute(p)}
  if(p[0]==='debutant'){const L=p[1]&&debById(p[1]);view={tab:'course',deb:p[1]||'list'};$('#app').dataset.w=L?'lesson':'wide';renderNav();$('#app').innerHTML=L?rDeb(p[1]):rDebutant();if(!L)mdLayout(retId);window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}if(!L)lvRetour();return}
  if(p[0]==='dico'){const dk=p[2]?h.replace(/^#\/dico\/[vm]\//,'').replace(/\?.*$/,''):'';let dk1='';try{dk1=decodeURIComponent(dk)}catch(e){}const mk=p[1]==='m'&&dk1,vk=p[1]==='v'&&dk1?dk1:null;view={tab:'vocab',sub:'dico'};$('#app').dataset.w=vk||mk?'read':'wide';renderNav();
    $('#app').innerHTML=vk?rDicoVerb(vk):mk?rDicoMot(mk):rDico();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}if(!vk&&!mk)dicoMount();return}
  if(p[0]==='parler'){history.replaceState(null,'',h.replace('#/parler','#/scenes'));return route0()}
  if(p[0]==='scenes'||p[0]==='libre'||p[0]==='prof'||p[0]==='ecrire'||p[0]==='bilan-prof'||p[0]==='erreurs'){view={tab:'today',prof:p[0]==='prof'||p[0]==='ecrire'};$('#app').dataset.w='read';renderNav();$('#app').innerHTML=p[0]==='libre'?rLibre():p[0]==='scenes'?rScenes(q.get('l')):p[0]==='prof'?rProf(q.get('l'),q.get('s')):p[0]==='ecrire'?rEcrire(q.get('l'),q.get('s')):p[0]==='bilan-prof'?rBilan():rErreurs();
    if(p[0]==='prof')pfDraw();if(p[0]==='ecrire')pwDraw();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='carnet'){view={tab:'rev'};$('#app').dataset.w='read';renderNav();$('#app').innerHTML=rCarnet();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='seance'||p[0]==='competences'||p[0]==='conjuguer'||p[0]==='pro'||p[0]==='prononcer'||ctEcr(p[0])){view={tab:p[0]==='pro'?'course':p[0]==='prononcer'||p[0]==='cle'?'today':ctEcr(p[0])?'set':'rev'};$('#app').dataset.w='read';renderNav();$('#app').innerHTML=p[0]==='seance'?rSeance():p[0]==='competences'?rCompetences():p[0]==='conjuguer'?rConj():p[0]==='prononcer'?rPron():ctEcr(p[0])?ctEcr(p[0])():rPro(p[1]);window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='sync'){view={tab:'set'};$('#app').dataset.w='read';renderNav();$('#app').innerHTML=rSync();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='sons'){view={tab:'set'};$('#app').dataset.w='read';renderNav();$('#app').innerHTML=rSons();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='pdf'){const n=+p[1];view={tab:'course',pdf:n};$('#app').dataset.w='pdf';renderNav();$('#app').innerHTML=rPdf(n);window.scrollTo(0,0);pdfMount(n);return}
  if(p[0]==='cours'){v={tab:'course'};if(p[1]==='faux')v.faux=true;
    if(p[1]&&lessonById(p[1])){v.lesson=p[1];v.ltab=SECS.some(s=>s[0]===p[2])?p[2]:((S.prog[p[1]]&&S.prog[p[1]].sec)||DEF_SEC);v.lexp=SECS.some(s=>s[0]===p[2]);if(p[2]==='chat')history.replaceState(null,'','#/cours/'+p[1])}}
  else if(p[0]==='vocab'){v={tab:'vocab'};if(p[1]==='t'&&themeById(p[2]))v.theme=p[2];else if(p[1]==='f'&&FICHES.find(f=>f.id===p[2]))v.fiche=p[2];else if(p[1]==='pdf'){v.sub='pdf'}else if(p[1]==='mots'){v.sub='mots';if(q.get('f')){memo.filter=q.get('f');history.replaceState(null,'','#/vocab/mots')}}}
  else if(p[0]==='reglages')v={tab:'set'};
  else if(p[0]==='reviser')v={tab:'rev'};
  view=v;renderNav();$('#app').dataset.w=v.lesson?'lesson':(v.fiche||v.theme)?'read':'wide';
  if(v.tab==='today')html=rToday();
  else if(v.tab==='course')html=v.lesson?rLesson(v.lesson,v.ltab||DEF_SEC):v.faux?rCourse():rLevels();
  else if(v.tab==='vocab')html=v.theme?rTheme(v.theme):v.fiche?rFiche(v.fiche):rVocab(v.sub);
  else if(v.tab==='rev')html=rReviser();
  else html=rSettings();
  $('#app').innerHTML=html;
  if(v.tab==='course'&&!v.lesson)mdLayout(retId);
  if(v.tab==='course'&&!v.lesson&&retId){const e=document.querySelector(`[data-lid="${retId}"]`);if(e){const d=e.closest('details');if(d)d.open=true;e.scrollIntoView({block:'center'});e.focus({preventScroll:true})}retId=null}
  else{window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}
  if(v.tab==='vocab'&&v.sub==='mots')drawWords();if(v.tab==='vocab'&&!v.sub&&!v.fiche&&!v.theme)drawThemes();
  if(v.tab==='set')refreshVoiceStatus();
  if(v.lesson)lessonMount(v.lesson,v.ltab||DEF_SEC,v.lexp);
  pdfRestore()}
window.addEventListener('hashchange',()=>{if((location.hash||'#/')!==curHash)route()});
/* « Aller au contenu » : déplace le focus sans changer d'adresse (« #app » n'est pas une route et ramenait à l'accueil) */
document.addEventListener('click',e=>{if(!e.target.closest('a.skip'))return;e.preventDefault();const t=$('#app h1')||$('#app');t.tabIndex=-1;t.focus();t.scrollIntoView()});
/* Cours sur iPad : modules à gauche, leçons à droite (retour à la liste compacte si l'écran est étroit) */
const MD_MQ=matchMedia('(min-width:760px)');const mdSel={};
function mdLayout(ret){
  if(!MD_MQ.matches)return;const root=document.querySelector('#app>.stack');if(!root)return;
  const mods=[...root.children].filter(e=>e.matches&&e.matches('details.mod'));if(mods.length<2)return;
  const key=location.hash.split('?')[0];
  let sel=null;if(ret){const e=root.querySelector(`[data-lid="${ret}"]`);if(e)sel=e.closest('details.mod')}
  if(!sel&&mdSel[key]!=null)sel=mods.find(m=>(m.dataset.mod||String(mods.indexOf(m)))===mdSel[key]);
  if(!sel)sel=mods.find(m=>m.classList.contains('now'))||mods[0];
  const split=document.createElement('div');split.className='md-split';
  const nav=document.createElement('div');nav.className='md-nav';nav.setAttribute('role','list');nav.setAttribute('aria-label','Modules');
  const pane=document.createElement('div');pane.className='md-pane';pane.setAttribute('aria-live','polite');
  const id=m=>m.dataset.mod||String(mods.indexOf(m));
  mods.forEach(m=>{const sm=m.querySelector('summary');
    const b=document.createElement('button');b.type='button';b.className='md-b';b.dataset.mdk=id(m);b.innerHTML=sm?sm.innerHTML:'Module';
    b.setAttribute('role','listitem');if(m===sel)b.setAttribute('aria-current','true');nav.appendChild(b);
    const sec=document.createElement('section');sec.className='md-sec';sec.dataset.mdk=id(m);sec.hidden=m!==sel;
    const t=document.createElement('h2');t.className='md-h';t.innerHTML=sm?(sm.querySelector('b')?sm.querySelector('b').innerHTML:''):'';sec.appendChild(t);
    [...m.children].filter(c=>c.tagName!=='SUMMARY').forEach(c=>sec.appendChild(c));pane.appendChild(sec);m.remove()});
  split.append(nav,pane);root.appendChild(split);
  nav.addEventListener('click',e=>{const b=e.target.closest('.md-b');if(!b)return;mdSel[key]=b.dataset.mdk;
    nav.querySelectorAll('.md-b').forEach(x=>x===b?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'));
    pane.querySelectorAll('.md-sec').forEach(s=>s.hidden=s.dataset.mdk!==b.dataset.mdk)})}
MD_MQ.addEventListener&&MD_MQ.addEventListener('change',()=>{if(document.querySelector('.md-split')||document.querySelector('#app>.stack>details.mod'))route()});

/* ========== ÉVÉNEMENTS ========== */
function toTop(){const b=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
  document.querySelectorAll('#app *').forEach(el=>{if(el.scrollTop>0&&/(auto|scroll)/.test(getComputedStyle(el).overflowY))el.scrollTo({top:0,behavior:b})});
  window.scrollTo({top:0,behavior:b});const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}
document.addEventListener('click',async e=>{
  /* pendant un exercice, le menu demande confirmation : la séance est mise en pause, rien n'est validé ni perdu */
  const nq=Q&&e.target.closest('#nav a');if(nq){e.preventDefault();const to=nq.getAttribute('href');
    const r=await ask({title:'Mettre l’exercice en pause ?',body:`<p>Tu reprendras exactement à cette question depuis l’accueil, avec « Continuer ».</p>`,actions:[{v:'stay',l:'Rester sur l’exercice',primary:1},{v:'pause',l:'Mettre en pause'}]});
    if(r==='pause'){pauseQuiz();go(to)}return}
  /* remonter seulement si la page de l'onglet est déjà affichée */
  const nv=e.target.closest('#nav a[aria-current="page"]');if(nv&&nv.getAttribute('href')===(location.hash||'#/')){e.preventDefault();toTop();return}
  const aj=e.target.closest('a[data-jump]');if(aj){e.preventDefault();const dm0=aj.closest('details')||document.getElementById('ltocm');if(dm0)dm0.open=false;const t=document.getElementById('sec-'+aj.dataset.jump);if(t){t.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});const hh=t.querySelector('h2');if(hh){hh.tabIndex=-1;hh.focus({preventScroll:true})}const nh=aj.getAttribute('href');history.replaceState(null,'',nh);curHash=nh}return}
  const a0=e.target.closest('a[data-ret]');if(a0)retId=a0.dataset.ret;
  const b=e.target.closest('button,input[type=checkbox]');if(!b)return;
  if(b.dataset.say){say(b.dataset.say,b);return}
  if(b.dataset.k!==undefined){kbIns(b.dataset.k);return}
  if(b.dataset.kdel){kbDel();return}
  if(b.dataset.filter){memo.filter=b.dataset.filter;memo.more=60;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));drawWords();return}
  if(b.dataset.fmode){fMode(b.dataset.fmode,b.dataset.id);return}
  if(b.dataset.tmode){tMode(b.dataset.tmode,b.dataset.id);return}
  if(b.dataset.opt!==undefined&&Q){const q=Q.qs[Q.i];if(Q.locked)return;const idx=+b.dataset.opt;answer(q.opts[idx].ok,q,{chosen:idx});return}
  if(b.dataset.tok!==undefined&&Q){const q=Q.qs[Q.i];if(Q.locked)return;const i=+b.dataset.tok;Q.sel.push(i);b.hidden=true;
    const c=document.createElement('button');c.className='chip';c.lang='he';c.textContent=H(q.toks[i]);c.dataset.back=i;c.setAttribute('aria-label','Retirer '+H(q.toks[i]));$('#ans').appendChild(c);$('#check').disabled=false;return}
  if(b.dataset.back!==undefined&&Q&&!Q.locked){const i=+b.dataset.back;Q.sel=Q.sel.filter(x=>x!==i);b.remove();document.querySelector(`[data-tok="${i}"]`).hidden=false;$('#check').disabled=!Q.sel.length;return}
  if(b.dataset.m&&Q){mClick(b);return}
  const a=b.dataset.act;if(!a)return;
  if(lvAct(a,b)||debAct(a,b)||intAct(a,b)||offAct(a))return;
  switch(a){
    case'trad':S.set.fr=!S.set.fr;save();document.querySelectorAll('.dlg .fr').forEach(x=>x.hidden=!S.set.fr);b.textContent=S.set.fr?'Masquer la traduction':'Voir la traduction';b.setAttribute('aria-pressed',String(!!S.set.fr));break;
    case'pdfclose':pdfClose();break;case'pdfz':pdfZoom(+b.dataset.d);break;case'pdfp':pdfPage(+b.dataset.d);break;
    case'clear':if(Q&&!Q.locked){Q.sel=[];$('#ans').innerHTML='';document.querySelectorAll('#bank .chip').forEach(x=>x.hidden=false);$('#check').disabled=true}break;
    case'tsurprise':tMode(['qcm','pairs','qcm'][Math.floor(Math.random()*3)],'all');break;
    case'check':orderCheck();break;
    case'tcheck':typeCheck();break;
    case'kbtoggle':kbToggle();break;
    case'next':nextQ();break;
    case'refaire':refaireQ();break;
    case'noaudio':{if(!Q||Q.locked)break;Q.noAudio=true;const sans=q=>{if(q.t==='listen')q.t='he2fr';if(q.dict){delete q.dict;q.label='Écris en hébreu'}};Q.qs.forEach((q,i)=>{if(i>=Q.i)sans(q)});Q.redo.forEach(sans);persist();renderQ();toast('Les exercices d’écoute sont remplacés pour ce test');break}
    case'quit':{
      const r=await ask({title:'Quitter l’exercice ?',body:`<p><b>${esc(ctxLine())}</b> · ${esc(qPos(Q))}.</p><p><b>Mettre en pause :</b> tu reprends exactement ici depuis l’accueil, avec « Continuer ».</p><p><b>Abandonner :</b> la séance est supprimée${Q.ctx.kind==='lesson'?' et la leçon n’est pas validée':''}.</p><p class="muted small">Dans les deux cas, les réponses déjà données restent comptées pour la révision.</p>`,
        actions:[{v:'stay',l:'Rester',primary:1},{v:'pause',l:'Mettre en pause'},{v:'drop',l:'Abandonner la séance',danger:1}]});
      if(r==='pause'){const c=Q.ctx;pauseQuiz();go(c.kind==='atelier'?'#/atelier/'+c.ref:c.kind==='lesson'?'#/cours/'+c.ref:c.kind==='fiche'?'#/vocab/f/'+c.ref:c.kind==='theme'&&c.ref!=='all'?'#/vocab/t/'+c.ref:'#/')}
      else if(r==='drop'){const c=Q.ctx;Q=null;S.resume=null;save();go(c.kind==='atelier'?'#/atelier/'+c.ref:c.kind==='lesson'?'#/cours/'+c.ref:c.kind==='fiche'?'#/vocab/f/'+c.ref:c.kind==='theme'&&c.ref!=='all'?'#/vocab/t/'+c.ref:'#/')}
      break}
    case'resumeq':resumeQuiz();break;
    case'drop':{const r=await ask({title:'Abandonner la séance en pause ?',body:`<p>La séance est supprimée. Les réponses déjà données restent comptées pour la révision.</p>`,actions:[{v:'no',l:'Garder',primary:1},{v:'ok',l:'Abandonner',danger:1}]});if(r==='ok'){S.resume=null;save();route()}break}
    case'practice':startQuiz(lessonQs(b.dataset.id),{kind:'lesson',ref:b.dataset.id,label:'Leçon '+lessonById(b.dataset.id).n+' · Entraînement'});break;
    case'test':{const n=+b.dataset.n;startQuiz(mkTest(shuffle(TESTS[n]).slice(0,8)),{kind:'test',ref:n,label:'Test du module '+n});break}
    case'review':startReview(false);break;
    case'hard':startHard();break;
    case'revverbs':startRevKind('verb');break;
    case'revphr':startRevKind('phrase');break;
    case'revcards':startRevCards();break;
    case'undoimp':undoImport();break;
    case'redoerrs':startRedoErrs();break;
    case'free':startReview(true);break;
    case'saycmp':{const o=S.set.saym;S.set.saym=b.dataset.m;say(b.dataset.t);S.set.saym=o;break}
    case'fav':{const id=b.dataset.id,i=S.fav.indexOf(id);if(i<0){S.fav.push(id);toast('Ajouté aux favoris.')}else{S.fav.splice(i,1);toast('Retiré des favoris.')}save();const y=scrollY;route();scrollTo(0,y);const nb=document.querySelector('.favbtn[data-id="'+id+'"]');if(nb)nb.focus({preventScroll:true});break}
    case'atstart':{const qs=verbQs();if(!qs.length){toast('Ce verbe n’a pas de forme pour le temps choisi. Change le temps ou le verbe.');break}startQuiz(qs,{kind:'atelier',ref:'verbes',label:'Les verbes en pratique'});break}
    case'atresume':resumeQuiz();break;
    case'atxgo':atxStart(b.dataset.a,b.dataset.i);break;
    case'more':memo.more+=60;drawWords();break;
    case'clearq':memo.q='';{const i=$('#q');if(i){i.value='';i.focus()}}drawWords();drawThemes();break;
    case'duree':startDuree(+b.dataset.min);break;
    case'seance':startSeance();break;
    case'pro':proAct(b);break;
    case'plan':adStart();break;
    case'admot':adMot(b.dataset.id);break;
    case'adec':adRefaireEc();break;
    case'adexpl':adExpliquer(b);break;
    case'addom':adDomaine(b.dataset.p);break;
    case'cible':startCible(b.dataset.t);break;
    case'comp':startComp(b.dataset.ck);break;
    case'export':doExport();break;
    case'reload':location.reload();break;
    case'reset':doReset();break}
});
document.addEventListener('input',e=>{if(e.target.id==='q'){memo.q=e.target.value;memo.more=60;drawWords();drawThemes()}});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='s-nik'){S.set.nik=t.checked;save()}
  if(t.id==='s-tr'){S.set.tr=t.checked;save()}
  if(t.id==='s-aide'){S.set.aide=t.value;save();document.querySelectorAll('#s-aide').forEach(x=>x.value=t.value)}
  if(t.id==='s-autoq'){S.set.autoq=t.checked;save()}
  if(t.name==='s-theme'){S.set.theme=t.value;save();applySettings()}
  if(t.id==='s-size'){S.set.size=t.value;save();applySettings()}
  if(t.id==='s-hefont'){S.set.hefont=t.value;save();applySettings()}
  if(t.id==='s-rate'){S.set.rate=+t.value;save()}
  if(t.name==='at-t'){const v=[...document.querySelectorAll('input[name=at-t]:checked')].map(x=>x.value);S.set.atT=v.length?v:['pres'];if(!v.length){const f=document.querySelector('input[name=at-t][value=pres]');if(f)f.checked=true}save();return}
  if(t.name==='at-all'){S.set.atAll=t.checked;save();const y=window.scrollY;route();window.scrollTo(0,y);return}
  if(t.name==='at-v'){S.set.atV=t.value;save();return}
  if(t.name==='s-saym'){S.set.saym=t.value;save();toast('Lecture '+({plene:'A',nik:'B',dag:'C'})[t.value]+' utilisée partout.')}
  if(t.id==='s-voice'){S.set.voice=t.value;pickVoice();save();say('שָׁלוֹם, אֲנִי לוֹמֵד עִבְרִית.')}
  if(t.id==='imp'&&t.files[0]){doImport(t.files[0]);t.value=''}});

/* clavier d'ordinateur : 1 à 6 choisissent une réponse (l'ordre affiché) */
document.addEventListener('keydown',e=>{if(!Q||Q.locked||e.ctrlKey||e.metaKey||e.altKey||!/^[1-6]$/.test(e.key)||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||document.querySelector('dialog[open]'))return;const b=document.querySelectorAll('.opts .opt')[+e.key-1];if(b){e.preventDefault();b.click()}});

/* ========== DÉMARRAGE ========== */
applySettings();
if('serviceWorker'in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
  /* ancienne version effacée seulement quand la nouvelle est complète et que plus rien n'utilise l'ancienne */
  /* nouvelle version prête : on le dit, sans jamais recharger tout seul */
  const avait=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!avait||document.getElementById('maj'))return;const b=document.createElement('button');b.id='maj';b.type='button';b.className='btn maj';b.dataset.act='reload';b.textContent='Nouvelle version prête : mettre à jour';document.body.appendChild(b)});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&navigator.onLine!==false)navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{})});
  const propre=()=>{const c=navigator.serviceWorker.controller;if(c)c.postMessage({t:'propre',v:APP_V.n})};navigator.serviceWorker.addEventListener('controllerchange',propre);addEventListener('load',()=>setTimeout(propre,4000))}
/* page et scripts de versions différentes (mise à jour en cours de diffusion) : un seul rechargement, puis on continue */
(()=>{const s=document.querySelector('script[src^="version.js"]'),v=s&&/v=(\d+)/.exec(s.src);try{if(v&&v[1]!==APP_V.n&&sessionStorage.getItem('hebreu-maj')!==v[1]){sessionStorage.setItem('hebreu-maj',v[1]);location.reload()}}catch(e){}})();
if(!location.hash)history.replaceState(null,'','#/');
route();
if(PROFIL)packLoad(['centre','sync']).then(()=>syDemarre(),()=>{});

/* QCM : la zone de lecture suit la hauteur visible (clavier ouvert) */
(function(){const vv=window.visualViewport;if(!vv)return;const r=document.documentElement.style;
  const f=()=>{r.setProperty('--vvh',vv.height+'px');r.setProperty('--vvt',vv.offsetTop+'px')};
  vv.addEventListener('resize',f);vv.addEventListener('scroll',f);f()})();

/* Clavier ouvert (celui de l'iPhone ou celui de l'application) : classe « clavier » sur la page, pour tout faire tenir sans défiler ;
   « serre » quand la place manque encore. La fermeture est différée pour que le bouton touché ne bouge pas sous le doigt. */
(function(){const vv=window.visualViewport,d=document.documentElement,plein={};let t=0;
  const champ=()=>{const a=document.activeElement;return!!a&&a.matches('textarea,input:not([type]),input[type=text],input[type=search],input[type=password]')&&a.getAttribute('inputmode')!=='none'};
  const ouvert=()=>{const k=document.getElementById('kb');if(k&&!k.hidden)return true;if(!vv)return false;const l=Math.round(vv.width);plein[l]=Math.max(plein[l]||0,innerHeight,vv.height);return champ()&&plein[l]-vv.height>150};
  function pose(){d.classList.remove('clavier','serre');const w=document.querySelector('#app[data-w="quiz"] .q-wrap'),i=document.querySelector('.hin'),deborde=()=>!!w&&w.scrollHeight>w.clientHeight+1;
    if((vv?vv.height:innerHeight)>=600&&!deborde())return;d.classList.add('clavier');if(!w)return;
    if(deborde()){d.classList.add('serre');if(deborde()&&i)i.scrollIntoView({block:'nearest'})}else w.scrollTop=0}
  function maj(){clearTimeout(t);if(ouvert())requestAnimationFrame(()=>{if(ouvert())pose()});else if(d.classList.contains('clavier'))t=setTimeout(()=>{if(!ouvert())d.classList.remove('clavier','serre')},250)}
  if(vv){vv.addEventListener('resize',maj);ouvert()}
  addEventListener('focusin',maj);addEventListener('focusout',maj);addEventListener('hashchange',maj);
  document.addEventListener('click',()=>setTimeout(maj))})();
