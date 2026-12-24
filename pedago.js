/* Pédagogie adaptative : observations par compétence, erreurs classées par type, séances personnalisées, aide progressive. Déterministe et hors ligne.
   Chargé avant base.js : aucune référence aux autres fichiers au chargement, seulement à l'exécution.
   S.ped = { sk:{mem,lec,eco:[0/1…]}, or:{n,co}, te:{type:[ratés,réussis]}, err:[{id,t,ts,n}], ms, ver,
             ob:{compétence:[0 raté | 1 réussi sans aide | 2 réussi avec la phonétique]}, ot:{compétence:date}, vb:{verbe:[ratés,réussis,date]},
             rec:[questions récentes], mt:{type de question:[ms,n]} }   (ob, ot, vb, rec, mt : ajoutés en V87, vides pour les anciens utilisateurs)
   Critères et seuils : docs/V87_COMPETENCES.md. Une réponse lente n'est jamais comptée comme une erreur.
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
 sens:['Vocabulaire','Ce n’est pas une règle : c’est un mot à mémoriser. Il revient dans ta révision.'],
 trad:['Traduction','La phrase choisie ne dit pas la même chose. Repère d’abord le verbe, puis qui fait l’action.'],
 temps:['Temps verbal','Le passé, le présent et le futur n’ont pas les mêmes formes : repère d’abord quand l’action a lieu (אֶתְמוֹל, עַכְשָׁו, מָחָר).'],
 binyan:['Binyan (famille du verbe)','Chaque verbe appartient à une famille, qui fixe ses voyelles et ses préfixes : פָּעַל, נִפְעַל, פִּעֵל, פֻּעַל, הִפְעִיל, הֻפְעַל, הִתְפַּעֵל.'],
 compr:['Compréhension','Le sens général n’est pas le bon. Cherche d’abord le verbe et les mots que tu connais, puis relis la phrase.'],
 vocal:['Vocalisation','Les lettres sont justes, mais les voyelles changent le mot. Le même squelette de consonnes peut donner plusieurs mots.']};
/* étiquettes qui ne sont pas des fautes : jamais comptées ni enregistrées */
const PED_NF={var:'Variante acceptable',trans:'Transcription incertaine',nc:'Type non déterminé'};
/* sept compétences affichées */
const PED_OB={voc:['Vocabulaire','Reconnaître et retrouver un mot'],lec:['Lecture','Comprendre une phrase ou un texte écrit'],eco:['Compréhension orale','Comprendre à l’écoute, sans voir le mot'],ecr:['Expression écrite','Écrire en hébreu, au clavier'],orl:['Expression orale','Phrases dites au prof'],gra:['Grammaire','Ordre des mots, accords, petits mots'],cjg:['Conjugaison','Présent, passé, futur, infinitif']};
const PED_OK=Object.keys(PED_OB).filter(k=>k!=='orl');
const PED_MAX=20,PED_OMAX=30;
function pedNorm(p){p=obj(p)||{};const o={sk:{mem:[],lec:[],eco:[]},or:{n:0,co:0},te:{},err:[],ms:0,ver:2,ob:{},ot:{},vb:{},rec:[],mt:{}},n=x=>Number.isFinite(x)&&x>=0?Math.floor(x):0;
  const sk=obj(p.sk)||{};Object.keys(o.sk).forEach(k=>{if(Array.isArray(sk[k]))o.sk[k]=sk[k].map(x=>x?1:0).slice(-PED_MAX)});
  if(obj(p.or))o.or={n:n(p.or.n),co:n(p.or.co)};
  Object.keys(PED_TE).forEach(k=>{const v=obj(p.te)&&p.te[k];if(Array.isArray(v))o.te[k]=[n(v[0]),n(v[1])]});
  if(Array.isArray(p.err))o.err=p.err.filter(e=>obj(e)&&ID_OK.test(e.id)&&PED_TE[e.t]&&Number.isFinite(e.ts)).map(e=>Object.assign({id:e.id,t:e.t,ts:e.ts},n(e.n)>1?{n:n(e.n)}:{},typeof e.a==='string'&&e.a?{a:e.a.slice(0,120)}:{})).slice(-150);
  PED_OK.forEach(k=>{const a=obj(p.ob)&&p.ob[k];o.ob[k]=Array.isArray(a)?a.filter(x=>x===0||x===1||x===2).slice(-PED_OMAX):[];const d=obj(p.ot)&&p.ot[k];if(Number.isFinite(d))o.ot[k]=d});if(obj(p.ot)&&Number.isFinite(p.ot.orl))o.ot.orl=p.ot.orl;
  if(obj(p.vb))Object.entries(p.vb).slice(0,250).forEach(([k,v])=>{if(/^[א-ת]{2,12}$/.test(k)&&Array.isArray(v))o.vb[k]=[n(v[0]),n(v[1]),n(v[2])]});
  if(Array.isArray(p.rec))o.rec=p.rec.filter(x=>typeof x==='string'&&x.length<90).slice(-120);
  if(obj(p.mt))Object.entries(p.mt).slice(0,20).forEach(([k,v])=>{if(/^[a-z0-9]{2,8}$/i.test(k)&&Array.isArray(v))o.mt[k]=[Math.min(120000,n(v[0])),Math.min(50,n(v[1]))]});
  o.ms=Math.min(120000,n(p.ms));return adNorm(p,o)}
