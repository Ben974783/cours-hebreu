/* Niveau Intermédiaire : écrans, exercices, enregistrement du vocabulaire.
   Chargé après inter_data.js et avant app.js ; n'appelle app.js qu'à l'exécution. */
const interAll=()=>INTER.concat(typeof INTERP!=='undefined'?INTERP:[],typeof INTERA!=='undefined'?INTERA:[]);
const interArr=L=>L&&L.lv==='avance'?INTERA:L&&L.lv==='plus'?INTERP:INTER;
const interById=id=>interAll().find(l=>l.id===id);
const interModOf=id=>INTER_MODULES.find(m=>m.lessons.includes(id));
const interReady=(a=INTER)=>a.filter(l=>!l.soon);
const interNext=(a=INTER)=>interReady(a).find(l=>!S.done[l.id]);
const interDoneN=(a=INTER)=>interReady(a).filter(l=>S.done[l.id]).length;
const interRoute=L=>L&&L.lv==='avance'?'avance':L&&L.lv==='plus'?'plus':'inter';
const interLvName=L=>L&&L.lv==='avance'?'Avancé':L&&L.lv==='plus'?'Intermédiaire plus':'Intermédiaire';
const interPdfN=L=>(L.lv==='avance'?300:L.lv==='plus'?200:100)+L.n;

/* mots, phrases et familles de racines : catalogue (révision espacée, « Mes mots ») */
function interInit(k){packArr(k).forEach(L=>{L.itemIds=[];
  (L.words||[]).forEach((w,i)=>{const id=L.id+'-w'+i;reg(id,w[0],w[1],'','word',L.id);L.itemIds.push(id)});
  (L.phrases||[]).forEach((w,i)=>{const id=L.id+'-p'+i;reg(id,w[0],w[1],'','phrase',L.id);L.itemIds.push(id)});
  (L.trad||[]).forEach((w,i)=>{const id=L.id+'-t'+i;reg(id,w[1],w[0],'','phrase',L.id);L.itemIds.push(id)});
  (L.conv||[]).forEach((w,i)=>{const id=L.id+'-c'+i;reg(id,w[1],w[2],'','phrase',L.id);L.itemIds.push(id)});
  (L.roots||[]).forEach((r,k)=>r.w.forEach((w,i)=>{const id=L.id+'-r'+k+'-'+i;reg(id,w[0],w[1]+' · racine '+r.r,'','word',L.id);L.itemIds.push(id)}))})}

const ish=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function interRootQs(L){const qs=[];
  const all=L.rootEx.map(x=>x[1]);
  ish(L.rootEx).slice(0,6).forEach(([he,r])=>{
    const oth=ish([...new Set(all.filter(x=>x!==r))]).slice(0,3);
    qs.push({t:'lire',lab:'Quelle est la racine de ce mot ?',big:he,say:he,optHe:true,item:{id:null,he,fr:'racine '+r,tr:''},opts:ish([{txt:r,ok:true},...oth.map(x=>({txt:x,ok:false}))])})});
  ish(L.rootPairs).slice(0,3).forEach(([a,b,r])=>{
    const oth=ish(L.rootPairs.filter(x=>x[2]!==r).map(x=>x[1])).slice(0,3);
    qs.push({t:'lire',lab:'Quel mot a la même racine que « '+a+' » ?',big:'',optHe:true,item:{id:null,he:a+' / '+b,fr:'même racine : '+r,tr:''},opts:ish([{txt:b,ok:true},...oth.map(x=>({txt:x,ok:false}))])})});
  return qs}
function interQs(L){
  const words=L.itemIds.filter(id=>/-w\d+$|-r\d+-\d+$/.test(id)).map(id=>ITEMS[id]);
  const phr=L.itemIds.filter(id=>/-[ptc]\d+$/.test(id)).map(id=>ITEMS[id]);
  const qs=[];
  ish(words).slice(0,7).forEach(it=>qs.push(mkQ(it)));
  ish(phr).slice(0,4).forEach(it=>qs.push(mkQ(it)));
  ish(L.fills).slice(0,8).forEach(f=>qs.push(mkFill(f,L.id)));
  if(L.rootEx)qs.push(...interRootQs(L));
  return mixType(ish(qs)).slice(0,18)}

