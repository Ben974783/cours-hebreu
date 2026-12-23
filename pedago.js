/* Pédagogie adaptative : suivi des quatre compétences, erreurs classées par type, séances de 5, 10 ou 15 minutes, aide progressive.
   Chargé avant base.js : aucune référence aux autres fichiers au chargement, seulement à l'exécution.
   S.ped = { sk:{mem,lec,eco:[0/1…]}, or:{n,co}, te:{type:[ratés,réussis]}, err:[{id,t,ts}], ms, ver }
   - Une réponse n'est notée qu'une fois (appelé par answer(), verrouillé par Q.fb).
   - Les intervalles de révision (boîtes 0 à 4), les leçons et les tests ne dépendent pas de ces données. */
const PED_SK={mem:['Mémorisation','Retrouver le mot hébreu : QCM vers l’hébreu, écriture, paires, ordre des mots'],lec:['Compréhension écrite','Lire l’hébreu et en trouver le sens'],eco:['Compréhension orale','Comprendre à l’écoute, sans voir le mot'],or:['Expression orale','Phrases dites au prof']};
/* types d'erreur : nom, règle courte et stable de l'hébreu moderne */
const PED_TE={
 genre:['Masculin / féminin','En hébreu, le verbe au présent, l’adjectif et « tu » changent selon qu’il s’agit d’un homme ou d’une femme. Le féminin finit souvent par ־ָה ou ־ֶת.'],
 nombre:['Singulier / pluriel','Le verbe et l’adjectif s’accordent avec le nom : ־ִים au masculin pluriel, ־וֹת au féminin pluriel. Quelques noms prennent l’autre terminaison : il faut les retenir un par un.'],
 conj:['Forme du verbe','Au présent, 4 formes : masculin ou féminin, singulier ou pluriel. Au passé et au futur, la personne se lit dans le début ou la fin du verbe.'],
 prep:['Petits mots et prépositions','ב (dans), ל (à), מ (de), כ (comme), ה (le, la), ו (et) se collent au mot suivant. אֶת annonce un complément d’objet défini. Avec un pronom, la préposition se termine autrement : לִי, לְךָ, לָהּ…'],
 ordre:['Ordre des mots','L’adjectif suit le nom, et « ce… ci » suit aussi le nom. La négation לֹא se place juste avant le verbe, אֵין avant ce qui n’existe pas. « Être » ne se dit pas au présent.'],
 ortho:['Orthographe','Le mot est le bon, mais une ou deux lettres changent. Attention aux lettres qui se prononcent pareil : ט / ת, כ / ק, ס / שׂ, א / ע, ח / כ.'],
 ecoute:['Écoute','Le mot est connu à l’écrit, mais pas reconnu à l’oreille. Réécoute-le, puis dis-le à voix haute.'],
 sens:['Sens du mot','Ce n’est pas une règle : c’est un mot à mémoriser. Il revient dans ta révision.']};
const PED_MAX=20;
function pedNorm(p){p=obj(p)||{};const o={sk:{mem:[],lec:[],eco:[]},or:{n:0,co:0},te:{},err:[],ms:0,ver:1},n=x=>Number.isFinite(x)&&x>=0?Math.floor(x):0;
  const sk=obj(p.sk)||{};Object.keys(o.sk).forEach(k=>{if(Array.isArray(sk[k]))o.sk[k]=sk[k].map(x=>x?1:0).slice(-PED_MAX)});
  if(obj(p.or))o.or={n:n(p.or.n),co:n(p.or.co)};
  Object.keys(PED_TE).forEach(k=>{const v=obj(p.te)&&p.te[k];if(Array.isArray(v))o.te[k]=[n(v[0]),n(v[1])]});
  if(Array.isArray(p.err))o.err=p.err.filter(e=>obj(e)&&ID_OK.test(e.id)&&PED_TE[e.t]&&Number.isFinite(e.ts)).map(e=>({id:e.id,t:e.t,ts:e.ts})).slice(-150);
  o.ms=Math.min(120000,n(p.ms));return o}