function pedMerge(a,b){a=pedNorm(a);b=pedNorm(b);Object.keys(a.sk).forEach(k=>{if(b.sk[k].length>a.sk[k].length)a.sk[k]=b.sk[k]});
  a.or={n:Math.max(a.or.n,b.or.n),co:Math.max(a.or.co,b.or.co)};
  Object.keys(b.te).forEach(k=>{const x=a.te[k]||[0,0],y=b.te[k];a.te[k]=[Math.max(x[0],y[0]),Math.max(x[1],y[1])]});
  const m=new Map();a.err.concat(b.err).forEach(e=>{const k=e.id+'|'+e.t,c=m.get(k);if(!c||e.ts>c.ts)m.set(k,e)});a.err=[...m.values()].sort((x,y)=>x.ts-y.ts).slice(-150);a.ms=a.ms||b.ms;
  PED_OK.forEach(k=>{if((b.ot[k]||0)>(a.ot[k]||0)||b.ob[k].length>a.ob[k].length&&!a.ot[k]){a.ob[k]=b.ob[k];if(b.ot[k])a.ot[k]=b.ot[k]}});if(b.ot.orl)a.ot.orl=Math.max(a.ot.orl||0,b.ot.orl);
  Object.keys(b.vb).forEach(k=>{if(!a.vb[k]||b.vb[k][2]>a.vb[k][2])a.vb[k]=b.vb[k]});Object.keys(b.mt).forEach(k=>{if(!a.mt[k])a.mt[k]=b.mt[k]});return adMerge(a,b)}
const ped=()=>S.ped||(S.ped=pedNorm(null));

