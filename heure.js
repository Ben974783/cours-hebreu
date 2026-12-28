/* Atelier « Apprendre à dire l'heure » : horloge, huit étapes, séances, test final. Données : heure_data.js.
   Progression dans S.prog['atelier-heure'] : sauvegardée et synchronisée comme le reste ; elle ne compte ni dans les niveaux ni dans les trophées.
   Tout est généré par le code, hors connexion, sans IA. */
/* la feuille de style n'est demandée qu'avec l'atelier : l'accueil n'est pas alourdi */
document.head.appendChild(Object.assign(document.createElement('link'),{rel:'stylesheet',href:'heure.css?v='+APP_V.n}));
const HR_K='atelier-heure',HR_SEUIL=70;
function hrP(){const p=S.prog[HR_K]||(S.prog[HR_K]={seen:[]});if(!Array.isArray(p.seen))p.seen=[];p.c=obj(p.c)||{};p.err=obj(p.err)||{};return p}
const hrPeek=()=>obj(S.prog[HR_K])||{};
let HR={t:510,vue:''},HRQ=null;
const hrAlea=a=>a[Math.floor(Math.random()*a.length)];
const hrHe=s=>`<span class="he" lang="he" dir="rtl">${esc(s)}</span>`;
const hrVoix=()=>{if(!heVoice)pickVoice();return !!heVoice};
/* ---------- horloge ---------- */
function hrSvg(t,actif){const m=t%60,h=Math.floor(t/60)%12;
  const nums=Array.from({length:12},(_,i)=>{const a=(i+1)*Math.PI/6;return`<text x="${(100+72*Math.sin(a)).toFixed(1)}" y="${(100-72*Math.cos(a)).toFixed(1)}">${i+1}</text>`}).join('');
  const traits=Array.from({length:60},(_,i)=>`<line x1="100" y1="6" x2="100" y2="${i%5?10:14}" transform="rotate(${i*6} 100 100)"/>`).join('');
  return`<svg class="hr-svg${actif?' actif':''}" viewBox="0 0 200 200" role="img" aria-label="${actif?'Horloge à régler. Aiguilles : ':'Horloge. Aiguilles : '}petite sur ${h||12}${m>=30?' passé':''}, grande sur ${m} minutes" data-t="${t}"><circle class="fond" cx="100" cy="100" r="96"/><g class="traits">${traits}</g><g class="nums">${nums}</g>
  <line class="aig h" x1="100" y1="110" x2="100" y2="52" transform="rotate(${h*30+m/2} 100 100)"/><line class="aig m" x1="100" y1="114" x2="100" y2="24" transform="rotate(${m*6} 100 100)"/><circle class="axe" cx="100" cy="100" r="5"/></svg>`}
const HR_MOMENTS=[['am','Matin'],['pm','Après-midi'],['soir','Soir'],['nuit','Nuit']];
const hrMomentDe=t=>{const p=hrPartie(t);return p==='boker'?'am':p==='midi'||p==='apres'?'pm':p==='erev'?'soir':'nuit'};
function hrReglages(t,moment){const b=(d,l,n)=>`<button type="button" class="btn ghost" data-hr="aj" data-d="${d}" aria-label="${n}">${l}</button>`;
  return`<div class="hr-aj">${b(-60,'− 1 h','Reculer d’une heure')}${b(60,'+ 1 h','Avancer d’une heure')}${b(-5,'− 5 min','Reculer de cinq minutes')}${b(5,'+ 5 min','Avancer de cinq minutes')}${b(-1,'− 1 min','Reculer d’une minute')}${b(1,'+ 1 min','Avancer d’une minute')}</div>
  <label class="hr-champ">Saisir l’heure (24 h) <input type="time" data-hr="saisie" value="${hrNum(t)}"></label>
  ${moment?`<div class="hr-mom" role="group" aria-label="Moment de la journée">${HR_MOMENTS.map(([k,l])=>`<button type="button" class="btn ghost" data-hr="moment" data-m="${k}" aria-pressed="${hrMomentDe(t)===k}">${l}</button>`).join('')}</div>`:''}`}
