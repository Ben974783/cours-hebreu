/* ========== DICTIONNAIRE : verbes (présent, passé, futur) et noms ==========
   Chargé avant app.js : n'utilise les fonctions d'app.js (strip, nrm, heHtml, trHtml, spk, esc…) qu'au moment des appels. */
const DQ={q:'',t:'all',g:'',b:'',nb:'',more:50};
const dkey=s=>strip(String(s)).replace(/[\s־-]/g,'');
const PR_PRES=[['הוּא · אֲנִי · אַתָּה','masc. sing.'],['הִיא · אֲנִי · אַתְּ','fém. sing.'],['הֵם · אֲנַחְנוּ · אַתֶּם','masc. plur.'],['הֵן · אֲנַחְנוּ · אַתֶּן','fém. plur.']];
const PR_PAST=[['אֲנִי','ani','je'],['אַתָּה','ata','tu (m.)'],['אַתְּ','at','tu (f.)'],['הוּא','hou','il'],['הִיא','hi','elle'],['אֲנַחְנוּ','anakhnou','nous'],['אַתֶּם','atem','vous (m.)'],['אַתֶּן','aten','vous (f.)'],['הֵם / הֵן','hem / hen','ils / elles']];
const PR_FUT=[['אֲנִי','ani','je'],['אַתָּה','ata','tu (m.)'],['אַתְּ','at','tu (f.)'],['הוּא','hou','il'],['הִיא','hi','elle'],['אֲנַחְנוּ','anakhnou','nous'],['אַתֶּם / אַתֶּן','atem / aten','vous'],['הֵם / הֵן','hem / hen','ils / elles']];
const PR_PRES2=[['אֲנִי · אַתָּה · הוּא','ani · ata · hou','je, tu, il (m.)'],['אֲנִי · אַתְּ · הִיא','ani · at · hi','je, tu, elle (f.)'],['אֲנַחְנוּ · אַתֶּם · הֵם','anakhnou · atem · hem','nous, vous, ils (m.)'],['אֲנַחְנוּ · אַתֶּן · הֵן','anakhnou · aten · hen','nous, vous, elles (f.)']];

/* construit les formes du passé et du futur à partir des formes de base */
const sp=s=>{const i=s.indexOf('|');return[s.slice(0,i),s.slice(i+1)]};
let _CJ=null;const CJ=()=>_CJ||(_CJ=(()=>{const m={};const put=r=>{m[dkey(r[0])]={p3:sp(r[1]),p3f:sp(r[2]),s1:sp(r[3]),p3p:sp(r[4]),f1:sp(r[5]),f3:sp(r[6]),f3p:sp(r[7]),red:!!r[8],s2:r[9]?sp(r[9]):null}};CONJ_RAW.forEach(put);(typeof vxAll==='function'?vxAll():[]).forEach(x=>put(x.raw));return m})());
function conjPast(c){
  const [s,st]=c.s1,sh='ְ';const dag=/\u05B0[\u05C1\u05C2]?$/.test(s)||/\u05B7$/.test(s);
  let s2=s;if(c.red){const g=/^[אהחע]/.test(s);s2=s.replace('ָ',g?'ֲ':sh)}
  const st2=c.s2?c.s2[1]:st;if(c.s2)s2=c.s2[0];
  const T=(a,b)=>s+(dag?a:a.replace('ּ',''));
  return[
   [T('תִּי'),st+'ti'],[T('תָּ'),st+'ta'],[dag?s+'תְּ':s+'ת',st+'t'],
   c.p3,c.p3f,
   [s+(/ַ$/.test(s)?'נּוּ':'נוּ'),st+'nou'],
   [s2+(dag?'תֶּם':'תֶם'),st2+'tem'],[s2+(dag?'תֶּן':'תֶן'),st2+'ten'],
   c.p3p]}