/* ---------- Écrans ---------- */
const iH=s=>heWrap(H(s));
function rInter(lvl){
  const av=lvl==='avance',plus=lvl===true||lvl==='plus';
  const A=av?INTERA:plus?INTERP:INTER,MODS=av?AVANCE_MODULES:plus?PLUS_MODULES:INTER_MODULES,R=av?'avance':plus?'plus':'inter',NM=av?'Avancé':plus?'Intermédiaire plus':'Intermédiaire',COL=av?'#8C3A2D':plus?'#6B4A9A':'#176346',TOT=av?20:50;
  const nl=interNext(A),n=interDoneN(A),tot=interReady(A).length;
  let h=`<div class="top"><a class="back" href="#/niveaux">‹ Niveaux</a><h1>${NM}</h1></div><div class="stack" style="--lv:${COL}">${lvBandeau(av?'avance':plus?'interplus':'inter')}
   <p class="note-gen"><b>Contenu en attente de validation.</b> L’hébreu vient des PDF « À cours d’hébreu · ${av?'Avancés':'Intermédiaires'} ». Les traductions françaises des textes, les consignes et les exercices ont été rédigés pour l’app : signale-moi toute erreur. ${tot} leçon${tot>1?'s':''} ${tot<TOT?'sur '+TOT+' sont disponibles pour l’instant.':'sont disponibles.'}</p>
   <p>${av?'Ici, on lit des textes de société et d’actualité, on enrichit son vocabulaire (verbes en tous binyanim, noms, expressions) et on s’entraîne à traduire.':'Ici, on lit des textes et des dialogues, on enrichit son vocabulaire et on travaille la grammaire (participe passé, prépositions déclinées, racines, passé).'}</p>`;
  const lid=av?'avance':plus?'interplus':'inter',liste=lvListe(lid),dern=lvDernier(lid);h+=lvSuivi(lid)+liste;
  if(!liste)MODS.forEach(m=>{const ls=m.lessons.map(interById),rd=ls.filter(l=>!l.soon),nd=rd.filter(l=>S.done[l.id]).length;const cur=nl&&m.lessons.includes(nl.id);
    h+=`<details class="card mod ${cur?'now':''}" ${cur?'open':''}><summary><span class="num ${rd.length&&nd===rd.length?'done':''}">${m.n}</span><span class="grow"><b>${esc(m.t)}</b>${lvModule(lid,m.n,dern)}<br><span class="muted small">${esc(m.sub)}${rd.length?' · '+nd+'/'+rd.length+' leçons':''}</span></span></summary>
    ${ls.map(l=>l.soon?`<div class="item locked"><span class="num">${l.n}</span><span class="grow"><b>${esc(l.title)}</b><br><span class="muted small">${(!plus&&!av&&l.n===8)?'En attente du PDF':'À venir'}</span></span><a class="small" href="#/pdf/${(av?300:plus?200:100)+l.n}">PDF</a></div>`
      :`<a class="item" href="#/${R}/${l.id}" data-lid="${l.id}"><span class="num ${S.done[l.id]?'done':''}">${l.n}</span><span class="grow"><b>${esc(l.title)}</b><br><span class="muted small">${heWrap(H(l.he))}</span></span>${lvEtiq(lvSt({k:l.id,type:'l'},dern))}<span class="chev" aria-hidden="true">›</span></a>`).join('')}</details>`});
  return h+`<a class="btn ghost" href="#/niveaux/${av?"avance":R==="plus"?"interplus":"inter"}">Voir le programme</a></div>`}