/* choisir un moment : la même heure de cadran, sur la moitié de journée qui convient */
function hrMoment(t,m){const c=[t%720,t%720+720];return c.find(x=>hrMomentDe(x)===m)??(m==='am'?c[0]:m==='nuit'?(c[0]%720<300?c[0]:c[1]):c[1])}
function hrPose(t){const v=((Math.round(t)%1440)+1440)%1440,box=document.querySelector('.hr-h');if(!box)return;
  if(HRQ&&box.dataset.q)HRQ.t=v;else HR.t=v;
  const svg=box.querySelector('.hr-svg');svg.outerHTML=hrSvg(v,true);
  const n=box.querySelector('.hr-num');if(n)n.textContent=hrNum(v);const s=box.querySelector('[data-hr=saisie]');if(s&&document.activeElement!==s)s.value=hrNum(v);
  box.querySelectorAll('[data-hr=moment]').forEach(b=>b.setAttribute('aria-pressed',hrMomentDe(v)===b.dataset.m));
  const l=box.querySelector('.hr-lit');if(l)l.innerHTML=hrLecture(v)}
function hrLecture(t){const p=hrPhrase(t,1),autres=hrFormes(t).slice(1).map(f=>hrPhrase(t,1,hrFormes(t).findIndex(x=>x.he===f.he)));
  return`<p class="hr-ph">${hrHe(p.plein)}</p><p class="muted">${esc(p.ptr)}</p><p>Il est ${esc(hrFr(t))}.</p>${spk(p.plein)}${autres.length?`<details><summary>Autres façons de le dire</summary><ul class="plain">${autres.map(a=>`<li>${hrHe(a.he)} <span class="muted small">${esc(a.tr)}</span></li>`).join('')}</ul></details>`:''}`}
/* ---------- progression ---------- */
function hrPct(c){const e=hrPeek().c,x=e&&e[c];return x&&x[1]?Math.round(100*x[0]/x[1]):0}
const hrStatut=c=>{const x=(hrPeek().c||{})[c];return!x?['non','Non commencée']:x[1]>=8&&hrPct(c)>=HR_SEUIL?['ok','Maîtrisée ✓']:['cours','En cours · '+hrPct(c)+' %']};
const hrErreurs=()=>Object.entries(hrPeek().err||{}).filter(([,v])=>v&&v.n>0).map(([k])=>k);
/* ---------- questions ---------- */
const HR_MODES={lire:'Lire l’horloge',ecoute:'Écouter et régler',regler:'Lire et régler',frhe:'Français → hébreu',hefr:'Hébreu → français',trou:'Compléter la phrase',horaire:'Horaires et rendez-vous',noa:'Les questions de Noa'};
const hrCle=(t,partie)=>partie?t%1440:t%720;
function hrLeurres(t,partie,set){const cand=shuffle([t+60,t-60,t+5,t-5,t+15,t-15,t+30,t-30,t+(60-2*(t%60)),...shuffle(set).slice(0,8),...(partie?[t+720]:[])].map(x=>((x%1440)+1440)%1440));
  const vus=new Set([hrCle(t,partie)]),o=[];for(const x of cand){const k=hrCle(x,partie);if(!vus.has(k)){vus.add(k);o.push(x)}if(o.length===3)break}return o}
/* phrase à trou : on retire les minutes (ou l'heure visée après « לְ ») de la forme la plus courante */
function hrTrou(t){const f=hrFormes(t)[0].he,m=t%60,H=HR_H[hrH12(Math.floor(t/60))][0],N=HR_H[hrH12(Math.floor(t/60)+1)];
  if(!m)return{debut:'',trou:f};const l=hrLe(N)[0];if(f.endsWith(' '+l))return{debut:f.slice(0,-l.length-1),trou:l};return{debut:H,trou:f.slice(H.length+1)}}