function pedMerge(a,b){a=pedNorm(a);b=pedNorm(b);Object.keys(a.sk).forEach(k=>{if(b.sk[k].length>a.sk[k].length)a.sk[k]=b.sk[k]});
  a.or={n:Math.max(a.or.n,b.or.n),co:Math.max(a.or.co,b.or.co)};
  Object.keys(b.te).forEach(k=>{const x=a.te[k]||[0,0],y=b.te[k];a.te[k]=[Math.max(x[0],y[0]),Math.max(x[1],y[1])]});
  const m=new Map();a.err.concat(b.err).forEach(e=>{const k=e.id+'|'+e.t,c=m.get(k);if(!c||e.ts>c.ts)m.set(k,e)});a.err=[...m.values()].sort((x,y)=>x.ts-y.ts).slice(-150);a.ms=a.ms||b.ms;return a}
const ped=()=>S.ped||(S.ped=pedNorm(null));

/* ---------- classer une erreur ---------- */
const PED_PREP=/^(?:[ובלמכשה]?(?:את|של|על|אל|עמ|לפני|אחרי|בלי|בינ|ליד|מתחת|מעל|אצל|כמו|עד|בגלל|בשביל)|(?:ל|ב|מ|של|אל|על|את|עמ|אית|ממ|אצל)(?:י|כ|ו|ה|נו|כמ|כנ|המ|הנ|יי|יכ|יו|יה|ינו|יכמ|יהמ))$/;
const pedStem=w=>w.replace(/(ימ|ות|ת|ה|י)$/,'');
/* deux mots de même racine apparente dont seule la fin change : genre ou nombre */
function pedPair(a,b){if(a===b)return null;const plur=x=>/(ימ|ות)$/.test(x);if(pedStem(a)!==pedStem(b)||pedStem(a).length<2)return null;return plur(a)!==plur(b)?'nombre':'genre'}
const levN=(a,b)=>{const m=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return m[b.length]};
function pedType(q,fb){
  const it=q.item,co=q.opts&&fb.chosen>=0?q.opts[fb.chosen]:null;
  if(q.vf||q.fix==='grid'||(it&&it.kind==='verb'))return q.t==='listen'&&!q.vf?'ecoute':'conj';
  if(q.t==='order')return'ordre';
  if(q.t==='type'){const u=normT(fb.you||'').split(' ').filter(Boolean),t=normT(q.f&&u.length<=normT(q.f.a).split(' ').length?q.f.a:q.f?q.f.s.replace('___',q.f.a):q.target).split(' ').filter(Boolean);
    if(u.length===t.length){const d=u.map((w,i)=>[w,t[i]]).filter(x=>x[0]!==x[1]);
      if(u.slice().sort().join(' ')===t.slice().sort().join(' '))return'ordre';
      if(d.length&&d.every(x=>PED_PREP.test(x[1])))return'prep';
      const p=d.map(x=>pedPair(x[0],x[1])).find(Boolean);if(p)return p;
      if(d.every(x=>levN(x[0],x[1])<=(x[1].length>4?2:1)))return'ortho'}
    return'sens'}
  const right=q.f?q.f.a:q.t==='fr2he'&&it?it.he:null;
  if(right&&co){const a=normT(co.txt),b=normT(right);if(PED_PREP.test(b)||(/^[ובלמכה]/.test(b)&&a.slice(1)===b.slice(1)))return'prep';const p=pedPair(a,b);if(p)return p;
    if(q.f&&levN(a,b)<=2&&b.length>2)return'conj'}
  if(it&&co&&q.t!=='fr2he'&&typeof co.txt==='string'){const g=x=>(/\((masc|fém)/.exec(x)||[])[1],n=x=>(/\b(sing|plur)/.exec(x)||[])[1];
    if(glossParts(co.txt).join()===glossParts(it.fr).join()&&co.txt!==it.fr)return g(co.txt)!==g(it.fr)?'genre':n(co.txt)!==n(it.fr)?'nombre':'sens'}
  return q.t==='listen'?'ecoute':'sens'}
const pedSkill=q=>q.t==='listen'?'eco':q.t==='fr2he'||q.t==='type'||q.t==='match'||q.t==='order'?'mem':'lec';
/* appelé une fois par réponse */
function pedNote(q,ok,fb){
  const P=ped(),k=pedSkill(q);P.sk[k].push(ok?1:0);P.sk[k]=P.sk[k].slice(-PED_MAX);
  if(Q&&Q.t0){const ms=Math.min(90000,Date.now()-Q.t0);if(ms>800)P.ms=Math.round(P.ms?P.ms*.9+ms*.1:ms)}
  const id=q.item&&q.item.id&&ITEMS[q.item.id]?q.item.id:null;
  if(!ok){const t=q.t==='match'?'sens':pedType(q,fb||{});const x=P.te[t]=P.te[t]||[0,0];x[0]++;
    if(id){P.err=P.err.filter(e=>!(e.id===id&&e.t===t));P.err.push({id,t,ts:Date.now()});P.err=P.err.slice(-150)}return t}
  /* réussi : le mot sort de la liste de ce type quand il est réussi dans une révision ciblée */
  if(id&&Q&&Q.ctx.kind==='cible'){const e=P.err.find(e=>e.id===id&&e.t===Q.ctx.ref);if(e){P.err=P.err.filter(x=>x!==e);const x=P.te[e.t]=P.te[e.t]||[0,0];x[1]++}}
  return null}
const pedRule=t=>PED_TE[t]?`<p class="fb-rule"><b>${esc(PED_TE[t][0])}.</b> ${esc(PED_TE[t][1]).replace(/(\u05be?[\u0591-\u05bd\u05bf-\u05c7]*[\u05d0-\u05ea][\u0591-\u05c7\u05d0-\u05ea]*)/g,'<span class="he" lang="he" dir="rtl">$1</span>')}</p>`:'';
const pedLesson=id=>{const it=id&&ITEMS[id];if(!it)return'';const L=lessonById(it.src);return L?`<p><a href="#/cours/${L.id}/rule">Relire la grammaire de la leçon ${L.n}</a></p>`:''};

/* ---------- aide et difficulté ---------- */
/* AIDE : pendant une question seulement ; après la réponse, tout redevient visible selon les réglages */
let AIDE=null;
const AIDES={auto:'Progressive',full:'Voyelles et phonétique',nik:'Voyelles seules',none:'Sans voyelles'};
const pedPct=k=>{const a=ped().sk[k]||[];return a.length?Math.round(100*a.reduce((x,y)=>x+y,0)/a.length):null};
/* 1 = avec toute l'aide, 2 = voyelles seules, 3 = sans aide. On monte d'un palier après 8 réponses à 85 % au moins, on redescend sous 60 %. */
function pedLevel(k){const a=(ped().sk[k]||[]);if(a.length<8)return 1;const p=pedPct(k),r=a.slice(-6).reduce((x,y)=>x+y,0);if(p<60||r<=2)return 1;return p>=85&&a.length>=16?3:p>=75?2:1}
function pedAide(q,item){const m=S.set.aide||'auto';if(m==='full')return null;if(m==='nik')return{tr:false};if(m==='none')return{tr:false,nik:false};
  const n=pedLevel(pedSkill(q)),b=item&&S.items[item.id]?S.items[item.id].b:0;if(n===1||b<1)return null;return n===3&&b>=2?{tr:false,nik:false}:{tr:false}}
/* type de question adapté : reconnaissance d'abord, puis production et écoute */
function pedQ(id){const it=ITEMS[id],b=S.items[id]?S.items[id].b:0,ph=it.kind==='phrase',n=pedLevel('mem');let q=mkQ(it);
  const cible=(()=>{const c=['mem','lec','eco'].map(k=>[k,ped().sk[k].length,pedPct(k)]).filter(x=>x[0]!=='eco'||voiceState==='ok');c.sort((x,y)=>(x[1]<6?-1:0)-(y[1]<6?-1:0)||(x[2]??0)-(y[2]??0));return Math.random()<.5?c[0][0]:null})();
  for(let i=0;cible&&i<6&&pedSkill(q)!==cible;i++)q=mkQ(it);
  if(!ph&&n>=2&&b>=2&&it.he.split(' ').length<3&&Math.random()<.4&&it.kind==='word')q=mkType(it);
  if(q.t==='listen'&&voiceState!=='ok')q.t='he2fr';
  const a=pedAide(q,it);if(a)q.aide=a;return q}

/* ---------- séances ---------- */
const pedSec=()=>{const m=ped().ms;return m?Math.max(8,Math.min(45,m/1000+3)):20};
const pedNb=min=>Math.max(6,Math.min(80,Math.round(min*60/pedSec())));
/* choix des mots : 1. à revoir (les plus en retard) ; 2. erreurs récentes ; 3. mots déjà vus les moins solides ; 4. mots nouveaux de la leçon en cours */
function pedPick(n){
  const out=[],set=new Set(),add=(l,max)=>{let k=0;for(const id of l){if(out.length>=n||k>=max)break;if(ITEMS[id]&&!set.has(id)){set.add(id);out.push(id);k++}}};
  const now=Date.now();
  add(due().sort((a,b)=>((S.items[b].k||0)-(S.items[a].k||0))||(S.items[a].d-S.items[b].d)),Math.ceil(n*.6));
  add(ped().err.slice().reverse().map(e=>e.id),Math.ceil(n*.2));
  const L=pedLessonNow();if(L)add((L.itemIds||[]).filter(id=>!S.items[id]&&ITEMS[id].kind!=='phrase'),Math.max(2,Math.ceil(n*.2)));
  add(due(),n);add(knownIds().sort((a,b)=>S.items[a].b-S.items[b].b||S.items[a].d-S.items[b].d||0).filter(id=>S.items[id].d>now),n);
  if(L)add((L.itemIds||[]).filter(id=>!S.items[id]),n);
  return out}
function pedLessonNow(){const lv=levelNow();if(!lv)return knownIds().length?nextLesson():null;const r=levelResume(lv),id=r&&r.href.split('/').pop();return id&&parFind(id)||null}
function startDuree(min){const n=pedNb(min),ids=pedPick(n);if(ids.length<4){toast('Il faut avoir vu quelques mots : commence par une leçon.');go('#/cours');return}
  /* reconnaissance avant production : les mots les plus fragiles d'abord, les nouveaux au milieu */
  const old=ids.filter(i=>S.items[i]),neu=ids.filter(i=>!S.items[i]);const o=shuffle(old);neu.forEach((x,i)=>o.splice(Math.min(o.length,3+i*3),0,x));
  const qs=o.map(id=>S.items[id]?pedQ(id):Object.assign(mkQ(ITEMS[id]),{neuf:1}));
  startQuiz(qs,{kind:'duree',ref:String(min),label:'Séance de '+min+' minutes',min})}
function startCible(t){const ids=[...new Set(ped().err.filter(e=>e.t===t).reverse().map(e=>e.id))].filter(i=>ITEMS[i]).slice(0,12);if(!ids.length){toast('Aucune erreur de ce type à reprendre.');return}
  /* on reprend chaque mot sous une forme qui teste la même règle */
  const mk=id=>{const it=ITEMS[id];let q=mkQ(it);const veut=t==='ecoute'?'listen':t==='ordre'?'order':t==='ortho'?'type':t==='genre'||t==='nombre'||t==='prep'?'fr2he':null;
    if(veut==='type')return mkType(it);if(veut)for(let i=0;i<14&&q.t!==veut;i++)q=mkQ(it);if(q.t==='listen'&&voiceState!=='ok')q.t='he2fr';return q};
  startQuiz(ids.map(mk),{kind:'cible',ref:t,label:'Révision ciblée · '+PED_TE[t][0]})}
function startComp(k){const ids=pedPick(24);const mk=id=>{const it=ITEMS[id];let q=mkQ(it);for(let i=0;i<14&&pedSkill(q)!==k;i++)q=mkQ(it);const a=pedAide(q,it);if(a)q.aide=a;return q};
  const qs=ids.map(mk).filter(q=>pedSkill(q)===k).slice(0,12);if(qs.length<4){toast('Pas encore assez de mots vus pour cette compétence.');return}
  startQuiz(qs,{kind:'comp',ref:k,label:PED_SK[k][0]})}

/* ---------- blocs d'écran ---------- */
function pedDurees(){const m=S.set.aide||'auto';return`<section class="card ped-d" aria-labelledby="pd-t"><h2 id="pd-t">Une séance adaptée</h2><p class="muted small">Mots à revoir, erreurs récentes et quelques mots de ta leçon.</p>
  <div class="ped-3">${[5,10,15].map(x=>`<button type="button" class="ped-b" data-act="duree" data-min="${x}"><b>${x}</b><span>min</span><small>≈ ${pedNb(x)} questions</small></button>`).join('')}</div>
  <label class="ped-a"><span>Aide à la lecture</span><select id="s-aide">${Object.entries(AIDES).map(([k,l])=>`<option value="${k}" ${m===k?'selected':''}>${l}</option>`).join('')}</select></label></section>`}
function pedTypes(){const P=ped(),n={};P.err.forEach(e=>{if(ITEMS[e.id])n[e.t]=(n[e.t]||0)+1});const l=Object.entries(n).sort((a,b)=>b[1]-a[1]);
  return`<section class="card ped-t" aria-labelledby="pt-t"><h2 id="pt-t">Mes erreurs, par règle</h2>${l.length?`<div class="list">${l.map(([t,c])=>`<details class="ped-r"><summary><span class="grow"><b>${esc(PED_TE[t][0])}</b><br><span class="muted small">${plural(c,'mot à reprendre','mots à reprendre')}</span></span><span class="chev" aria-hidden="true">›</span></summary>${pedRule(t)}<button type="button" class="btn small" data-act="cible" data-t="${t}">M’entraîner sur ce point</button></details>`).join('')}</div><p class="muted small">Classement automatique, d’après ta réponse. Un mot réussi ici sort de la liste.</p>`:'<p class="muted small">Tes prochaines erreurs seront rangées ici : genre, nombre, verbe, ordre des mots…</p>'}</section>`}
function pedComp(){const P=ped(),row=k=>{const o=k==='or',a=o?null:P.sk[k],p=o?null:pedPct(k);
    return`<div class="ped-k"><div class="ped-kh"><b>${PED_SK[k][0]}</b><span>${o?(P.or.n?plural(P.or.n,'réponse dite ou écrite','réponses dites ou écrites')+' au prof':'pas encore commencé'):a.length?p+' %':'pas encore mesuré'}</span></div>${o?'':`<div class="bar sm" role="img" aria-label="${p==null?'pas encore mesuré':p+' % sur les '+a.length+' dernières réponses'}"><i style="width:${p||0}%"></i></div>`}<p class="muted small">${PED_SK[k][1]}</p>${o?'<a class="btn ghost small" href="#/scenes">Parler avec le prof</a>':`<button type="button" class="btn ghost small" data-act="comp" data-ck="${k}" ${k==='eco'&&voiceState!=='ok'?'disabled':''}>M’entraîner</button>`}</div>`};
  return`<section class="card ped-c" aria-labelledby="pc-t"><h2 id="pc-t">Mes quatre compétences</h2><div class="ped-g">${Object.keys(PED_SK).map(row).join('')}</div><p class="muted small">Pourcentages calculés sur tes ${PED_MAX} dernières réponses de chaque type. L’oral n’a pas de note : l’IA ne peut pas l’évaluer de façon fiable.</p></section>`}