function iRow(he,fr,forms){if(he.length>16)return`<div class="ipara"><p class="itx he" lang="he" dir="rtl">${esc(H(he))}</p>${spk(he)}<p class="muted">${esc(fr)}</p></div>`;return`<div class="wrow"><span class="he big" lang="he" dir="rtl">${esc(H(he))}</span><div class="grow"><b>${esc(fr)}</b>${forms?`<br><span class="he small" lang="he" dir="rtl">${esc(H(forms))}</span>`:''}</div>${spk(he)}</div>`}
function iTable(head,rows){return`<div class="tscroll" tabindex="0" role="region" aria-label="Tableau défilant"><table class="itbl"><thead><tr>${head.map(x=>`<th scope="col">${heWrap(H(x))}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>i===0&&head.length===2?`<th scope="row">${heWrap(H(c))}</th>`:`<td>${heWrap(H(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
const futForms=v=>Array.isArray(v[2])?v[2]:String(v[2]).split(/\s*•\s*/);
const INTER_FUT_LAB=['je','tu (m.)','tu (f.)','il','elle','nous','vous','ils / elles'];
function iVerbs(V){let h='';
  if(V.pres&&V.pres.length){h+=`<h3>Présent</h3><div class="tscroll" tabindex="0" role="region" aria-label="Tableau défilant"><table class="itbl"><thead><tr><th scope="col"> </th>${V.pres.map(v=>`<th scope="col">${heWrap(H(v[0]))}<br><span class="muted small">${esc(v[1])}</span></th>`).join('')}</tr></thead><tbody>${INTER_PRES_LAB.map((lab,i)=>`<tr><th scope="row">${esc(lab)}</th>${V.pres.map(v=>`<td>${heWrap(H(v[2+i]))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
  if(V.past&&V.past.length){h+=`<h3>Passé</h3><div class="tscroll" tabindex="0" role="region" aria-label="Tableau défilant"><table class="itbl"><thead><tr><th scope="col"> </th>${V.past.map(v=>`<th scope="col">${heWrap(H(v[0]))}<br><span class="muted small">${esc(v[1])}</span></th>`).join('')}</tr></thead><tbody>${INTER_PAST_LAB.map((lab,i)=>`<tr><th scope="row">${esc(lab)}</th>${V.past.map(v=>`<td>${heWrap(H(v[2][i]))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
  if(V.fut&&V.fut.length){h+=`<h3>Futur</h3><div class="tscroll" tabindex="0" role="region" aria-label="Tableau défilant"><table class="itbl"><thead><tr><th scope="col"> </th>${V.fut.map(v=>`<th scope="col">${heWrap(H(v[0]))}<br><span class="muted small">${esc(v[1])}</span></th>`).join('')}</tr></thead><tbody>${INTER_FUT_LAB.map((lab,i)=>`<tr><th scope="row">${esc(lab)}</th>${V.fut.map(v=>`<td>${heWrap(H(futForms(v)[i]||''))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
  if(V.note)h+=`<p class="muted small">${esc(V.note)}</p>`;
  return h}

/* Texte coloré : verbes (genre/nombre) et vocabulaire de la leçon */
const IPFX='בלהוכמש';
const iKey=t=>strip(t).replace(/[^א-ת]/g,'');
function iLex(L){if(L._lex)return L._lex;const vb=new Map(),vo=new Map();
  const addV=(f,c)=>{String(f||'').split(/[\/,]/).forEach(x=>{const k=iKey(x);if(k.length>=2&&!vb.has(k))vb.set(k,c)})};
  const V=L.verbs||{};
  (V.pres||[]).forEach(v=>{addV(v[2],'ms');addV(v[3],'fs');addV(v[4],'mp');addV(v[5],'fp')});
  const pm=['p1','ms','fs','ms','fs','mp','mp','fp','mp'];
  (V.past||[]).forEach(v=>v[2].forEach((f,i)=>addV(f,pm[i])));
  (V.fut||[]).forEach(v=>futForms(v).forEach((f,i)=>addV(f,['p1','ms','fs','ms','fs','p1','mp','mp'][i])));
  (L.words||[]).forEach(w=>{[w[0],...String(w[2]||'').split(/[\/,]/)].forEach(x=>{const k=iKey(x);if(k.length>=2&&!vo.has(k))vo.set(k,1)})});
  return L._lex={vb,vo}}
function iFind(m,k){if(m.has(k))return m.get(k);
  for(let n=1;n<=2;n++){if(k.length-n<3)break;if(IPFX.includes(k[n-1])&&(n===1||IPFX.includes(k[0]))){const r=k.slice(n);if(m.has(r))return m.get(r)}}
  return null}
function iColor(t,L){const lx=iLex(L);
  return String(H(t)).split(/(\s+)/).map(tok=>{if(!tok.trim())return tok;const k=iKey(tok);let c=null;
    if(k){const v=iFind(lx.vb,k);if(v)c='cv-'+v;else if(iFind(lx.vo,k))c='cv-vo'}
    return c?`<span class="${c}">${esc(tok)}</span>`:esc(tok)}).join('').replace(/^/,'').replace(/[\s\S]*/,m=>brk(m))}
const iColLegend=`<p class="ileg small" id="ileg"><span class="cv-ms">verbe m. sing.</span> <span class="cv-fs">f. sing.</span> <span class="cv-mp">m. plur.</span> <span class="cv-fp">f. plur.</span> <span class="cv-p1">1re pers.</span> <span class="cv-vo">vocabulaire de la leçon</span></p>`;
function iPara(t){return`<div class="ipara"><p class="itx he" lang="he" dir="rtl">${brk(esc(H(t[0])))}</p>${spk(t[0])}<p class="ifr muted">${esc(t[1])}</p></div>`}
function rIntLesson(id){
  const L=interById(id);if(!L)return`<div class="top"><a class="back" href="#/inter">‹ Intermédiaire</a><h1>Leçon introuvable</h1></div>`;
  lvVu(id);
  const next=interArr(L)[interArr(L).indexOf(L)+1],R=interRoute(L),NM=interLvName(L);
  let h=`<div class="top"><a class="back" href="#/${R}">‹ ${NM}</a><h1>Leçon ${L.n} · ${esc(L.title)}</h1></div><div class="stack" id="intpage">`;
  if(L.soon)return h+`<section class="card stack"><p>${(L.lv==='inter'&&L.n===8)?'Cette leçon sera ajoutée quand le PDF correspondant sera disponible.':'Cette leçon est en préparation.'}</p></section><a class="btn ghost" href="#/pdf/${interPdfN(L)}">Lire le PDF original</a><a class="btn ghost" href="#/${R}">Retour au niveau</a></div>`;
  h+=`<p class="note-gen"><b>En attente de validation.</b> Traductions et exercices rédigés pour l’app : à relire.</p>
   <button class="btn ghost small" data-act="inttr" aria-pressed="false">Afficher les traductions</button>`;
  const parts=[...L.text.map(t=>({he:t[0],fr:t[1]})),...(L.dialogue||[]).map(d=>({sp:d[0],he:d[1],fr:d[2]})),...(L.after||[]).map(t=>({he:t[0],fr:t[1]}))];
  if(parts.length){const all=parts.map(p=>(p.sp?p.sp+' : ':'')+p.he).join(' ');
   h+=`<section class="card stack"><h2>Le texte</h2>
   <div class="row"><button class="btn ghost small" data-act="intcol" aria-pressed="true">Masquer les couleurs</button></div>${iColLegend}
   <div class="ipara" id="itext">${parts.map(p=>`<p class="itx he" lang="he" dir="rtl">${p.sp?`<b>${esc(H(p.sp))} :</b> `:''}${iColor(p.he,L)}</p>`).join('')}${spk(parts.map(p=>p.he).join(' '))}</div>
   <div class="ifr muted">${parts.map(p=>`<p>${p.sp?`<b>${esc(p.sp)} :</b> `:''}${esc(p.fr)}</p>`).join('')}</div></section>`}
  if(L.words.length)h+=`<section class="card stack"><h2>Vocabulaire</h2>${L.words.map(w=>iRow(w[0],w[1],w[2])).join('')}</section>`;
  if(L.phrases.length)h+=`<section class="card stack"><h2>Expressions et exemples</h2>${L.phrases.map(w=>iRow(w[0],w[1])).join('')}</section>`;
  if(L.grammar){const g=L.grammar;h+=`<section class="card stack"><h2>Grammaire</h2><h3>${heWrap(g.t)}</h3>${g.html}${g.table?iTable(g.table.head,g.table.rows):''}</section>`}
  if(L.verbs)h+=`<section class="card stack"><h2>Quelques verbes</h2>${iVerbs(L.verbs)}</section>`;
  if(L.roots)h+=`<section class="card stack"><h2>Familles de mots</h2><p class="muted small">Chaque racine porte une idée ; le moule donne le mot.</p>${L.roots.map(r=>`<h3><span class="he" lang="he" dir="rtl">${esc(r.r)}</span> · ${esc(r.idea)}</h3>${r.w.map(w=>iRow(w[0],w[1])).join('')}`).join('')}</section>`;
  if(L.trad&&L.trad.length)h+=`<section class="card stack"><h2>À traduire</h2><p class="muted small">Traduis en hébreu, puis ouvre la proposition pour comparer.</p><ol class="plain steps">${L.trad.map(t=>`<li>${esc(t[0])}<details><summary>Proposition</summary><p><span class="he" lang="he" dir="rtl">${esc(H(t[1]))}</span> ${spk(t[1])}</p></details></li>`).join('')}</ol></section>`;
  if(L.conv&&L.conv.length)h+=`<section class="card stack"><h2>Passer au futur</h2><p class="muted small">Réécris chaque phrase au futur, puis ouvre la proposition pour comparer.</p><ol class="plain steps">${L.conv.map(t=>`<li><span class="he" lang="he" dir="rtl">${esc(H(t[0]))}</span><details><summary>Proposition</summary><p class="he" lang="he" dir="rtl">${esc(H(t[1]))}</p><p class="muted">${esc(t[2])}</p></details></li>`).join('')}</ol></section>`;
  if(id==='i22')h+=`<a class="btn ghost" href="#/atelier/heure">🕰️ Atelier interactif : apprendre à dire l’heure</a>`;
  h+=`<section class="card stack"><h2>S’entraîner</h2><p class="muted small">${S.done[id]?'Leçon validée. Tu peux t’entraîner encore.':'Il faut au moins 70 % pour valider la leçon.'}</p><button class="btn" data-act="intpractice" data-id="${id}">S’entraîner · leçon ${L.n}</button></section>`;
  if(L.qs&&L.qs.length)h+=`<section class="card stack"><h2>Questions sur le texte</h2><p class="muted small">Réponds à voix haute ou par écrit, en hébreu.</p><ol class="plain steps">${L.qs.map(q=>`<li><span class="he" lang="he" dir="rtl">${esc(H(q[0]))}</span> ${spk(q[0])}<br><span class="ifr muted small">${esc(q[1])}</span></li>`).join('')}</ol></section>`;
  h+=`<a class="btn ghost" href="#/pdf/${interPdfN(L)}" data-pid="pdfi${interPdfN(L)}">Lire le PDF original</a>`;
  h+=vidCard(L.id,L.title);
  if(next&&!next.soon&&S.done[id])h+=`<a class="btn" href="#/${R}/${next.id}">Leçon suivante : ${next.n} · ${esc(next.title)}</a>`;
  return h+`</div>`}
function intAct(a,b){
  switch(a){
   case'intpractice':{const L=interById(b.dataset.id);startQuiz(interQs(L),{kind:'int',ref:L.id,label:interLvName(L)+' · Leçon '+L.n});return true}
   case'intcol':{const p=document.getElementById('intpage');if(!p)return true;const off=p.classList.toggle('nocol');b.setAttribute('aria-pressed',off?'false':'true');b.textContent=off?'Afficher les couleurs':'Masquer les couleurs';const lg=document.getElementById('ileg');if(lg)lg.hidden=off;return true}
   case'inttr':{const p=document.getElementById('intpage');if(!p)return true;const on=p.classList.toggle('show-fr');b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'Masquer les traductions':'Afficher les traductions';return true}}
  return false}