function hrQ(mode,etape,t){const E=HR_ETAPES[etape],set=E.set(),partie=E.partie&&!['trou','hefr','lire'].includes(mode)?1:0;
  if(t==null)t=hrAlea(set);if(mode==='horaire'||mode==='noa')t=t-t%5;
  let o=[];if(mode!=='ecoute'&&mode!=='regler'){
    if(mode==='trou'){const bon=hrTrou(t),vus=new Set([bon.trou]);o=[t];for(const x of shuffle(set.concat(hrRange(t%60,1440,60),hrRange(t-t%60,t-t%60+60,5)))){const b=hrTrou(x);if(b.debut===bon.debut&&!vus.has(b.trou)){vus.add(b.trou);o.push(x)}if(o.length===4)break}}
    else o=[t,...hrLeurres(t,partie||mode==='horaire'||mode==='noa',set)];
    o=shuffle(o)}
  return[mode,etape,t,partie,o,Math.floor(Math.random()*HR_SIT.length)]}
function hrSerie(n,etape,modes){const out=[],vus=new Set();let essais=0;
  while(out.length<n&&essais++<n*30){const e=etape<0?out.length%HR_ETAPES.length:etape;
    let m=modes[(out.length+Math.floor(out.length/modes.length))%modes.length];if(m==='horaire'&&e!==7&&Math.random()<.5)m='lire';
    const q=hrQ(m,e),k=q[0]+q[2];if(vus.has(k)&&essais<n*20)continue;vus.add(k);out.push(q)}
  return out}
const hrModes=()=>['lire','frhe','regler','hefr','trou','noa','horaire'].concat(hrVoix()?['ecoute']:[]);
function hrLance(kind,n,etape){let q;
  if(kind==='revision'){q=shuffle(hrErreurs()).slice(0,10).map(k=>{const[e,m,t]=k.split('|');return hrQ(m==='ecoute'&&!hrVoix()?'regler':m,+e,+t)});if(!q.length){toast('Aucune erreur à revoir.');return}}
  else q=hrSerie(n,etape,kind==='test'?['lire','frhe','regler','hefr','trou','noa','horaire']:hrModes());
  const p=hrP();p.s={k:kind,e:etape,q,i:0,ok:0,t:Date.now()};HRQ=null;save();go('#/atelier/heure/seance')}
/* ---------- affichage d'une question ---------- */
function hrEnonce(q){const[mode,etape,t,partie,,s]=q,p=hrPhrase(t,partie),sit=HR_SIT[s];
  if(mode==='lire')return`<p>Quelle heure est-il ?</p>${hrSvg(t)}`;
  if(mode==='frhe')return`<p>Comment dit-on en hébreu : <b>il est ${esc(hrFr(partie?t:hrH12(Math.floor(t/60))*60+t%60))}</b>\u00a0?</p>`;
  if(mode==='hefr')return`<p>Que veut dire cette phrase ?</p><p class="hr-ph">${hrHe(p.plein)}</p>${spk(p.plein)}`;
  if(mode==='trou'){const b=hrTrou(t);return`<p>Complète la phrase. L’horloge indique :</p>${hrSvg(t)}<p class="hr-ph"><span class="he" lang="he" dir="rtl">הַשָּׁעָה ${esc(b.debut)} ____</span></p>`}
  if(mode==='regler')return`<p>Règle l’horloge d’après cette phrase.</p><p class="hr-ph">${hrHe(p.plein)}</p>${spk(p.plein)}`;
  if(mode==='ecoute')return hrVoix()?`<p>Écoute, puis règle l’horloge.</p>${spk(p.plein)}<details><summary>Je ne peux pas écouter : afficher la phrase</summary><p class="hr-ph">${hrHe(p.plein)}</p></details>`:`<p>Pas de voix hébraïque sur cet appareil : lis la phrase et règle l’horloge. Cela compte pareil.</p><p class="hr-ph">${hrHe(p.plein)}</p>`;
  const ph=hrPhrase(t,1).he,txt=sit[0]+' בְּשָׁעָה '+ph+'.';
  if(mode==='horaire')return`<p>À quelle heure ?</p><p class="hr-ph">${hrHe(txt)}</p>${spk(txt)}`;
  const quest='בְּאֵיזוֹ שָׁעָה '+sit[0]+'?';
  return`${typeof noaCarte==='function'&&noaOn()?'<div class="hr-noa" aria-hidden="true">'+NOA_RENDUS['2d'].html('compact',noaTenue(''),'accueil')+'</div>':''}<p><b>Noa demande :</b></p><p class="hr-ph">${hrHe(quest)}</p>${spk(quest)}<p class="muted small">${esc(sit[2])} : ${hrNum(t)}. Réponds en hébreu.</p>`}
