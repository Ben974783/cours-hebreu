/* Apprentissage adaptatif (V90) : historique par mot, mots à risque, programme quotidien, carnet d'erreurs, dictées, repérage d'erreurs,
   hébreu professionnel par domaine. Calculé sur l'appareil, sans IA ni réseau. Algorithmes et seuils : PEDAGOGIE_ADAPTATIVE.md.
   Chargé au démarrage : aucune référence aux autres fichiers au chargement, seulement à l'exécution.
   S.ped (ajouts V90, vides pour les anciens utilisateurs) :
     w   = {id du mot:[essais, réussites, temps moyen ms, dernier essai, rec. essais, rec. réussites, prod. essais, prod. réussites, à 7 j+ essais, à 7 j+ réussites]}  — premières réponses seulement
     f   = [premières réponses, réussies, nouveaux essais, réussis]
     pro = [0|1|2] réponses en hébreu professionnel
     ec  = [{he,fr,t,a,x,ts,st,d,q}] erreurs sur des phrases, textes à trous et conjugaisons, avec la question à reposer */
const AD_MAXW=4000,AD_MAXEC=30,AD_PLANS=[5,15,30,45],AD_JOUR=864e5,AD_REVOIR=[1,3,7],AD_QT=['fill','type','order','lire'];
const adNum=x=>Number.isFinite(x)&&x>=0?x:0;
const adStr=(x,n)=>typeof x==='string'?x.slice(0,n):'';
/* question gardée dans le carnet : mêmes exigences que pour une séance en pause */
function adQOk(q){return!!q&&typeof q==='object'&&AD_QT.includes(q.t)&&(q.item==null||typeof q.item==='string'&&ID_OK.test(q.item)||typeof q.item==='object'&&(q.item.id==null||ID_OK.test(q.item.id)))&&
  (q.t!=='fill'||!!q.f&&typeof q.f.s==='string'&&typeof q.f.a==='string'&&Array.isArray(q.opts))&&(q.t!=='lire'||Array.isArray(q.opts))&&(q.t!=='order'||Array.isArray(q.toks)&&!!q.item)&&JSON.stringify(q).length<3000}
/* appelée par pedNorm : rien d'anormal n'est « réparé », c'est écarté */
function adNorm(p,o){o.w={};o.f=[0,0,0,0];o.pro=[];o.ec=[];
  if(obj(p.w))Object.entries(p.w).filter(([k,v])=>ID_OK.test(k)&&!KEY_BAD.has(k)&&Array.isArray(v)).map(([k,v])=>[k,Array.from({length:10},(_,i)=>Math.floor(adNum(v[i])))]).sort((a,b)=>b[1][3]-a[1][3]).slice(0,AD_MAXW).forEach(([k,v])=>o.w[k]=v);
  if(Array.isArray(p.f))o.f=o.f.map((_,i)=>Math.floor(adNum(p.f[i])));
  if(Array.isArray(p.pro))o.pro=p.pro.filter(x=>x===0||x===1||x===2).slice(-30);
  if(Array.isArray(p.ec))o.ec=p.ec.filter(e=>obj(e)&&typeof e.he==='string'&&PED_TE[e.t]&&Number.isFinite(e.ts)&&adQOk(e.q)).map(e=>({he:adStr(e.he,300),fr:adStr(e.fr,300),t:e.t,a:adStr(e.a,120),x:adStr(e.x,300),ts:e.ts,st:Math.min(2,Math.floor(adNum(e.st))),d:adNum(e.d),q:e.q})).slice(-AD_MAXEC);
  return o}
function adMerge(a,b){for(const[k,v]of Object.entries(b.w)){const c=a.w[k];if(!c||v[0]>c[0]||v[0]===c[0]&&v[3]>c[3])a.w[k]=v}
  a.f=a.f.map((x,i)=>Math.max(x,b.f[i]));if(b.pro.length>a.pro.length)a.pro=b.pro;
  const m=new Map();a.ec.concat(b.ec).forEach(e=>{const k=e.t+'|'+e.he,c=m.get(k);if(!c||e.ts>c.ts)m.set(k,e)});a.ec=[...m.values()].sort((x,y)=>x.ts-y.ts).slice(-AD_MAXEC);return a}

