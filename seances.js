/* Séances personnalisées, tableau des compétences, correction contextuelle, bilan, parcours professionnel (V87).
   Chargé avant base.js : aucune référence aux autres fichiers au chargement. Tout est calculé sur l'appareil, sans IA. */
const SE_OBJ={gen:['Révision générale','Un peu de tout, selon tes besoins','rev'],voc:['Vocabulaire','Mots à revoir et mots de ta leçon','book'],gram:['Grammaire','Phrases à compléter, accords, ordre des mots','target'],conj:['Conjugaison','Verbes en contexte','course'],
 oral:['Compréhension orale','Écouter, puis choisir le sens','mic'],lec:['Lecture','Phrases et textes courts','vocab'],ecr:['Expression écrite','Écrire en hébreu','check'],conv:['Conversation','Trouver la bonne réplique','mic'],pro:['Hébreu professionnel','Projets, commandes, incidents','target']};
const seObj=()=>SE_OBJ[S.set.obj]?S.set.obj:'gen',seMin=()=>[5,10,15].includes(S.set.dur)?S.set.dur:10;

/* ---------- état d'une compétence ----------
   Seuils (docs/V87_COMPETENCES.md) : moins de 5 réponses = non évaluée ; 5 à 9 = découverte ; ensuite, sur les 30 dernières réponses :
   moins de 60 % = fragile ; 15 réponses, 85 % et au moins 60 % sans aide = acquise ; sinon en cours. Acquise et pas travaillée depuis 21 jours = à revoir. */
const ETATS={non:['Non évaluée','○'],dec:['Découverte','◔'],enc:['En cours d’acquisition','◑'],fra:['Fragile','!'],acq:['Acquise','✓'],rev:['À revoir','↻']};
const pedPctO=k=>{const a=ped().ob[k]||[];return a.length?100*a.filter(Boolean).length/a.length:null};
function pedState(k){const P=ped();if(k==='orl')return P.or.n<5?'non':P.or.n<20?'dec':'enc';
  const a=P.ob[k]||[],n=a.length;if(n<5)return'non';if(n<10)return'dec';const p=pedPctO(k),seul=a.filter(x=>x===1).length/n;if(p<60)return'fra';
  if(n>=15&&p>=85&&seul>=.6)return Date.now()-(P.ot[k]||0)>21*DAY?'rev':'acq';return'enc'}
/* état d'un mot : boîte de révision, nombre d'échecs et échéance */
function pedEtat(id){const x=S.items[id];if(!x)return'non';if(x.b>=3)return x.d<=Date.now()?'rev':'acq';if((x.k||0)>=2)return'fra';return x.b>=2?'enc':'dec'}
const etatPill=e=>`<span class="et et-${e}"><i aria-hidden="true">${ETATS[e][1]}</i>${ETATS[e][0]}</span>`;
const ilYa=t=>{const j=Math.round((startOfDay(Date.now())-startOfDay(t))/DAY);return j<=0?'aujourd’hui':j===1?'hier':'il y a '+j+' jours'};