const swapF=(h,ch)=>h.replace(/^י/,ch==='ת'?'תּ':ch);
function conjFut(c){
  const sw=(f,ch)=>[swapF(f[0],ch),f[1].replace(/^y/,ch==='ת'?'t':'n')];
  const t3=sw(c.f3,'ת');
  const t2f=sw(c.f3p,'ת');t2f[0]=t2f[0].replace(/וּ$/,'ִי');t2f[1]=t2f[1].replace(/ou$/,'i');
  return[c.f1,t3,t2f,c.f3,t3,sw(c.f3,'נ'),sw(c.f3p,'ת'),c.f3p]}

/* index de recherche (construit au premier besoin) */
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
  /* mots des niveaux Intermédiaire à Avancé */
  interAll().forEach(L=>(L.words||[]).forEach(w=>{if(w[0].trim().split(/\s+/).length>2||/[–\/]/.test(w[0]))return;
    addN(w[0],'',w[1],{xhref:'#/'+interRoute(L)+'/'+L.id,xl:interLvName(L)+' · leçon '+L.n})}));
  const prep=e=>{e.nh=nrm(e.he);e.nf=nrm(e.fr);e.nt=nrm(e.tr||'');e.np=trKey(e.tr)};
  verbs.forEach(e=>{prep(e);e.forms=[];
    if(e.c){const lab=['présent','passé','futur'];
      (e.pres||[]).forEach((f,i)=>e.forms.push({nh:nrm(f[0]),h:f[0],l:'présent'}));
      conjPast(e.c).forEach(f=>e.forms.push({nh:nrm(f[0]),h:f[0],l:'passé'}));
      conjFut(e.c).forEach(f=>e.forms.push({nh:nrm(f[0]),h:f[0],l:'futur'}))}
    else (e.pres||[]).forEach(f=>e.forms.push({nh:nrm(f[0]),h:f[0],l:'présent'}))});
  const nmap=new Map();nouns.forEach(e=>{prep(e);dicoInfo(e);e.k=e.nh+'|'+e.nf;nmap.set(e.k,e)});
  /* homonymes : même suite de lettres, sens différents (les verbes comptent par leur infinitif) */
  const H=new Map();verbs.concat(nouns).forEach(e=>{const l=H.get(e.nh);if(l)l.push(e);else H.set(e.nh,[e])});H.forEach(l=>{if(l.length>1)l.forEach(e=>{const o=l.filter(x=>x!==e&&x.nf!==e.nf&&!sameSense(x.fr,e.fr));if(o.length)e.hom=o})});
  verbs.forEach(e=>{if(e.pres&&e.c)e.b=cjBin(e)});
  
  DICO={verbs,nouns,vmap:vk,nmap};return DICO}