/* ---------- observer chaque réponse ---------- */
const adRec=q=>q.t==='he2fr'||q.t==='listen'||q.t==='fr2he'||q.t==='lire'||q.t==='fill';
const adEstPro=q=>!!(q.pro||(q.item&&q.item.id&&/^pro-/.test(q.item.id))||(Q&&Q.ctx&&(Q.ctx.kind==='pro'||Q.ctx.obj==='pro')));
/* appelée par pedNote. La première réponse et les nouveaux essais sont comptés à part ; seul le premier essai nourrit l'historique du mot. */
function adNote(q,ok,fb,t){
  const P=ped(),first=!q.redone,i=first?0:2;P.f[i]++;if(ok)P.f[i+1]++;
  if(!first)return;
  if(adEstPro(q))P.pro=P.pro.concat(ok?(pedAidee(q)?2:1):0).slice(-30);
  const now=Date.now(),id=q.item&&q.item.id&&ITEMS[q.item.id]?q.item.id:null;
  if(id){const w=P.w[id]||Array(10).fill(0),ms=Q&&Q.t0?Math.min(90000,now-Q.t0):0;
    if(w[3]&&now-w[3]>=7*AD_JOUR){w[8]++;if(ok)w[9]++}
    w[0]++;if(ok)w[1]++;if(ms>800)w[2]=Math.round(w[2]?w[2]*.7+ms*.3:ms);w[3]=now;
    const j=adRec(q)?4:6;w[j]++;if(ok)w[j+1]++;
    if(w[0]>60)for(const k of[0,1,4,5,6,7,8,9])w[k]=Math.round(w[k]/2);
    P.w[id]=w;const ks=Object.keys(P.w);if(ks.length>AD_MAXW)delete P.w[ks.sort((a,b)=>P.w[a][3]-P.w[b][3])[0]]}
  adCarnetNote(q,ok,fb,t)}
/* erreurs sans « mot » à réviser (phrase à trous, conjugaison, dialogue…) : la question elle-même revient à J+1, J+3 puis J+7 */
function adCarnetNote(q,ok,fb,t){
  const P=ped(),k=q.ec;
  if(k!=null){const e=P.ec.find(e=>e.ts===k);if(!e)return;if(ok){if(e.st>=2){P.ec=P.ec.filter(x=>x!==e);return}e.st++}else e.st=0;e.d=dansJ(ok?AD_REVOIR[e.st]:1);return}
  if(ok||!PED_TE[t]||(q.item&&q.item.id)||!AD_QT.includes(q.t))return;
  const c=ser(q);delete c.neuf;delete c.redone;delete c.rev;delete c.aide;delete c.bloc;delete c.why;if(!adQOk(c))return;
  const he=adStr(correctText(q),300),d=document.createElement('div');d.innerHTML=pedPourquoi(q,Object.assign({te:t},fb));
  const e={he,fr:adStr(q.f?q.f.fr:q.item?q.item.fr:'',300),t,a:adStr(fb&&fb.you||(q.opts&&fb&&fb.chosen>=0&&q.opts[fb.chosen]?q.opts[fb.chosen].txt:''),120),x:adStr(d.textContent,300),ts:Date.now(),st:0,d:dansJ(AD_REVOIR[0]),q:c};
  P.ec=P.ec.filter(x=>x.he!==he||x.t!==t).concat(e).slice(-AD_MAXEC)}
const adEcQ=e=>{try{const q=de(e.q);if(!q||!adQOk(e.q))return null;q.ec=e.ts;if(q.opts&&!q.vf&&q.fix!=='grid')q.opts=shuffle(q.opts);if(q.toks)q.toks=shuffle(q.toks);return q}catch(x){return null}};
const adEcDus=()=>ped().ec.filter(e=>e.d<=Date.now());

/* ---------- mots à risque, rétention ---------- */
const AD_RISQUE={oubli:'oublié plusieurs fois',fragile:'fragile',lent:'réponse hésitante'};
function adRisk(id){const x=S.items[id];if(!x||!sure(id))return null;const P=ped(),w=P.w&&P.w[id];
  if((x.k||0)>=3&&x.b<4)return{n:'oubli',s:3+Math.min(9,x.k)/10};
  if((x.k||0)>=2&&x.b<3)return{n:'fragile',s:2.5};
  if(w&&w[0]>=3&&w[1]/w[0]<.6)return{n:'fragile',s:2+1-w[1]/w[0]};
  if(w&&w[2]>Math.max(12000,2*(P.ms||0))&&x.b<3)return{n:'lent',s:1};
  return null}