/* ---------- fabrication d'une séance ---------- */
const seSeen=()=>{const L=LESSONS.concat(typeof interAll==='function'?interAll().filter(x=>!x.stub):[]).filter(l=>S.done[l.id]||S.prog[l.id]);return L.length?L:[nextLesson()||LESSONS[0]]};
const seRec=qs=>{const r=ped().rec,i=q=>{const k=r.lastIndexOf(pedSig(q));return k<0?-1:k};return shuffle(qs).map(q=>[i(q),q]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])};
/* textes à trous des leçons vues, jamais ceux d'une leçon pas encore ouverte */
const seFills=()=>seRec(seSeen().flatMap(L=>(L.fills||[]).map(f=>Array.isArray(f)?null:mkFill(f,L.id))).filter(q=>q&&q.opts.length>=2));
const seOrd=ids=>ids.filter(i=>ITEMS[i].kind==='phrase').map(i=>ITEMS[i]).filter(x=>{const n=x.he.split(' ').length;return n>=3&&n<=9}).map(it=>({t:'order',item:it,toks:shuffle(it.he.split(' '))}));
/* répliques : la phrase française à dire, la réplique précédente en contexte ; les autres propositions viennent d'autres échanges */
function seDlg(src){const all=src.flatMap(d=>d.l.map((x,i)=>({d:d.id,x,av:i?d.l[i-1]:null}))),out=[];
  all.forEach(({d,x,av})=>{if(!av||x[1].split(' ').length<2)return;const o=[],ks=new Set([normT(x[1])]);for(const y of shuffle(all)){const k=normT(y.x[1]);if(ks.has(k)||y.x===av||normTxt(y.x[3])===normTxt(x[3])||Math.abs(y.x[1].split(' ').length-x[1].split(' ').length)>3)continue;ks.add(k);o.push(y.x);if(o.length===3)break}if(o.length<3)return;
    out.push({t:'lire',lab:`On te dit : « ${av[3]} » Tu veux répondre : « ${x[3]} »`,big:av[1],say:av[1],pass:'',conv:1,optHe:1,item:{id:null,he:x[1],fr:x[3],tr:x[2]},opts:shuffle([{txt:x[1],ok:true},...o.map(y=>({txt:y[1],ok:false}))])})});
  return seRec(out)}
const seDlgLec=()=>seSeen().filter(L=>(L.dialogue||[]).length>=3).map(L=>({id:L.id,l:L.dialogue}));
/* mots connus, dans l'ordre utile : en retard, difficultés confirmées, moins solides */
const seMots=(f,n)=>{const rec=new Set(ped().rec.slice(-60).map(x=>x.split('|')[0])),err=new Set(ped().err.filter(e=>(e.n||1)>1).map(e=>e.id)),D=dueOrder(),s=new Set(D);
  const L=pedLessonNow(),neu=L?(L.itemIds||[]).filter(i=>!S.items[i]&&sure(i)):[],K=knownIds().filter(i=>sure(i)&&!s.has(i)).sort((a,b)=>err.has(b)-err.has(a)||rec.has(a)-rec.has(b)||S.items[a].b-S.items[b].b||S.items[a].d-S.items[b].d);
  const o=D.filter(i=>!rec.has(i)).concat(K.filter(i=>!rec.has(i)),D.filter(i=>rec.has(i)),K.filter(i=>rec.has(i))).filter(i=>f(ITEMS[i])),m=neu.filter(i=>f(ITEMS[i])).slice(0,D.length>30?0:Math.max(3,Math.round(n*.2)));m.forEach((x,i)=>o.splice(Math.min(o.length,3+i*4),0,x));return[...new Set(o)].slice(0,n)};
const seForce=(id,types)=>{const it=ITEMS[id];if(types.includes('type')&&(types.length===1||Math.random()<.4)&&it.kind!=='verb'&&it.he.split(' ').length<=6)return mkType(it);let q=mkQ(it);for(let i=0;i<20&&!types.includes(q.t);i++)q=mkQ(it);if(!types.includes(q.t))return null;const a=pedAide(q,it);if(a)q.aide=a;if(!S.items[id])q.neuf=1;return q};
function seProQs(){const F=FICHES.filter(f=>/^pro-/.test(f.id)),ids=F.flatMap(f=>f.itemIds||[]).filter(sure),dus=dueOrder().filter(i=>/^pro-/.test(i)),vus=ids.filter(i=>S.items[i]&&!dus.includes(i)),neu=ids.filter(i=>!S.items[i]);
  const w=[...dus.slice(0,12),...shuffle(vus).slice(0,6),...shuffle(neu).slice(0,10)].map(i=>{const q=mkQ(ITEMS[i]);if(q.t==='listen'&&voiceState!=='ok')q.t='he2fr';if(!S.items[i])q.neuf=1;return q}),d=seDlg(PRO_DLG).slice(0,14),o=[];while(w.length||d.length){if(w.length)o.push(w.shift());if(w.length)o.push(w.shift());if(d.length)o.push(d.shift())}return o}