/* ---------- classer une erreur ---------- */
const PED_PREP=/^(?:[ובלמכשה]?(?:את|של|על|אל|עמ|לפני|אחרי|בלי|בינ|ליד|מתחת|מעל|אצל|כמו|עד|בגלל|בשביל)|(?:ל|ב|מ|של|אל|על|את|עמ|אית|ממ|אצל)(?:י|כ|ו|ה|נו|כמ|כנ|המ|הנ|יי|יכ|יו|יה|ינו|יכמ|יהמ))$/;
const pedStem=w=>w.replace(/(ימ|ות|ת|ה|י)$/,'');
/* deux mots de même racine apparente dont seule la fin change : genre ou nombre */
function pedPair(a,b){if(a===b)return null;const plur=x=>/(ימ|ות)$/.test(x);if(pedStem(a)!==pedStem(b)||pedStem(a).length<2)return null;return plur(a)!==plur(b)?'nombre':'genre'}
const levN=(a,b)=>{const m=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return m[b.length]};
function pedType(q,fb){
  const it=q.item,co=q.opts&&fb.chosen>=0?q.opts[fb.chosen]:null;
  if(q.cj){if(q.cj.t==='b')return'binyan';const r=q.t==='type'?cjErrT(q,fb.you):cjErr(q,co?co.txt:'');if(r==='conj'&&'paf'.includes(q.cj.t)){const v=cjVerb(q.cj.k),u=normT((co?co.txt:fb.you)||'').split(' ').pop();if(v&&['p','a','f'].some(x=>x!==q.cj.t&&Array.isArray(v[x])&&v[x].some(y=>normT(y)===u))&&!(Array.isArray(v[q.cj.t])&&v[q.cj.t].some(y=>normT(y)===u)))return'temps'}return r}
  if(q.err){const a=normT(q.err[0]),b=normT(q.err[1]);return pedPair(a,b)||(PED_PREP.test(b)?'prep':'nc')}
  if(fb.vocal)return fb.vocal;
  if(q.vf||q.fix==='grid'||(it&&it.kind==='verb'))return q.t==='listen'&&!q.vf?'ecoute':'conj';
  if(q.t==='order')return'ordre';
  if(q.t==='type'){const u=normT(fb.you||'').split(' ').filter(Boolean),t=normT(q.f&&u.length<=normT(q.f.a).split(' ').length?q.f.a:q.f?q.f.s.replace('___',q.f.a):q.target).split(' ').filter(Boolean);
    if(u.length===t.length){const d=u.map((w,i)=>[w,t[i]]).filter(x=>x[0]!==x[1]);
      if(u.slice().sort().join(' ')===t.slice().sort().join(' '))return'ordre';
      if(d.length&&d.every(x=>PED_PREP.test(x[1])))return'prep';
      const p=d.map(x=>pedPair(x[0],x[1])).find(Boolean);if(p)return p;
      if(d.every(x=>levN(x[0],x[1])<=(x[1].length>4?2:1)))return'ortho'}
    /* un autre mot connu : confusion de vocabulaire. Sinon, on ne devine pas. */
    return u.length===1&&t.length===1&&pedMot(u[0])?'sens':'nc'}
  if(q.t==='lire')return'compr';
  const right=q.f?q.f.a:q.t==='fr2he'&&it?it.he:null;
  if(right&&co){const a=normT(co.txt),b=normT(right);if(PED_PREP.test(b)||(/^[ובלמכה]/.test(b)&&a.slice(1)===b.slice(1)))return'prep';const p=pedPair(a,b);if(p)return p;
    if(q.f&&levN(a,b)<=2&&b.length>2)return'conj'}
  if(it&&co&&q.t!=='fr2he'&&typeof co.txt==='string'){const g=x=>(/\((masc|fém)/.exec(x)||[])[1],n=x=>(/\b(sing|plur)/.exec(x)||[])[1];
    if(glossParts(co.txt).join()===glossParts(it.fr).join()&&co.txt!==it.fr)return g(co.txt)!==g(it.fr)?'genre':n(co.txt)!==n(it.fr)?'nombre':'sens'}
  if(q.f)return'nc';
  return q.t==='listen'?'ecoute':it&&it.kind==='phrase'?(q.t==='fr2he'?'trad':'compr'):'sens'}
/* mot du contenu écrit avec ces consonnes */
let _PM=null;const pedMot=w=>{const n=ITN;if(!_PM||_PM.n!==n){const m=new Map();Object.values(ITEMS).forEach(x=>{if(x.kind!=='phrase'&&!x.nv){const k=normT(x.he);if(!m.has(k))m.set(k,x)}});_PM={n,m}}return _PM.m.get(w)};
function cjErrT(q,you){const v=cjVerb(q.cj.k),u=normT(you||'').split(' ').pop();if(!v)return'conj';const f=v[q.cj.t]&&v[q.cj.t].find(x=>normT(x)===u);if(f)return cjErr(q,f);const k=[...v.p,...v.a,...v.f,v.he].some(x=>normT(x)===u);return k?'conj':levN(u,normT(q.f.a))<=1?'ortho':'conj'}
const pedSkill=q=>q.t==='listen'?'eco':q.t==='fr2he'||q.t==='type'||q.t==='match'||q.t==='order'?'mem':'lec';
/* compétence observée par une question : une seule, la plus directement testée */
const pedOb=q=>q.err?'gra':q.dict?'eco':q.t==='listen'||(q.t==='lire'&&q.say&&!q.pass&&!q.conv)?'eco':q.cj||q.vf||q.fix||(q.item&&q.item.kind==='verb')?'cjg':q.t==='lire'?'lec':q.t==='type'?(q.f?'gra':'ecr'):q.t==='order'||q.t==='fill'?'gra':q.t==='he2fr'&&q.item&&q.item.kind==='phrase'?'lec':'voc';
/* réponse donnée avec la phonétique sous les yeux */
const pedAidee=q=>q.t==='he2fr'&&!!S.set.tr&&!(q.aide&&q.aide.tr===false)&&!!(q.item&&q.item.tr);
const pedSig=q=>q.cj?'c:'+q.cj.k+':'+q.cj.t+q.cj.i+(q.base?'b':''):q.f?'f:'+normT(q.f.s+' '+q.f.a).slice(0,60):q.item?(q.item.id||normT(q.item.he).slice(0,50))+'|'+q.t:q.t;
/* appelé une fois par réponse */
function pedNote(q,ok,fb){
  /* phrase venue d'une correction de l'IA, non validée : elle suit son rythme dans le carnet, sans toucher aux scores de maîtrise */
  if(q.ia){adCarnetNote(q,ok,fb||{},null);return null}
  const P=ped(),k=pedSkill(q);P.sk[k].push(ok?1:0);P.sk[k]=P.sk[k].slice(-PED_MAX);
  const ko=pedOb(q),cd=ok?(pedAidee(q)?2:1):0;P.ob[ko].push(cd);P.ob[ko]=P.ob[ko].slice(-PED_OMAX);P.ot[ko]=Date.now();P.rec=P.rec.filter(x=>x!==pedSig(q)).concat(pedSig(q)).slice(-120);
  if(Q)(Q.lg=Q.lg||[]).push([ko,cd]);
  if(q.cj){const v=P.vb[q.cj.k]=P.vb[q.cj.k]||[0,0,0];v[ok?1:0]++;v[2]=Date.now();if(v[0]+v[1]>40){v[0]=Math.round(v[0]/2);v[1]=Math.round(v[1]/2)}}
  if(Q&&Q.t0){const ms=Math.min(90000,Date.now()-Q.t0);if(ms>800){P.ms=Math.round(P.ms?P.ms*.9+ms*.1:ms);const m=P.mt[q.t]||[ms,0];P.mt[q.t]=[Math.round(m[0]*.8+ms*.2),Math.min(50,m[1]+1)];Q.el=(Q.el||0)+ms}}
  const id=q.item&&q.item.id&&ITEMS[q.item.id]?q.item.id:null;
  if(!ok){const t=q.t==='match'?'sens':pedType(q,fb||{});if(!PED_TE[t]){adNote(q,ok,fb||{},t);return t}if(Q)Q.lg[Q.lg.length-1][2]=t;const x=P.te[t]=P.te[t]||[0,0];x[0]++;
    if(id){const o=P.err.find(e=>e.id===id&&e.t===t),a=String((fb&&fb.you)||(q.opts&&fb&&fb.chosen>=0&&q.opts[fb.chosen]?q.opts[fb.chosen].txt:'')).slice(0,120);P.err=P.err.filter(e=>e!==o);P.err.push(Object.assign({id,t,ts:Date.now()},o?{n:(o.n||1)+1}:{},a?{a}:{}));P.err=P.err.slice(-150)}adNote(q,ok,fb||{},t);return t}
  /* réussi : le mot sort de la liste de ce type quand il est réussi dans une révision ciblée */
  if(id&&Q&&Q.ctx.kind==='cible'){const e=P.err.find(e=>e.id===id&&e.t===Q.ctx.ref);if(e){P.err=P.err.filter(x=>x!==e);const x=P.te[e.t]=P.te[e.t]||[0,0];x[1]++}}
  if(id&&S.items[id]&&S.items[id].b>=3)P.err=P.err.filter(e=>e.id!==id);
  adNote(q,ok,fb||{},null);return null}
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
  { /* pas deux fois de suite la même question sur le même mot */ const rec=ped().rec;for(let i=0;i<4&&rec.includes(pedSig(q));i++)q=mkQ(it)}
  if(!ph&&n>=2&&b>=2&&it.he.split(' ').length<3&&Math.random()<.4&&it.kind==='word')q=mkType(it);
  if(q.t==='listen'&&voiceState!=='ok')q.t='he2fr';
  const a=pedAide(q,it);if(a)q.aide=a;return q}