const adRisques=()=>knownIds().map(id=>[id,adRisk(id)]).filter(x=>x[1]).sort((a,b)=>b[1].s-a[1].s);
/* révision anticipée : mots à risque pas encore à échéance, pas revus depuis 12 h. Réussir en avance ne fait pas avancer la boîte (voir touch). */
const adAvance=()=>{const n=Date.now(),P=ped();return adRisques().map(x=>x[0]).filter(id=>S.items[id].d>n&&S.items[id].d-n<=3*AD_JOUR&&!(P.w[id]&&n-P.w[id][3]<AD_JOUR/2))};
/* intervalle raccourci de 30 % pour un mot souvent raté au premier essai (appelée par touch pour les boîtes 3 et 4) */
const adFragile=id=>{const w=S.ped&&S.ped.w&&S.ped.w[id];return!!w&&w[0]>=4&&w[1]/w[0]<.6};
/* rétention observée : part des mots réussis au premier essai quand ils n'avaient pas été vus depuis 7 jours ou plus. Aucune extrapolation. */
function adRetention(){let n=0,o=0;Object.values(ped().w||{}).forEach(w=>{n+=w[8];o+=w[9]});return{n,o,p:n>=10?Math.round(100*o/n):null}}
const adReconnus=()=>Object.entries(ped().w||{}).filter(([id,w])=>w[5]>=2&&!w[6]&&sure(id)&&S.items[id]&&ITEMS[id].kind!=='verb'&&ITEMS[id].he.split(' ').length<=6).map(x=>x[0]);