/* liste ordonnée de questions possibles pour un objectif */
function seListe(obj,n){
  if(obj==='voc')return seMots(x=>x.kind==='word',n).map(i=>seForce(i,['he2fr','fr2he','listen'].filter(t=>t!=='listen'||voiceState==='ok').concat(pedLevel('mem')>1?['type']:[])));
  if(obj==='gram'){const f=seFills(),o=seOrd(seMots(x=>x.kind==='phrase',n)),r=[];while(f.length||o.length){r.push(...f.splice(0,2),...o.splice(0,1))}return r}
  if(obj==='conj')return cjQs(n,S.set.cjT&&S.set.cjT.length?S.set.cjT:null);
  if(obj==='oral')return voiceState==='ok'?seMots(()=>true,n).map(i=>seForce(i,['listen'])):[];
  if(obj==='lec'){const p=seMots(x=>x.kind==='phrase',n).map(i=>seForce(i,['he2fr'])),t=typeof MEDIAS!=='undefined'?MEDIAS.filter(atxOpen).flatMap(m=>atxQs('medias',m)):[],l=shuffle(t).slice(0,6),r=[];while(p.length||l.length)r.push(...p.splice(0,4),...l.splice(0,1));return r}
  if(obj==='ecr'){const w=seMots(x=>x.kind!=='verb'&&x.he.split(' ').length<=6,n);return w.sort((a,b)=>ITEMS[a].he.split(' ').length-ITEMS[b].he.split(' ').length>1?1:0).map(i=>mkType(ITEMS[i]))}
  if(obj==='conv')return seDlg(seDlgLec().concat(typeof PRO_DLG!=='undefined'&&S.set.obj==='pro'?PRO_DLG:[]));
  if(obj==='pro')return typeof PRO_DLG!=='undefined'?seProQs():[];
  /* révision générale : mots, puis un renfort court dans la grammaire ou la conjugaison si elles sont fragiles */
  const ids=pedPick(n),old=ids.filter(i=>S.items[i]),neu=ids.filter(i=>!S.items[i]),o=old.slice();neu.forEach((x,i)=>o.splice(Math.min(o.length,3+i*3),0,x));
  const qs=o.map(id=>S.items[id]?pedQ(id):Object.assign(mkQ(ITEMS[id]),{neuf:1})).map(q=>{if(q.t==='listen'&&voiceState!=='ok')q.t='he2fr';return q});
  if(pedState('gra')==='fra')seFills().slice(0,2).forEach((q,i)=>qs.splice(4+i*4,0,q));if(pedState('cjg')==='fra'&&PACK_OK.has('conj'))cjQs(2).forEach((q,i)=>qs.splice(6+i*4,0,q));return qs}
/* questions retenues jusqu'à la durée voulue, d'après le temps moyen de chaque type */
function seance(min,obj,seul){const n=Math.min(90,Math.round(min*60/9)),L=seListe(obj,seul?n*2:n).filter(q=>q&&(!seul||pedOb(q)===seul)),out=[],sig=new Set();let s=0;for(const q of L){const k=obj==='gen'&&q.item&&q.item.id?q.item.id:pedSig(q);if(sig.has(k))continue;const d=pedQs(q);if(out.length>=6&&s+d>min*60+15)break;sig.add(k);out.push(q);s+=d}return{qs:out,sec:s}}
/* outils et contenus nécessaires à un objectif */
const seNeed=o=>o==='conj'?['conj']:o==='pro'?['fiches']:o==='lec'?['ateliers']:o==='gen'&&pedState('cjg')==='fra'?['conj']:[];
async function startSeance(min,obj,seul){min=min||seMin();obj=obj||seObj();try{await packLoad(seNeed(obj))}catch(e){toast('Contenu indisponible sans connexion pour le moment.');return}
  const vide={oral:'Aucune voix hébraïque sur cet appareil, ou pas encore de mot vu : l’écoute n’est pas possible pour l’instant.',conv:'Ouvre d’abord une leçon avec un dialogue.'}[obj]||'Il faut avoir vu quelques mots : commence par une leçon.';
  const X=seance(min,obj,seul);if(X.qs.length<4){toast(vide);if(!knownIds().length&&obj!=='oral')go('#/cours');return}
  return startQuiz(X.qs,{kind:'duree',ref:String(min),label:(obj==='gen'?'Séance de ':SE_OBJ[obj][0]+' · ')+min+' minutes',min,obj})}