function hrOption(q,x){const[mode,,,partie]=q;
  if(mode==='lire')return hrHe(hrPhrase(x,0).plein);
  if(mode==='frhe')return hrHe(hrPhrase(x,partie).plein);
  if(mode==='hefr')return esc('Il est '+hrFr(partie?x:hrH12(Math.floor(x/60))*60+x%60));
  if(mode==='trou')return hrHe(hrTrou(x).trou);
  if(mode==='horaire')return hrNum(x);
  return hrHe('בְּשָׁעָה '+hrPhrase(x,1).he)}
const hrRegle=q=>q[0]==='regler'||q[0]==='ecoute';
function hrSeanceHtml(){const s=hrPeek().s;if(!s||!s.q)return`<div class="card stack"><p>Aucune séance en cours.</p><a class="btn" href="#/atelier/heure">Retour à l’atelier</a></div>`;
  if(s.i>=s.q.length)return hrFinHtml(s);
  /* la réponse donnée est enregistrée avec la séance : on ne peut pas répondre deux fois à la même question */
  const q=s.q[s.i],fb=s.r&&s.r.i===s.i?s.r:null;if(!HRQ||HRQ.i!==s.i||HRQ.sid!==s.q)HRQ={i:s.i,sid:s.q,t:fb&&fb.h!=null?fb.h:720};HRQ.fb=fb;
  let h=`<p class="muted small">Question ${s.i+1} sur ${s.q.length} · ${HR_MODES[q[0]]}</p><section class="card stack hr-q">${hrEnonce(q)}</section>`;
  if(hrRegle(q))h+=`<section class="card stack hr-h" data-q="1">${hrSvg(HRQ.t,true)}<p class="hr-num" aria-live="polite">${hrNum(HRQ.t)}</p>${hrReglages(HRQ.t,q[3])}${fb?'':'<button type="button" class="btn" data-hr="valider">Valider</button>'}</section>`;
  else h+=`<div class="hr-opts" role="group" aria-label="Réponses">${q[4].map((x,i)=>{const bon=x===q[2],choisi=fb&&fb.c===i;return`<button type="button" class="btn ghost${fb&&bon?' juste':''}${choisi&&!bon?' faux':''}" data-hr="rep" data-i="${i}"${fb?' disabled':''}>${fb&&bon?'✓ ':choisi?'✗ ':''}${hrOption(q,x)}</button>`}).join('')}</div>`;
  h+=`<div role="status" aria-live="assertive">${fb?hrCorrection(q,fb.ok):''}</div>`;
  if(fb)h+=`<button type="button" class="btn" data-hr="suite">Continuer</button>`;
  return h+`<a class="btn ghost" href="#/atelier/heure">Mettre en pause</a>`}
function hrCorrection(q,ok){const[,etape,t]=q,p=hrPhrase(t,1);
  return`<div class="card stack ${ok?'hr-bon':'hr-mal'}"><p><b>${ok?'✓ Bonne réponse':'✗ Ce n’est pas ça'}</b> · ${hrNum(t)}</p><p class="hr-ph">${hrHe(p.plein)}</p><p class="muted small">${esc(p.ptr)}</p><p class="small">${HR_ETAPES[etape].regle}</p>${spk(p.plein)}</div>`}
function hrRepond(ok,choix){const p=hrP(),s=p.s,q=s.q[s.i],E=HR_ETAPES[q[1]],c=p.c[E.c]||[0,0];
  p.c[E.c]=[c[0]+(ok?1:0),c[1]+1];const k=q[1]+'|'+q[0]+'|'+q[2];
  if(!ok)p.err[k]={n:1,t:Date.now()};else if(p.err[k]&&s.k==='revision')p.err[k]={n:0,t:Date.now()};
  if(ok)s.ok++;s.t=Date.now();s.r={i:s.i,ok,c:choix,h:HRQ.t};HRQ.fb=s.r;
  if(s.i===s.q.length-1){const pct=Math.round(100*s.ok/s.q.length);if(s.k==='test'){p.fin={best:Math.max(pct,(p.fin&&p.fin.best)||0),t:Date.now()};if(pct>=HR_SEUIL&&!p.badge)p.badge=Date.now()}}
  if(typeof markDay==='function')markDay();save();hrDessine();const b=document.querySelector('[data-hr=suite]');if(b)b.focus()}