/* ---------- nouveaux exercices ---------- */
/* dictée : seulement des mots dont aucun autre mot du contenu ne se prononce pareil, pour ne pas compter comme faute une autre écriture du même son */
const AD_SON=c=>c.replace(/ט/g,'ת').replace(/[כק]/g,'ק').replace(/ח/g,'כ').replace(/[עא]/g,'א').replace(/ו/g,'ב').replace(/ה$/g,'א');
let _SO=null;function adSons(){if(!_SO||_SO.n!==ITN){const m=new Map();for(const x of Object.values(ITEMS)){const c=normT(x.he),k=AD_SON(c);let s=m.get(k);if(!s)m.set(k,s=new Set());s.add(c)}_SO={n:ITN,m}}return _SO.m}
const adDictOk=it=>it.kind==='word'&&!it.nv&&it.he.split(' ').length===1&&normT(it.he).length>=3&&!/[\/(–]/.test(it.he)&&(adSons().get(AD_SON(normT(it.he)))||{size:0}).size<=1;
const adDictee=id=>({t:'type',item:ITEMS[id],target:ITEMS[id].he,prompt:ITEMS[id].fr,label:'Dictée : écoute, puis écris en hébreu',dict:1});
/* repérer l'erreur : un texte à trous du cours dans lequel on place une de ses mauvaises réponses (déjà notée comme fausse par l'exercice d'origine) */
function adErreurQ(q){if(!q||!q.f)return null;const f=q.f,a=f.a;if(/\s/.test(a))return null;const faux=shuffle((f.o||[]).filter(x=>x&&!/\s/.test(x)&&normT(x)!==normT(a)))[0];if(!faux||!f.s.includes('___'))return null;
  const bon=f.s.replace('___',a),mal=f.s.replace('___',faux),mots=mal.split(/\s+/).map(w=>w.replace(/[.,!?;:"“”()]/g,'')).filter(w=>/[א-ת]/.test(w));
  if(mots.length<3||mots.length>8||new Set(mots.map(normT)).size!==mots.length||!mots.includes(faux))return null;
  return{t:'lire',err:[faux,a],lab:`Tu veux dire : « ${f.fr} » Un mot est faux : lequel ?`,big:mal,pass:'',optHe:1,item:{id:null,he:bon,fr:f.fr,tr:''},opts:mots.map(w=>({txt:w,ok:w===faux}))}}
const adErreurs=n=>seFills().map(adErreurQ).filter(Boolean).slice(0,n);

/* ---------- programme du jour ---------- */
const AD_SK={gra:['Grammaire','phrases à compléter, ordre des mots, erreur à repérer'],cjg:['Conjugaison','formes du verbe en contexte'],lec:['Compréhension écrite','lire et comprendre'],eco:['Compréhension orale','écoute et dictée'],ecr:['Expression écrite','écrire en hébreu']};
const AD_PREF={voc:'voc',gram:'gra',conj:'cjg',oral:'eco',lec:'lec',ecr:'ecr'};
const AD_BESOIN={fra:[5,'compétence fragile'],rev:[4,'acquise mais pas travaillée depuis 3 semaines'],non:[3,'pas encore évaluée'],dec:[2,'trop peu de réponses pour la juger'],enc:[1,'en cours d’acquisition'],acq:[0,'entretien d’une compétence acquise']};
function adBesoins(){const pref=AD_PREF[seObj()],P=ped();return Object.keys(AD_SK).filter(k=>k!=='eco'||voiceState==='ok').map(k=>{const e=pedState(k),[s,why]=AD_BESOIN[e];return{k,why:why+(pref===k?' · c’est ton objectif':''),s:s+(pref===k?3:0)+(Date.now()-(P.ot[k]||0)>3*AD_JOUR?.5:0)}}).sort((a,b)=>b.s-a.s)}
function adListe(k){
  const K=knownIds().filter(sure);
  if(k==='gra'){const f=seFills(),o=seOrd(seMots(x=>x.kind==='phrase',40)),e=adErreurs(8),r=[];while(f.length||o.length||e.length)r.push(...f.splice(0,2),...o.splice(0,1),...e.splice(0,1));return r}
  if(k==='cjg')return PACK_OK.has('conj')&&K.length>=10?cjQs(30,S.set.cjT&&S.set.cjT.length?S.set.cjT:null):[];
  if(k==='lec')return K.length>=6?seListe('lec',30):[];
  if(k==='eco'){if(voiceState!=='ok')return[];const m=seMots(()=>true,40);let n=0;return m.map(id=>n++%3===2&&adDictOk(ITEMS[id])&&(S.items[id]||{}).b>=2?adDictee(id):seForce(id,['listen']))}
  if(k==='ecr'){const r=adReconnus(),w=seMots(x=>x.kind!=='verb'&&x.he.split(' ').length<=6,30);return[...new Set(r.concat(w))].filter(i=>S.items[i]).map(i=>mkType(ITEMS[i]))}
  return[]}
/* blocs d'une séance de min minutes : ce qui est dû d'abord, puis les risques et erreurs, les mots nouveaux, puis les compétences les plus faibles */
function adPlan(min){
  const budget=min*60,blocs=[],pris=new Set();let total=0;
  const ajoute=(k,titre,why,liste,sec)=>{let b=blocs.find(x=>x.k===k),s=0;const qs=[];
    for(const q of liste){if(!q)continue;/* écrire un mot déjà revu en reconnaissance est un autre exercice : il n'est pas écarté */
      const sig=k!=='ecr'&&q.item&&q.item.id?q.item.id:pedSig(q);if(pris.has(sig))continue;const d=pedQs(q);if(s+d>sec&&(qs.length||b||total+d>budget))break;if(total+d>budget+15)break;pris.add(sig);q.bloc=titre;q.why=why;qs.push(q);s+=d;total+=d}
    if(!qs.length)return;if(b){b.qs.push(...qs);b.sec+=s}else blocs.push({k,titre,why,qs,sec:s})};
  const vus=knownIds().filter(sure),dus=dueOrder();
  /* questions fabriquées au fur et à mesure : un gros retard ne ralentit pas l'affichage */
  const rev=function*(){for(const id of dus)yield pedQ(id)};
  if(dus.length)ajoute('rev','Révisions prioritaires',plural(dus.length,'mot arrive','mots arrivent')+' à échéance, les plus en retard d’abord',rev(),budget*(min===5?.6:.4));
  const av=adAvance();if(av.length)ajoute('ris','Mots à risque','ratés plusieurs fois ou hésitants : revus avant qu’ils soient oubliés',av.map(id=>pedQ(id)),budget*.12);
  const ec=adEcDus();if(ec.length)ajoute('err','Erreurs à consolider','questions ratées, reprogrammées pour aujourd’hui',ec.map(adEcQ),budget*.12);
  const L=pedLessonNow()||(vus.length<4?nextLesson()||LESSONS[0]:null),neufs=L?(L.itemIds||[]).filter(id=>!S.items[id]&&sure(id)&&ITEMS[id].kind!=='phrase'):[];
  if(neufs.length&&dus.length<=30)ajoute('new','Nouveau vocabulaire',dus.length?'peu de retard : on peut ajouter des mots de ta leçon en cours':'rien à réviser : on avance dans ta leçon en cours',neufs.map(id=>Object.assign(mkQ(ITEMS[id]),{neuf:1})).map(q=>{if(q.t==='listen'&&voiceState!=='ok')q.t='he2fr';return q}),budget*(vus.length?.15:1));
  /* tant qu'aucun mot n'est vu, pas d'exercice de compétence : on commence par découvrir */
  const B=vus.length<4?[]:adBesoins().slice(0,min<=5?1:min<=15?3:5),listes=new Map();
  if(B.length){const part=(budget-total)/B.length;B.forEach(b=>{const l=adListe(b.k);listes.set(b.k,l);ajoute(b.k,AD_SK[b.k][0],b.why,l,part)})}
  /* du temps reste (compétence sans contenu disponible) : il est réparti entre les autres */
  for(const b of B){if(total>=budget-30)break;ajoute(b.k,AD_SK[b.k][0],b.why,listes.get(b.k)||[],budget-total)}
  if(total<budget-60&&dus.length)ajoute('rev','Révisions prioritaires','',rev(),budget-total);
  return{min,blocs,qs:blocs.flatMap(b=>b.qs),sec:total}}
let AD_P=null,AD_M=0;
const adMin=()=>AD_PLANS.includes(S.set.plan)?S.set.plan:15;
const adNeed=()=>{const l=['ateliers'];if(knownIds().length>=10)l.push('conj');return l};
async function adPrepare(min){try{await packLoad(adNeed())}catch(e){/* hors connexion : le programme se fait avec ce qui est disponible */}AD_P=adPlan(min);AD_M=Date.now();return AD_P}
async function adStart(){const min=adMin();const X=AD_P&&AD_P.min===min&&Date.now()-AD_M<6e5?AD_P:await adPrepare(min);
  if(X.qs.length<4){toast('Commence par une leçon : le programme se construit avec les mots vus.');go('#/cours');return}
  AD_P=null;return startQuiz(X.qs,{kind:'plan',ref:String(min),label:'Programme du jour · '+min+' minutes',min})}
const adJours=()=>{let n=0;for(let i=0;i<14;i++)if(S.days[dayKey(new Date(Date.now()-i*AD_JOUR))])n++;return n};
function adBlocsHtml(X){if(!X.blocs.length)return'<p class="muted">Aucun mot vu pour l’instant : ouvre une leçon, le programme se construira à partir d’elle.</p>';
  const oral=pfCfg()?['#/libre','Parle cinq minutes avec le prof.']:['#/prononcer','Sans clé Gemini : enregistre-toi et compare avec le modèle.'];
  return`<ol class="ad-pl">${X.blocs.map(b=>`<li><b>${esc(b.titre)}</b> <span class="muted small">· ${plural(b.qs.length,'question','questions')}, environ ${Math.max(1,Math.round(b.sec/60))} min</span><br><span class="muted small">${esc(b.why)}</span></li>`).join('')}</ol>
  ${X.sec<X.min*60-90?`<p class="muted small">Le contenu disponible remplit environ ${Math.max(1,Math.round(X.sec/60))} min sur ${X.min}.</p>`:''}
  ${X.min>=15?`<p class="small">Expression orale, hors exercice : <a href="${oral[0]}">${oral[1]}</a></p>`:''}`}
function adProgramme(){const m=adMin(),r=S.resume&&S.resume.ctx&&S.resume.ctx.kind==='plan';
  setTimeout(()=>adMaj(),0);
  return`<section class="card stack" aria-labelledby="ad-t"><h2 id="ad-t">Programme du jour</h2>
  ${r?`<p>Un programme est en cours : ${esc(resumeInfo().text)}.</p><button type="button" class="btn" data-act="resume">Reprendre mon programme</button>`:''}
  <div class="pf-seg" role="group" aria-label="Temps disponible" style="display:flex;gap:6px">${AD_PLANS.map(x=>`<button type="button" data-plan="${x}" aria-pressed="${x===m}" style="flex:1">${x} min</button>`).join('')}</div>
  <div id="ad-b" aria-live="polite"><p class="muted small">Préparation…</p></div>
  <button type="button" class="btn${r?' ghost':''}" data-act="plan">Commencer le programme</button></section>`}
async function adMaj(){const X=await adPrepare(adMin()),e=document.getElementById('ad-b');if(e&&X.min===adMin())e.innerHTML=adBlocsHtml(X)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-plan]');if(!b)return;S.set.plan=+b.dataset.plan;save();document.querySelectorAll('[data-plan]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));adMaj()});