function startDuree(min){S.set.dur=min;save();return startSeance(min)}
/* s'entraîner depuis le tableau des compétences */
function startComp(k){const o={mem:'voc',voc:'voc',lec:'lec',eco:'oral',ecr:'ecr',gra:'gram',cjg:'conj'}[k];if(o)startSeance(5,o,PED_OB[k]?k:null)}

/* ---------- écran « Ma séance » ---------- */
const seEst=(m,o)=>{const t={gen:15,voc:16,gram:23,conj:18,oral:16,lec:18,ecr:38,conv:45,pro:24}[o],s=o==='gen'?pedSec():t;return Math.max(6,Math.round(m*60/s))};
function rSeance(){const o=seObj(),m=seMin();
  return`<div class="stack se"><div class="top"><a class="back" href="#/reviser">‹ Réviser</a><h1>Ma séance</h1></div>
  ${adProgramme()}
  <section class="card stack"><h2 id="se-o">Objectif</h2><div class="se-g" role="radiogroup" aria-labelledby="se-o">${Object.entries(SE_OBJ).map(([k,x])=>`<label class="se-c"><input type="radio" name="se-o" value="${k}" ${k===o?'checked':''}><span class="se-ic" aria-hidden="true">${svgI(x[2])}</span><span><b>${x[0]}</b><small>${x[1]}</small></span></label>`).join('')}</div></section>
  <section class="card stack"><h2 id="se-d">Durée</h2><div class="pf-seg n3" role="group" aria-labelledby="se-d">${[5,10,15].map(x=>`<button type="button" data-sedur="${x}" aria-pressed="${x===m}">${x} min</button>`).join('')}</div>
  <p class="muted small" id="se-n" role="status">${seTxt()}</p>
  <label class="ped-a"><span>Aide à la lecture</span><select id="s-aide">${Object.entries(AIDES).map(([k,l])=>`<option value="${k}" ${(S.set.aide||'auto')===k?'selected':''}>${l}</option>`).join('')}</select></label>
  <button type="button" class="btn ghost" data-act="seance">Commencer une séance ciblée</button></section>
  <p class="muted small">La séance reprend d’abord ce qui est à revoir, puis tes difficultés, puis quelques nouveautés. Elle fonctionne sans connexion.</p>
  <a class="btn ghost" href="#/competences">Voir mes compétences</a></div>`}
const seTxt=()=>`Environ ${seEst(seMin(),seObj())} questions. Durée indicative, sans chronomètre : prends ton temps.`;
document.addEventListener('change',e=>{if(e.target.name==='se-o'){S.set.obj=e.target.value;save();const n=document.getElementById('se-n');if(n)n.textContent=seTxt();if(S.set.obj==='pro')packLoad(['fiches']).catch(()=>toast('Les fiches professionnelles ne sont pas disponibles hors connexion pour l’instant.'))}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-sedur]');if(!b)return;S.set.dur=+b.dataset.sedur;save();document.querySelectorAll('[data-sedur]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const n=document.getElementById('se-n');if(n)n.textContent=seTxt()});
/* V88 : un seul conseil, le plus utile maintenant. D'abord les mots à échéance, puis la compétence la plus fragile (ou à revoir),
   puis une compétence pas encore évaluée. Rien tant qu'aucun mot n'est vu. */
const PED_RC=['voc','lec','eco','ecr','gra','cjg'];
function pedReco(){if(!knownIds().filter(sure).length)return null;const d=due().length;
  if(d>=8)return{titre:'La révision du jour',pourquoi:plural(d,'mot arrive','mots arrivent')+' à échéance',btn:'data-act="review"'};
  const K=PED_RC.filter(k=>PED_OB[k]&&(k!=='eco'||voiceState==='ok')&&(k!=='cjg'||Object.keys(ped().vb).length)),par=e=>K.find(k=>pedState(k)===e);
  const f=par('fra'),r=par('rev'),n=par('non')||par('dec');const k=f||r||n;if(!k)return null;
  return{titre:PED_OB[k][0],pourquoi:f?'ta compétence la plus fragile':r?'pas travaillée depuis un moment':'pas encore assez évaluée',btn:`data-act="comp" data-ck="${k}"`}}