/* ---------- séances ---------- */
/* durée d'une question : tes propres temps quand il y en a au moins cinq de ce type, sinon une valeur de départ (secondes, correction comprise) */
const PED_SEC={he2fr:14,fr2he:15,listen:16,fill:18,order:32,type:38,match:35,lire:45};
const pedQs=q=>{const m=ped().mt[q.t],n=q.t==='match'?1:0;return m&&m[1]>=5?Math.max(5,Math.min(90,m[0]/1000+3)):PED_SEC[q.t]||20};
const pedSec=()=>{const m=ped().ms;return m?Math.max(8,Math.min(45,m/1000+3)):20};
const pedTemps=()=>Q?Q.el||0:0;
const pedNb=min=>Math.max(6,Math.min(80,Math.round(min*60/pedSec())));
/* choix des mots : 1. à revoir (les plus en retard) ; 2. erreurs récentes ; 3. mots déjà vus les moins solides ; 4. mots nouveaux de la leçon en cours */
function pedPick(n){
  const out=[],set=new Set(),add=(l,max)=>{let k=0;for(const id of l){if(out.length>=n||k>=max)break;if(sure(id)&&!set.has(id)){set.add(id);out.push(id);k++}}};
  const now=Date.now();
  const D=dueOrder(),frein=D.length>30,rec=new Set(ped().rec.slice(-60).map(x=>x.split('|')[0]));add(D,Math.ceil(n*.6));
  /* difficultés confirmées (ratées au moins deux fois) avant les erreurs isolées */
  add(ped().err.slice().sort((a,b)=>((b.n||1)>1)-((a.n||1)>1)||b.ts-a.ts).map(e=>e.id),Math.ceil(n*.2));
  /* pas de mot nouveau quand plus de deux séances de révision sont en retard */
  const L=pedLessonNow();if(L&&!frein)add((L.itemIds||[]).filter(id=>!S.items[id]&&ITEMS[id].kind!=='phrase'),Math.max(2,Math.ceil(n*.2)));
  add(D,n);add(knownIds().sort((a,b)=>rec.has(a)-rec.has(b)||S.items[a].b-S.items[b].b||S.items[a].d-S.items[b].d||0).filter(id=>S.items[id].d>now),n);
  if(L&&!frein)add((L.itemIds||[]).filter(id=>!S.items[id]),n);
  return out}