/* ordre alphabétique, nombres à la fin */
const DCOL=new Intl.Collator('fr'),dicoAZ=(a,b)=>(/^\d/.test(a.nf)-/^\d/.test(b.nf))||DCOL.compare(a.nf,b.nf);
function dicoSearch(){
  const D=dicoBuild(),q=nrm(DQ.q),qp=trKey(DQ.q),he=/[א-ת]/.test(DQ.q);
  const pool=[];if(DQ.t==='all'||DQ.t==='verbs'||DQ.t==='fav')D.verbs.forEach(e=>pool.push(Object.assign(e,{kind:'v'})));
  if(DQ.t!=='verbs')D.nouns.forEach(e=>pool.push(Object.assign(e,{kind:'n'})));
  const F=DICO_F[DQ.t]||(()=>true);for(let i=pool.length;i--;)if(!F(pool[i])||(DQ.g&&pool[i].g!==DQ.g)||(DQ.t==='verbs'&&DQ.b&&pool[i].b!==DQ.b)||(DQ.nb&&!(DQ.nb==='p'?pool[i].nb==='p':pool[i].pl)))pool.splice(i,1);
  if(!q){return{list:pool.sort(dicoAZ),total:pool.length}}
  const out=[];
  pool.forEach(e=>{let s=99,form=null;
    if(he){
      if(e.nh===q)s=0;else if(e.nh.split(' ').includes(q))s=1;else if(e.nh.startsWith(q))s=2;else if(e.nh.includes(q))s=4;
      if(s===99&&e.kind==='v'){const f=e.forms.find(f=>f.nh===q);if(f){s=3;form=f}else{const g=e.forms.find(f=>f.nh.includes(q)&&q.length>=3);if(g){s=6;form=g}}}
    }else{
      const w=' '+e.nf+' ';
      if(e.nf===q)s=0;else if(e.nf.startsWith(q+' ')||e.nf.startsWith(q))s=1;else if(w.includes(' '+q))s=2;else if(e.nf.includes(q))s=4;
      else if(e.nt&&(e.nt===q||e.nt.split(' ').includes(q)))s=3;else if(e.nt&&e.nt.includes(q)&&q.length>=3)s=5;
      if(s>3&&e.np&&qp.length>=3){if(e.np===qp||e.np.split(' ').includes(qp))s=3;else if(e.np.startsWith(qp)&&s>4)s=5}}
    if(s<99)out.push({e,s,form})});
  /* rien trouvé en lettres latines : les formes conjuguées, d'après leur phonétique (medaber, dibarti) */
  if(!out.length&&!he&&qp.length>=3)pool.forEach(e=>{if(e.kind!=='v'||!e.pres)return;if(!e.fp)e.fp=[...e.pres.map(f=>[f,'présent']),...(e.c?conjPast(e.c).map(f=>[f,'passé']).concat(conjFut(e.c).map(f=>[f,'futur'])):[])].map(([f,l])=>({p:trKey(f[1]),h:f[0],l}));const f=e.fp.find(x=>x.p===qp);if(f)out.push({e,s:3,form:f})});
  out.sort((a,b)=>a.s-b.s||(a.e.kind==='v'?-1:1)-(b.e.kind==='v'?-1:1)||a.e.nf.length-b.e.nf.length);
  return{list:out.map(o=>Object.assign(Object.create(o.e),{foundForm:o.form})),total:out.length}}

/* catégorie, genre, pluriel : seulement depuis dico_plus.js (sources publiques) ou quand le cours l'écrit lui-même : « (masc.) », « (fém.) » */
const DICO_G={m:'masculin',f:'féminin'};
function dicoInfo(e){
  const d=DPLUS[e.he.trim().replace(/\.$/,'').normalize('NFC')],m=/\((masc|fém)[^)]*\)/.exec(e.fr);
  if(d){const[c,p,s]=d.split('|');e.c=c[0]==='n'?'nom':'adjectif';e.g=c[1];e.nb=c[2];if(p){e.pl=p;e.pls=s}}
  else{if(/\s/.test(e.he.trim()))e.c='expression';if(m)e.g=m[1]==='masc'?'m':'f'}}
const DICO_F={nouns:e=>e.c==='nom',adj:e=>e.c==='adjectif',expr:e=>e.c==='expression',fav:e=>dicoIsFav(e)};
const dicoKey=e=>(e.kind==='v'||e.forms?'v:':'n:')+e.k;
const dicoIsFav=e=>(S.favd||[]).includes(dicoKey(e));
const dicoStar=e=>{const on=dicoIsFav(e);return`<button type="button" class="dr-fav" data-dfav="${esc(dicoKey(e))}" aria-pressed="${on}" aria-label="${on?'Retirer':'Ajouter'} « ${esc(e.fr)} » ${on?'des':'aux'} favoris">${on?'★':'☆'}</button>`};
const dicoTags=e=>{const l=[];if(e.kind==='v'||e.forms)l.push('verbe');else{if(e.c)l.push(e.c);if(e.g)l.push(DICO_G[e.g]);if(e.nb==='p')l.push('pluriel')}if(e.b)l.push(CJ_BIN[e.b][1]);if(e.hom&&e.hom.some(x=>dicoTok(x.he)!==dicoTok(e.he)))l.push('homonyme');return l.map(x=>`<span class="dr-tag">${x}</span>`).join('')};
const dicoHref=e=>e.kind==='v'||e.forms?'#/dico/v/'+encodeURIComponent(e.k):'#/dico/m/'+encodeURIComponent(e.k);
function dicoRow(e){
  const found=e.foundForm?`<span class="dr-found">forme trouvée : ${heHtml(e.foundForm.h)} (${e.foundForm.l})</span>`:'';
  return`<div class="dr"><a class="dr-l" href="${dicoHref(e)}"><span class="dr-b"><b>${esc(e.fr)}</b>${e.tr?trHtml(e.tr):''}${found}<span class="dr-tags">${dicoTags(e)}${e.doubt?'<span class="dr-tag warn">à vérifier</span>':''}</span></span><span class="dr-he">${heHtml(e.he)}</span></a><span class="dr-x">${dicoStar(e)}${spk(e.he)}</span></div>`}