const pedRecoHtml=()=>{const R=pedReco();return R?`<div class="ped-rc"><p><span class="small muted">Conseillé maintenant</span><br><b>${esc(R.titre)}</b> <span class="small muted">· ${esc(R.pourquoi)}</span></p><button type="button" class="btn ghost small" ${R.btn}>Commencer</button></div>`:''};
/* bloc de l'accueil et de « Réviser » : trois durées, objectif modifiable */
function pedDurees(){const o=seObj();return`<section class="card ped-d" aria-labelledby="pd-t"><h2 id="pd-t">Une séance adaptée</h2>${pedRecoHtml()}<p class="muted small">Objectif : <b>${SE_OBJ[o][0]}</b>. <a href="#/seance">Changer</a> · <a href="#/seance">Programme du jour, 5 à 45 min</a></p>
  <div class="ped-3">${[5,10,15,30].map(x=>`<button type="button" class="ped-b" data-act="duree" data-min="${x}"><b>${x}</b><span>min</span><small>≈ ${o==='gen'?pedNb(x):seEst(x,o)} questions</small></button>`).join('')}</div></section>`}

/* ---------- tableau des compétences ---------- */
function pedComp(){return`<a class="card co-l" href="#/competences"><h2>Mes compétences</h2><div class="co-m">${Object.keys(PED_OB).map(k=>`<span><b>${PED_OB[k][0]}</b>${etatPill(pedState(k))}</span>`).join('')}</div><span class="linkbtn">Voir le détail ›</span></a>`}
function rCompetences(){const P=ped(),K=knownIds().filter(sure),c={};K.forEach(i=>{const e=pedEtat(i);c[e]=(c[e]||0)+1});
  const obs=k=>{if(k==='orl')return P.or.n?plural(P.or.n,'réponse','réponses')+' au prof. Aucune note : l’oral n’est pas évalué automatiquement.':'Pas encore de conversation avec le prof.';const a=P.ob[k],n=a.length,j=a.filter(Boolean).length,h=a.filter(x=>x===2).length;if(!n)return'Aucune réponse observée pour l’instant.';return`${j} ${j>1?'réponses justes':'réponse juste'} sur les ${n} dernières${h?`, dont ${h} avec la phonétique`:''}. Dernier exercice : ${ilYa(P.ot[k]||Date.now())}.`+(n<10?' Trop peu pour conclure.':'')};
  const G=['genre','nombre','prep','ordre','conj','ortho','vocal','ecoute','sens','trad','compr'].map(t=>[t,P.err.filter(e=>e.t===t&&ITEMS[e.id]),(P.te[t]||[0,0])]).filter(x=>x[2][0]);
  return`<div class="stack co"><div class="top"><a class="back" href="#/reviser">‹ Réviser</a><h1>Mes compétences</h1></div>
  ${pedReco()?`<section class="card" aria-label="Conseil">${pedRecoHtml()}</section>`:''}
  <section class="card" aria-label="Huit compétences"><ul class="co-u">${Object.keys(PED_OB).map(k=>`<li><div class="co-h"><b>${PED_OB[k][0]}</b>${etatPill(pedState(k))}</div><p class="muted small">${obs(k)}</p>${k==='orl'?'<a class="btn ghost small" href="#/libre">Parler avec le prof</a>':`<button type="button" class="btn ghost small" data-act="comp" data-ck="${k}" ${k==='eco'&&voiceState!=='ok'?'disabled':''}>M’entraîner 5 min</button>`}</li>`).join('')}${adProLi()}</ul></section>
  ${adSuivi()}
  <section class="card stack" aria-labelledby="co-v"><h2 id="co-v">Mots vus : ${K.length}</h2>${K.length?`<dl class="co-w">${['acq','enc','dec','fra','rev'].map(e=>`<div><dt>${etatPill(e)}</dt><dd>${c[e]||0}</dd></div>`).join('')}</dl>`:'<p class="muted">Commence une leçon : tes mots apparaîtront ici.</p>'}</section>
  ${G.length?`<section class="card stack" aria-labelledby="co-g"><h2 id="co-g">Points à consolider</h2><ul class="co-u">${G.sort((a,b)=>b[1].length-a[1].length).map(([t,l,x])=>`<li><div class="co-h"><b>${PED_TE[t][0]}</b><span class="muted small">${plural(x[0],'erreur','erreurs')} au total</span></div>${l.length?`<p class="muted small">${plural(l.length,'mot','mots')} à reprendre${l.some(e=>e.n>1)?`, dont ${plural(l.filter(e=>e.n>1).length,'raté','ratés')} plusieurs fois`:''}.</p><button type="button" class="btn ghost small" data-act="cible" data-t="${t}">M’entraîner sur ce point</button>`:'<p class="muted small">Rien à reprendre pour l’instant.</p>'}</li>`).join('')}</ul></section>`:''}
  <details class="card"><summary>Comment ces états sont calculés</summary><div class="stack small"><p>Seules tes réponses réelles comptent, sur les ${PED_OMAX} dernières de chaque compétence.</p><ul><li><b>Non évaluée</b> : moins de 5 réponses.</li><li><b>Découverte</b> : 5 à 9 réponses, trop peu pour juger.</li><li><b>Fragile</b> : moins de 6 réponses justes sur 10.</li><li><b>En cours</b> : entre les deux.</li><li><b>Acquise</b> : au moins 15 réponses, plus de 8 justes sur 10, la plupart sans la phonétique.</li><li><b>À revoir</b> : acquise, mais pas travaillée depuis 3 semaines.</li></ul><p>Une réponse lente n’est jamais une erreur. Ces états ne sont pas un niveau officiel (A1, B1…).</p></div></details></div>`}