function pedLessonNow(){const lv=levelNow();if(!lv)return knownIds().length?nextLesson():null;const r=levelResume(lv),id=r&&r.href.split('/').pop();return id&&parFind(id)||null}
function startCible(t){const ids=[...new Set(ped().err.filter(e=>e.t===t).reverse().map(e=>e.id))].filter(i=>ITEMS[i]).slice(0,12);if(!ids.length){toast('Aucune erreur de ce type à reprendre.');return}
  /* on reprend chaque mot sous une forme qui teste la même règle */
  const mk=id=>{const it=ITEMS[id];let q=mkQ(it);const veut=t==='ecoute'?'listen':t==='ordre'?'order':t==='ortho'?'type':t==='genre'||t==='nombre'||t==='prep'?'fr2he':null;
    if(veut==='type')return mkType(it);if(veut)for(let i=0;i<14&&q.t!==veut;i++)q=mkQ(it);if(q.t==='listen'&&voiceState!=='ok')q.t='he2fr';return q};
  startQuiz(ids.map(mk),{kind:'cible',ref:t,label:'Révision ciblée · '+PED_TE[t][0]})}
function startComp(k){const ids=pedPick(24);const mk=id=>{const it=ITEMS[id];let q=mkQ(it);for(let i=0;i<14&&pedSkill(q)!==k;i++)q=mkQ(it);const a=pedAide(q,it);if(a)q.aide=a;return q};
  const qs=ids.map(mk).filter(q=>pedSkill(q)===k).slice(0,12);if(qs.length<4){toast('Pas encore assez de mots vus pour cette compétence.');return}
  startQuiz(qs,{kind:'comp',ref:k,label:PED_SK[k][0]})}

/* ---------- blocs d'écran ---------- */
function pedTypes(){const P=ped(),n={};P.err.forEach(e=>{if(ITEMS[e.id])n[e.t]=(n[e.t]||0)+1});const l=Object.entries(n).sort((a,b)=>b[1]-a[1]);
  return`<section class="card ped-t" aria-labelledby="pt-t"><h2 id="pt-t">Mes erreurs, par règle</h2>${l.length?`<div class="list">${l.map(([t,c])=>`<details class="ped-r"><summary><span class="grow"><b>${esc(PED_TE[t][0])}</b><br><span class="muted small">${plural(c,'mot à reprendre','mots à reprendre')}</span></span><span class="chev" aria-hidden="true">›</span></summary>${pedRule(t)}<button type="button" class="btn small" data-act="cible" data-t="${t}">M’entraîner sur ce point</button></details>`).join('')}</div><p class="muted small">Classement automatique, d’après ta réponse. Un mot réussi ici sort de la liste.</p>`:'<p class="muted small">Tes prochaines erreurs seront rangées ici : genre, nombre, verbe, ordre des mots…</p>'}</section>`}