/* ---------- compétences : hébreu professionnel, régularité, rétention ---------- */
function adProEtat(){const a=ped().pro||[],n=a.length;if(n<5)return'non';if(n<10)return'dec';const p=a.filter(Boolean).length/n;return p<.6?'fra':n>=15&&p>=.85&&a.filter(x=>x===1).length/n>=.6?'acq':'enc'}
function adProLi(){const a=ped().pro||[],n=a.length,j=a.filter(Boolean).length;
  return`<li><div class="co-h"><b>Hébreu professionnel</b>${etatPill(adProEtat())}</div><p class="muted small">${n?`${j} ${j>1?'réponses justes':'réponse juste'} sur les ${n} dernières.${n<10?' Trop peu pour conclure.':''}`:'Aucune réponse observée pour l’instant.'}</p><a class="btn ghost small" href="#/pro">M’entraîner</a></li>`}
function adSuivi(){const r=adRetention(),P=ped(),f=P.f,R=adRisques(),rc=adReconnus().length;
  return`<section class="card stack" aria-labelledby="ad-s"><h2 id="ad-s">Mon suivi</h2><ul class="co-u">
  <li><b>Régularité</b><p class="muted small">${plural(adJours(),'jour actif','jours actifs')} sur les 14 derniers.</p></li>
  <li><b>Rétention après une semaine ou plus</b><p class="muted small">${r.p==null?`Pas encore assez de données (${r.n} réponses, il en faut 10).`:`${r.p} % de réussite au premier essai, mesuré sur ${r.n} réponses.`}</p></li>
  <li><b>Premier essai et reprises</b><p class="muted small">${f[0]?`Du premier coup : ${f[1]} sur ${f[0]}. Au nouvel essai : ${f[3]} sur ${f[2]}.`:'Compté à partir de cette version.'}</p></li>
  <li><b>Mots à risque</b><p class="muted small">${R.length?plural(R.length,'mot','mots')+' : '+R.slice(0,3).map(([id,x])=>`<span class="he" lang="he" dir="rtl">${esc(H(ITEMS[id].he))}</span> (${AD_RISQUE[x.n]})`).join(', ')+'.':'Aucun pour le moment.'}</p></li>
  ${rc?`<li><b>Reconnus mais jamais écrits</b><p class="muted small">${plural(rc,'mot','mots')}. Le programme du jour les propose à l’écrit.</p></li>`:''}
  </ul><a class="btn ghost" href="#/carnet">Ouvrir mon carnet d’erreurs</a></section>`}

