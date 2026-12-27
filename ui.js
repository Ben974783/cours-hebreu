/* Interface v78 : barre de titre des écrans principaux, en-tête de niveau (« Mon parcours »), écran « Réviser ».
   Chargé avant app.js : aucune référence à app.js au chargement, seulement à l'exécution. */

/* Écrans principaux : le titre devient une barre bleu nuit, avec l'accès aux réglages */
const TOP_HASH=/^#\/(cours|niveaux|ateliers|reviser|vocab|vocab\/mots|vocab\/pdf|dico|reglages)?$/;
function decorate(){
  const app=document.getElementById('app');if(!app||app.dataset.w==='quiz')return;
  pfLessonTop();
  const h=(location.hash||'#/').split('?')[0];
  filAriane(app,h);
  if(TOP_HASH.test(h)&&h!=='#/'){
    const top=app.querySelector(':scope>.top,:scope>.page-top');
    if(top&&!top.classList.contains('appbar')){top.classList.add('appbar');
      if(!/reglages/.test(h))top.insertAdjacentHTML('beforeend',`<a class="ab-set" href="#/reglages" aria-label="Réglages">${svgI('set')}</a>`)}}
  /* pages d'un niveau : carte d'avancement en tête */
  const lv=h==='#/cours/faux'?'faux':h==='#/inter'?'inter':h==='#/plus'?'interplus':h==='#/avance'?'avance':h==='#/debutant'?'debutant':null;
  if(lv){const top=app.querySelector('.top');if(top&&!app.querySelector('.lv-head')){top.insertAdjacentHTML('afterend',lvHead(lv));}}}

/* fil d'Ariane des sous-pages, construit à partir de l'adresse et du titre affiché */
const FIL_LV={'cours/faux':['faux','#/cours/faux'],cours:['faux','#/cours/faux'],debutant:['debutant','#/debutant'],inter:['inter','#/inter'],plus:['interplus','#/plus'],avance:['avance','#/avance']};
function filAriane(app,h){
  if(app.querySelector(':scope .fil'))return;const p=h.replace(/^#\//,'').split('/').filter(Boolean),t=app.querySelector('h1');if(!p.length||!t)return;
  let c=null;const a=p[0];
  if(a==='cours'&&p[1]==='faux')c=[['Apprendre','#/cours']];
  else if(FIL_LV[a]&&p[1]){const[id,u]=FIL_LV[a],L=levelById(id);c=[['Apprendre','#/cours'],[L?L.name:'Niveau',u]]}
  else if(FIL_LV[a]&&a!=='cours')c=[['Apprendre','#/cours']];
  else if(a==='niveaux'&&p[1]||a==='pro'||a==='atelier')c=a==='atelier'?[['Apprendre','#/cours'],['Ateliers','#/ateliers']]:[['Apprendre','#/cours']];
  else if(a==='vocab'&&(p[1]==='t'||p[1]==='f')||a==='mots'&&p[1]||a==='dico'&&p[1])c=[['Mots','#/vocab']].concat(a==='mots'?[['Avec Noa','#/mots']]:a==='dico'?[['Dictionnaire','#/dico']]:[]);
  else if(['seance','competences','conjuguer','carnet'].includes(a))c=[['Réviser','#/reviser']];
  else if(['noa','sauvegardes','telechargements','diagnostic','confidentialite','cle','sync','sons'].includes(a))c=[['Réglages','#/reglages']];
  if(!c)return;const top=t.closest('.top,.page-top')||t;
  top.insertAdjacentHTML('beforebegin',`<nav class="fil" aria-label="Fil d’Ariane"><ol>${c.map(x=>`<li><a href="${x[1]}">${esc(x[0])}</a></li>`).join('')}<li aria-current="page">${esc(t.textContent.trim())}</li></ol></nav>`)}

function lvHead(id){
  const L=levelById(id);if(!L)return'';const st=lvStats(L),pct=st.total?Math.round(100*st.done/st.total):0;
  return`<section class="lv-head" aria-labelledby="lvh-t"><div class="row"><span class="lvh-ic">${svgI('chart')}</span><div class="grow"><h2 id="lvh-t">${esc(L.name)}</h2><p class="muted small">${st.done} / ${st.total} leçons terminées</p></div><b class="pc-pct">${pct} %</b></div>
  <div class="bar good" role="img" aria-label="${st.done} leçons terminées sur ${st.total}"><i style="width:${pct}%"></i></div>
  </section>`}

/* Écran « Réviser » : révision du jour, cartes, activité de la semaine, points à consolider */
function weekActivity(){
  const out=[];const now=new Date();const lbl=['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'];
  for(let k=6;k>=0;k--){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-k);out.push({l:lbl[d.getDay()],n:(S.days||{})[dayKey(d)]||0,today:k===0})}
  return out}
