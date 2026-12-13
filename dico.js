/* ========== DICTIONNAIRE : verbes (présent, passé, futur) et noms ==========
   Chargé avant app.js : n'utilise les fonctions d'app.js (strip, nrm, heHtml, trHtml, spk, esc…) qu'au moment des appels. */
const DQ={q:'',t:'all',more:50};
const dkey=s=>strip(String(s)).replace(/[\s־-]/g,'');
const PR_PRES=[['הוּא · אֲנִי · אַתָּה','masc. sing.'],['הִיא · אֲנִי · אַתְּ','fém. sing.'],['הֵם · אֲנַחְנוּ · אַתֶּם','masc. plur.'],['הֵן · אֲנַחְנוּ · אַתֶּן','fém. plur.']];
const PR_PAST=[['אֲנִי','ani','je'],['אַתָּה','ata','tu (m.)'],['אַתְּ','at','tu (f.)'],['הוּא','hou','il'],['הִיא','hi','elle'],['אֲנַחְנוּ','anakhnou','nous'],['אַתֶּם','atem','vous (m.)'],['אַתֶּן','aten','vous (f.)'],['הֵם / הֵן','hem / hen','ils / elles']];
const PR_FUT=[['אֲנִי','ani','je'],['אַתָּה','ata','tu (m.)'],['אַתְּ','at','tu (f.)'],['הוּא','hou','il'],['הִיא','hi','elle'],['אֲנַחְנוּ','anakhnou','nous'],['אַתֶּם / אַתֶּן','atem / aten','vous'],['הֵם / הֵן','hem / hen','ils / elles']];
const PR_PRES2=[['אֲנִי · אַתָּה · הוּא','ani · ata · hou','je, tu, il (m.)'],['אֲנִי · אַתְּ · הִיא','ani · at · hi','je, tu, elle (f.)'],['אֲנַחְנוּ · אַתֶּם · הֵם','anakhnou · atem · hem','nous, vous, ils (m.)'],['אֲנַחְנוּ · אַתֶּן · הֵן','anakhnou · aten · hen','nous, vous, elles (f.)']];

/* construit les formes du passé et du futur à partir des formes de base */
const sp=s=>{const i=s.indexOf('|');return[s.slice(0,i),s.slice(i+1)]};
let _CJ=null;const CJ=()=>_CJ||(_CJ=(()=>{const m={};const put=r=>{m[dkey(r[0])]={p3:sp(r[1]),p3f:sp(r[2]),s1:sp(r[3]),p3p:sp(r[4]),f1:sp(r[5]),f3:sp(r[6]),f3p:sp(r[7]),red:!!r[8]}};CONJ_RAW.forEach(put);(typeof vxAll==='function'?vxAll():[]).forEach(x=>put(x.raw));return m})());
function conjPast(c){
  const [s,st]=c.s1,sh='ְ';const dag=s.endsWith(sh)||/\u05B7$/.test(s);
  let s2=s;if(c.red){const g=/^[אהחע]/.test(s);s2=s.replace('ָ',g?'ֲ':sh)}
  const T=(a,b)=>s+(dag?a:a.replace('ּ',''));
  return[
   [T('תִּי'),st+'ti'],[T('תָּ'),st+'ta'],[dag?s+'תְּ':s+'ת',st+'t'],
   c.p3,c.p3f,
   [s+(/ַ$/.test(s)?'נּוּ':'נוּ'),st+'nou'],
   [s2+(dag?'תֶּם':'תֶם'),st+'tem'],[s2+(dag?'תֶּן':'תֶן'),st+'ten'],
   c.p3p]}
const swapF=(h,ch)=>h.replace(/^י/,ch==='ת'?'תּ':ch);
function conjFut(c){
  const sw=(f,ch)=>[swapF(f[0],ch),f[1].replace(/^y/,ch==='ת'?'t':'n')];
  const t3=sw(c.f3,'ת');
  const t2f=sw(c.f3p,'ת');t2f[0]=t2f[0].replace(/וּ$/,'ִי');t2f[1]=t2f[1].replace(/ou$/,'i');
  return[c.f1,t3,t2f,c.f3,t3,sw(c.f3,'נ'),sw(c.f3p,'ת'),c.f3p]}