/* ---------- carnet d'erreurs ---------- */
const adQuand=t=>t<=Date.now()?'maintenant':dayLabel(t);
function adExempleHtml(it){return pedExemple({item:it})}
function rCarnet(){const P=ped(),E=P.err.filter(e=>ITEMS[e.id]).slice().reverse().slice(0,40),C=P.ec.slice().reverse(),T=Object.entries(P.te).filter(([k,v])=>PED_TE[k]&&v[0]).sort((a,b)=>b[1][0]-a[1][0]),ia=!!pfCfg();
  const he=s=>`<span class="he" lang="he" dir="rtl">${esc(H(s))}</span>`;
  const mot=e=>{const it=ITEMS[e.id],x=S.items[e.id],d=document.createElement('div');d.innerHTML=pedPourquoi({item:it,t:'type',target:it.he},{te:e.t,you:e.a||''});const w=d.textContent;
    return`<li class="ad-e"><p>${he(it.he)}${S.set.tr&&it.tr?` <span class="tr">${esc(it.tr)}</span>`:''}<br><span>${esc(it.fr)}</span> <span class="pill">${esc(PED_TE[e.t][0])}</span></p>
    ${e.a?`<p class="muted small">Ta réponse : ${/[א-ת]/.test(e.a)?he(e.a):esc(e.a)}</p>`:''}${w?`<p class="small">${esc(w)}</p>`:''}
    <details class="ped-r"><summary>Règle et exemple</summary>${pedRule(e.t)}${adExempleHtml(it)}</details>
    <p class="muted small">Prochaine révision : ${x?adQuand(x.d):'à ta prochaine séance'}.</p>
    <button type="button" class="btn ghost small" data-act="admot" data-id="${it.id}">Consolider ce mot</button>${ia?` <button type="button" class="btn ghost small" data-act="adexpl" data-id="${it.id}" data-t="${e.t}">Demander au prof</button>`:''}<div class="ad-x" aria-live="polite"></div></li>`};
  const autre=e=>`<li class="ad-e"><p>${he(e.he)}<br><span>${esc(e.fr)}</span> <span class="pill">${esc(PED_TE[e.t][0])}</span></p>${e.a?`<p class="muted small">Ta réponse : ${/[א-ת]/.test(e.a)?he(e.a):esc(e.a)}</p>`:''}${e.x?`<p class="small">${esc(e.x)}</p>`:''}<details class="ped-r"><summary>Règle</summary>${pedRule(e.t)}</details><p class="muted small">Prochaine révision : ${adQuand(e.d)}.</p></li>`;
  return`<div class="stack co"><div class="top"><a class="back" href="#/competences">‹ Compétences</a><h1>Carnet d’erreurs</h1></div>
  ${T.length?`<section class="card stack" aria-labelledby="ad-c"><h2 id="ad-c">Par catégorie</h2><p>${T.map(([k,v])=>`<span class="pill">${esc(PED_TE[k][0])} : ${v[0]}</span>`).join(' ')}</p><p class="muted small">La prononciation n’est pas classée : elle ne peut pas être évaluée de façon fiable sur l’appareil. Les voyelles absentes ne sont jamais comptées comme une faute.</p></section>`:''}
  ${C.length?`<section class="card stack" aria-labelledby="ad-p"><h2 id="ad-p">Phrases et conjugaisons</h2><button type="button" class="btn small" data-act="adec">Refaire ces questions</button><ul class="co-u">${C.map(autre).join('')}</ul></section>`:''}
  ${E.length?`<section class="card stack" aria-labelledby="ad-m"><h2 id="ad-m">Mots</h2><ul class="co-u">${E.map(mot).join('')}</ul></section>`:''}
  ${!E.length&&!C.length?'<section class="card"><p class="muted">Aucune erreur à reprendre. Tes prochaines erreurs seront rangées ici.</p></section>':''}</div>`}