function hrFinHtml(s){const pct=Math.round(100*s.ok/s.q.length),test=s.k==='test';
  return`<section class="card stack" role="status"><h2>${test?(pct>=HR_SEUIL?'Test réussi':'Test à refaire'):'Séance terminée'}</h2><p class="hr-score">${s.ok} / ${s.q.length} · ${pct} %</p>${test?`<p class="small">Il faut au moins ${HR_SEUIL} %.</p>`:''}${test&&pct>=HR_SEUIL?'<p class="hr-badge">🕰️ Badge « Je sais dire l’heure »</p>':''}
  ${hrErreurs().length?`<button type="button" class="btn" data-hr="revision">Revoir mes erreurs (${hrErreurs().length})</button>`:''}<a class="btn ghost" href="#/atelier/heure">Retour à l’atelier</a></section>`}
/* ---------- écrans ---------- */
function hrAccueil(){const p=hrPeek(),s=p.s,pause=s&&s.q&&s.i<s.q.length,n=hrErreurs().length;
  return`${p.badge?'<p class="hr-badge">🕰️ Badge « Je sais dire l’heure » obtenu</p>':''}
  <section class="card stack hr-h" aria-labelledby="hr-t1"><h2 id="hr-t1">L’horloge</h2><p class="muted small">Déplace les aiguilles, utilise les boutons ou saisis l’heure.</p>${hrSvg(HR.t,true)}<p class="hr-num" aria-live="polite">${hrNum(HR.t)}</p>${hrReglages(HR.t,1)}<div class="hr-lit">${hrLecture(HR.t)}</div></section>
  <section class="card stack" aria-labelledby="hr-t2"><h2 id="hr-t2">Les huit étapes</h2><div class="list">${HR_ETAPES.map((e,i)=>{const[c,l]=hrStatut(e.c);return`<a class="item" href="#/atelier/heure/${e.id}"><span class="num">${i+1}</span><span class="grow"><b>${esc(e.t)}</b></span><span class="lv-st st-${c}">${l}</span></a>`}).join('')}</div></section>
  <section class="card stack" aria-labelledby="hr-t3"><h2 id="hr-t3">S’entraîner</h2>${pause?`<a class="btn" href="#/atelier/heure/seance">Reprendre la séance (question ${s.i+1} sur ${s.q.length})</a>`:''}
  <div class="hr-durees">${[[5,10],[10,20],[15,30]].map(([m,k])=>`<button type="button" class="btn ghost" data-hr="seance" data-n="${k}"><b>${m} min</b><br><span class="small">${k} questions</span></button>`).join('')}</div>
  <button type="button" class="btn" data-hr="test">Test final (20 questions, ${HR_SEUIL} % pour réussir)</button>${p.fin?`<p class="muted small">Meilleur résultat : ${p.fin.best} %.</p>`:''}
  ${n?`<button type="button" class="btn ghost" data-hr="revision">Revoir mes erreurs (${n})</button>`:''}</section>
  <p class="note-gen small">Contenu rédigé pour l’application, en attente de validation.</p>`}
function hrEtape(i){const E=HR_ETAPES[i];
  return`<section class="card stack"><h2>La règle</h2><p>${E.regle}</p></section>
  <section class="card stack"><h2>Exemples</h2>${E.ex.map(t=>{const p=hrPhrase(t,E.partie);return`<div class="hr-ex">${hrSvg(t)}<div><p><b>${hrNum(t)}</b></p><p class="hr-ph">${hrHe(p.plein)}</p><p class="muted small">${esc(p.ptr)}</p>${spk(p.plein)}</div></div>`}).join('')}</section>
  ${i===7?`<section class="card stack"><h2>Mots utiles</h2><ul class="plain">${HR_SIT.map(x=>`<li>${hrHe(x[0])} <span class="muted small">${esc(x[1])}</span> · ${esc(x[2])}</li>`).join('')}</ul></section>`:''}
  <button type="button" class="btn" data-hr="etape" data-e="${i}">S’entraîner sur cette étape (8 questions)</button>`}