/* index de recherche (construit au premier besoin) */
let DICO=null;
const VERB_FR=/^(se |s’|s'|)[a-zéèêàâîôûç]+(er|ir|re|oir|ire|dre|indre|ître|uire)\b/i;
function dicoBuild(){
  if(DICO)return DICO;
  const verbs=[],nouns=[],vk=new Map();
  LESSONS.forEach(l=>(l.verbs||[]).forEach(v=>{const k=dkey(v.inf);if(vk.has(k))return;
    const e={k,he:v.inf,tr:v.itr,fr:v.fr,pres:v.f,c:CJ()[k]||null,lesson:l.id,n:l.n};vk.set(k,e);verbs.push(e)}));
  const VXL={inter:()=>INTER,plus:()=>INTERP,avance:()=>INTERA},VXR={inter:'inter',plus:'plus',avance:'avance'};
  (typeof vxAll==='function'?vxAll():[]).forEach(x=>{const k=dkey(x.inf),c=CJ()[k],ex=vk.get(k);
    if(ex){if(!ex.c){ex.c=c;if(!ex.pres)ex.pres=x.pres}return}
    const L=(VXL[x.lv]()||[]).find(l=>l.n===x.n);
    const e={k,he:x.inf,tr:x.tr,fr:x.fr,pres:x.pres,c,xlv:x.lv,xn:x.n,xid:L?L.id:null,xhref:L?'#/'+VXR[x.lv]+'/'+L.id:null};vk.set(k,e);verbs.push(e)});
  const cand=[];
  FICHES.forEach(F=>F.sections.forEach(s=>s.items.forEach(it=>{
    const h=strip(it.he.trim());
    if(/^ל/.test(h)&&!/\s/.test(h)&&h.length>=3&&VERB_FR.test(it.fr.trim())&&!/palmier/i.test(it.fr)&&dkey(it.he)!=='לולב')cand.push([F,it])})));
  const vfr=new Set(verbs.map(e=>nrm(e.fr)));
  cand.forEach(([F,it])=>{const k=dkey(it.he);if(vk.has(k)||vfr.has(nrm(it.fr)))return;vfr.add(nrm(it.fr));
    const e={k,he:it.he,tr:it.tr||'',fr:it.fr,pres:null,c:null,fiche:F.id,ft:F.title,doubt:it.q===2};vk.set(k,e);verbs.push(e)});
  const seen=new Set();
  const addN=(he,tr,fr,src)=>{const k=nrm(he)+'|'+nrm(fr);if(!nrm(he)||seen.has(k)||vk.has(dkey(he)))return;seen.add(k);nouns.push(Object.assign({he,tr:tr||'',fr},src))};
  LESSONS.forEach(l=>(l.words||[]).forEach(w=>addN(w[0],w[1],w[2],{lesson:l.id,n:l.n})));
  FICHES.forEach(F=>F.sections.forEach(s=>s.items.forEach(it=>{
    if(it.he.trim().split(/\s+/).length>2||/[–\/]/.test(it.he))return;
    addN(it.he,it.tr,it.fr,{fiche:F.id,ft:F.title,doubt:it.q===2})})));
  const prep=e=>{e.nh=nrm(e.he);e.nf=nrm(e.fr);e.nt=nrm(e.tr||'')};
  verbs.forEach(e=>{prep(e);e.forms=[];
    if(e.c){const lab=['présent','passé','futur'];
      (e.pres||[]).forEach((f,i)=>e.forms.push({nh:nrm(f[0]),h:f[0],l:'présent'}));
      conjPast(e.c).forEach(f=>e.forms.push({nh:nrm(f[0]),h:f[0],l:'passé'}));
      conjFut(e.c).forEach(f=>e.forms.push({nh:nrm(f[0]),h:f[0],l:'futur'}))}
    else (e.pres||[]).forEach(f=>e.forms.push({nh:nrm(f[0]),h:f[0],l:'présent'}))});
  nouns.forEach(prep);
  verbs.sort((a,b)=>a.nf.localeCompare(b.nf,'fr'));nouns.sort((a,b)=>a.nf.localeCompare(b.nf,'fr'));
  DICO={verbs,nouns,vmap:vk};return DICO}

function dicoSearch(){
  const D=dicoBuild(),q=nrm(DQ.q),he=/[א-ת]/.test(DQ.q);
  const pool=[];if(DQ.t!=='nouns')D.verbs.forEach(e=>pool.push(Object.assign(e,{kind:'v'})));
  if(DQ.t!=='verbs')D.nouns.forEach(e=>pool.push(Object.assign(e,{kind:'n'})));
  if(!q){return{list:pool.slice().sort((a,b)=>a.nf.localeCompare(b.nf,'fr')),total:pool.length}}
  const out=[];
  pool.forEach(e=>{let s=99,form=null;
    if(he){
      if(e.nh===q)s=0;else if(e.nh.split(' ').includes(q))s=1;else if(e.nh.startsWith(q))s=2;else if(e.nh.includes(q))s=4;
      if(s===99&&e.kind==='v'){const f=e.forms.find(f=>f.nh===q);if(f){s=3;form=f}else{const g=e.forms.find(f=>f.nh.includes(q)&&q.length>=3);if(g){s=6;form=g}}}
    }else{
      const w=' '+e.nf+' ';
      if(e.nf===q)s=0;else if(e.nf.startsWith(q+' ')||e.nf.startsWith(q))s=1;else if(w.includes(' '+q))s=2;else if(e.nf.includes(q))s=4;
      else if(e.nt&&(e.nt===q||e.nt.split(' ').includes(q)))s=3;else if(e.nt&&e.nt.includes(q)&&q.length>=3)s=5}
    if(s<99)out.push({e,s,form})});
  out.sort((a,b)=>a.s-b.s||(a.e.kind==='v'?-1:1)-(b.e.kind==='v'?-1:1)||a.e.nf.length-b.e.nf.length);
  return{list:out.map(o=>Object.assign(Object.create(o.e),{foundForm:o.form})),total:out.length}}

function dicoRow(e){
  const found=e.foundForm?`<span class="dr-found">forme trouvée : ${heHtml(e.foundForm.h)} (${e.foundForm.l})</span>`:'';
  if(e.kind==='v')return`<a class="dr" href="#/dico/v/${encodeURIComponent(e.k)}"><div class="dr-he">${heHtml(e.he)}</div><div class="dr-b"><b>${esc(e.fr)}</b>${e.tr?trHtml(e.tr):''}${found}</div><span class="pill">verbe</span></a>`;
  return`<div class="dr"><div class="dr-he">${heHtml(e.he)}</div><div class="dr-b"><b>${esc(e.fr)}</b>${e.tr?trHtml(e.tr):''}${e.fiche?`<a class="dr-src" href="#/vocab/f/${e.fiche}">Fiche « ${esc(e.ft)} »</a>`:`<a class="dr-src" href="#/cours/${e.lesson}">Leçon ${e.n}</a>`}${e.doubt?'<span class="dr-src">à vérifier</span>':''}</div>${spk(e.he)}</div>`}

function dicoRes(){
  const r=dicoSearch(),shown=r.list.slice(0,DQ.more);
  const head=DQ.q?`${r.total} résultat${r.total>1?'s':''}`:`${r.total} entrées`;
  if(!r.total)return`<p class="muted dr-n" role="status">Aucun résultat pour « ${esc(DQ.q)} ». Essaie une autre orthographe, ou le mot sans voyelles en hébreu.</p>`;
  return`<p class="muted small dr-n" role="status">${head}</p><div class="dr-list">${shown.map(dicoRow).join('')}</div>${r.total>shown.length?`<button class="btn ghost" data-dmore="1">Afficher plus (${r.total-shown.length})</button>`:''}`}
function dicoDraw(){const el=document.getElementById('dres');if(el)el.innerHTML=dicoRes()}

function rDico(){
  const D=dicoBuild();
  const tab=(k,l)=>`<button class="tab" role="tab" aria-selected="${DQ.t===k}" data-dtab="${k}">${l}</button>`;
  return`<div class="top"><h1>Vocabulaire</h1></div>${vocabTabs('dico')}
  <p class="muted lead">${D.verbs.length} verbes et ${D.nouns.length} noms et mots. Cherche en français ou en hébreu, avec ou sans voyelles. Une forme conjuguée retrouve aussi son verbe.</p>
  <div class="dsearch"><input id="dq" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Chercher : manger, אוכל, הלכתי…" aria-label="Chercher un mot en français ou en hébreu" value="${esc(DQ.q)}"></div>
  <div class="tabs" role="tablist" aria-label="Type de mot">${tab('all','Tout')}${tab('verbs','Verbes')}${tab('nouns','Noms et mots')}</div>
  <div id="dres">${dicoRes()}</div>`}

function cjRows(rows,pr){
  return rows.map((f,i)=>`<div class="cjr"><span class="cjp">${heHtml(pr[i][0])}<small>${esc(pr[i][2])}</small></span><span class="cjf">${heHtml(f[0])}${trHtml(f[1])}</span>${spk(f[0])}</div>`).join('')}
function rDicoVerb(key){
  const D=dicoBuild(),e=D.vmap.get(key);
  if(!e)return`<div class="top"><a class="back" href="#/dico">‹ Dictionnaire</a><h1>Verbe introuvable</h1></div>`;
  let h=`<div class="top"><a class="back" href="#/dico">‹ Dictionnaire</a><h1>${esc(e.fr)}</h1></div>
  <div class="card cj-head"><div class="cj-inf">${heHtml(e.he)}${spk(e.he)}</div>${e.tr?`<div>${trHtml(e.tr)}</div>`:''}<p class="muted small">${e.xlv?`Vu dans ${e.xhref?`la <a href="${e.xhref}">leçon ${e.xn}</a>`:`la leçon ${e.xn}`} du niveau ${({inter:'Intermédiaire',plus:'Intermédiaire plus',avance:'Avancé'})[e.xlv]}.`:e.lesson?`Vu dans la <a href="#/cours/${e.lesson}">leçon ${e.n}</a>.`:`Vu dans la fiche <a href="#/vocab/f/${e.fiche}">« ${esc(e.ft)} »</a>.`}${e.doubt?' Écriture à vérifier.':''}</p></div>`;
  if(e.pres){
    h+=`<section class="card cj" aria-labelledby="cj-p"><h2 id="cj-p">Présent</h2><p class="muted small">Le présent a 4 formes : le verbe s’accorde en genre et en nombre.</p>`+
      e.pres.map((f,i)=>`<div class="cjr"><span class="cjp"><small>${esc(PR_PRES2[i][2])}</small></span><span class="cjf">${heHtml(f[0])}${trHtml(f[1])}</span>${spk(f[0])}</div>`).join('')+`</section>`}
  if(e.c){
    h+=`<section class="card cj" aria-labelledby="cj-pa"><h2 id="cj-pa">Passé</h2>${cjRows(conjPast(e.c),PR_PAST)}</section>
    <section class="card cj" aria-labelledby="cj-f"><h2 id="cj-f">Futur</h2>${cjRows(conjFut(e.c),PR_FUT)}</section>
    <p class="muted small">Conjugaison construite par l’application d’après les modèles réguliers de ce type de verbe : à confirmer auprès de ton professeur ou de ton manuel en cas de doute.</p>`}
  else if(e.pres)h+=`<p class="muted">Le passé et le futur de ce verbe ne sont pas disponibles dans l’application.</p>`;
  else h+=`<div class="card"><p class="muted">Ce verbe vient d’une fiche de vocabulaire : seul l’infinitif est disponible pour l’instant, sans conjugaison.</p></div>`;
  return h}

const dicoLink=v=>{const k=dkey(v.inf);return CJ()[k]?`<a class="dr-more" href="#/dico/v/${encodeURIComponent(k)}">Passé et futur de ce verbe ›</a>`:''};

function dicoMount(){
  const i=document.getElementById('dq');if(!i)return;
  let tm=null;i.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{DQ.q=i.value;DQ.more=50;dicoDraw()},120)})}
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('[data-dtab],[data-dmore]');if(!t)return;
  if(t.dataset.dtab){DQ.t=t.dataset.dtab;DQ.more=50;document.querySelectorAll('[data-dtab]').forEach(b=>b.setAttribute('aria-selected',b===t));dicoDraw()}
  if(t.dataset.dmore){DQ.more+=50;dicoDraw()}});