function adMot(id){const it=ITEMS[id];if(!it)return;const q=[],v=['he2fr'];if(it.kind!=='verb')v.push('fr2he');
  v.forEach(t=>{const x=seForce(id,[t]);if(x)q.push(x)});if(it.kind!=='verb'&&it.he.split(' ').length<=6)q.push(mkType(it));else{const o=seForce(id,[it.kind==='phrase'?'order':'listen']);if(o&&(o.t!=='listen'||voiceState==='ok'))q.push(o)}
  if(q.length)startQuiz(q,{kind:'redo',ref:'',label:'Carnet : consolider un mot'})}
function adRefaireEc(){const q=ped().ec.map(adEcQ).filter(Boolean);if(!q.length){toast('Rien à refaire.');return}startQuiz(q,{kind:'redo',ref:'',label:'Carnet : phrases et conjugaisons'})}
/* explication du prof IA : facultative, jamais présentée comme vérifiée ; la réponse du cours reste la référence */
async function adExpliquer(b){const it=ITEMS[b.dataset.id],z=b.closest('li').querySelector('.ad-x');if(!it||!z)return;const e=ped().err.find(e=>e.id===it.id&&e.t===b.dataset.t);
  b.disabled=true;z.innerHTML='<p class="muted small">Le prof réfléchit…</p>';
  try{await packLoad(['voix']);
    const r=await pfJson('Tu es professeur d’hébreu moderne pour un francophone. La réponse de référence du cours est exacte : ne la contredis pas. Si tu n’es pas sûr d’une règle, dis-le. Réponds en JSON : {"explication": "en français, 3 phrases au plus", "exemple_he": "une phrase courte en hébreu", "exemple_fr": "sa traduction"}',
      JSON.stringify({mot_de_reference:it.he,sens:it.fr,type_d_erreur:PED_TE[b.dataset.t]?PED_TE[b.dataset.t][0]:'',reponse_de_l_eleve:e&&e.a||''}));
    const x=pfTxt(r&&r.explication).slice(0,600),ex=pfTxt(r&&r.exemple_he).slice(0,200),fr=pfTxt(r&&r.exemple_fr).slice(0,200);if(!x)throw new Error('Réponse vide.');
    const ok=ex&&pfVerif({juste_he:ex});
    z.innerHTML=`<p class="small">${esc(x)}</p>${ex?`<p><span class="he" lang="he" dir="rtl">${esc(ex)}</span><br><span class="small">${esc(fr)}</span></p>`:''}<p class="muted small">Rédigé par l’IA, non validé. ${ex?(ok?'Les mots de l’exemple existent dans ton cours, la phrase elle-même n’a pas été vérifiée.':'L’exemple contient des formes absentes de ton cours : à prendre avec prudence.'):''}</p>`}
  catch(err){z.innerHTML=`<p class="small">${esc(err&&err.message||'Le prof est indisponible.')} La règle et l’exemple du cours restent disponibles ci-dessus.</p>`}
  b.disabled=false}

/* ---------- hébreu professionnel par domaine ----------
   Aucun nouveau texte hébreu : les mots viennent des fiches et leçons du cours, choisis d'après leur traduction française ; les situations sont celles qui existent. */