function lessonsDoneAll(){return Object.keys(S.done||{}).filter(k=>!/^test/.test(k)&&S.done[k]).length}
function rReviser(){
  const kn=knownIds().length,d=due(),nd=nextDue(),hard=hardIds(),m=mastered();
  const dv=d.filter(id=>ITEMS[id]&&ITEMS[id].kind==='verb'),dp=d.filter(id=>ITEMS[id]&&ITEMS[id].kind==='phrase');
  const wk=weekActivity(),mx=Math.max(3,...wk.map(x=>x.n)),tot=wk.reduce((s,x)=>s+x.n,0);
  let h=`<div class="top"><h1>Réviser</h1></div><div class="stack rev-page">`;
  if(!kn)return h+`<section class="card stack"><h2>Rien à réviser pour l’instant</h2><p class="muted">Les mots arrivent ici dès ta première leçon ou ton premier exercice.</p><a class="btn" href="#/cours">Commencer une leçon</a></section>${parCard()}</div>`;
  const err=ped().err.filter(e=>ITEMS[e.id]).length;
  h+=`<p class="pill gold rv-serie">${lvCoupe}Série : ${plural(S.streak||0,'jour','jours')}</p>
  <div class="rv-acts" role="group" aria-label="Que réviser ?"><button type="button" class="rv-a" data-act="review" ${d.length?'':'disabled'}><b>${d.length}</b>À réviser aujourd’hui</button><button type="button" class="rv-a gold" data-act="hard" ${hard.length?'':'disabled'}><b>${hard.length}</b>Mots difficiles</button><a class="rv-a red" href="#/carnet"><b>${err}</b>Revoir mes erreurs</a></div>`;
  h+=d.length?`<section class="hero-blue" aria-labelledby="rv-t"><div class="hb-row"><span class="hb-ic">${svgI('rev')}</span><div class="grow"><h2 id="rv-t">Révision du jour</h2><p class="hb-sub">${plural(d.length,'mot','mots')} à revoir${d.length>15?' · 15 par séance':''}</p></div></div>
    <button class="btn hb-btn" data-act="review">Commencer</button><button class="linkbtn hb-link" data-act="revcards">Réviser en cartes (« À revoir » / « Je connais »)</button></section>`
    :`<section class="rev-card calm" aria-labelledby="rv-t"><span class="rc-ic">${svgI('check')}</span><div class="grow"><h2 id="rv-t">Révision du jour</h2><p>Rien à réviser${nd?` · prochaine ${dayLabel(nd.day)} (${plural(nd.n,'mot','mots')})`:''}</p></div></section>`;
  h+=pedDurees()+pedTypes()+pedComp()+parCard();
  h+=`<dl class="tiles"><div class="tile good"><dt><span class="t-ic">${svgI('book')}</span>Mots consolidés</dt><dd>${m}</dd></div><div class="tile"><dt><span class="t-ic">${svgI('rev')}</span>À revoir</dt><dd>${d.length}</dd></div><div class="tile"><dt><span class="t-ic">${svgI('check')}</span>Leçons terminées</dt><dd>${lessonsDoneAll()}</dd></div></dl>`;
  h+=`<section class="card week" aria-labelledby="wk-t"><h2 id="wk-t">Activité de la semaine</h2><p class="muted small">${plural(tot,'séance terminée','séances terminées')} sur 7 jours · série de ${plural(S.streak||0,'jour','jours')}</p>
    <div class="wk-chart" role="img" aria-label="${wk.map(x=>x.l+' : '+x.n).join(', ')}">${wk.map(x=>`<div class="wk-col${x.today?' today':''}"><span class="wk-n">${x.n||''}</span><i style="height:${Math.round(100*x.n/mx)}%"></i><span class="wk-l">${x.l}</span></div>`).join('')}</div></section>`;
  const row=(ic,t,sub,act,n)=>`<button type="button" class="cons-row" data-act="${act}" ${n?'':'disabled'}><span class="cr-ic">${svgI(ic)}</span><span class="grow"><b>${t}</b><br><span class="muted small">${sub}</span></span><span class="chev" aria-hidden="true">›</span></button>`;
  h+=`<section class="card cons" aria-labelledby="cs-t"><h2 id="cs-t"><span class="cs-ic">${svgI('target')}</span>À consolider</h2>
    ${row('target','Mes mots difficiles',hard.length?plural(hard.length,'mot raté','mots ratés')+' au moins deux fois':'Aucun pour le moment','hard',hard.length)}
    ${row('course','Verbes à revoir',dv.length?plural(dv.length,'forme','formes')+' à revoir':'Aucun aujourd’hui','revverbs',dv.length)}
    ${row('vocab','Phrases à revoir',dp.length?plural(dp.length,'phrase','phrases')+' à revoir':'Aucune aujourd’hui','revphr',dp.length)}
    <a class="cons-row" href="#/conjuguer"><span class="cr-ic">${svgI('course')}</span><span class="grow"><b>Conjuguer en contexte</b><br><span class="muted small">Changer la personne, changer le temps</span></span><span class="chev" aria-hidden="true">›</span></a>
    <a class="cons-row" href="#/pro"><span class="cr-ic">${svgI('target')}</span><span class="grow"><b>Hébreu professionnel</b><br><span class="muted small">12 situations de travail</span></span><span class="chev" aria-hidden="true">›</span></a>
    <button class="btn" data-act="${hard.length?'hard':'free'}">Révision ciblée ›</button>
    <p class="muted small">La révision ciblée commence par tes mots difficiles ; sans mot difficile, elle reprend des mots déjà vus.</p></section>`;
  h+=`<details class="card prog-d"><summary>Comprendre ma progression</summary>${progressBlock(kn)}</details>`;
  return h+`</div>`}
function startRevKind(kind){const ids=due().filter(id=>ITEMS[id]&&ITEMS[id].kind===kind).slice(0,15);if(!ids.length)return;
  startQuiz(buildSession(ids,15),{kind:'review',ref:'',label:kind==='verb'?'Révision · verbes':'Révision · phrases'})}
function startRevCards(){const ids=dueOrder().slice(0,15);if(!ids.length)return;
  view={tab:'rev'};renderNav();document.getElementById('app').dataset.w='read';cards(ids,0,0,{id:'revision',title:'Révision',back:'#/reviser'})}