/* ---------- correction : une phrase juste, un exemple ---------- */
const PREP_FR={'ב':'dans, à','ל':'à, pour','מ':'de, depuis','של':'de (possession)','על':'sur, à propos de','אל':'vers','עמ':'avec','את':'(annonce un complément défini)','אצל':'chez','ליד':'à côté de','בינ':'entre','לפני':'avant, devant','אחרי':'après','בלי':'sans','מתחת':'sous','כמו':'comme'};
const SONS=[['ט','ת'],['כ','ק'],['ס','ש'],['א','ע'],['ח','כ'],['ב','ו'],['א','ה']];
function pedPourquoi(q,fb){const t=fb.te,co=q.opts&&fb.chosen>=0?q.opts[fb.chosen]:null,hx=x=>`<span class="he" lang="he" dir="rtl">${esc(x)}</span>`,H1=s=>esc(s).replace(/([\u05d0-\u05ea][\u0591-\u05c7\u05d0-\u05ea־]*)/g,'<span class="he" lang="he" dir="rtl">$1</span>');
  if(q.err)return`Le mot faux était ${hx(H(q.err[0]))} : il fallait ${hx(H(q.err[1]))}.`;
  if(q.cj)return H1(cjExpl(q,co?co.txt:(fb.you||'').trim().split(/\s+/).pop()));
  const att=q.f?q.f.a:q.t==='type'||q.t==='order'?q.target||q.item.he:q.item?q.item.he:'';
  if(t==='ortho'&&fb.you){const a=normT(fb.you),b=normT(att);for(const[x,y]of SONS)for(const[m,n]of[[x,y],[y,x]])if(a.split(m).length>b.split(m).length&&a.split(n).length<b.split(n).length&&a.replace(new RegExp(m,'g'),n)===b.replace(new RegExp(m,'g'),n))return`${hx(m)} et ${hx(n)} se prononcent de la même façon : ici, le mot s’écrit avec ${hx(n)}.`;return'Le mot est reconnu, une ou deux lettres changent.'}
  if(t==='prep'){const k=Object.keys(PREP_FR).sort((a,b)=>b.length-a.length).find(p=>normT(att)===p||(p.length===1&&normT(att)[0]===p));return k?`${hx(k==='עמ'?'עִם':k==='בינ'?'בֵּין':k)} veut dire « ${esc(PREP_FR[k])} ».`:'La préposition ne correspond pas.'}
  if(t==='genre'){const f=q.item&&/fém/.test(q.item.fr||'');return f?'On parle ici d’une femme ou d’un nom féminin : le mot prend sa forme féminine.':q.item&&/masc/.test(q.item.fr||'')?'On parle ici d’un homme ou d’un nom masculin.':'Le genre du mot ne correspond pas au sujet.'}
  if(t==='nombre')return'Singulier et pluriel sont mélangés : regarde la fin du mot.';
  if(t==='ordre')return'Tous les mots sont là, c’est leur place qui change.';
  if(t==='vocal')return'Les consonnes sont justes, mais avec ces voyelles c’est un autre mot.';
  if(t==='sens'&&fb.you){const m=pedMot(normT(fb.you));if(m)return`Tu as écrit ${hx(H(m.he))}, qui veut dire « ${esc(m.fr)} ».`}
  if(t==='nc')return'';
  return''}