function rHeure(sub){const i=HR_ETAPES.findIndex(e=>e.id===sub),titre=i>=0?HR_ETAPES[i].t:sub==='seance'?'Séance':'Apprendre à dire l’heure';
  HR.vue=sub||'';return`<div class="top"><a class="back" href="${sub?'#/atelier/heure':'#/ateliers'}">‹ ${sub?'L’heure':'Ateliers'}</a><h1>${esc(titre)}</h1></div><div class="stack hr" id="hr">${i>=0?hrEtape(i):sub==='seance'?hrSeanceHtml():hrAccueil()}</div>`}
function hrDessine(){const z=document.getElementById('hr');if(z)z.innerHTML=HR.vue==='seance'?hrSeanceHtml():hrAccueil()}
/* ---------- commandes ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button[data-hr]');if(!b)return;const a=b.dataset.hr,box=b.closest('.hr-h'),t=box&&box.dataset.q?HRQ.t:HR.t,s=hrPeek().s;
  if(a==='aj'){if(!(HRQ&&HRQ.fb&&box.dataset.q))hrPose(t+ +b.dataset.d)}
  else if(a==='moment'){if(!(HRQ&&HRQ.fb&&box.dataset.q))hrPose(hrMoment(t,b.dataset.m))}
  else if(a==='seance')hrLance('seance',+b.dataset.n,-1);else if(a==='etape')hrLance('seance',8,+b.dataset.e);else if(a==='test')hrLance('test',20,-1);else if(a==='revision')hrLance('revision');
  else if(a==='rep'&&s&&!(HRQ&&HRQ.fb))hrRepond(s.q[s.i][4][+b.dataset.i]===s.q[s.i][2],+b.dataset.i);
  else if(a==='valider'&&s&&!(HRQ&&HRQ.fb)){const q=s.q[s.i];hrRepond(hrCle(HRQ.t,q[3])===hrCle(q[2],q[3]))}
  else if(a==='suite'){const p=hrP();p.s.i++;p.s.t=Date.now();save();HRQ=null;hrDessine();window.scrollTo(0,0);const h=document.querySelector('#app h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}});
document.addEventListener('change',e=>{if(e.target.dataset.hr!=='saisie')return;const m=/^(\d\d):(\d\d)/.exec(e.target.value);if(m&&!(HRQ&&HRQ.fb&&e.target.closest('[data-q]')))hrPose(+m[1]*60+ +m[2])});
/* glisser une aiguille : la petite près du centre, la grande vers le bord */
let HR_DRAG=null;
function hrAngle(e,svg){const r=svg.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;return[(Math.atan2(x,-y)*180/Math.PI+360)%360,Math.hypot(x,y)/(r.width/2)]}
function hrGlisse(e){const box=document.querySelector('.hr-h'),svg=box&&box.querySelector('.hr-svg');if(!svg)return;const t=box.dataset.q?HRQ.t:HR.t,[a]=hrAngle(e,svg),m=t%60;
  if(HR_DRAG==='m'){const n=Math.round(a/6)%60;let d=n-m;if(d>30)d-=60;else if(d<-30)d+=60;hrPose(t+d)}
  else{const h=Math.round((a-m/2)/30+12)%12;let d=h-Math.floor(t/60)%12;if(d>6)d-=12;else if(d<-6)d+=12;hrPose(t+d*60)}}
document.addEventListener('pointerdown',e=>{const svg=e.target.closest&&e.target.closest('.hr-svg.actif');if(!svg||(HRQ&&HRQ.fb&&svg.closest('[data-q]')))return;const t=+svg.dataset.t,[a,d]=hrAngle(e,svg),ecart=x=>Math.min(Math.abs(a-x),360-Math.abs(a-x));
  HR_DRAG=d>.62?'m':ecart((Math.floor(t/60)%12)*30+(t%60)/2)<ecart((t%60)*6)?'h':'m';e.preventDefault();hrGlisse(e)});
document.addEventListener('pointermove',e=>{if(HR_DRAG){e.preventDefault();hrGlisse(e)}},{passive:false});
['pointerup','pointercancel'].forEach(x=>document.addEventListener(x,()=>{HR_DRAG=null}));