/* exemples : uniquement des phrases du cours et des fiches qui contiennent exactement cette forme (préfixe collé accepté) */
const dicoTok=w=>w.normalize('NFC').replace(/^([א-ת][\u05c1\u05c2]?[\u05b0-\u05bb]?)\u05bc/,'$1');
function dicoEx(list,max=4){
  const set=new Set(list.filter(Boolean).map(w=>dicoTok(w.trim().replace(/[.,!?…:;]+$/,'')))),multi=[...set].filter(x=>/\s/.test(x)),out=[],vu=new Set();
  for(const id in ITEMS){const it=ITEMS[id];if(it.kind!=='phrase'||it.he.length>90)continue;const k=strip(it.he);if(vu.has(k))continue;
    const ok=multi.length&&multi.some(m=>it.he.normalize('NFC').includes(m))||it.he.split(/[\s\u05be,.!?:;"()«»–…]+/).some(w=>{if(!w)return false;const t=dicoTok(w);if(set.has(t))return true;const p=/^[ובלמכהש][\u05b0-\u05bc]*/.exec(w.normalize('NFC'));return!!p&&t.length>p[0].length+2&&set.has(dicoTok(w.normalize('NFC').slice(p[0].length)))});
    if(ok){vu.add(k);out.push(it)}}
  return out.sort((a,b)=>a.he.length-b.he.length).slice(0,max)}
const dicoExHtml=l=>l.length?`<section class="card" aria-labelledby="dx-t"><h2 id="dx-t">Dans tes leçons</h2>${l.map(it=>`<div class="d-line"><div class="grow">${heHtml(it.he)}${trHtml(it.tr)}<div class="fr">${esc(it.fr)}</div><small class="muted">${esc(srcLabel(it))}</small></div>${spk(it.he)}</div>`).join('')}</section>`:`<p class="muted small">Aucune phrase du cours ne contient encore cette forme.</p>`;
/* autres mots écrits avec les mêmes lettres */
const dicoHom=e=>e.hom?`<section class="card" aria-labelledby="dh-t"><h2 id="dh-t">S’écrit avec les mêmes lettres</h2><p class="muted small">Sans les voyelles, seul le contexte les distingue.</p><div class="dr-list">${e.hom.map(x=>`<a class="dr-l" href="${dicoHref(x)}"><span class="dr-b"><b>${esc(x.fr)}</b>${x.tr?trHtml(x.tr):''}${dicoTok(x.he)===dicoTok(e.he)?'<span class="dr-tags"><span class="dr-tag">même mot, autre traduction</span></span>':''}</span><span class="dr-he">${heHtml(x.he)}</span></a>`).join('')}</div></section>`:'';
/* entrée du cours correspondant à une fiche : même hébreu et même traduction */
let _DI=null;function dicoItem(e){const n=ITN;if(!_DI||_DI.n!==n){const m=new Map();for(const i in ITEMS){const x=ITEMS[i];if(x.kind==='verb')continue;const k=x.he.trim()+'|'+x.fr,o=m.get(k);if(!o||(!S.items[o]&&S.items[i]))m.set(k,i)}_DI={n,m}}return _DI.m.get(e.he.trim()+'|'+e.fr)||null}
function dicoRev(e){const id=dicoItem(e);if(!id)return'';if(!sure(id))return'<p class="muted small">Ce mot n’est pas proposé en révision : son écriture ou son sens reste à confirmer.</p>';const x=S.items[id];
  return x?`<div class="card row dv"><span class="grow"><b>Dans tes révisions</b><br><span class="muted small">${x.d<=Date.now()?'À revoir maintenant':'Prochaine fois : '+dayLabel(x.d)}</span></span>${x.aj&&!x.b?`<button type="button" class="btn small ghost" data-drev="${id}">Retirer</button>`:etatPill(pedEtat(id))}</div>`:`<button type="button" class="btn" data-drev="${id}">Ajouter à mes révisions</button>`}
function rDicoMot(key){
  const D=dicoBuild(),e=D.nmap.get(key);if(!e)return`<div class="top"><a class="back" href="#/dico">‹ Dictionnaire</a><h1>Mot introuvable</h1></div>`;
  const row=(t,v)=>v?`<div><dt>${t}</dt><dd>${v}</dd></div>`:'';
  const src=e.xhref?`<a href="${e.xhref}">${esc(e.xl)}</a>`:e.fiche?`<a href="#/vocab/f/${e.fiche}">Fiche « ${esc(e.ft)} »</a>`:`<a href="#/cours/${e.lesson}">Leçon ${e.n}</a>`;
  return`<div class="top"><a class="back" href="#/dico">‹ Dictionnaire</a><h1>${esc(e.fr)}</h1></div><div class="stack">
  <section class="card cj-head dm"><div class="cj-inf">${heHtml(e.he)}<span class="dr-x">${dicoStar(e)}${spk(e.he)}</span></div>${e.tr?`<div>${trHtml(e.tr)}</div>`:''}
  <dl class="dm-dl">${row('Catégorie',e.c)}${row('Genre',e.g&&DICO_G[e.g])}${row('Nombre',e.nb==='p'?'pluriel':'')}${row('Pluriel',e.pl?`${heHtml(e.pl)} ${spk(e.pl)}`:'')}${row('Vu dans',src)}</dl>
  ${e.doubt?'<p class="muted small">Écriture à vérifier.</p>':''}${DPLUS[e.he.trim().replace(/\.$/,'').normalize('NFC')]?`<p class="muted small">Genre et catégorie : corpus Universal Dependencies.${e.pls==='w'?' Pluriel : Wiktionnaire (UniMorph).':e.pls==='a'?' Pluriel : forme de ton cours.':''}</p>`:e.c==='expression'||e.g?'':'<p class="muted small">Genre et pluriel : pas encore confirmés par une source, donc non affichés.</p>'}</section>
  ${dicoRev(e)}${dicoHom(e)}
  ${dicoExHtml(dicoEx([e.he,e.pl]))}</div>`}

function dicoRes(){
  const r=dicoSearch(),shown=r.list.slice(0,DQ.more);
  const head=DQ.q?`${r.total} résultat${r.total>1?'s':''}`:`${r.total} entrées`,flt=(DQ.t==='nouns'||DQ.t==='adj'||DQ.g||DQ.nb)?' · mots dont la catégorie ou le genre est confirmé':'';
  if(!r.total&&!DQ.q)return`<p class="muted dr-n" role="status">${DQ.t==='fav'?'Aucun favori. Touche ☆ à côté d’un mot pour le garder ici.':'Aucune entrée avec ces filtres.'}</p>`;
  if(!r.total)return`<p class="muted dr-n" role="status">Aucun résultat pour « ${esc(DQ.q)} ». Essaie une autre orthographe, ou le mot sans voyelles en hébreu.</p>`;
  return`<p class="muted small dr-n" role="status">${head}${flt}</p><div class="dr-list">${shown.map(dicoRow).join('')}</div>${r.total>shown.length?`<button class="btn ghost" data-dmore="1">Afficher plus (${r.total-shown.length})</button>`:''}`}
function dicoDraw(){const el=document.getElementById('dres');if(el)el.innerHTML=dicoRes()}

function rDico(){
  const D=dicoBuild();
  const tab=(k,l)=>`<button class="tab" role="tab" aria-selected="${DQ.t===k}" data-dtab="${k}">${l}</button>`;
  return`<div class="top"><h1>Mots</h1></div>${vocabTabs('dico')}
  <p class="muted lead">${D.verbs.length} verbes et ${D.nouns.length} mots et expressions. Cherche en français, en hébreu (avec ou sans voyelles) ou en phonétique. Une forme conjuguée retrouve aussi son verbe.</p>
  <div class="dsearch"><input id="dq" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Chercher : manger, אוכל, הלכתי…" aria-label="Chercher un mot en français ou en hébreu" value="${esc(DQ.q)}"></div>
  <div class="tabs" role="tablist" aria-label="Type de mot">${tab('all','Tout')}${tab('verbs','Verbes')}${tab('nouns','Noms')}${tab('adj','Adjectifs')}${tab('expr','Expressions')}${tab('fav','★ Favoris')}</div>
  <div class="dg" role="group" aria-label="Genre">${[['','Tous genres'],['m','Masculin'],['f','Féminin']].map(([k,l])=>`<button type="button" class="fchip" data-dg="${k}" aria-pressed="${DQ.g===k}">${l}</button>`).join('')}${[['','Tous nombres'],['s','Pluriel connu'],['p','Au pluriel']].slice(1).map(([k,l])=>`<button type="button" class="fchip" data-dnb="${k}" aria-pressed="${DQ.nb===k}">${l}</button>`).join('')}</div>
  <div class="dg" id="d-bin" role="group" aria-label="Famille de verbe" ${DQ.t==='verbs'?'':'hidden'}>${[['','Toutes les familles']].concat(Object.keys(CJ_BIN).filter(b=>b!=='pual'&&b!=='huf').map(b=>[b,CJ_BIN[b][1]])).map(([k,l])=>`<button type="button" class="fchip" data-dbin="${k}" aria-pressed="${DQ.b===k}">${l}</button>`).join('')}</div>
  <div id="dres">${dicoRes()}</div>`}

function cjRows(rows,pr,k,t){
  return rows.map((f,i)=>`<div class="cjr"><span class="cjp">${heHtml(pr[i][0])}<small>${esc(pr[i][2])}</small></span><span class="cjf">${heHtml(f[0])}${trHtml(f[1])}${cjNv(k,t+i)?'<small class="cj-nv">à vérifier</small>':''}</span>${spk(f[0])}</div>`).join('')}
function rDicoVerb(key){
  const D=dicoBuild(),e=D.vmap.get(key);
  if(!e)return`<div class="top"><a class="back" href="#/dico">‹ Dictionnaire</a><h1>Verbe introuvable</h1></div>`;
  let h=`<div class="top"><a class="back" href="#/dico">‹ Dictionnaire</a><h1>${esc(e.fr)}</h1></div>
  <div class="card cj-head"><div class="cj-inf">${heHtml(e.he)}<span class="dr-x">${dicoStar(e)}${spk(e.he)}</span></div>${e.tr?`<div>${trHtml(e.tr)}</div>`:''}<p class="muted small">${e.xlv?`Vu dans ${e.xhref?`la <a href="${e.xhref}">leçon ${e.xn}</a>`:`la leçon ${e.xn}`} du niveau ${({inter:'Intermédiaire',plus:'Intermédiaire plus',avance:'Avancé'})[e.xlv]}.`:e.lesson?`Vu dans la <a href="#/cours/${e.lesson}">leçon ${e.n}</a>.`:`Vu dans la fiche <a href="#/vocab/f/${e.fiche}">« ${esc(e.ft)} »</a>.`}${e.doubt?' Écriture à vérifier.':''}</p>${e.b?`<p class="small">Famille : <b class="he" lang="he" dir="rtl">${CJ_BIN[e.b][0]}</b> ${CJ_BIN[e.b][1]}, ${esc(CJ_BIN[e.b][2])}.</p>`:''}${CJX[e.k]?`<button type="button" class="btn small ghost" data-act="cjone" data-k="${e.k}">S’entraîner sur ce verbe</button>`:''}</div>`;
  if(e.pres){
    h+=`<section class="card cj" aria-labelledby="cj-p"><h2 id="cj-p">Présent</h2><p class="muted small">Le présent a 4 formes : le verbe s’accorde en genre et en nombre.</p>`+
      (e.pres.length===4?vGrid(e.pres,'Présent de '+e.fr):'')+`</section>`}
  if(e.c){
    h+=`<section class="card cj" aria-labelledby="cj-pa"><h2 id="cj-pa">Passé</h2>${cjRows(conjPast(e.c),PR_PAST,e.k,'a')}</section>
    <section class="card cj" aria-labelledby="cj-f"><h2 id="cj-f">Futur</h2>${cjRows(conjFut(e.c),PR_FUT,e.k,'f')}</section>
    <p class="muted small">Conjugaison construite d’après les modèles réguliers. « À vérifier » : forme absente de nos deux sources ; elle n’est jamais posée en question.</p>`}
  else if(e.pres)h+=`<p class="muted">Le passé et le futur de ce verbe ne sont pas disponibles dans l’application.</p>`;
  else h+=`<div class="card"><p class="muted">Ce verbe vient d’une fiche de vocabulaire : seul l’infinitif est disponible pour l’instant, sans conjugaison.</p></div>`;
  return h+dicoRev(e)+dicoHom(e)+dicoExHtml(dicoEx([e.he].concat(e.forms.map(f=>f.h))))}

const dicoLink=v=>{const k=dkey(v.inf);return CJ()[k]?`<a class="dr-more" href="#/dico/v/${encodeURIComponent(k)}">Passé et futur de ce verbe ›</a>`:''};

function dicoMount(){
  const i=document.getElementById('dq');if(!i)return;
  let tm=null;i.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{DQ.q=i.value;DQ.more=50;dicoDraw()},120)})}
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('[data-dtab],[data-dmore],[data-dfav],[data-dg],[data-dnb],[data-dbin],[data-drev]');if(!t)return;
  if(t.dataset.dnb!==undefined){DQ.nb=DQ.nb===t.dataset.dnb?'':t.dataset.dnb;DQ.more=50;document.querySelectorAll('[data-dnb]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dnb===DQ.nb));dicoDraw();return}
  if(t.dataset.dbin!==undefined){DQ.b=t.dataset.dbin;DQ.more=50;document.querySelectorAll('[data-dbin]').forEach(b=>b.setAttribute('aria-pressed',b===t));dicoDraw();return}
  /* ajout volontaire : le mot est à revoir tout de suite ; « Retirer » n'existe que s'il n'a jamais été réussi */
  if(t.dataset.drev){const i=t.dataset.drev;if(!ITEMS[i])return;if(S.items[i]){if(S.items[i].aj&&!S.items[i].b)delete S.items[i];toast('Retiré de tes révisions.')}else{S.items[i]={b:0,d:Date.now(),seen:1,aj:1};toast('Ajouté : à revoir dès aujourd’hui.')}save();const y=scrollY;route();scrollTo(0,y);const n=document.querySelector('[data-drev]');if(n)n.focus({preventScroll:true});return}
  if(t.dataset.dfav){const k=t.dataset.dfav,i=S.favd.indexOf(k);if(i<0){S.favd.push(k);toast('Ajouté aux favoris.')}else{S.favd.splice(i,1);toast('Retiré des favoris.')}save();const on=i<0;t.setAttribute('aria-pressed',on);t.textContent=on?'★':'☆';t.setAttribute('aria-label',on?'Retirer des favoris':'Ajouter aux favoris');return}
  if(t.dataset.dg!==undefined){DQ.g=t.dataset.dg;DQ.more=50;document.querySelectorAll('[data-dg]').forEach(b=>b.setAttribute('aria-pressed',b===t));dicoDraw();return}
  if(t.dataset.dtab){const bi=document.getElementById('d-bin');if(bi)bi.hidden=t.dataset.dtab!=='verbs';DQ.t=t.dataset.dtab;DQ.more=50;document.querySelectorAll('[data-dtab]').forEach(b=>b.setAttribute('aria-selected',b===t));dicoDraw()}
  if(t.dataset.dmore){DQ.more+=50;dicoDraw()}});