function pedCourt(q,fb){const t=fb.te;if(!t)return'';const w=pedPourquoi(q,fb),n=PED_TE[t]?PED_TE[t][0]:PED_NF[t];return`<div class="fb-ty"><span class="pill ty">${esc(n)}</span>${w?`<p>${w}</p>`:''}</div>`}
/* phrase du cours qui contient le mot : leçons vues d'abord, jamais une entrée non confirmée */
function pedExemple(q){const it=q.item,w=it&&it.kind!=='phrase'&&it.he?normT(it.he):q.f?normT(q.f.a):null;if(!w||w.length<2)return'';
  const ok=x=>x.kind==='phrase'&&!x.nv&&x.id!==(it&&it.id)&&x.he.split(' ').length<=8&&(' '+normT(x.he)+' ').includes(' '+w+' '),A=Object.values(ITEMS).filter(ok);if(!A.length)return'';
  const e=A.find(x=>S.items[x.id])||A[0];return`<p class="fb-exm"><span class="muted small">Exemple du cours</span><span class="he" lang="he" dir="rtl">${esc(H(e.he))}</span>${S.set.tr&&e.tr?`<span class="tr">${esc(e.tr)}</span>`:''}<span>${esc(e.fr)}</span></p>`}

/* ---------- bilan de séance ---------- */
function pedBilan(q){const L=q.lg||[];if(L.length<4)return'';const a={},t={};L.forEach(([k,c,e])=>{const x=a[k]=a[k]||[0,0];x[1]++;if(c)x[0]++;if(e&&PED_TE[e])t[e]=(t[e]||0)+1});
  const min=Math.max(1,Math.round((q.el||0)/6e4)),T=Object.entries(t).sort((x,y)=>y[1]-x[1]).slice(0,3),f=Object.entries(a).filter(([,x])=>x[1]>=4&&x[0]/x[1]<.6).map(([k])=>k)[0];
  return`<section class="card stack left bl" aria-labelledby="bl-t"><h2 id="bl-t">Cette séance en détail</h2><p class="muted small">${plural(L.length,'réponse','réponses')} · ${min} min d’exercice</p><ul class="bl-u">${Object.entries(a).map(([k,x])=>`<li><span>${PED_OB[k][0]}</span><b>${x[0]} sur ${x[1]}</b></li>`).join('')}</ul>
  ${T.length?`<p class="small">Points à reprendre : ${T.map(([e,n])=>`<b>${PED_TE[e][0]}</b> (${n})`).join(', ')}.</p>`:''}${f?`<button type="button" class="btn ghost" data-act="comp" data-ck="${f}">Renforcer : ${PED_OB[f][0].toLowerCase()}</button>`:''}<a class="linkbtn" href="#/competences">Voir mes compétences</a></section>`}