const AD_DOM={
 management:['Management',/\b(equipe|responsable|directeur|manager|employe|tache|objectif|salaire|entretien)\b/,['reunion','roadmap'],'w-reunion'],
 digital:['Direction digitale',/\b(site|plateforme|application|client|numerique|en ligne|utilisateur|commande|marque|contenu)\b/,['projet','ecommerce'],'w-projet'],
 info:['Informatique',/\b(ordinateur|logiciel|systeme|serveur|fichier|ecran|donnees|reseau|programme|bug|panne)\b/,['technique','erp','migration'],'w-erp'],
 ia:['Intelligence artificielle',/\b(artificiel|artificielle|donnees|modele|apprentissage|algorithme)\b/,[],''],
 cyber:['Cybersécurité',/\b(securite|mot de passe|virus|pirate|proteger|protection|acces|identifiant|attaque|sauvegarde)\b/,['incident'],'w-incident'],
 projet:['Gestion de projets',/\b(projet|delai|planning|etape|livraison|budget|priorite|echeance|avancement)\b/,['projet','roadmap'],'w-delai'],
 strategie:['Stratégie',/\b(strategie|part de marche|croissance|vente|concurrent|resultat|chiffre|investissement|plan|indicateur)\b/,['indicateur','roadmap'],'w-indicateur'],
 reunion:['Réunions',/\b(reunion|ordre du jour|decision|question|proposition|avis|discussion|resume|agenda)\b/,['reunion'],'w-reunion'],
 presentation:['Présentations',/\b(presenter|presentation|expliquer|graphique|diapositive|public cible|montrer)\b/,['projet','indicateur'],'w-roadmap'],
 nego:['Négociation',/\b(prix|remise|contrat|offre|accord|condition|negocier|fournisseur|devis|facture)\b/,['fournisseur','facture'],'w-fournisseur'],
 com:['Communication professionnelle',/\b(message|mail|courriel|appeler|repondre|envoyer|informer|reponse)\b/,['commande','incident'],'w-commande']};
const adDomMots=k=>{const re=AD_DOM[k][1],vu=new Set();return Object.values(ITEMS).filter(x=>x.kind!=='verb'&&!x.nv&&x.he.split(' ').length<=4&&re.test(normTxt(x.fr))).sort((a,b)=>/^pro-/.test(b.id)-/^pro-/.test(a.id)).filter(x=>{const c=normT(x.he);if(vu.has(c))return false;vu.add(c);return true})};
function rMetiers(){return`<section class="card stack" aria-labelledby="ad-d"><h2 id="ad-d">Par domaine</h2><div class="list">${Object.entries(AD_DOM).map(([k,d])=>{const n=adDomMots(k).length;return`<details class="ped-r ad-dom"><summary><span class="grow"><b>${d[0]}</b><br><span class="muted small">${plural(n,'mot du cours','mots du cours')}</span></span><span class="chev" aria-hidden="true">›</span></summary>
  ${n>=4?`<button type="button" class="btn small" data-act="addom" data-p="${k}">Travailler le vocabulaire</button>`:'<p class="muted small">Trop peu de mots validés pour un exercice.</p>'}
  ${d[2].length?`<p class="small">Dialogues : ${d[2].map(i=>PRO_DLG.find(x=>x.id===i)).filter(Boolean).map(x=>`<a href="#/pro/${x.id}">${esc(x.t)}</a>`).join(' · ')}</p>`:'<p class="muted small">Pas encore de dialogue dédié : utilise la discussion libre avec le prof.</p>'}
  <p class="small"><a href="${d[3]?pfHref('libre',d[3]):'#/libre'}">Mise en situation avec le prof</a></p></details>`}).join('')}</div>
  <p class="muted small">Les mots sont triés automatiquement d’après leur traduction : un domaine peut contenir un mot d’usage général.</p></section>`}
function adDomaine(k){if(!AD_DOM[k])return;const m=adDomMots(k).map(x=>x.id),dus=m.filter(i=>S.items[i]&&S.items[i].d<=Date.now()),neu=m.filter(i=>!S.items[i]),vus=m.filter(i=>S.items[i]&&!dus.includes(i));
  const ids=[...dus.slice(0,7),...shuffle(neu).slice(0,6),...shuffle(vus).slice(0,12)].slice(0,14);
  const qs=ids.map(i=>{const q=mkQ(ITEMS[i]);if(q.t==='listen'&&voiceState!=='ok')q.t='he2fr';if(!S.items[i])q.neuf=1;q.pro=1;return q});
  if(qs.length<4){toast('Pas assez de mots pour ce domaine.');return}startQuiz(qs,{kind:'pro',ref:k,label:'Professionnel · '+AD_DOM[k][0]})}