/* ---------- hébreu professionnel ---------- */
const PRO_N=['','Simple','Intermédiaire','Plus riche'];
function rPro(id){const D=id&&PRO_DLG.find(d=>d.id===id);
  if(!D)return`<div class="stack"><div class="top"><a class="back" href="#/cours">‹ Apprendre</a><h1>Hébreu professionnel</h1></div><p class="muted">Douze situations de ton travail, de la plus simple à la plus riche.</p>
  <button type="button" class="btn" data-act="pro" data-p="mix">Séance professionnelle</button>
  <div class="pro-l">${PRO_DLG.slice().sort((a,b)=>a.n-b.n).map(d=>`<a class="item" href="#/pro/${d.id}"><span class="grow"><b>${esc(d.t)}</b><br><span class="muted small"><b>${PRO_N[d.n]}</b> · ${esc(d.but)}</span></span><span class="chev" aria-hidden="true">›</span></a>`).join('')}</div>
  ${rMetiers()}
  <section class="card stack"><h2>Mes fiches de travail</h2><div class="list">${FICHES.filter(f=>/^pro-/.test(f.id)).map(f=>`<a class="item" href="#/vocab/f/${f.id}"><span class="grow"><b>${esc(f.title)}</b><br><span class="muted small">${plural(f.itemIds.length,'expression','expressions')}</span></span><span class="chev" aria-hidden="true">›</span></a>`).join('')}</div></section></div>`;
  const nx=PRO_DLG[PRO_DLG.indexOf(D)+1];
  return`<div class="stack"><div class="top"><a class="back" href="#/pro">‹ Situations</a><h1>${esc(D.t)}</h1></div><p class="muted">Objectif : ${esc(D.but)}.</p>
  <section class="card dlg pro-d" aria-label="Dialogue">${D.l.map(x=>`<div class="d-line${x[0]==='moi'?' me':''}"><div class="sp">${x[0]==='moi'?'Moi':esc(x[0])}</div><div class="grow">${heHtml(x[1])}${S.set.tr?`<div class="tr">${esc(x[2])}</div>`:''}<div class="fr">${esc(x[3])}</div></div>${spk(x[1])}</div>`).join('')}</section>
  <button type="button" class="btn" data-act="pro" data-p="${D.id}">M’entraîner sur ce dialogue</button><a class="btn ghost" href="${pfProHref(D)}">Jouer la scène avec le prof</a>
  <p class="muted small">Dialogue rédigé par une IA pour cette application, mots contrôlés avec des sources, phrases non relues par un hébraïsant. « Moi » parle au masculin.</p>
  <p class="small">Vocabulaire utile : ${D.fi.map(i=>FICHES.find(f=>f.id===i)).filter(Boolean).map(f=>`<a href="#/vocab/f/${f.id}">${esc(f.title)}</a>`).join(' · ')}</p>${nx?`<a class="linkbtn" href="#/pro/${nx.id}">Situation suivante : ${esc(nx.t)}</a>`:''}</div>`}
function proQs(D){const qs=[],oth=PRO_DLG.filter(d=>d!==D).flatMap(d=>d.l);
  D.l.forEach((x,i)=>{const n=x[1].split(' ').length;if(x[0]==='moi'&&n>=3&&n<=9)qs.push({t:'order',item:{id:null,he:x[1],fr:x[3],tr:x[2]},toks:shuffle(x[1].split(' '))});
    else if(x[0]!=='moi'){const o=shuffle(D.l.concat(shuffle(oth).slice(0,6)).filter(y=>y!==x&&normTxt(y[3])!==normTxt(x[3]))).filter((y,k,a)=>a.findIndex(z=>normTxt(z[3])===normTxt(y[3]))===k).slice(0,3);qs.push({t:'lire',lab:'Que te dit-on ?',big:x[1],say:x[1],pass:'',conv:1,item:{id:null,he:x[1],fr:x[3],tr:x[2]},opts:shuffle([{txt:x[3],ok:true},...o.map(y=>({txt:y[3]}))])})}});
  return qs.concat(seDlg([D,...PRO_DLG.filter(d=>d!==D)]).filter(q=>D.l.some(x=>x[1]===q.item.he&&x[0]==='moi')).slice(0,4))}
function proAct(b){const k=b.dataset.p;if(k==='mix')return startSeance(seMin(),'pro');const D=PRO_DLG.find(d=>d.id===k);if(D)startQuiz(proQs(D),{kind:'pro',ref:D.id,label:'Professionnel · '+D.t})}
